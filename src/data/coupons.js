export const coupons = [
  {
    code: 'BASS100',
    type: 'flat',
    discount: 100,
    minCartValue: 999,
    description: 'Flat ₹100 OFF on orders above ₹999'
  },
  {
    code: 'AURA20',
    type: 'percentage',
    discount: 20,
    maxDiscount: 1000,
    minCartValue: 1999,
    description: '20% OFF (Up to ₹1,000) on orders above ₹1,999'
  },
  {
    code: 'FIRSTDROP',
    type: 'percentage',
    discount: 15,
    maxDiscount: 500,
    minCartValue: 499,
    description: '15% OFF for new drop explorers (Min ₹499)'
  },
  {
    code: 'FREESHIP',
    type: 'shipping',
    discount: 99,
    minCartValue: 0,
    description: 'Zero Delivery Fee on any order'
  }
];

export const validateCoupon = (code, cartSubtotal) => {
  if (!code) return { valid: false, message: 'Please enter a coupon code' };
  const found = coupons.find(c => c.code.toUpperCase() === code.trim().toUpperCase());
  if (!found) {
    return { valid: false, message: 'Invalid coupon code' };
  }
  if (cartSubtotal < found.minCartValue) {
    return { valid: false, message: `Minimum cart value of ₹${found.minCartValue} required for this coupon` };
  }

  let calculatedDiscount = 0;
  if (found.type === 'flat') {
    calculatedDiscount = found.discount;
  } else if (found.type === 'percentage') {
    calculatedDiscount = Math.min(Math.round((cartSubtotal * found.discount) / 100), found.maxDiscount || Infinity);
  } else if (found.type === 'shipping') {
    calculatedDiscount = found.discount;
  }

  return {
    valid: true,
    coupon: found,
    discountAmount: calculatedDiscount,
    message: `Coupon '${found.code}' applied successfully!`
  };
};
