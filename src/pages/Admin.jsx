import { useState } from 'react';
import Breadcrumb from '../components/Breadcrumb';
import { useProducts } from '../context/ProductsContext';
import { formatBDT } from '../data/products';
import AdminOrders from './admin/AdminOrders';
import AdminProducts from './admin/AdminProducts';
import './Account.css';
import './Admin.css';

export default function Admin() {
  const { products } = useProducts();
  const [tab, setTab] = useState('orders');
  const [orders, setOrders] = useState(null); // loaded by the Orders tab

  const revenue = (orders ?? []).filter((o) => o.status !== 'Cancelled').reduce((s, o) => s + o.total, 0);
  const pending = (orders ?? []).filter((o) => o.status === 'Pending').length;

  return (
    <main>
      <Breadcrumb items={[{ label: 'Home', to: '/' }, { label: 'Admin Panel' }]} />
      <div className="container adm">
        <h1 className="cart__title display">Admin Panel</h1>

        <div className="acct__stats">
          <div className="stat-card"><span>Orders</span><strong>{orders ? orders.length : '–'}</strong></div>
          <div className="stat-card"><span>Pending</span><strong>{orders ? pending : '–'}</strong></div>
          <div className="stat-card"><span>Revenue</span><strong>{orders ? formatBDT(revenue) : '–'}</strong></div>
          <div className="stat-card"><span>Products</span><strong>{products.length}</strong></div>
        </div>

        <div className="adm__tabs" role="tablist">
          {[['orders', 'Orders'], ['products', 'Products']].map(([id, label]) => (
            <button key={id} role="tab" aria-selected={tab === id} className={`adm__tab ${tab === id ? 'is-active' : ''}`} onClick={() => setTab(id)}>
              {label}
            </button>
          ))}
        </div>

        {tab === 'orders' ? <AdminOrders orders={orders} setOrders={setOrders} /> : <AdminProducts />}
      </div>
    </main>
  );
}
