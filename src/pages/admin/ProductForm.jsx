import { useState } from 'react';
import { discountPct, DRESS_STYLES, FILTER_COLORS, SIZES, TYPES } from '../../data/products';
import { firestoreMessage } from '../../lib/errors';
import Pictures from './Pictures';

// A Firestore document can be at most 1 MB, and uploaded pictures are stored inside the product
const MAX_BYTES = 950 * 1024;
const HEX = /^#[0-9a-f]{6}$/i;

const EMPTY_PRODUCT = {
  name: '', type: 't-shirts', style: 'Casual', price: '', oldPrice: '', rating: 4.5, stock: '',
  description: '', images: [], colors: [{ name: 'Black', hex: '#1A1A1A', images: [] }], filterColors: ['Black'],
  sizes: ['Small', 'Medium', 'Large', 'X-Large'], featured: '',
};

const toggle = (list, value) => (list.includes(value) ? list.filter((v) => v !== value) : [...list, value]);

// Returns the first problem with the form, or '' if everything is fine
function validate(f) {
  const price = Number(f.price);
  const old = f.oldPrice === '' || f.oldPrice == null ? null : Number(f.oldPrice);
  const stock = Number(f.stock);
  const rating = Number(f.rating);
  const name = f.name.trim();
  if (name.length < 3) return 'Enter a product name (at least 3 characters).';
  if (name.length > 80) return 'The product name is too long (80 characters at most).';
  if (f.price === '' || !Number.isFinite(price) || price <= 0) return 'Enter a price greater than 0.';
  if (old !== null && (!Number.isFinite(old) || old <= price)) return 'The price before discount must be higher than the price (or leave it empty).';
  if (f.stock === '' || !Number.isInteger(stock) || stock < 0) return 'Enter the stock as a whole number (0 or more).';
  if (!Number.isFinite(rating) || rating < 0 || rating > 5) return 'Rating must be between 0 and 5.';
  if (!TYPES.some((t) => t.id === f.type)) return 'Choose a category.';
  if (!DRESS_STYLES.includes(f.style)) return 'Choose a style.';
  if (f.description.trim().length < 10) return 'Write a short description (at least 10 characters).';
  if (!f.images.length) return 'Add at least one picture.';
  if (!f.colors.length) return 'Add at least one colour.';
  if (f.colors.some((c) => !c.name.trim())) return 'Every colour needs a name.';
  if (f.colors.some((c) => !HEX.test(c.hex))) return 'Pick a valid swatch for every colour.';
  if (new Set(f.colors.map((c) => c.name.trim().toLowerCase())).size < f.colors.length) return 'Two colours have the same name.';
  if (!f.sizes.length) return 'Choose at least one size.';
  return '';
}

