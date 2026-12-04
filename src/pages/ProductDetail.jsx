import { useEffect, useMemo, useState } from 'react';
import { Link, Navigate, useParams } from 'react-router-dom';
import Breadcrumb from '../components/Breadcrumb';
import CheckMark from '../components/CheckMark';
import Rating from '../components/Rating';
import Price from '../components/Price';
import QtyControl from '../components/QtyControl';
import ProductSection from '../components/ProductSection';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import { colorImages, findColor, firstAvailableColor, isColorAvailable, showNoImage, TYPES } from '../data/products';
import { useProducts } from '../context/ProductsContext';
import { faqs } from '../data/reviews';
import chevron from '../assets/icons/chevron-down.svg';
import Reviews from './product/Reviews';
import SizeGuide from './product/SizeGuide';
import './ProductDetail.css';

const isLight = (hex) => {
  const n = parseInt(hex.slice(1), 16);
  return ((n >> 16) * 299 + ((n >> 8) & 255) * 587 + (n & 255) * 114) / 1000 > 180;
};

// Products with a single photo get two zoomed "detail" views so the gallery still has 3 thumbnails
function useViews(images) {
  return useMemo(() => {
    if (images.length > 1) return images.map((src) => ({ src, zoom: 1, pos: '50% 50%' }));
    const src = images[0];
    return [
      { src, zoom: 1, pos: '50% 50%' },
      { src, zoom: 1.9, pos: '50% 38%' },
      { src, zoom: 2.6, pos: '30% 70%' },
    ];
  }, [images]);
}

function Gallery({ images, name }) {
  const views = useViews(images);
  const [active, setActive] = useState(0);
  const v = views[active] ?? views[0];
  return (
    <div className="gallery">
      <div className="gallery__thumbs">
        {views.map((view, i) => (
          <button
            key={i}
            className={`gallery__thumb ${i === active ? 'is-active' : ''}`}
            onClick={() => setActive(i)}
            aria-label={`View image ${i + 1}`}
          >
            <img src={view.src} alt="" onError={showNoImage} style={{ transform: `scale(${view.zoom})`, transformOrigin: view.pos }} />
          </button>
        ))}
      </div>
      <div className="gallery__main">
        <img src={v.src} alt={name} onError={showNoImage} style={{ transform: `scale(${v.zoom})`, transformOrigin: v.pos }} />
      </div>
    </div>
  );
}

function Toast({ show, children }) {
  return <div className={`toast ${show ? 'is-show' : ''}`} role="status">{children}</div>;
}

function ProductInfo({ product, color, onColorChange }) {
  const { add } = useCart();
  const { isAdmin } = useAuth();
  const [size, setSize] = useState(product.sizes.includes('Large') ? 'Large' : product.sizes[0]);
  const [qty, setQty] = useState(1);
  const [toast, setToast] = useState(false);
  const [guide, setGuide] = useState(false);

  useEffect(() => {
    if (!toast) return undefined;
    const t = setTimeout(() => setToast(false), 2600);
    return () => clearTimeout(t);
  }, [toast]);

  const onAdd = () => {
    add(product.id, size, color, qty);
    setToast(true);
    setQty(1);
  };

  return (
    <div className="pinfo">
      <h1 className="pinfo__title display">{product.name}</h1>
      <Rating rating={product.rating} variant="pdp" />
      <Price product={product} variant="pdp" />
      <p className="pinfo__desc trim">{product.description}</p>

      <hr className="divider" />
      <div className="pinfo__block">
        <p className="pinfo__label trim">Select Colors: <span className="pinfo__value">{color}</span></p>
        <div className="swatches" role="radiogroup" aria-label="Color">
          {product.colors.map((c) => {
            // a colour without its own photo can't be chosen
            const available = isColorAvailable(product, c.name);
            return (
              <button
                key={c.name}
                role="radio"
                aria-checked={color === c.name}
                aria-disabled={!available}
                disabled={!available}
                aria-label={available ? c.name : `${c.name}, not available`}
                title={available ? c.name : 'Not available'}
                className={`swatch ${available ? '' : 'swatch--na'}`}
                style={{ background: c.hex }}
                onClick={() => available && onColorChange(c.name)}
              >
                {color === c.name && <CheckMark light={isLight(c.hex)} />}
              </button>
            );
          })}
        </div>
      </div>

      <hr className="divider" />
      <div className="pinfo__block">
        <div className="pinfo__labelrow">
          <p className="pinfo__label trim">Choose Size</p>
          <button type="button" className="pinfo__guide trim" onClick={() => setGuide(true)}>Size Guide</button>
        </div>
        {guide && <SizeGuide type={product.type} sizes={product.sizes} selected={size} onClose={() => setGuide(false)} />}
        <div className="chips" role="radiogroup" aria-label="Size">
          {product.sizes.map((s) => (
            <button key={s} role="radio" aria-checked={size === s} className={`chip ${size === s ? 'is-active' : ''}`} onClick={() => setSize(s)}>
              {s}
            </button>
          ))}
        </div>
      </div>

      <hr className="divider" />
      {isAdmin ? (
        // admins can preview products but not buy them
        <p className="pinfo__adminnote">Admins can't place orders. Use a customer account.</p>
      ) : (
        <div className="pinfo__actions">
          <QtyControl value={qty} onChange={setQty} />
          {product.stock === 0
            ? <button className="btn btn--black pinfo__add" disabled>Out of Stock</button>
            : <button className="btn btn--black pinfo__add" onClick={onAdd}>Add to Cart</button>}
        </div>
      )}

      <Toast show={toast}>
        Added to cart · <Link to="/cart">View Cart</Link>
      </Toast>
    </div>
  );
}

