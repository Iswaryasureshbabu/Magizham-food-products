'use strict';

/**
 * Product review routes:  /api/products/:id/reviews
 *
 *   GET  /api/products/:id/reviews   - approved reviews + rating summary (public)
 *   POST /api/products/:id/reviews   - create/update the review of the signed-in
 *                                      customer (it is hidden until approved)
 *
 * Only one review per customer and product is kept. Editing a review sends it
 * back to the moderation queue.
 */

const express = require('express');
const { z } = require('zod');

const { query, queryOne } = require('../config/db');
const { validate } = require('../middleware/validate');
const { requireAuth } = require('../middleware/auth');
const asyncHandler = require('../utils/async-handler');
const { ok, created, notFound } = require('../utils/api-response');
const { mapReview } = require('../utils/mappers');

const router = express.Router();

const reviewBodySchema = z.object({
  rating: z.coerce.number().int().min(1, 'Please choose a rating between 1 and 5.').max(5),
  comment: z.string().trim().max(1000).optional().nullable()
});

async function productExists(id) {
  return !!(await queryOne('SELECT id FROM products WHERE id = $1', [id]));
}

async function reviewSummary(productId) {
  const row = await queryOne(
    `SELECT COALESCE(AVG(rating), 0)::numeric(3,2) AS average_rating,
            COUNT(*)::int AS review_count
       FROM reviews
      WHERE product_id = $1 AND is_approved = TRUE`,
    [productId]
  );
  return {
    average_rating: Number(row.average_rating) || 0,
    review_count: row.review_count
  };
}

/** GET /api/products/:id/reviews */
router.get(
  '/products/:id/reviews',
  asyncHandler(async (req, res) => {
    const id = Number.parseInt(req.params.id, 10);
    if (!Number.isInteger(id) || id < 1) {
      return notFound(res, 'Product not found.');
    }
    if (!(await productExists(id))) {
      return notFound(res, 'Product not found.');
    }

    const rows = (
      await query(
        `SELECT r.id, r.product_id, r.user_id, r.rating, r.comment,
                r.is_approved, r.created_at, r.updated_at,
                u.name AS customer_name
           FROM reviews r
           JOIN users u ON u.id = r.user_id
          WHERE r.product_id = $1 AND r.is_approved = TRUE
          ORDER BY r.created_at DESC, r.id DESC`,
        [id]
      )
    ).rows;

    return ok(res, {
      reviews: rows.map(mapReview),
      summary: await reviewSummary(id)
    });
  })
);

/** POST /api/products/:id/reviews */
router.post(
  '/products/:id/reviews',
  requireAuth,
  validate(reviewBodySchema),
  asyncHandler(async (req, res) => {
    const id = Number.parseInt(req.params.id, 10);
    if (!Number.isInteger(id) || id < 1) {
      return notFound(res, 'Product not found.');
    }
    if (!(await productExists(id))) {
      return notFound(res, 'Product not found.');
    }

    const { rating, comment } = req.body;

    const saved = await queryOne(
      `INSERT INTO reviews (product_id, user_id, rating, comment, is_approved)
       VALUES ($1, $2, $3, $4, FALSE)
       ON CONFLICT (user_id, product_id)
       DO UPDATE SET rating = EXCLUDED.rating,
                     comment = EXCLUDED.comment,
                     is_approved = FALSE,
                     updated_at = NOW()
       RETURNING id`,
      [id, req.user.id, rating, comment || null]
    );

    const row = await queryOne(
      `SELECT r.id, r.product_id, r.user_id, r.rating, r.comment,
              r.is_approved, r.created_at, r.updated_at, u.name AS customer_name
         FROM reviews r
         JOIN users u ON u.id = r.user_id
        WHERE r.id = $1`,
      [saved.id]
    );

    return created(res, {
      review: mapReview(row),
      message: 'Thank you! Your review will appear once it has been approved.'
    });
  })
);

module.exports = router;
