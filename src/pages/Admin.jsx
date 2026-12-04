import { useEffect, useState } from 'react';
import Breadcrumb from '../components/Breadcrumb';
import { useProducts } from '../context/ProductsContext';
import { formatBDT } from '../data/products';
import { firestoreMessage } from '../lib/errors';
import { orderStats, watchAllOrders } from '../lib/orders';
import AdminOrders from './admin/AdminOrders';
import AdminProducts from './admin/AdminProducts';
import './Account.css';
import './Admin.css';

export default function Admin() {
  const { products, isDemo } = useProducts();
  const [tab, setTab] = useState('orders');
  const [orders, setOrders] = useState(null); // null = loading
  const [ordersError, setOrdersError] = useState('');

  // Live list of every order: the dashboard and the Orders tab update as soon as anything changes
  useEffect(() => watchAllOrders(
    (list) => { setOrders(list); setOrdersError(''); },
    (err) => setOrdersError(firestoreMessage(err, 'Loading orders')),
  ), []);

  const stats = orderStats(orders);
  const show = (n) => (orders ? n : '–');
  // Products saved in Firestore (the built-in ones do not count until they are imported)
  const productCount = isDemo ? 0 : products.length;

  return (
    <main>
      <Breadcrumb items={[{ label: 'Home', to: '/' }, { label: 'Admin Panel' }]} />
      <div className="container adm">
        <h1 className="cart__title display">Admin Panel</h1>

        <div className="acct__stats adm__stats">
          <div className="stat-card"><span>Total orders</span><strong>{show(stats.total)}</strong></div>
          <div className="stat-card"><span>Pending</span><strong>{show(stats.pending)}</strong></div>
          <div className="stat-card"><span>Delivered</span><strong>{show(stats.delivered)}</strong></div>
          <div className="stat-card"><span>Revenue</span><strong>{show(formatBDT(stats.revenue))}</strong></div>
          <div className="stat-card"><span>Products</span><strong>{productCount}</strong></div>
        </div>

        <div className="adm__tabs" role="tablist">
          {[['orders', 'Orders'], ['products', 'Products']].map(([id, label]) => (
            <button key={id} role="tab" aria-selected={tab === id} className={`adm__tab ${tab === id ? 'is-active' : ''}`} onClick={() => setTab(id)}>
              {label}
            </button>
          ))}
        </div>

        {tab === 'orders' ? <AdminOrders orders={orders} loadError={ordersError} /> : <AdminProducts />}
      </div>
    </main>
  );
}
