import React, { createContext, useContext, useState, useEffect } from 'react';
import { loadStorage, saveStorage } from '../utils/storage';
import { useToast } from './ToastContext';
import { useCart } from './CartContext';

const WishlistContext = createContext();

const WISHLIST_STORAGE_KEY = 'aura_sound_wishlist_v1';

export const WishlistProvider = ({ children }) => {
  const [wishlist, setWishlist] = useState(() => loadStorage(WISHLIST_STORAGE_KEY, []));
  const { addToast } = useToast();
  const { addToCart } = useCart();

  useEffect(() => {
    saveStorage(WISHLIST_STORAGE_KEY, wishlist);
  }, [wishlist]);

  const isInWishlist = (productId) => {
    return wishlist.some((item) => item.id === productId);
  };

  const toggleWishlist = (product) => {
    if (isInWishlist(product.id)) {
      setWishlist((prev) => prev.filter((item) => item.id !== product.id));
      addToast(`Removed "${product.name}" from your wishlist`, 'info');
    } else {
      setWishlist((prev) => [...prev, product]);
      addToast(`Added "${product.name}" to your wishlist`, 'wishlist');
    }
  };

  const removeFromWishlist = (productId) => {
    setWishlist((prev) => prev.filter((item) => item.id !== productId));
    addToast('Item removed from wishlist', 'info');
  };

  const moveToCart = (product) => {
    addToCart(product);
    removeFromWishlist(product.id);
  };

  const clearWishlist = () => {
    setWishlist([]);
  };

  return (
    <WishlistContext.Provider
      value={{
        wishlist,
        wishlistCount: wishlist.length,
        isInWishlist,
        toggleWishlist,
        removeFromWishlist,
        moveToCart,
        clearWishlist
      }}
    >
      {children}
    </WishlistContext.Provider>
  );
};

export const useWishlist = () => {
  const context = useContext(WishlistContext);
  if (!context) {
    throw new Error('useWishlist must be used within a WishlistProvider');
  }
  return context;
};
