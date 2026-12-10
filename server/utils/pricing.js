'use strict';

/**
 * Delivery / order pricing rules.
 *
 * The client never calculates the amount that is charged: the cart summary
 * and the order itself are always priced here, on the server.
 *
 * Rule (configurable through .env):
 *   - a flat delivery fee is added to every order below the threshold
 *   - delivery is free once the subtotal reaches the threshold
 */

const env = require('../config/env');

/** Round a money value to two decimals without floating point drift. */
function round2(value) {
  const num = Number(value);
  if (!Number.isFinite(num)) return 0;
  return Math.round((num + Number.EPSILON) * 100) / 100;
}

/**
 * @param {number|string} subtotalRaw - sum of all cart line subtotals
 * @returns {{
 *   subtotal: number,
 *   delivery_charge: number,
 *   total_amount: number,
 *   delivery_fee: number,
 *   free_delivery_threshold: number,
 *   amount_to_free_delivery: number,
 *   free_delivery: boolean
 * }}
 */
function computeTotals(subtotalRaw) {
  const subtotal = round2(Math.max(0, Number(subtotalRaw) || 0));
  const { fee, freeThreshold } = env.delivery;

  const hasItems = subtotal > 0;
  const delivery_charge = hasItems && subtotal < freeThreshold ? round2(fee) : 0;
  const total_amount = round2(subtotal + delivery_charge);

  return {
    subtotal,
    delivery_charge,
    total_amount,
    delivery_fee: round2(fee),
    free_delivery_threshold: round2(freeThreshold),
    amount_to_free_delivery: subtotal >= freeThreshold ? 0 : round2(freeThreshold - subtotal),
    free_delivery: hasItems && delivery_charge === 0
  };
}

module.exports = { round2, computeTotals };
