import { useState } from 'react';
import { DRESS_STYLES, FILTER_COLORS, SIZES, TYPES } from '../../data/products';
import Pictures from './Pictures';

// A Firestore document can be at most 1 MB, and uploaded pictures are stored inside the product
const MAX_BYTES = 950 * 1024;

const EMPTY_PRODUCT = {
  name: '', type: 't-shirts', style: 'Casual', price: '', oldPrice: '', rating: 4.5,
  description: '', images: [], colors: [{ name: 'Black', hex: '#1A1A1A', images: [] }], filterColors: ['Black'],
  sizes: ['Small', 'Medium', 'Large', 'X-Large'], featured: '',
};

const toggle = (list, value) => (list.includes(value) ? list.filter((v) => v !== value) : [...list, value]);

export default function ProductForm({ product, onSave, onCancel }) {
  const [f, setF] = useState(() => (product ? {
    ...EMPTY_PRODUCT,
    ...product,
    images: product.rawImages,
    colors: product.colors.map((c) => ({ name: c.name, hex: c.hex, images: c.rawImages ?? [] })),
    oldPrice: product.oldPrice ?? '',
  } : EMPTY_PRODUCT));
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  const set = (key) => (e) => setF((s) => ({ ...s, [key]: e.target.value }));

  const setColor = (i, patch) => setF((s) => ({ ...s, colors: s.colors.map((c, j) => (j === i ? { ...c, ...patch } : c)) }));

  const submit = async (e) => {
    e.preventDefault();
    setError('');
    const price = Number(f.price); const old = f.oldPrice === '' ? null : Number(f.oldPrice);
    if (f.name.trim().length < 3) return setError('Enter the product name.');
    if (!(price > 0)) return setError('Enter a price greater than 0.');
    if (old !== null && old <= price) return setError('Old price must be higher than the price (or leave it empty).');
    if (!f.images.length) return setError('Add at least one picture.');
    if (f.colors.some((c) => !c.name.trim())) return setError('Every colour needs a name.');
    if (new Set(f.colors.map((c) => c.name.trim().toLowerCase())).size < f.colors.length) return setError('Two colours have the same name.');
    if (!f.sizes.length) return setError('Choose at least one size.');
    const data = { ...f, price, oldPrice: old, rating: Math.min(5, Math.max(0, Number(f.rating) || 4.5)) };
    const kb = Math.round(new Blob([JSON.stringify(data)]).size / 1024);
    if (kb * 1024 > MAX_BYTES) {
      return setError(`This product is too big to save (${kb} KB, the limit is about ${Math.round(MAX_BYTES / 1024)} KB). Remove some uploaded pictures or use image links instead.`);
    }
    setBusy(true);
    try { await onSave(data); }
    catch { setError('Could not save the product. Check your internet and the Firestore rules.'); setBusy(false); }
  };

  return (
    <form className="pform" onSubmit={submit} noValidate>
      <h3 className="pform__title">{product ? 'Edit product' : 'Add product'}</h3>

      <div className="pform__grid">
        <label className="field"><span>Name</span><input value={f.name} onChange={set('name')} placeholder="e.g. Navy Polo" /></label>
        <label className="field"><span>Price (৳)</span><input type="number" min="0" value={f.price} onChange={set('price')} /></label>
        <label className="field"><span>Old price (৳, optional)</span><input type="number" min="0" value={f.oldPrice} onChange={set('oldPrice')} placeholder="for a discount" /></label>
        <label className="field"><span>Rating (0–5)</span><input type="number" min="0" max="5" step="0.5" value={f.rating} onChange={set('rating')} /></label>
        <label className="field"><span>Type</span>
          <select value={f.type} onChange={set('type')}>{TYPES.map((t) => <option key={t.id} value={t.id}>{t.label}</option>)}</select>
        </label>
        <label className="field"><span>Style</span>
          <select value={f.style} onChange={set('style')}>{DRESS_STYLES.map((s) => <option key={s}>{s}</option>)}</select>
        </label>
        <label className="field"><span>Show on homepage in</span>
          <select value={f.featured} onChange={set('featured')}>
            <option value="">Shop page only</option><option value="new">New Arrivals</option><option value="top">Top Selling</option>
          </select>
        </label>
      </div>

      <label className="field"><span>Description</span><textarea rows={3} value={f.description} onChange={set('description')} /></label>

      <div className="field">
        <span>Pictures (up to 4)</span>
        <Pictures images={f.images} onChange={(images) => setF((s) => ({ ...s, images }))} onError={setError} max={4} size={800} />
      </div>

      <div className="field">
        <span>Colours (each colour can have up to 2 pictures; without them the main pictures are shown)</span>
        {f.colors.map((c, i) => (
          <div key={i} className="pform__colorbox">
            <div className="pform__color">
              <input type="color" value={c.hex} onChange={(e) => setColor(i, { hex: e.target.value })} aria-label="Colour" />
              <input value={c.name} onChange={(e) => setColor(i, { name: e.target.value })} placeholder="Colour name" />
              {f.colors.length > 1 && <button type="button" className="pform__x" onClick={() => setF((s) => ({ ...s, colors: s.colors.filter((_, j) => j !== i) }))}>Remove</button>}
            </div>
            <Pictures images={c.images} onChange={(images) => setColor(i, { images })} onError={setError} max={2} size={600} small />
          </div>
        ))}
        {f.colors.length < 5 && (
          <button type="button" className="pform__add" onClick={() => setF((s) => ({ ...s, colors: [...s.colors, { name: '', hex: '#888888', images: [] }] }))}>+ Add colour</button>
        )}
      </div>

      <div className="field">
        <span>Shop filter colours (so the product shows up when customers filter by colour)</span>
        <div className="pform__chips">
          {FILTER_COLORS.map((c) => (
            <button key={c.name} type="button" className={`chip ${f.filterColors.includes(c.name) ? 'is-on' : ''}`}
              onClick={() => setF((s) => ({ ...s, filterColors: toggle(s.filterColors, c.name) }))}>
              <i style={{ background: c.hex }} />{c.name}
            </button>
          ))}
        </div>
      </div>

      <div className="field">
        <span>Sizes</span>
        <div className="pform__chips">
          {SIZES.map((s) => (
            <button key={s} type="button" className={`chip ${f.sizes.includes(s) ? 'is-on' : ''}`}
              onClick={() => setF((x) => ({ ...x, sizes: SIZES.filter((z) => toggle(x.sizes, s).includes(z)) }))}>{s}</button>
          ))}
        </div>
      </div>

      {error && <p className="auth__msg is-error" role="alert">{error}</p>}
      <div className="pform__actions">
        <button type="button" className="btn btn--outline adm__small" onClick={onCancel}>Cancel</button>
        <button type="submit" className="btn btn--black adm__small" disabled={busy}>{busy ? 'Saving…' : 'Save product'}</button>
      </div>
    </form>
  );
}
