.hero {
  min-height: 100vh;
  display: flex;
  align-items: center;
  padding: 100px 24px 60px;
  max-width: 1200px;
  margin: 0 auto;
  gap: 60px;
}

.hero-content { flex: 1; }

.hero-badge {
  display: inline-block;
  padding: 8px 20px;
  background: rgba(200,120,58,0.1);
  color: var(--caramel-dark);
  border-radius: 20px;
  font-family: 'Lora', serif;
  font-size: 0.9rem;
  margin-bottom: 24px;
}

.hero-content h1 {
  font-size: clamp(2.5rem, 5vw, 4rem);
  line-height: 1.1;
  color: var(--brown);
  margin-bottom: 20px;
}
.hero-content h1 em { color: var(--caramel); font-style: italic; }
.hero-content p {
  font-size: 1.1rem;
  color: var(--text-mid);
  max-width: 480px;
  margin-bottom: 36px;
  line-height: 1.7;
}

.hero-actions { display: flex; gap: 14px; flex-wrap: wrap; margin-bottom: 40px; }

.hero-stats { display: flex; align-items: center; gap: 20px; }
.stat { text-align: center; }
.stat strong { display: block; font-family: 'Playfair Display', serif; font-size: 1.4rem; color: var(--brown); }
.stat span { font-size: 0.8rem; color: var(--text-light); }
.stat-divider { width: 1px; height: 36px; background: var(--border); }

.hero-visual {
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  position: relative;
  min-height: 400px;
}

.hero-circle {
  width: 380px; height: 380px;
  background: radial-gradient(circle at 40% 40%, rgba(232,162,101,0.25), rgba(200,120,58,0.08));
  border-radius: 50%;
  position: absolute;
}

.hero-emoji-cluster { position: relative; z-index: 1; }
.main-emoji { font-size: 8rem; display: block; text-align: center; filter: drop-shadow(0 12px 24px rgba(74,44,23,0.2)); }

.float-1, .float-2, .float-3, .float-4 {
  position: absolute;
  font-size: 2.8rem;
  animation: float 3s ease-in-out infinite;
}
.float-1 { top: -60px; left: 40px; animation-delay: 0s; }
.float-2 { top: -20px; right: -20px; animation-delay: 0.5s; }
.float-3 { bottom: -40px; left: -10px; animation-delay: 1s; }
.float-4 { bottom: -60px; right: 40px; animation-delay: 1.5s; }

@keyframes float {
  0%, 100% { transform: translateY(0); }
  50% { transform: translateY(-12px); }
}

/* Features */
.features-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 20px;
}
.feature-card {
  padding: 28px 24px;
  text-align: center;
}
.feature-icon {
  width: 56px; height: 56px;
  background: rgba(200,120,58,0.1);
  border-radius: 16px;
  display: flex;
  align-items: center;
  justify-content: center;
  margin: 0 auto 16px;
  color: var(--caramel);
}
.feature-card h3 { font-size: 1.05rem; margin-bottom: 8px; color: var(--brown); }
.feature-card p { font-size: 0.875rem; color: var(--text-light); }

/* Categories */
.categories-grid {
  display: grid;
  grid-template-columns: repeat(6, 1fr);
  gap: 14px;
}
.category-card {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
  padding: 20px 12px;
  background: white;
  border-radius: 16px;
  text-decoration: none;
  border: 1.5px solid transparent;
  transition: all 0.2s;
  box-shadow: var(--shadow);
}
.category-card:hover {
  border-color: var(--caramel);
  transform: translateY(-4px);
}
.cat-emoji { font-size: 2rem; }
.cat-name { font-family: 'Lora', serif; font-size: 0.85rem; color: var(--brown); text-align: center; }
.cat-arrow { color: var(--caramel); margin-top: -4px; }

/* Featured items */
.section-header { display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 8px; }
.featured-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 20px; }

.item-card { cursor: pointer; }
.item-image {
  height: 160px;
  background: linear-gradient(135deg, rgba(232,162,101,0.2), rgba(200,120,58,0.1));
  display: flex;
  align-items: center;
  justify-content: center;
  position: relative;
}
.item-emoji { font-size: 4rem; filter: drop-shadow(0 4px 12px rgba(74,44,23,0.15)); }
.featured-tag {
  position: absolute;
  top: 10px; left: 10px;
  background: var(--gold);
  color: white;
  font-size: 0.72rem;
  padding: 4px 10px;
  border-radius: 10px;
}

.item-body { padding: 16px; }
.item-category { font-size: 0.75rem; color: var(--caramel); text-transform: uppercase; letter-spacing: 1px; }
.item-name { font-family: 'Playfair Display', serif; font-size: 1.05rem; margin: 4px 0 6px; color: var(--brown); }
.item-desc { font-size: 0.82rem; color: var(--text-light); margin-bottom: 12px; line-height: 1.5; display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden; }
.item-meta { display: flex; justify-content: space-between; align-items: center; margin-bottom: 14px; }
.item-info { display: flex; align-items: center; gap: 10px; }
.stars { font-size: 0.75rem; color: var(--gold); }
.item-time { display: flex; align-items: center; gap: 3px; font-size: 0.75rem; color: var(--text-light); }
.item-price { font-family: 'Playfair Display', serif; font-size: 1.1rem; color: var(--caramel-dark); font-weight: 700; }

/* CTA */
.cta-section { padding: 60px 0; }
.cta-card {
  background: linear-gradient(135deg, var(--brown), var(--brown-light));
  border-radius: 28px;
  padding: 60px;
  text-align: center;
  color: white;
}
.cta-card h2 { font-size: 2rem; margin-bottom: 12px; }
.cta-card p { font-size: 1.05rem; opacity: 0.85; margin-bottom: 32px; }

/* Footer */
.footer {
  background: var(--brown);
  color: rgba(255,255,255,0.8);
  padding: 60px 0 0;
}
.footer-grid {
  display: grid;
  grid-template-columns: 2fr 1fr 1fr 1fr;
  gap: 40px;
  padding-bottom: 40px;
}
.footer-logo { font-family: 'Playfair Display', serif; font-size: 1.3rem; color: white; margin-bottom: 10px; }
.footer-logo em { color: var(--caramel-light); font-style: italic; }
.footer h4 { color: white; margin-bottom: 12px; font-family: 'Lora', serif; }
.footer a { display: block; color: rgba(255,255,255,0.7); text-decoration: none; margin-bottom: 6px; font-size: 0.875rem; }
.footer a:hover { color: var(--caramel-light); }
.footer p { font-size: 0.875rem; line-height: 1.7; }
.footer-bottom {
  border-top: 1px solid rgba(255,255,255,0.1);
  padding: 20px 0;
  text-align: center;
  font-size: 0.8rem;
  opacity: 0.6;
}

@media (max-width: 1024px) {
  .features-grid { grid-template-columns: repeat(2, 1fr); }
  .categories-grid { grid-template-columns: repeat(3, 1fr); }
  .featured-grid { grid-template-columns: repeat(2, 1fr); }
  .footer-grid { grid-template-columns: 1fr 1fr; }
}

@media (max-width: 768px) {
  .hero { flex-direction: column; text-align: center; padding-top: 110px; }
  .hero-content p { margin: 0 auto 36px; }
  .hero-actions { justify-content: center; }
  .hero-stats { justify-content: center; }
  .hero-visual { min-height: 260px; }
  .hero-circle { width: 260px; height: 260px; }
  .categories-grid { grid-template-columns: repeat(2, 1fr); }
  .featured-grid { grid-template-columns: 1fr; }
  .cta-card { padding: 40px 24px; }
}
