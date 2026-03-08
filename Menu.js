import { useState, useEffect } from 'react';
import { Star, Gift, TrendingUp } from 'lucide-react';
import { loyaltyAPI } from '../api';
import { useAuth } from '../context/AuthContext';
import './Loyalty.css';

export default function Loyalty() {
  const { user } = useAuth();
  const [data, setData] = useState(null);

  useEffect(() => {
    loyaltyAPI.my().then(r => setData(r.data));
  }, []);

  const progress = user ? Math.min((user.loyalty_points % 100), 100) : 0;

  return (
    <div className="page loyalty-page">
      <div className="container">
        <h1>My Rewards</h1>
        <div className="divider" />

        <div className="loyalty-grid">
          <div className="points-card card">
            <div className="points-header">
              <Star size={28} className="star-icon" />
              <h2>Your Points</h2>
            </div>
            <div className="points-big">{user?.loyalty_points || 0}</div>
            <div className="points-value">≈ ${data?.dollar_value || '0.00'} discount value</div>
            <div className="progress-section">
              <div className="progress-label">
                <span>{progress} / 100 to next reward</span>
                <span>🎁 ${((Math.floor((user?.loyalty_points || 0) / 100) + 1) * 5).toFixed(0)} reward</span>
              </div>
              <div className="progress-bar">
                <div className="progress-fill" style={{width: `${progress}%`}} />
              </div>
            </div>
          </div>

          <div className="rewards-info card">
            <h3><Gift size={18} /> How It Works</h3>
            <div className="reward-steps">
              <div className="reward-step">
                <span className="step-num">1</span>
                <p>Earn <strong>1 point</strong> for every <strong>$10 spent</strong></p>
              </div>
              <div className="reward-step">
                <span className="step-num">2</span>
                <p>Accumulate <strong>100 points</strong> to unlock $5 off</p>
              </div>
              <div className="reward-step">
                <span className="step-num">3</span>
                <p>Redeem at checkout — no expiry on your points!</p>
              </div>
            </div>
          </div>
        </div>

        <div className="transactions-section">
          <h3><TrendingUp size={18} /> Points History</h3>
          <div className="table-wrapper" style={{marginTop:16}}>
            <table>
              <thead>
                <tr><th>Date</th><th>Description</th><th>Points</th></tr>
              </thead>
              <tbody>
                {data?.transactions?.length === 0 && (
                  <tr><td colSpan={3} style={{textAlign:'center',color:'var(--text-light)'}}>No transactions yet — place your first order!</td></tr>
                )}
                {data?.transactions?.map(t => (
                  <tr key={t.id}>
                    <td>{new Date(t.created_at).toLocaleDateString()}</td>
                    <td>{t.description}</td>
                    <td style={{color: t.points > 0 ? 'var(--sage)' : 'var(--dusty-rose)', fontWeight:600}}>
                      {t.points > 0 ? '+' : ''}{t.points}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
