import { Link } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { Star, Clock, Truck, Award, ChevronRight } from 'lucide-react';
import { menuAPI } from '../api';
import { useCart } from '../context/CartContext';
import toast from 'react-hot-toast';
import './Home.css';

const FOOD_EMOJIS = { 'Cakes': '🎂', 'Breads': '🍞', 'Pastries': '🥐', 'Cookies': '🍪', 'Muffins': '🧁', 'Seasonal': '🍂' };

export default function Home() {
  const [featured, setFeatured] = useState([]);
  const [categories, setCategories] = useState([]);
  const { addItem } = useCart();

  useEffect(() => {
    menuAPI.items({ featured: 'true' }).then(r => setFeatured(r.data.slice(0, 4)));
    menuAPI.categories().then(r => setCategories(r.data));
  }, []);

  const handleAdd = (item) => {
    addItem(item);
    toast.success(`${item.name} added to cart!`, { icon: '🛒' });
  };

  return (
    <div className="home page">
      {/* Hero */}
      <section className="hero">
        <div className="hero-content fade-up">
          <div className="hero-badge">🥖 Fresh baked daily</div>
          <h1>Where Every Bite<br />Tells a <em>Story</em></h1>
          <p>Handcrafted breads, pastries, and cakes made with love and the finest ingredients — delivered to your door.</p>
          <div className="hero-actions">
            <Link to="/menu" className="btn btn-primary btn-lg">Explore Menu</Link>
            <Link to="/register" className="btn btn-outline btn-lg">Join & Earn Rewards</Link>
          </div>
          <div className="hero-stats">
            <div className="stat"><strong>500+</strong><span>Daily items</span></div>
            <div className="stat-divider" />
            <div className="stat"><strong>4.9★</strong><span>Customer rating</span></div>
            <div className="stat-divider" />
            <div className="stat"><strong>45min</strong><span>Avg. delivery</span></div>
          </div>
        </div>
        <div className="hero-visual">
          <div className="hero-circle" />
          <div className="hero-emoji-cluster">
            <span className="float-1">🎂</span>
            <span className="float-2">🥐</span>
            <span className="float-3">🍰</span>
            <span className="float-4">🧁</span>
            <span className="main-emoji">🥖</span>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="features section">
        <div className="container">
          <div className="features-grid">
            {[
              { icon: <Clock size={28} />, title: 'Fresh Daily', desc: 'Baked fresh every morning before 6am' },
              { icon: <Truck size={28} />, title: 'Fast Delivery', desc: 'Hot and fresh within 45 minutes' },
              { icon: <Star size={28} />, title: 'Loyalty Rewards', desc: 'Earn points on every order' },
              { icon: <Award size={28} />, title: 'Premium Quality', desc: 'Only the finest ingredients used' },
            ].map((f, i) => (
              <div key={i} className="feature-card card">
                <div className="feature-icon">{f.icon}</div>
                <h3>{f.title}</h3>
                <p>{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="section" style={{ background: 'var(--warm-white)' }}>
        <div className="container">
          <h2>Browse by Category</h2>
          <div className="divider" />
          <div className="categories-grid">
            {categories.map(cat => (
              <Link key={cat.id} to={`/menu?category=${cat.name}`} className="category-card">
                <span className="cat-emoji">{FOOD_EMOJIS[cat.name] || '🍰'}</span>
                <span className="cat-name">{cat.name}</span>
                <ChevronRight size={16} className="cat-arrow" />
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Items */}
      <section className="section">
        <div className="container">
          <div className="section-header">
            <div>
              <h2>Baker's Picks</h2>
              <div className="divider" />
            </div>
            <Link to="/menu" className="btn btn-outline">See All <ChevronRight size={16} /></Link>
          </div>
          <div className="featured-grid">
            {featured.map(item => (
              <div key={item.id} className="item-card card">
                <div className="item-image">
                  <span className="item-emoji">{FOOD_EMOJIS[item.category_name] || '🍰'}</span>
                  {item.is_featured && <span className="featured-tag">⭐ Featured</span>}
                </div>
                <div className="item-body">
                  <span className="item-category">{item.category_name}</span>
                  <h3 className="item-name">{item.name}</h3>
                  <p className="item-desc">{item.description}</p>
                  <div className="item-meta">
                    <div className="item-info">
                      <span className="stars">{'★'.repeat(Math.round(item.avg_rating || 5))}</span>
                      <span className="item-time"><Clock size={12} /> {item.prep_time_minutes}m</span>
                    </div>
                    <span className="item-price">${parseFloat(item.price).toFixed(2)}</span>
                  </div>
                  <button className="btn btn-primary" style={{width:'100%'}} onClick={() => handleAdd(item)}>
                    Add to Cart
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="cta-section">
        <div className="container">
          <div className="cta-card">
            <h2>Join Our Loyalty Program</h2>
            <p>Earn 1 point for every $10 spent. 100 points = $5 off your next order!</p>
            <Link to="/register" className="btn btn-primary btn-lg">Start Earning Today 🎉</Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="container">
          <div className="footer-grid">
            <div>
              <div className="footer-logo">🥐 Sweet <em>Crumbs</em></div>
              <p>Baking happiness, one loaf at a time.</p>
            </div>
            <div>
              <h4>Hours</h4>
              <p>Mon–Sat: 7am – 8pm</p>
              <p>Sunday: 8am – 6pm</p>
            </div>
            <div>
              <h4>Contact</h4>
              <p>42 Baker Street, Downtown</p>
              <p>(555) 123-4567</p>
            </div>
            <div>
              <h4>Quick Links</h4>
              <Link to="/menu">Menu</Link>
              <Link to="/loyalty">Rewards</Link>
              <Link to="/orders">Orders</Link>
            </div>
          </div>
          <div className="footer-bottom">© 2025 Sweet Crumbs Bakery. Made with ❤️ & flour.</div>
        </div>
      </footer>
    </div>
  );
}
