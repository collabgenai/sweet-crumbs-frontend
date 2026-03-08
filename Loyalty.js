.menu-hero {
  background: linear-gradient(135deg, var(--brown) 0%, var(--brown-light) 100%);
  padding: 100px 24px 60px;
  text-align: center;
  color: white;
}
.menu-hero h1 { font-size: 3rem; margin-bottom: 10px; }
.menu-hero p { font-size: 1.05rem; opacity: 0.8; margin-bottom: 28px; }

.search-bar {
  display: flex;
  align-items: center;
  gap: 10px;
  background: white;
  border-radius: 50px;
  padding: 12px 20px;
  max-width: 480px;
  margin: 0 auto;
  color: var(--text-light);
}
.search-bar input {
  flex: 1;
  border: none;
  outline: none;
  font-family: 'DM Sans', sans-serif;
  font-size: 0.95rem;
  color: var(--text-dark);
  background: transparent;
}

.menu-body { padding: 40px 24px 60px; }

.category-tabs {
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
  margin-bottom: 36px;
}
.category-tabs button {
  padding: 8px 20px;
  border: 1.5px solid var(--border);
  border-radius: 30px;
  background: white;
  font-family: 'Lora', serif;
  font-size: 0.875rem;
  color: var(--text-mid);
  cursor: pointer;
  transition: all 0.2s;
}
.category-tabs button.active,
.category-tabs button:hover {
  background: var(--caramel);
  border-color: var(--caramel);
  color: white;
}

.menu-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(260px, 1fr));
  gap: 22px;
}

.menu-card { }
.menu-item-img {
  height: 150px;
  background: linear-gradient(135deg, rgba(232,162,101,0.2), rgba(200,120,58,0.08));
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 4rem;
  position: relative;
}
.featured-badge {
  position: absolute;
  top: 10px; left: 10px;
  font-size: 0.7rem;
  background: var(--gold);
  color: white;
  padding: 3px 10px;
  border-radius: 10px;
}

.menu-item-body { padding: 16px; }
.menu-item-top { display: flex; justify-content: space-between; align-items: center; margin-bottom: 6px; }
.cat-tag { font-size: 0.72rem; color: var(--caramel); text-transform: uppercase; letter-spacing: 1px; }
.cal-tag { font-size: 0.72rem; color: var(--text-light); background: var(--cream); padding: 2px 8px; border-radius: 8px; }
.menu-item-body h3 { font-family: 'Playfair Display', serif; font-size: 1rem; color: var(--brown); margin-bottom: 6px; }
.menu-item-body p { font-size: 0.82rem; color: var(--text-light); margin-bottom: 10px; display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden; }
.menu-item-meta { display: flex; align-items: center; gap: 4px; margin-bottom: 12px; }
.dot { color: var(--text-light); }
.menu-item-footer { display: flex; justify-content: space-between; align-items: center; }
.price { font-family: 'Playfair Display', serif; font-size: 1.15rem; color: var(--caramel-dark); font-weight: 700; }

.empty-state { text-align: center; padding: 60px; color: var(--text-light); font-size: 1.1rem; grid-column: 1/-1; }
