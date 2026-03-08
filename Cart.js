import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Package, ChevronRight } from 'lucide-react';
import { orderAPI } from '../api';
import './Orders.css';

const STATUS_LABELS = {
  pending: 'Pending', confirmed: 'Confirmed', preparing: '👨‍🍳 Preparing',
  ready: '✅ Ready', out_for_delivery: '🚚 On the way', delivered: '✅ Delivered', cancelled: '❌ Cancelled'
};

export default function Orders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    orderAPI.mine().then(r => setOrders(r.data)).finally(() => setLoading(false));
  }, []);

  if (loading) return <div className="loading-screen"><div className="spinner" /></div>;

  return (
    <div className="page orders-page">
      <div className="container">
        <h1>My Orders</h1>
        <div className="divider" />
        {orders.length === 0 ? (
          <div style={{textAlign:'center', padding:'60px 0', color:'var(--text-light)'}}>
            <Package size={48} style={{marginBottom:16, opacity:0.4}} />
            <h3>No orders yet</h3>
            <p>Your orders will appear here after you place them.</p>
            <Link to="/menu" className="btn btn-primary" style={{marginTop:16}}>Order Now</Link>
          </div>
        ) : (
          <div className="orders-list">
            {orders.map(order => (
              <Link key={order.id} to={`/orders/${order.id}`} className="order-card card">
                <div className="order-left">
                  <div className="order-id">Order #{order.id.slice(-8).toUpperCase()}</div>
                  <div className="order-date">{new Date(order.created_at).toLocaleDateString('en-US', {month:'short',day:'numeric',year:'numeric'})}</div>
                  <div className="order-items-preview">{order.items?.filter(Boolean).map(i => i?.name).join(', ')}</div>
                </div>
                <div className="order-right">
                  <span className={`badge badge-status status-${order.status}`}>{STATUS_LABELS[order.status]}</span>
                  <div className="order-total">${parseFloat(order.total_amount).toFixed(2)}</div>
                  <ChevronRight size={18} style={{color:'var(--text-light)'}} />
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
