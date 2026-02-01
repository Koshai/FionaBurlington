import { createContext, useContext, useReducer, useCallback } from 'react';

const CartContext = createContext(null);

const CART_STORAGE_KEY = 'fiona-burlington-cart';

function loadCart() {
  try {
    const raw = localStorage.getItem(CART_STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

function saveCart(items) {
  try {
    localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(items));
  } catch (_) {}
}

function cartReducer(state, action) {
  switch (action.type) {
    case 'ADD': {
      const existing = state.find(
        (i) => i.productId === action.payload.productId && (i.variantId ?? null) === (action.payload.variantId ?? null)
      );
      let next;
      if (existing) {
        next = state.map((i) =>
          i === existing ? { ...i, quantity: i.quantity + (action.payload.quantity ?? 1) } : i
        );
      } else {
        next = [...state, { ...action.payload, quantity: action.payload.quantity ?? 1 }];
      }
      saveCart(next);
      return next;
    }
    case 'REMOVE': {
      const next = state.filter(
        (i) =>
          !(i.productId === action.payload.productId && (i.variantId ?? null) === (action.payload.variantId ?? null))
      );
      saveCart(next);
      return next;
    }
    case 'UPDATE_QUANTITY': {
      const next = state.map((i) =>
        i.productId === action.payload.productId && (i.variantId ?? null) === (action.payload.variantId ?? null)
          ? { ...i, quantity: Math.max(0, action.payload.quantity) }
          : i
      ).filter((i) => i.quantity > 0);
      saveCart(next);
      return next;
    }
    case 'SET': {
      saveCart(action.payload);
      return action.payload;
    }
    case 'CLEAR':
      saveCart([]);
      return [];
    default:
      return state;
  }
}

export function CartProvider({ children }) {
  const [items, dispatch] = useReducer(cartReducer, [], (init) => {
    if (typeof window === 'undefined') return [];
    return loadCart();
  });

  const addItem = useCallback((item) => dispatch({ type: 'ADD', payload: item }), []);
  const removeItem = useCallback((payload) => dispatch({ type: 'REMOVE', payload }), []);
  const updateQuantity = useCallback((payload) => dispatch({ type: 'UPDATE_QUANTITY', payload }), []);
  const clearCart = useCallback(() => dispatch({ type: 'CLEAR' }), []);

  const itemCount = items.reduce((sum, i) => sum + i.quantity, 0);

  const value = {
    items,
    itemCount,
    addItem,
    removeItem,
    updateQuantity,
    clearCart,
  };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart must be used within CartProvider');
  return ctx;
}
