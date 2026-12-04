import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useProducts } from '../../context/ProductsContext';
import { formatBDT, TYPES } from '../../data/products';
import { deleteProduct, saveProduct, seedDemoProducts } from '../../lib/productsDb';
import ProductForm from './ProductForm';

export default function AdminProducts() {
  const { products, isDemo } = useProducts();
  const [editing, setEditing] = useState(null); // null | 'new' | product
  const [confirmId, setConfirmId] = useState(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');

  const run = async (fn) => {
    setBusy(true); setError('');
    try { await fn(); } catch { setError('That did not work. Check your internet and the Firestore rules, then try again.'); }
    setBusy(false);
  };

  const save = async (data) => {
    // the very first change copies the demo products to Firestore, so nothing disappears
    if (isDemo) await seedDemoProducts();
    const minOrder = Math.min(0, ...products.map((p) => p.order ?? 0));
    await saveProduct(
      editing === 'new' ? { ...data, order: minOrder - 1, createdAt: Date.now() } : { ...data, order: editing.order, createdAt: editing.createdAt },
      editing === 'new' ? undefined : editing.id,
    );
    setEditing(null);
  };

  if (editing) {
    return <ProductForm product={editing === 'new' ? null : editing} onSave={save} onCancel={() => setEditing(null)} />;
  }

  return (
    <section>
      {isDemo && (
        <div className="adm__note">
          <p>The shop is showing the built-in demo products. Import them to your database to edit or delete them.</p>
          <button className="btn btn--black adm__small" disabled={busy} onClick={() => run(seedDemoProducts)}>
            {busy ? 'Importing…' : 'Import demo products'}
          </button>
        </div>
      )}
      <div className="adm__bar">
        <p className="acct__muted">{products.length} products</p>
        <button className="btn btn--black adm__small" onClick={() => setEditing('new')}>+ Add product</button>
      </div>
      {error && <p className="auth__msg is-error">{error}</p>}

      <ul className="aprods">
        {products.map((p) => (
          <li key={p.id} className="aprod">
            <img src={p.images[0]} alt="" />
            <div className="aprod__info">
              <Link to={`/product/${p.id}`} className="aprod__name">{p.name}</Link>
              <span>{TYPES.find((t) => t.id === p.type)?.label} · {p.style}{p.featured ? ` · ${p.featured === 'new' ? 'New Arrivals' : 'Top Selling'}` : ''}</span>
            </div>
            <strong className="aprod__price">{formatBDT(p.price)}{p.oldPrice ? <s>{formatBDT(p.oldPrice)}</s> : null}</strong>
            <div className="aprod__btns">
              <button className="btn btn--outline adm__small" disabled={isDemo} onClick={() => setEditing(p)}>Edit</button>
              {confirmId === p.id ? (
                <button className="btn adm__small adm__danger" disabled={busy} onClick={() => run(async () => { await deleteProduct(p.id); setConfirmId(null); })}>Confirm delete</button>
              ) : (
                <button className="btn btn--outline adm__small" disabled={isDemo} onClick={() => setConfirmId(p.id)}>Delete</button>
              )}
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
