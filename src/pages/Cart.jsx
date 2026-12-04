import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Breadcrumb from '../components/Breadcrumb';
import { useCart, DISCOUNT_RATE, PROMOS } from '../context/CartContext';
import { colorImages, formatBDT, showNoImage } from '../data/products';
import trash from '../assets/icons/trash.svg';
import minus from '../assets/icons/minus-sm.svg';
import plus from '../assets/icons/plus-sm.svg';
import tag from '../assets/icons/tag.svg';
import arrow from '../assets/icons/arrow-right-bold.svg';
import './Cart.css';

function CartLine({ line }) {
  const { setQty, remove } = useCart();
  const { product, size, color, qty, key } = line;
  return (
    <li className="cline">
      <Link to={`/product/${product.id}`} className="cline__img">
        <img src={colorImages(product, color)[0]} alt={`${product.name}, ${color}`} onError={showNoImage} />
      </Link>
      <div className="cline__body">
        <div className="cline__info">
          <Link to={`/product/${product.id}`} className="cline__name">{product.name}</Link>
          <p className="cline__meta">Size: <span>{size}</span></p>
          <p className="cline__meta">Color: <span>{color}</span></p>
        </div>
        <button className="cline__remove" aria-label={`Remove ${product.name}`} onClick={() => remove(key)}>
          <img src={trash} alt="" />
        </button>
        <p className="cline__price">{formatBDT(product.price * qty)}</p>
        <div className="cqty">
          <button aria-label="Decrease quantity" disabled={qty <= 1} onClick={() => setQty(key, qty - 1)}><img src={minus} alt="" /></button>
          <span>{qty}</span>
          <button aria-label="Increase quantity" disabled={qty >= 99} onClick={() => setQty(key, qty + 1)}><img src={plus} alt="" /></button>
        </div>
      </div>
    </li>
  );
}

export default function Cart() {
  const cart = useCart();
  const navigate = useNavigate();
  const [code, setCode] = useState('');
  const [promo, setPromo] = useState(null);
  const [promoMsg, setPromoMsg] = useState('');

  const promoOff = promo ? Math.round((cart.subtotal - cart.discount) * PROMOS[promo]) : 0;
  const total = cart.total - promoOff;

  const applyPromo = (e) => {
    e.preventDefault();
    const c = code.trim().toUpperCase();
    if (PROMOS[c]) { setPromo(c); setPromoMsg(`${c} applied: extra ${PROMOS[c] * 100}% off`); }
    else { setPromo(null); setPromoMsg(c ? 'That promo code is not valid' : ''); }
  };

  return (
    <main>
      <Breadcrumb items={[{ label: 'Home', to: '/' }, { label: 'Cart' }]} />
      <div className="container">
        <h1 className="cart__title display">Your cart</h1>

        {cart.items.length === 0 ? (
          <div className="cart__empty">
            <h2>Your cart is empty</h2>
            <p>Browse our shirts and t-shirts and add something you like.</p>
            <Link to="/shop" className="btn btn--black">Continue Shopping</Link>
          </div>
        ) : (
          <div className="cart">
            <ul className="cart__items">
              {cart.items.map((l) => <CartLine key={l.key} line={l} />)}
            </ul>

            <aside className="summary">
              <h2 className="summary__title">Order Summary</h2>
              <dl className="summary__rows">
                <div className="summary__row"><dt>Subtotal</dt><dd>{formatBDT(cart.subtotal)}</dd></div>
                <div className="summary__row"><dt>Discount (-{DISCOUNT_RATE * 100}%)</dt><dd className="is-red">-{formatBDT(cart.discount)}</dd></div>
                {promo && <div className="summary__row"><dt>Promo ({promo})</dt><dd className="is-red">-{formatBDT(promoOff)}</dd></div>}
                <div className="summary__row"><dt>Delivery Fee</dt><dd>{formatBDT(cart.delivery)}</dd></div>
                <hr className="divider" />
                <div className="summary__row summary__row--total"><dt>Total</dt><dd>{formatBDT(total)}</dd></div>
              </dl>
              <form className="promo" onSubmit={applyPromo}>
                <label className="promo__input">
                  <img src={tag} alt="" />
                  <input placeholder="Add promo code" value={code} onChange={(e) => setCode(e.target.value)} aria-label="Promo code" />
                </label>
                <button className="btn btn--black promo__btn" type="submit">Apply</button>
              </form>
              {promoMsg && <p className={`promo__msg ${promo ? 'is-ok' : ''}`}>{promoMsg}</p>}
              <button className="btn btn--black summary__checkout" type="button" onClick={() => navigate('/checkout', { state: { promo } })}>
                Go to Checkout <img src={arrow} alt="" />
              </button>
            </aside>
          </div>
        )}
      </div>
    </main>
  );
}
