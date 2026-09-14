import React, { createContext, useContext, useState, useEffect } from 'react';
import { loadStorage, saveStorage } from '../utils/storage';
import { useToast } from './ToastContext';

const AuthContext = createContext();

const USER_STORAGE_KEY = 'aura_sound_user_v1';
const ORDERS_STORAGE_KEY = 'aura_sound_orders_v1';

const DEFAULT_USER = {
  id: 'usr_8921',
  name: 'Arjun Das',
  email: 'arjun.das@example.com',
  phone: '+91 98765 43210',
  memberSince: 'Jan 2025',
  avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=150&q=80',
  addresses: [
    {
      id: 'addr_1',
      fullName: 'Arjun Das',
      phone: '9876543210',
      pincode: '560001',
      addressLine: 'Flat 402, Skyline Residency, MG Road',
      city: 'Bengaluru',
      state: 'Karnataka',
      isDefault: true
    }
  ]
};

const INITIAL_ORDERS = [
  {
    id: 'AUR-89210-X',
    date: '2026-03-05',
    status: 'Delivered',
    trackingStep: 4,
    total: 2499,
    items: [
      {
        id: 'aura-pods-141-anc',
        name: 'Aura Pods 141 ANC',
        quantity: 1,
        price: 1499,
        image: 'https://images.unsplash.com/photo-1590658268037-6bf12165a8df?auto=format&fit=crop&w=300&q=80',
        color: 'Carbon Black'
      },
      {
        id: 'pulse-stone-350-portable',
        name: 'Pulse Stone 350 Portable',
        quantity: 1,
        price: 1000,
        image: 'https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?auto=format&fit=crop&w=300&q=80',
        color: 'Deep Blue'
      }
    ],
    deliveryAddress: 'Flat 402, Skyline Residency, MG Road, Bengaluru - 560001',
    paymentMethod: 'UPI (Google Pay)'
  }
];

export const AuthProvider = ({ children }) => {
  const [currentUser, setCurrentUser] = useState(() => loadStorage(USER_STORAGE_KEY, DEFAULT_USER));
  const [orders, setOrders] = useState(() => loadStorage(ORDERS_STORAGE_KEY, INITIAL_ORDERS));
  const { addToast } = useToast();

  useEffect(() => {
    saveStorage(USER_STORAGE_KEY, currentUser);
  }, [currentUser]);

  useEffect(() => {
    saveStorage(ORDERS_STORAGE_KEY, orders);
  }, [orders]);

  const login = (email, password) => {
    if (!email || !password) {
      addToast('Please enter both email and password', 'error');
      return false;
    }
    const user = {
      ...DEFAULT_USER,
      email: email,
      name: email.split('@')[0].toUpperCase() || 'Aura Member'
    };
    setCurrentUser(user);
    addToast(`Welcome back, ${user.name}!`, 'success');
    return true;
  };

  const register = (name, email, password, phone) => {
    if (!name || !email || !password) {
      addToast('Please complete all required fields', 'error');
      return false;
    }
    const newUser = {
      id: 'usr_' + Math.floor(1000 + Math.random() * 9000),
      name,
      email,
      phone: phone || '+91 99999 00000',
      memberSince: 'Just now',
      avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=150&q=80',
      addresses: []
    };
    setCurrentUser(newUser);
    addToast('Account created successfully! Welcome to AURA', 'success');
    return true;
  };

  const logout = () => {
    setCurrentUser(null);
    addToast('You have been logged out', 'info');
  };

  const addOrder = (orderData) => {
    const newOrder = {
      id: 'AUR-' + Math.floor(100000 + Math.random() * 900000) + '-X',
      date: new Date().toISOString().split('T')[0],
      status: 'Order Placed',
      trackingStep: 1,
      ...orderData
    };
    setOrders((prev) => [newOrder, ...prev]);
    return newOrder;
  };

  const addAddress = (address) => {
    const newAddr = {
      id: 'addr_' + Date.now(),
      ...address,
      isDefault: currentUser?.addresses?.length === 0
    };
    setCurrentUser((prev) => ({
      ...prev,
      addresses: [...(prev?.addresses || []), newAddr]
    }));
    addToast('Delivery address saved', 'success');
  };

  return (
    <AuthContext.Provider
      value={{
        currentUser,
        isAuthenticated: !!currentUser,
        login,
        register,
        logout,
        orders,
        addOrder,
        addAddress
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
