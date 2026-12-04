import { useState } from 'react';
import { Link, Navigate, useLocation } from 'react-router-dom';
import { addDoc, collection } from 'firebase/firestore';
import Breadcrumb from '../components/Breadcrumb';
import { db } from '../firebase';
import { useAuth } from '../context/AuthContext';
import { PROMOS, useCart } from '../context/CartContext';
import { useProducts } from '../context/ProductsContext';
import { DISTRICTS } from '../data/districts';
import { formatBDT } from '../data/products';
import { orderNumber } from '../lib/orders';
import './Cart.css';
import './Auth.css';
import './Checkout.css';

const PHONE = /^(\+?88)?01[3-9]\d{8}$/;
// Outside the component because the linter flags Date.now() inside it, even in a submit handler
const now = () => Date.now();

// Wait until we know who is logged in (to pre-fill the form) and the products have loaded.
// Without the second check, a refresh sees an empty cart and jumps back to /cart.
export default function Checkout() {
  const { user, loading } = useAuth();
  const { ready } = useProducts();
  if (loading || !ready) return <main className="container" style={{ padding: '80px 0', textAlign: 'center' }}>Loading…</main>;
  return <CheckoutForm key={user?.uid ?? 'guest'} />;
}

function CheckoutForm() {
  const cart = useCart();
  const { user, displayName } = useAuth();
  const location = useLocation();

  // the promo code applied on the cart page is passed along
  const promo = PROMOS[location.state?.promo] ? location.state.promo : null;
  const promoOff = promo ? Math.round((cart.subtotal - cart.discount) * PROMOS[promo]) : 0;
  const total = cart.total - promoOff;

  const [form, setForm] = useState({
    name: displayName ?? '', phone: '', email: user?.email ?? '', district: '', address: '', note: '',
  });
  const [errors, setErrors] = useState({});
  const [busy, setBusy] = useState(false);
  const [submitError, setSubmitError] = useState('');
  const [placed, setPlaced] = useState(null); // { id, total } after a successful order

  const set = (key) => (e) => setForm((f) => ({ ...f, [key]: e.target.value }));

  if (placed) {
    return (
      <main>
        <div className="container">
          <div className="cart__empty is-done">
            <h2>Order placed. Thank you!</h2>
            <p>
              Your order number is <strong>{orderNumber(placed.id)}</strong>.
              We will call you to confirm it. Please keep {formatBDT(placed.total)} ready for Cash on Delivery.
            </p>
            <div className="done__actions">
              {user && <Link to="/account" className="btn btn--outline">View my orders</Link>}
              <Link to="/shop" className="btn btn--black">Continue Shopping</Link>
            </div>
            {!user && <p className="done__hint"><Link to="/signup">Create an account</Link> to track your orders next time.</p>}
          </div>
        </div>
      </main>
    );
  }

  if (!cart.items.length) return <Navigate to="/cart" replace />;

  const validate = () => {
    const e = {};
    if (form.name.trim().length < 2) e.name = 'Please enter your full name';
    if (!PHONE.test(form.phone.replace(/[\s-]/g, ''))) e.phone = 'Enter a valid mobile number, like 01712345678';
    if (form.email && !/^\S+@\S+\.\S+$/.test(form.email)) e.email = 'Enter a valid email or leave it empty';
    if (!form.district) e.district = 'Please choose your district';
    if (form.address.trim().length < 8) e.address = 'Please enter your full address';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const placeOrder = async (e) => {
    e.preventDefault();
    setSubmitError('');
    if (!validate()) return;
    setBusy(true);
    try {
      const order = {
        userId: user?.uid ?? null,
        customer: {
          name: form.name.trim(), phone: form.phone.replace(/[\s-]/g, ''), email: form.email.trim(),
          district: form.district, address: form.address.trim(), note: form.note.trim(),
        },
        items: cart.items.map((l) => ({
          id: l.id, name: l.product.name, size: l.size, color: l.color, qty: l.qty, price: l.product.price,
        })),
        subtotal: cart.subtotal, discount: cart.discount, promo, promoOff,
        delivery: cart.delivery, total,
        payment: 'Cash on Delivery', status: 'Pending', createdAt: now(),
      };
      const ref = await addDoc(collection(db, 'orders'), order);
      cart.clear();
      setPlaced({ id: ref.id, total });
    } catch (err) {
      console.error(err);
      setSubmitError('Could not place your order. Please check your internet connection and try again.');
      setBusy(false);
    }
  };

  const field = (key, label, props = {}, Tag = 'input') => (
    <label className={`field ${errors[key] ? 'has-error' : ''}`}>
      <span>{label}</span>
      <Tag value={form[key]} onChange={set(key)} {...props} />
      {errors[key] && <span className="field__error">{errors[key]}</span>}
    </label>
  );

  return (
    <main>
      <Breadcrumb items={[{ label: 'Home', to: '/' }, { label: 'Cart', to: '/cart' }, { label: 'Checkout' }]} />
      <div className="container">
        <h1 className="cart__title display">Checkout</h1>

        <form className="checkout" onSubmit={placeOrder} noValidate>
          <section className="checkout__form">
            <h2 className="checkout__h">Delivery details</h2>
            {!user && (
              <p className="checkout__hint">
                Have an account? <Link to="/login" state={{ from: '/checkout' }}>Log in</Link> to track this order.
              </p>
            )}
            <div className="checkout__grid">
              {field('name', 'Full name', { autoComplete: 'name', placeholder: 'Your full name' })}
              {field('phone', 'Mobile number', { type: 'tel', autoComplete: 'tel', placeholder: '01XXXXXXXXX' })}
              {field('email', 'Email (optional)', { type: 'email', autoComplete: 'email', placeholder: 'Your email address' })}
              <label className={`field ${errors.district ? 'has-error' : ''}`}>
                <span>District</span>
                <select value={form.district} onChange={set('district')}>
                  <option value="">Select district</option>
                  {DISTRICTS.map((d) => <option key={d} value={d}>{d}</option>)}
                </select>
                {errors.district && <span className="field__error">{errors.district}</span>}
              </label>
            </div>
            {field('address', 'Full address', { autoComplete: 'street-address', placeholder: 'House, road, area', rows: 3 }, 'textarea')}
            {field('note', 'Order note (optional)', { placeholder: 'Anything we should know?', rows: 2 }, 'textarea')}

            <h2 className="checkout__h">Payment</h2>
            <label className="pay is-selected">
              <input type="radio" name="pay" checked readOnly />
              <span><strong>Cash on Delivery</strong><small>Pay when your order arrives</small></span>
            </label>
          </section>

          <aside className="summary checkout__summary">
            <h2 className="summary__title">Order Summary</h2>
            <ul className="osum">
              {cart.items.map((l) => (
                <li key={l.key} className="osum__row">
                  <span className="osum__name">{l.product.name} <small>{l.size} · {l.color} · ×{l.qty}</small></span>
                  <strong>{formatBDT(l.product.price * l.qty)}</strong>
                </li>
              ))}
            </ul>
            <hr className="divider" />
            <dl className="summary__rows">
              <div className="summary__row"><dt>Subtotal</dt><dd>{formatBDT(cart.subtotal)}</dd></div>
              <div className="summary__row"><dt>Discount</dt><dd className="is-red">-{formatBDT(cart.discount)}</dd></div>
              {promo && <div className="summary__row"><dt>Promo ({promo})</dt><dd className="is-red">-{formatBDT(promoOff)}</dd></div>}
              <div className="summary__row"><dt>Delivery Fee</dt><dd>{formatBDT(cart.delivery)}</dd></div>
              <hr className="divider" />
              <div className="summary__row summary__row--total"><dt>Total</dt><dd>{formatBDT(total)}</dd></div>
            </dl>
            {submitError && <p className="auth__msg is-error" role="alert">{submitError}</p>}
            <button className="btn btn--black summary__checkout" type="submit" disabled={busy}>
              {busy ? 'Placing order…' : 'Place Order'}
            </button>
            <Link to="/cart" className="checkout__back">← Back to cart</Link>
          </aside>
        </form>
      </div>
    </main>
  );
}
