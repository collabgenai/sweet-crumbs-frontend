.loyalty-page { padding: 100px 0 60px; }
.loyalty-page h1 { font-size: 2rem; color: var(--brown); }
.loyalty-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 24px; margin-bottom: 40px; }

.points-card { padding: 32px; background: linear-gradient(135deg, var(--brown), var(--brown-light)); color: white; }
.points-header { display: flex; align-items: center; gap: 10px; margin-bottom: 20px; }
.points-header h2 { font-size: 1.2rem; }
.star-icon { color: var(--gold); }
.points-big { font-family: 'Playfair Display', serif; font-size: 4rem; font-weight: 900; line-height: 1; }
.points-value { font-size: 0.9rem; opacity: 0.7; margin-bottom: 24px; }
.progress-label { display: flex; justify-content: space-between; font-size: 0.8rem; opacity: 0.8; margin-bottom: 8px; }
.progress-bar { height: 8px; background: rgba(255,255,255,0.2); border-radius: 4px; }
.progress-fill { height: 100%; background: var(--gold); border-radius: 4px; transition: width 0.5s ease; }

.rewards-info { padding: 28px; }
.rewards-info h3 { display: flex; align-items: center; gap: 8px; color: var(--brown); margin-bottom: 20px; }
.reward-steps { display: flex; flex-direction: column; gap: 16px; }
.reward-step { display: flex; align-items: center; gap: 14px; }
.step-num {
  width: 32px; height: 32px;
  background: var(--caramel);
  color: white;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: 700;
  flex-shrink: 0;
  font-family: 'Playfair Display', serif;
}
.reward-step p { font-size: 0.9rem; color: var(--text-mid); }

.transactions-section h3 { display: flex; align-items: center; gap: 8px; color: var(--brown); font-size: 1.1rem; }

@media (max-width: 768px) {
  .loyalty-grid { grid-template-columns: 1fr; }
}
