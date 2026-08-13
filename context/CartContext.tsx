import React, { createContext, useContext, useReducer, useCallback } from 'react';
import type { Dish } from '../data/menu';

export interface CartItem {
  dish: Dish;
  qty: number;
}

interface CartState {
  items: CartItem[];
}

type CartAction =
  | { type: 'ADD'; dish: Dish }
  | { type: 'REMOVE'; dishId: string }
  | { type: 'SET_QTY'; dishId: string; qty: number }
  | { type: 'CLEAR' };

function cartReducer(state: CartState, action: CartAction): CartState {
  switch (action.type) {
    case 'ADD': {
      const existing = state.items.find((i) => i.dish.id === action.dish.id);
      if (existing) {
        return {
          items: state.items.map((i) =>
            i.dish.id === action.dish.id ? { ...i, qty: i.qty + 1 } : i,
          ),
        };
      }
      return { items: [...state.items, { dish: action.dish, qty: 1 }] };
    }
    case 'REMOVE':
      return { items: state.items.filter((i) => i.dish.id !== action.dishId) };
    case 'SET_QTY': {
      if (action.qty <= 0) {
        return { items: state.items.filter((i) => i.dish.id !== action.dishId) };
      }
      return {
        items: state.items.map((i) =>
          i.dish.id === action.dishId ? { ...i, qty: action.qty } : i,
        ),
      };
    }
    case 'CLEAR':
      return { items: [] };
    default:
      return state;
  }
}

interface CartContextValue {
  items: CartItem[];
  totalItems: number;
  subtotal: number;
  addToCart: (dish: Dish) => void;
  removeFromCart: (dishId: string) => void;
  setQty: (dishId: string, qty: number) => void;
  clearCart: () => void;
  getQty: (dishId: string) => number;
}

const CartContext = createContext<CartContextValue | null>(null);

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [state, dispatch] = useReducer(cartReducer, { items: [] });

  const addToCart = useCallback((dish: Dish) => {
    dispatch({ type: 'ADD', dish });
  }, []);

  const removeFromCart = useCallback((dishId: string) => {
    dispatch({ type: 'REMOVE', dishId });
  }, []);

  const setQty = useCallback((dishId: string, qty: number) => {
    dispatch({ type: 'SET_QTY', dishId, qty });
  }, []);

  const clearCart = useCallback(() => {
    dispatch({ type: 'CLEAR' });
  }, []);

  const getQty = useCallback(
    (dishId: string) => state.items.find((i) => i.dish.id === dishId)?.qty ?? 0,
    [state.items],
  );

  const totalItems = state.items.reduce((s, i) => s + i.qty, 0);
  const subtotal = state.items.reduce((s, i) => s + i.dish.price * i.qty, 0);

  return (
    <CartContext.Provider
      value={{
        items: state.items,
        totalItems,
        subtotal,
        addToCart,
        removeFromCart,
        setQty,
        clearCart,
        getQty,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart must be used within CartProvider');
  return ctx;
}
