import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { orderAPI } from '../api';
import './OrderTracking.css';

const STEPS = ['pending','confirmed','preparing','ready','out_for_delivery','delivered'];
const STEP_LABELS = { pending: 'Order Placed', confirmed: 'Confirmed', preparing: 'Baking', ready: 'Ready', out_for_delivery: 'On the Way', delivered: 'Delivered!' };
const STEP_ICONS = { pending: '📋', confirmed: '✅', preparing: '👨‍🍳', ready: '📦', out_for_delivery: '🚚', delivered: '🎉' };

export default function OrderTracking() {
  const { id } = useParams();
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    orderAPI.get(id).then(r => setOrder(r.data)).finally(() => setLoading(false));
    const interval = setInterval(() => orderAPI.get(id).then(r => setOrder(r.data)), 30000);
    return () => clearInterval(interval);
  }, [id]);

  if (loading) return <div className="loading-screen"><div className="spinner" /></div>;
  if (!order) return <div className="page" style={{textAlign:'center',paddingTop:120}}>Order not found. <Link to="/orders">Back to orders</Link></div>;

  const currentStep = STEPS.indexOf(order.status);
  const isCancelled = order.status === 'cancelled';

  return (
    <div className="page tracking-page">
      <div className="container">
        <Link to="/orders" className="back-link">← Back to Orders</Link>
        <div className="tracking-header">
          <h1>Order #{order.id.slice(-8).toUpperCase()}</h1>
          <p className="order-placed">Placed {new Date(order.created_at).toLocaleString()}</p>
        </div>

        {!isCancelled ? (
          <div className="tracking-steps">
            {STEPS.filter(s => s !== 'cancelled').map((step, i) => (
              <div key={step} className={`step ${i <= currentStep ? 'done' : ''} ${i === currentStep ? 'current' : ''}`}>
                <div className="step-icon">{STEP_ICONS[step]}</div>
                <div className="step-label">{STEP_LABELS[step]}</div>
                {i < STEPS.filter(s => s !== 'cancelled').length - 1 && <div className="step-line" />}
              </div>
            ))}
          </div>
        ) : (
          <div className="cancelled-banner">❌ This order was cancelled.</div>
        )}

        <div className="tracking-body">
          <div className="order-detail-card card">
            <h3>Order Items</h3>
            <div className="tracking-items">
              {order.items?.filter(Boolean).map((item, i) => (
                <div key={i} className="tracking-item">
                  <span>{item.name}</span>
                  <span>× {item.quantity}</span>
                  <span>${parseFloat(item.subtotal).toFixed(2)}</span>
                </div>
              ))}
            </div>
            <div className="tracking-totals">
              <div className="tracking-row"><span>Subtotal</span><span>${(parseFloat(order.total_amount) - parseFloat(order.delivery_fee) + parseFloat(order.discount_amount)).toFixed(2)}</span></div>
              {parseFloat(order.delivery_fee) > 0 && <div className="tracking-row"><span>Delivery fee</span><span>${parseFloat(order.delivery_fee).toFixed(2)}</span></div>}
              {parseFloat(order.discount_amount) > 0 && <div className="tracking-row" style={{color:'var(--sage)'}}><span>Discount</span><span>-${parseFloat(order.discount_amount).toFixed(2)}</span></div>}
              <div className="tracking-row total"><span>Total</span><span>${parseFloat(order.total_amount).toFixed(2)}</span></div>
            </div>
          </div>
          <div className="order-info card">
            <h3>Delivery Info</h3>
            <div className="info-row"><strong>Type:</strong> {order.order_type === 'delivery' ? '🚚 Delivery' : '🏪 Pickup'}</div>
            {order.delivery_address && <div className="info-row"><strong>Address:</strong> {order.delivery_address}</div>}
            {order.special_instructions && <div className="info-row"><strong>Note:</strong> {order.special_instructions}</div>}
            {order.estimated_delivery_time && <div className="info-row"><strong>ETA:</strong> {new Date(order.estimated_delivery_time).toLocaleTimeString([], {hour:'2-digit',minute:'2-digit'})}</div>}
          </div>
        </div>
      </div>
    </div>
  );
}
