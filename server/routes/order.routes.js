'use strict';

/**
 * Order routes (login required):  /api/orders
 *
 *   POST /api/orders    - place an order (stock is checked and reduced)
 *   GET  /api/orders    - order history of the signed-in user
 *   GET  /api/orders/:id - a single order of the signed-in user
 */

const express = require('express');
const { z } = require('zod');

const { query, queryOne, transaction } = require('../config/db');
const { validate } = require('../middleware/validate');
const { requireAuth } = require('../middleware/auth');
const asyncHandler = require('../utils/async-handler');
const { ok, created, notFound, badRequest, conflict } = require('../utils/api-response');
const { mapOrder, mapOrderItem, toNumber } = require('../utils/mappers');
const { computeTotals } = require('../utils/pricing');

const router = express.Router();

router.use(requireAuth);

const optionalText = (max) => z.string().trim().max(max).optional().default('');

const createOrderSchema = z.object({
  customer_name: z.string().trim().min(2, 'Please enter your name.').max(150),
  phone: z
    .string()
    .trim()
    .min(6, 'Please enter a valid phone number.')
    .max(20)
    .regex(/^[0-9+\-\s()]{6,20}$/, 'Please enter a valid phone number.'),
  email: optionalText(255)
    .refine((value) => value === '' || /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(value), 'Please enter a valid e-mail address.')
    .transform((value) => value || null),
  delivery_address: z.string().trim().min(5, 'Please enter a delivery address.').max(1000),
  city: optionalText(120).transform((value) => value || null),
  district: optionalText(120).transform((value) => value || null),
  state: optionalText(120).transform((value) => value || null),
  pincode: optionalText(12)
    .refine((value) => value === '' || /^[0-9]{4,10}$/.test(value), 'Please enter a valid PIN code.')
    .transform((value) => value || null),
  delivery_instructions: optionalText(500).transform((value) => value || null),
  // Only Cash on Delivery is offered. No payment gateway is involved.
  payment_method: z.enum(['cod']).optional().default('cod')
});

/** Load an order with its items. */
async function loadOrder(orderId, userId) {
  const order = await queryOne(
    `SELECT id, order_number, user_id, subtotal, delivery_charge, total_amount,
            order_status, payment_method, payment_status, customer_name, phone, email,
            delivery_address, city, district, state, pincode, delivery_instructions,
            created_at, updated_at
       FROM orders
      WHERE id = $1 AND user_id = $2`,
    [orderId, userId]
  );
  if (!order) return null;

  const items = (
    await query(
      `SELECT oi.id, oi.order_id, oi.product_id, oi.quantity, oi.unit_price, oi.subtotal,
              p.product_name, p.product_name_ta, p.image_url
         FROM order_items oi
         JOIN products p ON p.id = oi.product_id
        WHERE oi.order_id = $1
        ORDER BY oi.id ASC`,
      [orderId]
    )
  ).rows;

  return { ...order, items };
}

