import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Breadcrumb from '../components/Breadcrumb';
import { useAuth } from '../context/AuthContext';
import { useProducts } from '../context/ProductsContext';
import { colorImages, formatBDT, showNoImage } from '../data/products';
import { firestoreMessage } from '../lib/errors';
import { formatDate, orderNumber, statusClass, watchMyOrders } from '../lib/orders';
import './Account.css';

export default function Account() {
  const { user, displayName, isAdmin, logout } = useAuth();
  const { getProduct } = useProducts();
  const navigate = useNavigate();
  const [orders, setOrders] = useState(null); // null = loading
  const [error, setError] = useState('');

  // Live: when the shop changes an order's status it updates here without a reload
  useEffect(() => watchMyOrders(
    user.uid,
    (list) => { setOrders(list); setError(''); },
    (err) => setError(firestoreMessage(err, 'Loading your orders')),
  ), [user.uid]);

  const spent = (orders ?? []).filter((o) => o.status !== 'Cancelled').reduce((s, o) => s + (Number(o.total) || 0), 0);

  return (
    <main>
      <Breadcrumb items={[{ label: 'Home', to: '/' }, { label: 'My Account' }]} />
      <div className="container">
        <div className="acct__head">
          <div>
            <h1 className="cart__title display acct__title">Hello, {displayName}</h1>
            <p className="acct__email">{user.email}</p>
          </div>
          <div className="acct__actions">
            {isAdmin && <Link to="/admin" className="btn btn--black acct__btn">Admin Panel</Link>}
            <button className="btn btn--outline acct__btn" onClick={async () => { await logout(); navigate('/'); }}>Log Out</button>
          </div>
        </div>

        <div className="acct__stats">
          <div className="stat-card"><span>Orders</span><strong>{orders ? orders.length : '–'}</strong></div>
          <div className="stat-card"><span>Total spent</span><strong>{orders ? formatBDT(spent) : '–'}</strong></div>
        </div>

        <h2 className="acct__h">My orders</h2>
        {error && <p className="auth__msg is-error">{error}</p>}
        {!error && orders === null && <p className="acct__muted">Loading your orders…</p>}
        {orders?.length === 0 && (
          <div className="cart__empty">
            <h2>No orders yet</h2>
            <p>When you place an order it will show up here.</p>
            <Link to="/shop" className="btn btn--black">Start Shopping</Link>
          </div>
        )}

        <ul className="orders">
          {orders?.map((o) => (
            <li key={o.id} className="order">
              <div className="order__top">
                <div>
                  <strong className="order__no">{orderNumber(o.id)}</strong>
                  <span className="order__date">{formatDate(o.createdAt)}</span>
                </div>
                <span className={`badge-status ${statusClass(o.status)}`}>{o.status}</span>
              </div>
              <ul className="order__items">
                {(o.items ?? []).map((it, i) => {
                  const p = getProduct(it.id);
                  return (
                    <li key={i} className="order__item">
                      {p && <img src={colorImages(p, it.color)[0]} alt="" onError={showNoImage} />}
                      <span className="order__iname">{it.name}<small>{it.size} · {it.color} · ×{it.qty}</small></span>
                      <span>{formatBDT(it.price * it.qty)}</span>
                    </li>
                  );
                })}
              </ul>
              <div className="order__bottom">
                <span>Deliver to {o.customer?.district} · {o.payment}</span>
                <strong>Total {formatBDT(o.total)}</strong>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </main>
  );
}
