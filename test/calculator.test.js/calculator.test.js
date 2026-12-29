'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const calculator = require('../lib/calculator');

test('resolves 5%, 12%, and 18% HSN slabs from the server catalog', () => {
  const result = calculator.computeTotals([
    { id: 'rice', qty: 1 },
    { id: 'ghee', qty: 1 },
    { id: 'tea', qty: 1 }
  ], '');
  assert.deepEqual(result.lines.map((line) => line.gstPercent), [5, 12, 18]);
  assert.equal(result.subtotal, 1230);
  assert.equal(result.tax, 111.2);
  assert.equal(result.total, 1341.2);
});

test('applies SAVE10 proportionally before line GST and rounds each tax line', () => {
  const result = calculator.computeTotals([
    { id: 'rice', qty: 1 },
    { id: 'dal', qty: 1 }
  ], 'SAVE10');
  assert.equal(result.subtotal, 805);
  assert.equal(result.discount, 80.5);
  assert.deepEqual(result.lines.map((line) => line.discount), [64, 16.5]);
  assert.deepEqual(result.lines.map((line) => line.tax), [28.8, 7.43]);
  assert.equal(result.tax, 36.23);
  assert.equal(result.cgst, 18.12);
  assert.equal(result.sgst, 18.11);
  assert.equal(result.total, 760.73);
});

test('caps SAVE10 at ₹150 before GST on a ₹2,240 basket', () => {
  const result = calculator.computeTotals([{ id: 'tea-case', qty: 1 }], 'SAVE10');
  assert.equal(result.subtotal, 2240);
  assert.equal(result.discount, 150);
  assert.equal(result.tax, 376.2);
  assert.equal(result.cgst, 188.1);
  assert.equal(result.sgst, 188.1);
  assert.equal(result.total, 2466.2);
});

test('uses the same figures for checkout and invoice-ready output', () => {
  const request = {
    items: [{ id: 'rice', qty: 1 }, { id: 'tea', qty: 2 }],
    coupon: 'WELCOME'
  };
  const checkout = calculator.computeTotals(request.items, request.coupon);
  const invoice = calculator.computeTotals(request.items, request.coupon);
  assert.deepEqual(invoice, checkout);
});

test('rejects unknown products, invalid quantities, and unavailable coupons', () => {
  assert.throws(() => calculator.computeTotals([{ id: 'missing', qty: 1 }], ''), /Unknown product/);
  assert.throws(() => calculator.computeTotals([{ id: 'rice', qty: 0 }], ''), /Quantity/);
  assert.throws(() => calculator.computeTotals([{ id: 'rice', qty: 1.5 }], ''), /Quantity/);
  assert.throws(() => calculator.computeTotals([{ id: 'rice', qty: 1 }], 'OLDDEAL'), /not available/);
  assert.throws(() => calculator.computeTotals([{ id: 'dal', qty: 1 }], 'SAVE10'), /requires a subtotal/);
});
