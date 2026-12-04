import { useState } from 'react';
import { doc, updateDoc } from 'firebase/firestore';
import { db } from '../../firebase';
import { formatBDT } from '../../data/products';
import { firestoreMessage } from '../../lib/errors';
import { formatDate, orderNumber, STATUSES, statusClass } from '../../lib/orders';

// `orders` is a live list from Admin.jsx (newest first), so a status change shows up by itself
export default function AdminOrders({ orders, loadError }) {
  const [filter, setFilter] = useState('All');
  const [search, setSearch] = useState('');
  const [open, setOpen] = useState(null);
  const [msg, setMsg] = useState(null); // { ok, text }
  const [saving, setSaving] = useState(null); // id of the order being updated

  const changeStatus = async (order, status) => {
    setMsg(null); setSaving(order.id);
    try {
      await updateDoc(doc(db, 'orders', order.id), { status });
      setMsg({ ok: true, text: `Order ${orderNumber(order.id)} is now ${status}.` });
    } catch (err) {
      setMsg({ ok: false, text: firestoreMessage(err, 'Updating the status') });
    }
    setSaving(null);
  };

  const q = search.trim().toLowerCase().replace(/^#/, '');
  const shown = (orders ?? []).filter((o) => (filter === 'All' || o.status === filter)
    && (!q || o.id.toLowerCase().includes(q) || (o.customer?.name ?? '').toLowerCase().includes(q)));

  return (
    <section>
      <div className="adm__bar">
        <div className="adm__chips">
          {['All', ...STATUSES].map((s) => (
            <button key={s} className={`chip ${filter === s ? 'is-on' : ''}`} onClick={() => setFilter(s)} aria-pressed={filter === s}>
              {s}{s !== 'All' && orders ? ` (${orders.filter((o) => o.status === s).length})` : ''}
            </button>
          ))}
        </div>
        <input
          className="adm__search"
          type="search"
          placeholder="Search by order number or name"
          aria-label="Search orders"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      {loadError && <p className="auth__msg is-error" role="alert">{loadError}</p>}
      {msg && <p className={`auth__msg ${msg.ok ? 'is-ok' : 'is-error'}`} role="status">{msg.text}</p>}
      {orders === null && !loadError && <p className="acct__muted">Loading orders…</p>}
      {orders && shown.length === 0 && (
        <p className="adm__empty">{orders.length === 0 ? 'No orders yet. New orders appear here as soon as they are placed.' : 'No orders match this filter.'}</p>
      )}

      <ul className="aorders">
        {shown.map((o) => {
          const c = o.customer ?? {};
          const items = o.items ?? [];
          const count = items.reduce((s, it) => s + (Number(it.qty) || 0), 0);
          // older orders may still have a status from before (e.g. "Shipped"); keep it selectable
          const options = STATUSES.includes(o.status) ? STATUSES : [o.status, ...STATUSES];
          return (
            <li key={o.id} className="aorder">
              <div className="aorder__row">
                <div className="aorder__id">
                  <strong>{orderNumber(o.id)}</strong>
                  <span>{formatDate(o.createdAt)}</span>
                </div>
                <div className="aorder__cust">
                  <strong>{c.name}</strong>
                  <span>{c.phone} · {[c.address, c.district].filter(Boolean).join(', ')}</span>
                  <span>{count} item{count === 1 ? '' : 's'}: {items.map((it) => it.name).join(', ')}</span>
                </div>
                <strong className="aorder__total">{formatBDT(Number(o.total) || 0)}</strong>
                <select
                  className={`status-select ${statusClass(o.status)}`}
                  value={o.status}
                  disabled={saving === o.id}
                  onChange={(e) => changeStatus(o, e.target.value)}
                  aria-label={`Status of order ${orderNumber(o.id)}`}
                >
                  {options.map((s) => <option key={s}>{s}</option>)}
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
                      {items.map((it, i) => (
                        <li key={i}>{it.qty} × {it.name} <small>({it.size}, {it.color})</small> <b>{formatBDT(it.price * it.qty)}</b></li>
                      ))}
                    </ul>
                    <p className="aorder__sum">
                      Subtotal {formatBDT(o.subtotal ?? 0)} · Discount -{formatBDT(o.discount ?? 0)}
                      {o.promo ? ` · Promo ${o.promo} -${formatBDT(o.promoOff ?? 0)}` : ''} · Delivery {formatBDT(o.delivery ?? 0)}
                    </p>
                  </div>
                  <div>
                    <h4>Customer</h4>
                    <p>{c.name}<br />{c.phone}{c.email ? <><br />{c.email}</> : null}</p>
                    <p>{c.address}, {c.district}</p>
                    {c.note && <p><i>Note: {c.note}</i></p>}
                    <p>{o.payment}{o.userId ? '' : ' · guest order'}</p>
                  </div>
                </div>
              )}
            </li>
          );
        })}
      </ul>
    </section>
  );
}