/** POST /api/orders */
router.post(
  '/',
  validate(createOrderSchema),
  asyncHandler(async (req, res) => {
    const {
      customer_name,
      phone,
      email,
      delivery_address,
      city,
      district,
      state,
      pincode,
      delivery_instructions,
      payment_method
    } = req.body;

    const orderId = await transaction(async (client) => {
      // 1) the cart of the user
      const cartRows = (
        await client.query(
          `SELECT ci.id, ci.product_id, ci.quantity, p.price, p.stock_quantity,
                  (p.is_available AND c.is_active) AS is_available, p.product_name
             FROM cart_items ci
             JOIN products p ON p.id = ci.product_id
             JOIN categories c ON c.id = p.category_id
            WHERE ci.user_id = $1
            ORDER BY ci.id ASC
            FOR UPDATE OF ci`,
          [req.user.id]
        )
      ).rows;

      if (cartRows.length === 0) {
        const err = new Error('Your cart is empty.');
        err.status = 400;
        err.code = 'EMPTY_CART';
        throw err;
      }

      // 2) stock + availability are validated again at checkout time
      let subtotal = 0;
      const lines = [];

      for (const row of cartRows) {
        if (!row.is_available) {
          const err = new Error(`"${row.product_name}" is no longer available.`);
          err.status = 409;
          err.code = 'PRODUCT_UNAVAILABLE';
          throw err;
        }
        if (row.quantity > row.stock_quantity) {
          const err = new Error(
            `Only ${row.stock_quantity} unit(s) of "${row.product_name}" are in stock.`
          );
          err.status = 409;
          err.code = 'INSUFFICIENT_STOCK';
          throw err;
        }
        const unitPrice = toNumber(row.price);
        const lineSubtotal = unitPrice * row.quantity;
        subtotal += lineSubtotal;
        lines.push({
          productId: row.product_id,
          quantity: row.quantity,
          unitPrice,
          subtotal: lineSubtotal
        });
      }

      // 3) the totals (delivery charge + grand total) are always server side
      const totals = computeTotals(subtotal);

      // 4) the order itself
      const order = (
        await client.query(
          `INSERT INTO orders
              (user_id, total_amount, order_status, customer_name, phone, email,
               delivery_address, city, district, state, pincode, delivery_instructions,
               subtotal, delivery_charge, payment_method, payment_status)
           VALUES ($1, $2, 'pending', $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13, $14, 'pending')
           RETURNING id`,
          [
            req.user.id,
            totals.total_amount,
            customer_name,
            phone,
            email,
            delivery_address,
            city,
            district,
            state,
            pincode,
            delivery_instructions,
            totals.subtotal,
            totals.delivery_charge,
            payment_method
          ]
        )
      ).rows[0];

      // 5) a customer friendly, stable order number
      await client.query(
        `UPDATE orders SET order_number = 'MZ' || LPAD(id::text, 6, '0') WHERE id = $1`,
        [order.id]
      );

      // 6) the order lines and the stock reduction
      for (const line of lines) {
        await client.query(
          `INSERT INTO order_items (order_id, product_id, quantity, unit_price, subtotal)
           VALUES ($1, $2, $3, $4, $5)`,
          [order.id, line.productId, line.quantity, line.unitPrice, line.subtotal]
        );

        const updated = await client.query(
          `UPDATE products
              SET stock_quantity = stock_quantity - $2
            WHERE id = $1 AND stock_quantity >= $2
            RETURNING id`,
          [line.productId, line.quantity]
        );
        if (updated.rowCount === 0) {
          const err = new Error(`"${line.productId}" just went out of stock.`);
          err.status = 409;
          err.code = 'INSUFFICIENT_STOCK';
          throw err;
        }
      }

      // 7) the cart is emptied after a successful order
      await client.query('DELETE FROM cart_items WHERE user_id = $1', [req.user.id]);

      return order.id;
    });

    const order = await loadOrder(orderId, req.user.id);
    return created(res, { order: mapOrder(order) });
  })
);

/** GET /api/orders */
router.get(
  '/',
  asyncHandler(async (req, res) => {
    const orders = (
      await query(
        `SELECT o.id, o.order_number, o.user_id, o.subtotal, o.delivery_charge,
                o.total_amount, o.order_status, o.payment_method, o.payment_status,
                o.customer_name, o.phone, o.email, o.delivery_address, o.city,
                o.district, o.state, o.pincode, o.delivery_instructions,
                o.created_at, o.updated_at,
                COALESCE(SUM(oi.quantity), 0)::int AS item_count
           FROM orders o
           LEFT JOIN order_items oi ON oi.order_id = o.id
          WHERE o.user_id = $1
          GROUP BY o.id
          ORDER BY o.created_at DESC, o.id DESC`,
        [req.user.id]
      )
    ).rows;

    // attach the items of every order
    const withItems = await Promise.all(
      orders.map(async (order) => {
        const full = await loadOrder(order.id, req.user.id);
        return mapOrder(full);
      })
    );

    return ok(res, { orders: withItems });
  })
);

/** GET /api/orders/:id */
router.get(
  '/:id',
  asyncHandler(async (req, res) => {
    const id = Number.parseInt(req.params.id, 10);
    if (!Number.isInteger(id)) {
      return notFound(res, 'Order not found.');
    }
    const order = await loadOrder(id, req.user.id);
    if (!order) {
      return notFound(res, 'Order not found.');
    }
    return ok(res, { order: mapOrder(order) });
  })
);

module.exports = router;
module.exports.loadOrder = loadOrder;
