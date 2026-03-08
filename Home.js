.tracking-page { padding: 100px 0 60px; }
.back-link { color: var(--caramel); text-decoration: none; font-size: 0.9rem; }
.tracking-header { margin: 20px 0 40px; }
.tracking-header h1 { font-size: 2rem; color: var(--brown); }
.order-placed { color: var(--text-light); font-size: 0.9rem; }

.tracking-steps {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0;
  margin-bottom: 48px;
  overflow-x: auto;
  padding: 20px 0;
}
.step {
  display: flex;
  flex-direction: column;
  align-items: center;
  position: relative;
  opacity: 0.35;
  transition: opacity 0.3s;
}
.step.done, .step.current { opacity: 1; }
.step-icon {
  width: 52px; height: 52px;
  background: var(--cream);
  border: 2px solid var(--border);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.4rem;
  transition: all 0.3s;
  z-index: 1;
}
.step.done .step-icon { background: var(--sage); border-color: var(--sage); }
.step.current .step-icon { background: var(--caramel); border-color: var(--caramel); transform: scale(1.15); box-shadow: 0 4px 16px rgba(200,120,58,0.3); }
.step-label { font-size: 0.72rem; color: var(--text-mid); margin-top: 8px; text-align: center; font-family: 'Lora', serif; }
.step-line {
  position: absolute;
  top: 26px;
  left: calc(50% + 26px);
  width: 80px;
  height: 2px;
  background: var(--border);
  z-index: 0;
}
.step.done .step-line { background: var(--sage); }

.cancelled-banner {
  text-align: center;
  padding: 20px;
  background: #f8d7da;
  border-radius: 12px;
  color: #721c24;
  margin-bottom: 32px;
  font-family: 'Lora', serif;
}

.tracking-body { display: grid; grid-template-columns: 1fr 320px; gap: 24px; }
.order-detail-card, .order-info { padding: 24px; }
.order-detail-card h3, .order-info h3 { font-size: 1.1rem; color: var(--brown); margin-bottom: 16px; }

.tracking-items { display: flex; flex-direction: column; gap: 10px; margin-bottom: 16px; }
.tracking-item { display: flex; gap: 12px; font-size: 0.9rem; padding: 10px 0; border-bottom: 1px solid var(--border); }
.tracking-item span:first-child { flex: 1; }
.tracking-item span:last-child { font-weight: 600; color: var(--caramel-dark); }

.tracking-totals { border-top: 1px solid var(--border); padding-top: 12px; }
.tracking-row { display: flex; justify-content: space-between; padding: 6px 0; font-size: 0.9rem; color: var(--text-mid); }
.tracking-row.total { font-family: 'Playfair Display', serif; font-size: 1.1rem; color: var(--brown); border-top: 1px solid var(--border); margin-top: 8px; padding-top: 12px; font-weight: 700; }

.info-row { padding: 8px 0; font-size: 0.9rem; border-bottom: 1px solid var(--border); color: var(--text-mid); }

@media (max-width: 768px) {
  .tracking-body { grid-template-columns: 1fr; }
  .tracking-steps { justify-content: flex-start; }
  .step-line { width: 48px; }
}
