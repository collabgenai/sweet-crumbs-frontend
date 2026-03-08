import { useState, useEffect } from 'react';
import { Plus, Edit, Trash2, X } from 'lucide-react';
import { menuAPI } from '../../api';
import AdminSidebar from './AdminSidebar';
import toast from 'react-hot-toast';

const EMPTY = { name:'', description:'', price:'', category_id:'', is_featured:false, calories:'', prep_time_minutes:15, image_url:'' };

export default function MenuManagement() {
  const [items, setItems] = useState([]);
  const [categories, setCategories] = useState([]);
  const [modal, setModal] = useState(null); // null | 'add' | item
  const [form, setForm] = useState(EMPTY);

  const load = () => menuAPI.items({}).then(r => setItems(r.data));
  useEffect(() => { load(); menuAPI.categories().then(r => setCategories(r.data)); }, []);

  const openAdd = () => { setForm(EMPTY); setModal('add'); };
  const openEdit = (item) => {
    setForm({ name:item.name, description:item.description, price:item.price, category_id:item.category_id, is_featured:item.is_featured, calories:item.calories||'', prep_time_minutes:item.prep_time_minutes, image_url:item.image_url||'' });
    setModal(item);
  };

  const save = async () => {
    try {
      if (modal === 'add') { await menuAPI.create(form); toast.success('Item added!'); }
      else { await menuAPI.update(modal.id, {...form, is_available:true}); toast.success('Item updated!'); }
      setModal(null); load();
    } catch { toast.error('Failed to save'); }
  };

  const remove = async (id) => {
    if (!window.confirm('Delete this item?')) return;
    try { await menuAPI.remove(id); toast.success('Deleted'); load(); }
    catch { toast.error('Failed to delete'); }
  };

  const set = k => e => setForm({...form, [k]: e.target.type === 'checkbox' ? e.target.checked : e.target.value});

  return (
    <div className="admin-layout">
      <AdminSidebar />
      <main className="admin-content">
        <div style={{display:'flex',justifyContent:'space-between',alignItems:'center',marginBottom:24}}>
          <h1 style={{fontFamily:'Playfair Display,serif',color:'var(--brown)'}}>Menu Items</h1>
          <button className="btn btn-primary" onClick={openAdd}><Plus size={16} /> Add Item</button>
        </div>

        <div className="table-wrapper">
          <table>
            <thead><tr><th>Name</th><th>Category</th><th>Price</th><th>Featured</th><th>Available</th><th>Actions</th></tr></thead>
            <tbody>
              {items.map(item => (
                <tr key={item.id}>
                  <td style={{fontFamily:'Lora,serif'}}>{item.name}</td>
                  <td><span className="badge badge-caramel">{item.category_name}</span></td>
                  <td style={{fontWeight:600,color:'var(--caramel-dark)'}}>${parseFloat(item.price).toFixed(2)}</td>
                  <td>{item.is_featured ? '⭐' : '—'}</td>
                  <td><span className={`badge ${item.is_available ? 'badge-green' : 'badge-red'}`}>{item.is_available ? 'Yes' : 'No'}</span></td>
                  <td>
                    <div style={{display:'flex',gap:8}}>
                      <button className="btn btn-outline btn-sm" onClick={() => openEdit(item)}><Edit size={13} /></button>
                      <button className="btn btn-sm" style={{background:'#f8d7da',color:'#721c24',border:'none'}} onClick={() => remove(item.id)}><Trash2 size={13} /></button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {modal && (
          <div style={{position:'fixed',inset:0,background:'rgba(0,0,0,0.4)',display:'flex',alignItems:'center',justifyContent:'center',zIndex:2000,padding:24}}>
            <div className="card" style={{width:'100%',maxWidth:520,padding:32,maxHeight:'90vh',overflowY:'auto'}}>
              <div style={{display:'flex',justifyContent:'space-between',marginBottom:20}}>
                <h3 style={{fontFamily:'Playfair Display,serif',color:'var(--brown)'}}>{modal === 'add' ? 'Add Menu Item' : 'Edit Item'}</h3>
                <button onClick={() => setModal(null)} style={{background:'none',border:'none',cursor:'pointer'}}><X size={20} /></button>
              </div>
              <div className="form-group">
                <label>Category</label>
                <select value={form.category_id} onChange={set('category_id')}>
                  <option value="">Select category</option>
                  {categories.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
                </select>
              </div>
              <div className="form-group"><label>Name</label><input value={form.name} onChange={set('name')} required /></div>
              <div className="form-group"><label>Description</label><textarea value={form.description} onChange={set('description')} rows={2} /></div>
              <div style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:12}}>
                <div className="form-group"><label>Price ($)</label><input type="number" step="0.01" value={form.price} onChange={set('price')} /></div>
                <div className="form-group"><label>Calories</label><input type="number" value={form.calories} onChange={set('calories')} /></div>
                <div className="form-group"><label>Prep Time (min)</label><input type="number" value={form.prep_time_minutes} onChange={set('prep_time_minutes')} /></div>
              </div>
              <div className="form-group"><label>Image URL</label><input value={form.image_url} onChange={set('image_url')} placeholder="https://..." /></div>
              <label style={{display:'flex',alignItems:'center',gap:8,marginBottom:20,cursor:'pointer',fontSize:'0.9rem'}}>
                <input type="checkbox" checked={form.is_featured} onChange={set('is_featured')} />
                Mark as Featured
              </label>
              <button className="btn btn-primary" style={{width:'100%'}} onClick={save}>Save Item</button>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
