import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { collection, onSnapshot } from 'firebase/firestore';
import { db } from '../firebase';
import { alsoLike as demoAlso, newArrivals as demoNew, products as demoProducts, shopOrder as demoShop, topSelling as demoTop } from '../data/products';
import { PLACEHOLDER, resolveImage } from '../lib/images';

const ProductsContext = createContext(null);

// A product document from Firestore → the shape the pages already use
const normalize = (id, d) => {
  const images = (d.images ?? []).map(resolveImage).filter(Boolean);
  return {
    id,
    name: d.name ?? 'Untitled',
    type: d.type ?? 't-shirts',
    style: d.style ?? 'Casual',
    price: Number(d.price) || 0,
    oldPrice: d.oldPrice ? Number(d.oldPrice) : null,
    rating: Number(d.rating) || 4.5,
    stock: d.stock == null ? null : Number(d.stock) || 0, // null = not tracked
    images: images.length ? images : [PLACEHOLDER],
    rawImages: d.images ?? [], // as stored (the admin form edits these)
    colors: d.colors?.length
      ? d.colors.map((c) => ({
        name: c.name,
        hex: c.hex,
        images: (c.images ?? []).map(resolveImage).filter(Boolean),
        rawImages: c.images ?? [],
      }))
      : [{ name: 'Black', hex: '#1A1A1A', images: [], rawImages: [] }],
    filterColors: d.filterColors ?? [],
    sizes: d.sizes?.length ? d.sizes : ['Small', 'Medium', 'Large', 'X-Large'],
    description: d.description ?? '',
    featured: d.featured ?? '',
    order: d.order ?? 0,
    createdAt: d.createdAt ?? 0,
  };
};

// Products come from the Firestore "products" collection. Until the admin imports them
// (or if Firestore can't be reached) the built-in products from src/data/products.js are shown.
export function ProductsProvider({ children }) {
  const [remote, setRemote] = useState(null); // null = nothing in Firestore yet
  const [ready, setReady] = useState(false);
  const [loadError, setLoadError] = useState(null); // Firestore error, shown in the admin panel

  useEffect(() => {
    const unsub = onSnapshot(
      collection(db, 'products'),
      (snap) => {
        const list = snap.docs.map((d) => normalize(d.id, d.data()));
        setRemote(list.length ? list : null);
        setLoadError(null);
        setReady(true);
      },
      (err) => {
        console.warn('Could not read products from Firestore, showing the built-in products.', err.code);
        setLoadError(err);
        setReady(true);
      },
    );
    return unsub;
  }, []);

  const value = useMemo(() => {
    if (!remote) {
      return {
        ready, loadError, isDemo: true, products: demoProducts, shopOrder: demoShop,
        newArrivals: demoNew, topSelling: demoTop, alsoLike: demoAlso,
        getProduct: (id) => demoProducts.find((p) => p.id === id),
      };
    }
    const sorted = [...remote].sort((a, b) => a.order - b.order);
    const featured = (key) => sorted.filter((p) => p.featured === key).sort((a, b) => b.createdAt - a.createdAt).slice(0, 4);
    const others = sorted.filter((p) => !p.featured);
    return {
      ready, loadError, isDemo: false, products: sorted, shopOrder: sorted,
      newArrivals: featured('new'), topSelling: featured('top'),
      alsoLike: (others.length >= 4 ? others : sorted).slice(0, 4),
      getProduct: (id) => remote.find((p) => p.id === id),
    };
  }, [remote, ready, loadError]);

  return <ProductsContext.Provider value={value}>{children}</ProductsContext.Provider>;
}

export const useProducts = () => useContext(ProductsContext);
