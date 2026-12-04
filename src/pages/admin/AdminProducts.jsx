import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useProducts } from '../../context/ProductsContext';
import { formatBDT, TYPES } from '../../data/products';
import { firestoreMessage } from '../../lib/errors';
import { addProduct, deleteProduct, importBuiltInProducts, updateProduct } from '../../lib/productsDb';
import ProductForm from './ProductForm';

export default function AdminProducts() {
  const { products, isDemo, loadError } = useProducts();
  const [editing, setEditing] = useState(null); // null | 'new' | product
  const [busy, setBusy] = useState(''); // '' | 'import' | id of the product being deleted
  const [msg, setMsg] = useState(null); // { ok, text }

  const importProducts = async () => {
    setBusy('import'); setMsg(null);
    try {
      const added = await importBuiltInProducts();
      setMsg({ ok: true, text: added ? `Imported ${added} products. You can now edit or delete them.` : 'All products are already imported.' });
    } catch (err) {
      setMsg({ ok: false, text: firestoreMessage(err, 'Importing the products') });
    }
    setBusy('');
  };

  // Called by the form; errors are shown inside the form, so they are re-thrown
  const save = async (data) => {
    if (editing === 'new') {
      // the first product saved also imports the built-in ones, so nothing disappears from the shop
      if (isDemo) await importBuiltInProducts();
      const minOrder = Math.min(0, ...products.map((p) => p.order ?? 0));
      await addProduct({ ...data, order: minOrder - 1, createdAt: Date.now() });
      setMsg({ ok: true, text: `"${data.name.trim()}" was added. It is now in the shop.` });
    } else {
      await updateProduct(editing.id, { ...data, order: editing.order, createdAt: editing.createdAt });
      setMsg({ ok: true, text: `"${data.name.trim()}" was saved.` });
    }
    setEditing(null);
  };

  const remove = async (p) => {
    if (!window.confirm(`Delete "${p.name}"? It will be removed from the shop. This cannot be undone.`)) return;
    setBusy(p.id); setMsg(null);
    try {
      await deleteProduct(p.id);
      setMsg({ ok: true, text: `"${p.name}" was deleted.` });
    } catch (err) {
      setMsg({ ok: false, text: firestoreMessage(err, 'Deleting the product') });
    }
    setBusy('');
  };

  if (editing) {
    return <ProductForm product={editing === 'new' ? null : editing} onSave={save} onCancel={() => setEditing(null)} />;
  }

  return (
    <section>
      {loadError && <p className="auth__msg is-error" role="alert">{firestoreMessage(loadError, 'Loading products')}</p>}
      {isDemo && (
        <div className="adm__note" role="note">
          <p>
            <strong>Products are not imported yet.</strong> The shop is showing the {products.length} built-in products,
            which cannot be edited or deleted. Click “Import products” once to save them to Firestore.
          </p>
          <button className="btn btn--black adm__small" disabled={busy === 'import'} onClick={importProducts}>
            {busy === 'import' ? 'Importing…' : 'Import products'}
          </button>
        </div>
      )}
      <div className="adm__bar">
        <p className="acct__muted">{products.length} products{isDemo ? ' (built-in, not imported)' : ''}</p>
        <button className="btn btn--black adm__small" onClick={() => { setMsg(null); setEditing('new'); }}>+ Add product</button>
      </div>
      {msg && <p className={`auth__msg ${msg.ok ? 'is-ok' : 'is-error'}`} role="status">{msg.text}</p>}

      <ul className="aprods">
        {products.map((p) => (
          <li key={p.id} className="aprod">
            <img src={p.images[0]} alt="" />
            <div className="aprod__info">
              <Link to={`/product/${p.id}`} className="aprod__name">{p.name}</Link>
              <span>{TYPES.find((t) => t.id === p.type)?.label ?? p.type} · {p.style}{p.featured ? ` · ${p.featured === 'new' ? 'New Arrivals' : 'Top Selling'}` : ''}</span>
              <span className={p.stock === 0 ? 'aprod__out' : ''}>
                {p.stock == null ? 'Stock: not set' : p.stock === 0 ? 'Out of stock' : `Stock: ${p.stock}`}
              </span>
            </div>
            <strong className="aprod__price">{formatBDT(p.price)}{p.oldPrice ? <s>{formatBDT(p.oldPrice)}</s> : null}</strong>
            <div className="aprod__btns">
              <button className="btn btn--outline adm__small" disabled={isDemo} title={isDemo ? 'Import the products first' : undefined} onClick={() => { setMsg(null); setEditing(p); }}>Edit</button>
              <button className="btn btn--outline adm__small" disabled={isDemo || busy === p.id} title={isDemo ? 'Import the products first' : undefined} onClick={() => remove(p)}>
                {busy === p.id ? 'Deleting…' : 'Delete'}
              </button>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
