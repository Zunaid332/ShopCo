import { collection, onSnapshot, query, where } from 'firebase/firestore';
import { db } from '../firebase';

// Order life cycle: Pending → Processing → Delivered, or Cancelled at any point
export const STATUSES = ['Pending', 'Processing', 'Delivered', 'Cancelled'];

export const orderNumber = (id) => `#${id.slice(0, 6).toUpperCase()}`;

export const statusClass = (status) => `s-${String(status ?? 'pending').toLowerCase()}`;

export const formatDate = (ms) =>
  ms ? new Date(ms).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' }) : '';

const newestFirst = (a, b) => (b.createdAt ?? 0) - (a.createdAt ?? 0);

const toList = (snap) => snap.docs.map((d) => ({ id: d.id, ...d.data() })).sort(newestFirst);

// Live lists: the callback runs again whenever an order is added or its status changes.
// Each returns the function that stops listening.
export const watchMyOrders = (uid, onData, onError) =>
  onSnapshot(query(collection(db, 'orders'), where('userId', '==', uid)), (snap) => onData(toList(snap)), onError);

export const watchAllOrders = (onData, onError) =>
  onSnapshot(collection(db, 'orders'), (snap) => onData(toList(snap)), onError);

// Dashboard numbers. Revenue counts every order that is not cancelled.
export function orderStats(orders) {
  const list = orders ?? [];
  return {
    total: list.length,
    pending: list.filter((o) => o.status === 'Pending').length,
    delivered: list.filter((o) => o.status === 'Delivered').length,
    revenue: list.filter((o) => o.status !== 'Cancelled').reduce((s, o) => s + (Number(o.total) || 0), 0),
  };
}
