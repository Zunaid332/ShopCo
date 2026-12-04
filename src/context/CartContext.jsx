import { createContext, useContext, useEffect, useMemo, useReducer } from 'react';
import { useAuth } from './AuthContext';
import { useProducts } from './ProductsContext';

const CartContext = createContext(null);
const STORAGE_KEY = 'shopco-cart';

// A cart line is unique by product + size + colour
const lineKey = (id, size, color) => `${id}__${size}__${color}`;

function reducer(state, action) {
  switch (action.type) {
    case 'add': {
      const { id, size, color, qty } = action;
      const key = lineKey(id, size, color);
      const existing = state.find((l) => l.key === key);
      if (existing) {
        return state.map((l) => (l.key === key ? { ...l, qty: Math.min(99, l.qty + qty) } : l));
      }
      return [...state, { key, id, size, color, qty }];
    }
    case 'setQty':
      return state.map((l) => (l.key === action.key ? { ...l, qty: Math.max(1, Math.min(99, action.qty)) } : l));
    case 'remove':
      return state.filter((l) => l.key !== action.key);
    case 'clear':
      return [];
    default:
      return state;
  }
}

function load() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export const DISCOUNT_RATE = 0.2; // "Sign up and get 20% off" offer shown in the design
const DELIVERY_FEE = 120; // BDT, flat rate
export const PROMOS = { BANGLA10: 0.1, SHOPCO10: 0.1 }; // extra % off, applied on the cart page

export function CartProvider({ children }) {
  const { getProduct } = useProducts();
  const { isAdmin } = useAuth();
  const [lines, dispatch] = useReducer(reducer, undefined, load);

  useEffect(() => {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(lines)); } catch { /* storage unavailable */ }
  }, [lines]);

  const value = useMemo(() => {
    // lines whose product no longer exists (deleted by the admin) are skipped
    // an admin can't buy: a cart left in this browser is ignored (but kept for the next customer or guest)
    const items = isAdmin ? [] : lines.map((l) => ({ ...l, product: getProduct(l.id) })).filter((l) => l.product);
    const count = items.reduce((s, l) => s + l.qty, 0);
    const subtotal = items.reduce((s, l) => s + l.qty * l.product.price, 0);
    const discount = Math.round(subtotal * DISCOUNT_RATE);
    const delivery = items.length ? DELIVERY_FEE : 0;
    return {
      items,
      count,
      subtotal,
      discount,
      delivery,
      total: subtotal - discount + delivery,
      add: (id, size, color, qty = 1) => { if (!isAdmin) dispatch({ type: 'add', id, size, color, qty }); },
      setQty: (key, qty) => dispatch({ type: 'setQty', key, qty }),
      remove: (key) => dispatch({ type: 'remove', key }),
      clear: () => dispatch({ type: 'clear' }),
    };
  }, [lines, getProduct, isAdmin]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export const useCart = () => useContext(CartContext);
