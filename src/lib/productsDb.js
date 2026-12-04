import { collection, deleteDoc, doc, getDocs, setDoc, updateDoc, writeBatch } from 'firebase/firestore';
import { db } from '../firebase';
import { newArrivals, products as builtIn, shopOrder, topSelling } from '../data/products';
import { toAssetRef } from './images';

// Stock given to the built-in products when they are imported; the admin can change it afterwards
const IMPORTED_STOCK = 50;

const clean = (p) => ({
  name: String(p.name).trim(),
  type: p.type,
  style: p.style,
  price: Number(p.price),
  oldPrice: p.oldPrice ? Number(p.oldPrice) : null,
  rating: Number(p.rating) || 4.5,
  stock: Math.max(0, Math.floor(Number(p.stock) || 0)),
  images: p.images,
  colors: p.colors.map((c) => ({ name: String(c.name).trim(), hex: c.hex, images: c.images ?? [] })),
  filterColors: p.filterColors ?? [],
  sizes: p.sizes,
  description: String(p.description ?? '').trim(),
  featured: p.featured ?? '',
  order: Number(p.order) || 0,
  createdAt: Number(p.createdAt) || Date.now(),
});

const slug = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

// Copies the built-in products into Firestore so the admin can edit or delete them.
// Each product keeps its own id and products that are already there are skipped,
// so pressing the button twice never creates duplicates or undoes the admin's edits.
// Returns how many products were added.
export async function importBuiltInProducts() {
  const existing = new Set((await getDocs(collection(db, 'products'))).docs.map((d) => d.id));
  const missing = builtIn.filter((p) => !existing.has(p.id));
  if (!missing.length) return 0;

  const now = Date.now();
  const batch = writeBatch(db);
  const newIds = new Set(newArrivals.map((p) => p.id));
  const topIds = new Set(topSelling.map((p) => p.id));
  missing.forEach((p) => {
    const featured = newIds.has(p.id) ? 'new' : topIds.has(p.id) ? 'top' : '';
    const order = shopOrder.findIndex((s) => s.id === p.id);
    // createdAt keeps the original order inside "New Arrivals" / "Top Selling"
    const list = featured === 'new' ? newArrivals : topSelling;
    const pos = list.findIndex((s) => s.id === p.id);
    batch.set(doc(db, 'products', p.id), clean({
      ...p,
      stock: IMPORTED_STOCK,
      images: p.images.map(toAssetRef),
      colors: p.colors.map((c) => ({ ...c, images: (c.images ?? []).map(toAssetRef) })),
      featured,
      order: order < 0 ? 99 : order,
      createdAt: now - Math.max(pos, 0) * 1000,
    }));
  });
  await batch.commit();
  return missing.length;
}

export async function addProduct(p) {
  const id = `${slug(p.name) || 'product'}-${Math.random().toString(36).slice(2, 6)}`;
  await setDoc(doc(db, 'products', id), clean(p));
  return id;
}

export const updateProduct = (id, p) => updateDoc(doc(db, 'products', id), clean(p));

export const deleteProduct = (id) => deleteDoc(doc(db, 'products', id));
