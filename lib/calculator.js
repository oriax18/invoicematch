'use strict';

const catalog = [
  { id: 'rice', name: 'Demo rice bag', sku: 'DEMO-RICE', hsn: '1006', price: 640 },
  { id: 'dal', name: 'Demo lentils', sku: 'DEMO-DAL', hsn: '0713', price: 165 },
  { id: 'ghee', name: 'Demo ghee jar', sku: 'DEMO-GHEE', hsn: '0405', price: 450 },
  { id: 'tea', name: 'Demo packaged tea', sku: 'DEMO-TEA', hsn: '0902', price: 140 },
  { id: 'coffee', name: 'Demo coffee', sku: 'DEMO-COFFEE', hsn: '0901', price: 310 },
  { id: 'tea-case', name: 'Demo tea wholesale case', sku: 'DEMO-TEA-CASE', hsn: '0902', price: 2240 }
];
const hsnSlabs = { '1006': 5, '0713': 5, '0405': 12, '0902': 18, '0901': 18 };
const coupons = {
  SAVE10: { type: 'percent', value: 10, minOrder: 500, maxDiscount: 150, active: true },
  WELCOME: { type: 'percent', value: 5, minOrder: 0, maxDiscount: 100, active: true },
  FLAT50: { type: 'flat', value: 50, minOrder: 300, maxDiscount: 50, active: true },
  OLDDEAL: { type: 'percent', value: 20, minOrder: 0, maxDiscount: 100, active: false }
};
const DEFAULT_RATE = 18;
const MAX_LINES = 50;
const MAX_QUANTITY = 1000;

function round2(value) {
  return Math.round((Number(value) + 1e-9) * 100) / 100;
}
function normalizeCoupon(code) {
  return code ? String(code).trim().toUpperCase() : '';
}
function getCouponDiscount(subtotal, code) {
  const clean = normalizeCoupon(code);
  if (!clean) return 0;
  const coupon = coupons[clean];
  if (!coupon || !coupon.active) throw new Error('Coupon ' + clean + ' is not available');
  if (subtotal < coupon.minOrder) throw new Error('Coupon ' + clean + ' requires a subtotal of at least ₹' + coupon.minOrder);
  const raw = coupon.type === 'percent' ? subtotal * coupon.value / 100 : coupon.value;
  return round2(Math.min(raw, coupon.maxDiscount, subtotal));
}
function computeTotals(requestedItems, couponCode) {
  if (!Array.isArray(requestedItems) || requestedItems.length === 0) throw new Error('Add at least one item');
  if (requestedItems.length > MAX_LINES) throw new Error('Choose no more than ' + MAX_LINES + ' lines');
  const items = requestedItems.map((requested) => {
    if (!requested || !Number.isInteger(Number(requested.qty)) || Number(requested.qty) < 1 || Number(requested.qty) > MAX_QUANTITY) {
      throw new Error('Quantity must be a whole number from 1 to ' + MAX_QUANTITY);
    }
    const product = catalog.find((entry) => entry.id === requested.id);
    if (!product) throw new Error('Unknown product: ' + requested.id);
    return { ...product, qty: Number(requested.qty) };
  });
  const subtotal = round2(items.reduce((sum, item) => sum + item.price * item.qty, 0));
  const discount = getCouponDiscount(subtotal, couponCode);
  const discountRatio = subtotal > 0 ? discount / subtotal : 0;
  let tax = 0;
  const lines = items.map((item) => {
    const gross = round2(item.price * item.qty);
    const lineDiscount = round2(gross * discountRatio);
    const taxable = round2(gross - lineDiscount);
    const gstPercent = hsnSlabs[item.hsn] || DEFAULT_RATE;
    const lineTax = round2(taxable * gstPercent / 100);
    tax = round2(tax + lineTax);
    return { id: item.id, name: item.name, sku: item.sku, hsn: item.hsn, qty: item.qty, price: item.price, gstPercent, gross, discount: lineDiscount, taxable, tax: lineTax, net: round2(taxable + lineTax) };
  });
  const taxable = round2(subtotal - discount);
  const cgst = round2(tax / 2);
  const sgst = round2(tax - cgst);
  return { subtotal, discount, taxable, tax, cgst, sgst, total: round2(taxable + tax), lines };
}
module.exports = { catalog: catalog.map((item) => ({ ...item, gstPercent: hsnSlabs[item.hsn] || DEFAULT_RATE })), computeTotals, round2 };
