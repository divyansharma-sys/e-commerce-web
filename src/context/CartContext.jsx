import React, { createContext, useContext, useState, useEffect, useMemo } from 'react';
import { loadStorage, saveStorage } from '../utils/storage';
import { validateCoupon } from '../data/coupons';
import { useToast } from './ToastContext';

const CartContext = createContext();

const CART_STORAGE_KEY = 'aura_sound_cart_v1';
const COUPON_STORAGE_KEY = 'aura_sound_coupon_v1';

export const CartProvider = ({ children }) => {
  const [cart, setCart] = useState(() => loadStorage(CART_STORAGE_KEY, []));
  const [appliedCoupon, setAppliedCoupon] = useState(() => loadStorage(COUPON_STORAGE_KEY, null));
  const [isCartOpen, setIsCartOpen] = useState(false);
  const { addToast } = useToast();

  useEffect(() => {
    saveStorage(CART_STORAGE_KEY, cart);
  }, [cart]);

  useEffect(() => {
    saveStorage(COUPON_STORAGE_KEY, appliedCoupon);
  }, [appliedCoupon]);

  const openCart = () => setIsCartOpen(true);
  const closeCart = () => setIsCartOpen(false);

  const addToCart = (product, selectedColor = null, quantity = 1) => {
    const color = selectedColor || (product.colors && product.colors[0]) || { name: 'Default', hex: '#000000' };
    const cartItemId = `${product.id}-${color.name}`;

    setCart((prevCart) => {
      const existingIndex = prevCart.findIndex((item) => item.cartItemId === cartItemId);
      if (existingIndex > -1) {
        const updated = [...prevCart];
        updated[existingIndex].quantity += quantity;
        return updated;
      } else {
        return [
          ...prevCart,
          {
            cartItemId,
            productId: product.id,
            name: product.name,
            category: product.category,
            price: product.price,
            originalPrice: product.originalPrice,
            image: color.image || product.image,
            color: color,
            quantity: quantity,
            badge: product.badge
          }
        ];
      }
    });

    addToast(`Added "${product.name}" to your bag`, 'cart');
    setIsCartOpen(true);
  };

  const removeFromCart = (cartItemId) => {
    setCart((prev) => prev.filter((item) => item.cartItemId !== cartItemId));
    addToast('Item removed from bag', 'info');
  };

  const updateQuantity = (cartItemId, delta) => {
    setCart((prevCart) => {
      return prevCart
        .map((item) => {
          if (item.cartItemId === cartItemId) {
            const newQty = item.quantity + delta;
            return newQty > 0 ? { ...item, quantity: newQty } : null;
          }
          return item;
        })
        .filter(Boolean);
    });
  };

  const clearCart = () => {
    setCart([]);
    setAppliedCoupon(null);
  };

  // Calculations
  const itemCount = useMemo(() => {
    return cart.reduce((total, item) => total + item.quantity, 0);
  }, [cart]);

  const subtotal = useMemo(() => {
    return cart.reduce((total, item) => total + item.price * item.quantity, 0);
  }, [cart]);

  const originalTotal = useMemo(() => {
    return cart.reduce((total, item) => total + (item.originalPrice || item.price) * item.quantity, 0);
  }, [cart]);

  const productSavings = useMemo(() => {
    return Math.max(0, originalTotal - subtotal);
  }, [originalTotal, subtotal]);

  const shippingFee = useMemo(() => {
    if (subtotal === 0) return 0;
    if (appliedCoupon && appliedCoupon.type === 'shipping') return 0;
    return subtotal >= 499 ? 0 : 99;
  }, [subtotal, appliedCoupon]);

  const couponDiscount = useMemo(() => {
    if (!appliedCoupon || subtotal === 0) return 0;
    const res = validateCoupon(appliedCoupon.code, subtotal);
    return res.valid ? res.discountAmount : 0;
  }, [appliedCoupon, subtotal]);

  const grandTotal = useMemo(() => {
    const total = subtotal + shippingFee - couponDiscount;
    return Math.max(0, total);
  }, [subtotal, shippingFee, couponDiscount]);

  const freeShippingThreshold = 499;
  const amountNeededForFreeShipping = Math.max(0, freeShippingThreshold - subtotal);

  const applyCouponCode = (code) => {
    const res = validateCoupon(code, subtotal);
    if (res.valid) {
      setAppliedCoupon(res.coupon);
      addToast(res.message, 'success');
      return { success: true, message: res.message };
    } else {
      addToast(res.message, 'error');
      return { success: false, message: res.message };
    }
  };

  const removeCoupon = () => {
    setAppliedCoupon(null);
    addToast('Coupon removed', 'info');
  };

  return (
    <CartContext.Provider
      value={{
        cart,
        isCartOpen,
        openCart,
        closeCart,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        itemCount,
        subtotal,
        originalTotal,
        productSavings,
        shippingFee,
        couponDiscount,
        grandTotal,
        freeShippingThreshold,
        amountNeededForFreeShipping,
        appliedCoupon,
        applyCouponCode,
        removeCoupon
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
};
