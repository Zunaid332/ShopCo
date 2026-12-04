import { useCallback, useEffect, useState } from 'react';
import { doc, updateDoc } from 'firebase/firestore';
import { db } from '../../firebase';
import { formatBDT } from '../../data/products';
import { fetchAllOrders, formatDate, orderNumber, STATUSES } from '../../lib/orders';

export default function AdminOrders({ orders, setOrders }) {
  const [filter, setFilter] = useState('All');
  const [open, setOpen] = useState(null);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const load = useCallback(async () => {
    setLoading(true); setError('');
    try { setOrders(await fetchAllOrders()); }
    catch { setError('Could not load orders. Check the Firestore rules and your internet connection.'); }
    setLoading(false);
  }, [setOrders]);

  // first visit: fetch the orders once
  useEffect(() => {
    if (orders !== null) return undefined;
    let alive = true;
    fetchAllOrders()
      .then((list) => alive && setOrders(list))
      .catch(() => alive && setError('Could not load orders. Check the Firestore rules and your internet connection.'));
    return () => { alive = false; };
  }, [orders, setOrders]);

  const changeStatus = async (order, status) => {
    const previous = order.status;
    setOrders((list) => list.map((o) => (o.id === order.id ? { ...o, status } : o)));
    try { await updateDoc(doc(db, 'orders', order.id), { status }); }
    catch {
      setOrders((list) => list.map((o) => (o.id === order.id ? { ...o, status: previous } : o)));
      setError('Could not update the status. Please try again.');
    }
  };

  const shown = (orders ?? []).filter((o) => filter === 'All' || o.status === filter);

  return (
    <section>
      <div className="adm__bar">
        <div className="adm__chips">
          {['All', ...STATUSES].map((s) => (
            <button key={s} className={`chip ${filter === s ? 'is-on' : ''}`} onClick={() => setFilter(s)}>
              {s}{s !== 'All' && orders ? ` (${orders.filter((o) => o.status === s).length})` : ''}
            </button>
          ))}
        </div>
        <button className="btn btn--outline adm__small" onClick={load} disabled={loading}>{loading ? 'Loading…' : 'Refresh'}</button>
      </div>

      {error && <p className="auth__msg is-error">{error}</p>}
      {orders === null && !error && <p className="acct__muted">Loading orders…</p>}
      {orders && shown.length === 0 && <p className="adm__empty">No orders here yet.</p>}

      <ul className="aorders">
        {shown.map((o) => (
          <li key={o.id} className="aorder">
            <div className="aorder__row">
              <div className="aorder__id">
                <strong>{orderNumber(o.id)}</strong>
                <span>{formatDate(o.createdAt)}</span>
              </div>
              <div className="aorder__cust">
                <strong>{o.customer.name}</strong>
                <span>{o.customer.phone} · {o.customer.district}</span>
              </div>
              <strong className="aorder__total">{formatBDT(o.total)}</strong>
              <select
                className={`status-select s-${o.status.toLowerCase()}`}
                value={o.status}
                onChange={(e) => changeStatus(o, e.target.value)}
                aria-label={`Status of order ${orderNumber(o.id)}`}
              >
                {STATUSES.map((s) => <option key={s}>{s}</option>)}
              </select>
              <button className="aorder__more" onClick={() => setOpen(open === o.id ? null : o.id)} aria-expanded={open === o.id}>
                {open === o.id ? 'Hide' : 'Details'}
              </button>
            </div>

            {open === o.id && (
              <div className="aorder__details">
                <div>
                  <h4>Items</h4>
                  <ul>
                    {o.items.map((it, i) => (
                      <li key={i}>{it.qty} × {it.name} <small>({it.size}, {it.color})</small> <b>{formatBDT(it.price * it.qty)}</b></li>
                    ))}
                  </ul>
                  <p className="aorder__sum">
                    Subtotal {formatBDT(o.subtotal)} · Discount -{formatBDT(o.discount)}
                    {o.promo ? ` · Promo ${o.promo} -${formatBDT(o.promoOff)}` : ''} · Delivery {formatBDT(o.delivery)}
                  </p>
                </div>
                <div>
                  <h4>Customer</h4>
                  <p>{o.customer.name}<br />{o.customer.phone}{o.customer.email ? <><br />{o.customer.email}</> : null}</p>
                  <p>{o.customer.address}, {o.customer.district}</p>
                  {o.customer.note && <p><i>Note: {o.customer.note}</i></p>}
                  <p>{o.payment}{o.userId ? '' : ' · guest order'}</p>
                </div>
              </div>
            )}
          </li>
        ))}
      </ul>
    </section>
  );
}
