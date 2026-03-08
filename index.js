.navbar {
  position: fixed;
  top: 0; left: 0; right: 0;
  z-index: 1000;
  background: rgba(253, 246, 236, 0.92);
  backdrop-filter: blur(12px);
  border-bottom: 1px solid rgba(200, 120, 58, 0.15);
  height: 72px;
}

.nav-container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 24px;
  height: 100%;
  display: flex;
  align-items: center;
  gap: 40px;
}

.nav-logo {
  display: flex;
  align-items: center;
  gap: 10px;
  text-decoration: none;
  flex-shrink: 0;
}
.logo-icon { font-size: 1.6rem; }
.logo-text {
  font-family: 'Playfair Display', serif;
  font-size: 1.3rem;
  color: var(--brown);
  font-weight: 700;
}
.logo-text em { color: var(--caramel); font-style: italic; }

.nav-links {
  display: flex;
  align-items: center;
  gap: 8px;
  flex: 1;
}
.nav-links a {
  padding: 8px 16px;
  border-radius: 20px;
  text-decoration: none;
  font-family: 'Lora', serif;
  font-size: 0.9rem;
  color: var(--text-mid);
  transition: all 0.2s;
}
.nav-links a:hover, .nav-links a.active {
  color: var(--caramel-dark);
  background: rgba(200, 120, 58, 0.1);
}

.nav-actions { display: flex; align-items: center; gap: 12px; margin-left: auto; }

.cart-btn {
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 42px; height: 42px;
  border-radius: 50%;
  background: white;
  color: var(--brown);
  text-decoration: none;
  box-shadow: 0 2px 12px rgba(74,44,23,0.1);
  transition: all 0.2s;
}
.cart-btn:hover { background: var(--caramel); color: white; }
.cart-badge {
  position: absolute;
  top: -4px; right: -4px;
  background: var(--caramel);
  color: white;
  border-radius: 50%;
  width: 18px; height: 18px;
  font-size: 0.7rem;
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: 700;
}

.user-menu { position: relative; }
.user-btn {
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 8px 16px;
  background: white;
  border: 1.5px solid var(--border);
  border-radius: 20px;
  font-family: 'Lora', serif;
  font-size: 0.9rem;
  color: var(--brown);
  cursor: pointer;
  transition: all 0.2s;
}
.user-btn:hover { border-color: var(--caramel); color: var(--caramel); }

.user-dropdown {
  position: absolute;
  top: calc(100% + 8px);
  right: 0;
  background: white;
  border-radius: 16px;
  box-shadow: 0 8px 32px rgba(74,44,23,0.15);
  padding: 8px;
  min-width: 170px;
  opacity: 0;
  visibility: hidden;
  transform: translateY(-8px);
  transition: all 0.2s;
}
.user-menu:hover .user-dropdown {
  opacity: 1;
  visibility: visible;
  transform: translateY(0);
}
.user-dropdown a,
.user-dropdown button {
  display: flex;
  align-items: center;
  gap: 8px;
  width: 100%;
  padding: 10px 14px;
  border: none;
  background: none;
  border-radius: 10px;
  font-family: 'Lora', serif;
  font-size: 0.875rem;
  color: var(--text-mid);
  text-decoration: none;
  cursor: pointer;
  transition: all 0.2s;
}
.user-dropdown a:hover,
.user-dropdown button:hover {
  background: var(--cream);
  color: var(--caramel);
}

.mobile-toggle { display: none; background: none; border: none; cursor: pointer; color: var(--brown); }

@media (max-width: 768px) {
  .mobile-toggle { display: flex; }
  .nav-links {
    position: fixed;
    top: 72px; left: 0; right: 0;
    background: var(--warm-white);
    flex-direction: column;
    padding: 20px;
    border-bottom: 1px solid var(--border);
    display: none;
    z-index: 999;
  }
  .nav-links.open { display: flex; }
  .nav-links a { width: 100%; text-align: center; }
}
