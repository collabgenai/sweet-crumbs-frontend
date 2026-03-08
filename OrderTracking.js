import { useState, useEffect } from 'react';
import { orderAPI } from '../../api';
import AdminSidebar from './AdminSidebar';
import toast from 'react-hot-toast';

const STATUSES = ['pending','confirmed','preparing','ready','out_for_delivery','delivered','cancelled'];
const STATUS_COLORS = { pending:'#fff3cd', confirmed:'#cce5ff', preparing:'#fff3cd', ready:'#d4edda', out_for_delivery:'#d1ecf1', delivered:'#d4edda', cancelled:'#f8d7da' };

export default function OrderManagement() {
  const [orders, setOrders] = useState([]);
  const [filter, setFilter] = useState('');
  const [loading, setLoading] = useState(true);

  const load = () => {
    setLoading(true);
    orderAPI.all(filter ? { status: filter } : {}).then(r => setOrders(r.data)).finally(() => setLoading(false));
  };

  useEffect(() => { load(); }, [filter]);

  const updateStatus = async (id, status) => {
    try {
      await orderAPI.updateStatus(id, status);
      toast.success('Order updated!');
      load();
    } catch { toast.error('Failed to update'); }
  };

  return (
    <div className="admin-layout">
      <AdminSidebar />
      <main className="admin-content">
        <h1 style={{fontFamily:'Playfair Display,serif',color:'var(--brown)',marginBottom:24}}>Orders</h1>

        <div style={{display:'flex',gap:8,marginBottom:24,flexWrap:'wrap'}}>
          <button className={`btn btn-sm ${!filter ? 'btn-primary' : 'btn-outline'}`} onClick={() => setFilter('')}>All</button>
          {STATUSES.map(s => (
            <button key={s} className={`btn btn-sm ${filter === s ? 'btn-primary' : 'btn-outline'}`} onClick={() => setFilter(s)}>
              {s.replace(/_/g,' ')}
            </button>
          ))}
        </div>

        {loading ? <div className="loading-screen" style={{height:'40vh'}}><div className="spinner" /></div> : (
          <div className="table-wrapper">
            <table>
              <thead>
                <tr><th>Order ID</th><th>Customer</th><th>Items</th><th>Total</th><th>Status</th><th>Date</th><th>Update</th></tr>
              </thead>
              <tbody>
                {orders.map(order => (
                  <tr key={order.id}>
                    <td style={{fontFamily:'monospace',fontSize:'0.85rem'}}>#{order.id.slice(-8).toUpperCase()}</td>
                    <td>
                      <div style={{fontFamily:'Lora,serif',fontSize:'0.9rem'}}>{order.customer_name}</div>
                      <div style={{fontSize:'0.78rem',color:'var(--text-light)'}}>{order.customer_email}</div>
                    </td>
                    <td>{order.item_count} items</td>
                    <td style={{fontWeight:600,color:'var(--caramel-dark)'}}>${parseFloat(order.total_amount).toFixed(2)}</td>
                    <td>
                      <span style={{background:STATUS_COLORS[order.status],padding:'4px 10px',borderRadius:10,fontSize:'0.78rem'}}>
                        {order.status.replace(/_/g,' ')}
                      </span>
                    </td>
                    <td style={{fontSize:'0.82rem',color:'var(--text-light)'}}>{new Date(order.created_at).toLocaleDateString()}</td>
                    <td>
                      <select
                        value={order.status}
                        onChange={e => updateStatus(order.id, e.target.value)}
                        style={{padding:'6px 10px',borderRadius:8,border:'1px solid var(--border)',fontSize:'0.82rem',cursor:'pointer'}}
                      >
                        {STATUSES.map(s => <option key={s} value={s}>{s.replace(/_/g,' ')}</option>)}
                      </select>
                    </td>
                  </tr>
                ))}
                {orders.length === 0 && <tr><td colSpan={7} style={{textAlign:'center',color:'var(--text-light)',padding:40}}>No orders found</td></tr>}
              </tbody>
            </table>
          </div>
        )}
      </main>
    </div>
  );
}
