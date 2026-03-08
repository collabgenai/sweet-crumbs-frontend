.empty-cart {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  text-align: center;
  padding: 80px 24px;
  gap: 12px;
}
.empty-cart h2 { font-size: 1.6rem; color: var(--brown); }
.empty-cart p { color: var(--text-light); margin-bottom: 8px; }

.cart-page { padding: 100px 0 60px; }
.cart-page h1 { font-size: 2.2rem; color: var(--brown); }

.cart-layout { display: grid; grid-template-columns: 1fr 380px; gap: 32px; align-items: start; }

.cart-items { display: flex; flex-direction: column; gap: 12px; }
.cart-item {
  display: flex;
  align-items: center;
  gap: 16px;
  background: white;
  border-radius: 16px;
  padding: 16px;
  box-shadow: var(--shadow);
}
.cart-item-emoji { font-size: 2.5rem; }
.cart-item-info { flex: 1; }
.cart-item-info h4 { font-family: 'Playfair Display', serif; font-size: 1rem; color: var(--brown); }
.customization { font-size: 0.78rem; color: var(--text-light); font-style: italic; }
.item-unit-price { font-size: 0.82rem; color: var(--text-light); }

.qty-controls {
  display: flex;
  align-items: center;
  gap: 10px;
  background: var(--cream);
  border-radius: 20px;
  padding: 4px 4px;
}
.qty-controls button {
  width: 28px; height: 28px;
  border: none;
  border-radius: 50%;
  background: white;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  color: var(--caramel);
  box-shadow: 0 2px 6px rgba(74,44,23,0.1);
  transition: all 0.2s;
}
.qty-controls button:hover { background: var(--caramel); color: white; }
.qty-controls span { font-weight: 600; min-width: 20px; text-align: center; }

.item-subtotal { font-family: 'Playfair Display', serif; font-size: 1.05rem; color: var(--caramel-dark); font-weight: 700; min-width: 60px; text-align: right; }
.remove-btn { background: none; border: none; cursor: pointer; color: var(--text-light); transition: color 0.2s; }
.remove-btn:hover { color: #c0392b; }

.cart-summary { padding: 24px; }
.cart-summary h3 { font-size: 1.2rem; color: var(--brown); }

.type-toggle { display: flex; gap: 8px; }
.type-toggle button {
  flex: 1;
  padding: 10px;
  border: 1.5px solid var(--border);
  border-radius: 10px;
  background: white;
  font-family: 'Lora', serif;
  font-size: 0.875rem;
  cursor: pointer;
  transition: all 0.2s;
}
.type-toggle button.active { background: var(--caramel); border-color: var(--caramel); color: white; }

.loyalty-redeem {
  background: rgba(212,168,67,0.08);
  border: 1px solid rgba(212,168,67,0.3);
  border-radius: 10px;
  padding: 12px;
  margin-bottom: 16px;
}
.loyalty-redeem label { display: flex; align-items: center; gap: 8px; cursor: pointer; font-size: 0.875rem; color: var(--brown); }

.order-summary { border-top: 1px solid var(--border); padding-top: 16px; margin: 16px 0; }
.summary-row { display: flex; justify-content: space-between; margin-bottom: 10px; font-size: 0.9rem; color: var(--text-mid); }
.summary-row.discount { color: var(--sage); }
.summary-row.total { font-family: 'Playfair Display', serif; font-size: 1.15rem; color: var(--brown); font-weight: 700; border-top: 1px solid var(--border); padding-top: 10px; margin-top: 10px; }

.login-note { text-align: center; font-size: 0.82rem; color: var(--text-light); margin-top: 10px; }
.login-note a { color: var(--caramel); }

@media (max-width: 768px) {
  .cart-layout { grid-template-columns: 1fr; }
}