function Details({ product }) {
  const type = TYPES.find((t) => t.id === product.type)?.label;
  return (
    <div className="pdetails">
      <p>{product.description}</p>
      <ul>
        <li><strong>Category:</strong> {type} · {product.style}</li>
        <li><strong>Fabric:</strong> 100% Bangladeshi cotton, pre-shrunk</li>
        <li><strong>Fit:</strong> Regular fit, true to size</li>
        <li><strong>Made in:</strong> Bangladesh, with local artisans</li>
        <li><strong>Available colours:</strong> {product.colors.filter((c) => isColorAvailable(product, c.name)).map((c) => c.name).join(', ')}</li>
      </ul>
    </div>
  );
}

function Faqs() {
  const [open, setOpen] = useState(0);
  return (
    <div className="faqs">
      {faqs.map((f, i) => (
        <div key={f.q} className={`faq ${open === i ? 'is-open' : ''}`}>
          <button className="faq__q" onClick={() => setOpen(open === i ? -1 : i)} aria-expanded={open === i}>
            {f.q}
            <img src={chevron} alt="" />
          </button>
          {open === i && <p className="faq__a">{f.a}</p>}
        </div>
      ))}
    </div>
  );
}

const TABS = [
  { id: 'details', label: 'Product Details' },
  { id: 'reviews', label: 'Rating & Reviews' },
  { id: 'faqs', label: 'FAQs' },
];

export default function ProductDetail() {
  const { id } = useParams();
  // keyed by id so every product starts fresh (selected image, tab, colour, size)
  return <ProductPage key={id} id={id} />;
}

function ProductPage({ id }) {
  const { ready, getProduct, products, alsoLike } = useProducts();
  const product = getProduct(id);
  const [tab, setTab] = useState('reviews');
  const [colorName, setColorName] = useState(null); // null = the first colour that has a photo

  // unknown id: wait for the product list to load, then go back to the shop
  if (!product) {
    return ready ? <Navigate to="/shop" replace /> : <main className="container" style={{ padding: '80px 0', textAlign: 'center' }}>Loading…</main>;
  }

  const picked = colorName && findColor(product, colorName);
  const color = picked && isColorAvailable(product, picked.name) ? picked : firstAvailableColor(product);
  const typeLabel = TYPES.find((t) => t.id === product.type)?.label ?? 'Shop';
  const related = alsoLike.some((p) => p.id === product.id)
    ? products.filter((p) => p.id !== product.id && p.type === product.type).slice(0, 4)
    : alsoLike;

  return (
    <main>
      <Breadcrumb items={[
        { label: 'Home', to: '/' },
        { label: 'Shop', to: '/shop' },
        { label: 'Men', to: '/shop' },
        { label: typeLabel },
      ]} />

      <section className="container pdp" key={product.id}>
        {/* keyed by colour so the gallery goes back to the first photo when the colour changes */}
        <Gallery key={color.name} images={colorImages(product, color.name)} name={`${product.name}, ${color.name}`} />
        <ProductInfo product={product} color={color.name} onColorChange={setColorName} />
      </section>

      <section className="container ptabs">
        <div className="ptabs__list" role="tablist">
          {TABS.map((t) => (
            <button
              key={t.id}
              role="tab"
              aria-selected={tab === t.id}
              className={`ptabs__tab ${tab === t.id ? 'is-active' : ''}`}
              onClick={() => setTab(t.id)}
            >
              <span className="trim">{t.label}</span>
            </button>
          ))}
        </div>
        <div role="tabpanel">
          {tab === 'reviews' && <Reviews key={product.id} />}
          {tab === 'details' && <Details product={product} />}
          {tab === 'faqs' && <Faqs />}
        </div>
      </section>

      <div className="pdp__also">
        <ProductSection title="You might also like" products={related} showButton={false} />
      </div>
    </main>
  );
}
