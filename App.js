import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { authAPI } from '../api';
import toast from 'react-hot-toast';

export default function Profile() {
  const { user, updateUser } = useAuth();
  const [form, setForm] = useState({ name: user.name, phone: user.phone || '', address: user.address || '' });
  const [loading, setLoading] = useState(false);

  const submit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await authAPI.update(form);
      updateUser(res.data.user);
      toast.success('Profile updated!');
    } catch {
      toast.error('Update failed');
    } finally { setLoading(false); }
  };

  return (
    <div className="page" style={{padding:'100px 0 60px'}}>
      <div className="container" style={{maxWidth:560}}>
        <h1 style={{fontSize:'2rem',color:'var(--brown)'}}>My Profile</h1>
        <div className="divider" />
        <div className="card" style={{padding:32}}>
          <div style={{textAlign:'center',marginBottom:28}}>
            <div style={{width:80,height:80,background:'var(--caramel)',borderRadius:'50%',display:'flex',alignItems:'center',justifyContent:'center',fontSize:'2rem',margin:'0 auto 12px'}}>
              {user.name.charAt(0).toUpperCase()}
            </div>
            <h3 style={{color:'var(--brown)'}}>{user.name}</h3>
            <p style={{color:'var(--text-light)',fontSize:'0.875rem'}}>{user.email}</p>
            <span className="badge badge-caramel" style={{marginTop:8}}>{user.role === 'admin' ? '👑 Admin' : '⭐ ' + user.loyalty_points + ' points'}</span>
          </div>
          <form onSubmit={submit}>
            <div className="form-group">
              <label>Full Name</label>
              <input value={form.name} onChange={e => setForm({...form, name: e.target.value})} required />
            </div>
            <div className="form-group">
              <label>Phone</label>
              <input value={form.phone} onChange={e => setForm({...form, phone: e.target.value})} />
            </div>
            <div className="form-group">
              <label>Default Delivery Address</label>
              <textarea value={form.address} onChange={e => setForm({...form, address: e.target.value})} rows={2} />
            </div>
            <button className="btn btn-primary" style={{width:'100%'}} disabled={loading}>{loading ? 'Saving...' : 'Save Changes'}</button>
          </form>
        </div>
      </div>
    </div>
  );
}
