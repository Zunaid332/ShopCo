import { collection, getDocs, query, where } from 'firebase/firestore';
import { db } from '../firebase';

export const STATUSES = ['Pending', 'Confirmed', 'Shipped', 'Delivered', 'Cancelled'];

export const orderNumber = (id) => `#${id.slice(0, 6).toUpperCase()}`;

export const formatDate = (ms) =>
  new Date(ms).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' });

const newestFirst = (a, b) => b.createdAt - a.createdAt;

export async function fetchMyOrders(uid) {
  const snap = await getDocs(query(collection(db, 'orders'), where('userId', '==', uid)));
  return snap.docs.map((d) => ({ id: d.id, ...d.data() })).sort(newestFirst);
}

export async function fetchAllOrders() {
  const snap = await getDocs(collection(db, 'orders'));
  return snap.docs.map((d) => ({ id: d.id, ...d.data() })).sort(newestFirst);
}
