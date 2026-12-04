import { deleteDoc, doc, setDoc, writeBatch } from 'firebase/firestore';
import { db } from '../firebase';
import { newArrivals, products as demo, shopOrder, topSelling } from '../data/products';
import { toAssetRef } from './images';

const clean = (p) => ({
  name: String(p.name).trim(),
  type: p.type,
  style: p.style,
  price: Number(p.price),
  oldPrice: p.oldPrice ? Number(p.oldPrice) : null,
  rating: Number(p.rating) || 4.5,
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

// Copies the built-in demo products into Firestore so the admin can edit or delete them
export async function seedDemoProducts() {
  const now = Date.now();
  const batch = writeBatch(db);
  const newIds = new Set(newArrivals.map((p) => p.id));
  const topIds = new Set(topSelling.map((p) => p.id));
  demo.forEach((p) => {
    const featured = newIds.has(p.id) ? 'new' : topIds.has(p.id) ? 'top' : '';
    const order = shopOrder.findIndex((s) => s.id === p.id);
    // createdAt keeps the original order inside "New Arrivals" / "Top Selling"
    const list = featured === 'new' ? newArrivals : topSelling;
    const pos = list.findIndex((s) => s.id === p.id);
    batch.set(doc(db, 'products', p.id), clean({
      ...p,
      images: p.images.map(toAssetRef),
      colors: p.colors.map((c) => ({ ...c, images: (c.images ?? []).map(toAssetRef) })),
      featured,
      order: order < 0 ? 99 : order,
      createdAt: now - Math.max(pos, 0) * 1000,
    }));
  });
  await batch.commit();
}

export async function saveProduct(p, existingId) {
  const id = existingId ?? `${slug(p.name)}-${Math.random().toString(36).slice(2, 6)}`;
  await setDoc(doc(db, 'products', id), clean(p));
  return id;
}

export const deleteProduct = (id) => deleteDoc(doc(db, 'products', id));