export default function ProductForm({ product, onSave, onCancel }) {
  const [f, setF] = useState(() => (product ? {
    ...EMPTY_PRODUCT,
    ...product,
    images: product.rawImages,
    colors: product.colors.map((c) => ({ name: c.name, hex: c.hex, images: c.rawImages ?? [] })),
    oldPrice: product.oldPrice ?? '',
    stock: product.stock ?? '',
  } : EMPTY_PRODUCT));
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  const set = (key) => (e) => setF((s) => ({ ...s, [key]: e.target.value }));

  const setColor = (i, patch) => setF((s) => ({ ...s, colors: s.colors.map((c, j) => (j === i ? { ...c, ...patch } : c)) }));

  const pct = Number(f.oldPrice) > Number(f.price) && Number(f.price) > 0
    ? discountPct({ price: Number(f.price), oldPrice: Number(f.oldPrice) }) : 0;

  const submit = async (e) => {
    e.preventDefault();
    const problem = validate(f);
    setError(problem);
    if (problem) return;
    const data = {
      ...f,
      name: f.name.trim(),
      price: Number(f.price),
      oldPrice: f.oldPrice === '' ? null : Number(f.oldPrice),
      stock: Number(f.stock),
      rating: Number(f.rating),
    };
    const kb = Math.round(new Blob([JSON.stringify(data)]).size / 1024);
    if (kb * 1024 > MAX_BYTES) {
      return setError(`This product is too big to save (${kb} KB, the limit is about ${Math.round(MAX_BYTES / 1024)} KB). Remove some uploaded pictures or use image links instead.`);
    }
    setBusy(true);
    try { await onSave(data); }
    catch (err) { setError(firestoreMessage(err, 'Saving the product')); setBusy(false); }
  };

  return (
    <form className="pform" onSubmit={submit} noValidate>
      <h3 className="pform__title">{product ? `Edit product: ${product.name}` : 'Add product'}</h3>

      <div className="pform__grid">
        <label className="field"><span>Name</span><input value={f.name} onChange={set('name')} maxLength={80} placeholder="e.g. Navy Polo" /></label>
        <label className="field"><span>Price (৳)</span><input type="number" min="1" inputMode="numeric" value={f.price} onChange={set('price')} /></label>
        <label className="field">
          <span>Price before discount (৳, optional){pct ? ` – ${pct}% off` : ''}</span>
          <input type="number" min="0" inputMode="numeric" value={f.oldPrice} onChange={set('oldPrice')} placeholder="Leave empty for no discount" />
        </label>
        <label className="field"><span>Stock (pieces)</span><input type="number" min="0" step="1" inputMode="numeric" value={f.stock} onChange={set('stock')} /></label>
        <label className="field"><span>Category</span>
          <select value={f.type} onChange={set('type')}>{TYPES.map((t) => <option key={t.id} value={t.id}>{t.label}</option>)}</select>
        </label>
        <label className="field"><span>Style</span>
          <select value={f.style} onChange={set('style')}>{DRESS_STYLES.map((s) => <option key={s}>{s}</option>)}</select>
        </label>
        <label className="field"><span>Rating (0–5)</span><input type="number" min="0" max="5" step="0.5" value={f.rating} onChange={set('rating')} /></label>
        <label className="field"><span>Show on homepage in</span>
          <select value={f.featured} onChange={set('featured')}>
            <option value="">Shop page only</option><option value="new">New Arrivals</option><option value="top">Top Selling</option>
          </select>
        </label>
      </div>

      <label className="field"><span>Description</span><textarea rows={3} value={f.description} onChange={set('description')} /></label>

      <div className="field">
        <span>Main pictures (up to 4) – these show the first colour</span>
        <Pictures images={f.images} onChange={(images) => setF((s) => ({ ...s, images }))} onError={setError} max={4} size={800} />
      </div>

      <div className="field">
        <span>Colours (up to 3 pictures each; a colour without pictures is shown to customers as “Not available”)</span>
        {f.colors.map((c, i) => (
          <div key={i} className="pform__colorbox">
            <div className="pform__color">
              <input type="color" value={HEX.test(c.hex) ? c.hex : '#888888'} onChange={(e) => setColor(i, { hex: e.target.value })} aria-label="Colour" />
              <input value={c.name} onChange={(e) => setColor(i, { name: e.target.value })} placeholder="Colour name" aria-label="Colour name" />
              {f.colors.length > 1 && <button type="button" className="pform__x" onClick={() => setF((s) => ({ ...s, colors: s.colors.filter((_, j) => j !== i) }))}>Remove</button>}
            </div>
            <Pictures images={c.images} onChange={(images) => setColor(i, { images })} onError={setError} max={3} size={600} small />
            <p className={`pform__hint ${!c.images.length && i > 0 ? 'is-warn' : ''}`}>
              {c.images.length ? 'Has its own pictures.'
                : i === 0 ? 'First colour: uses the main pictures above.'
                  : 'No pictures: customers will see this colour as “Not available”.'}
            </p>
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
        <button type="button" className="btn btn--outline adm__small" onClick={onCancel} disabled={busy}>Cancel</button>
        <button type="submit" className="btn btn--black adm__small" disabled={busy}>{busy ? 'Saving…' : 'Save product'}</button>
      </div>
    </form>
  );
}
