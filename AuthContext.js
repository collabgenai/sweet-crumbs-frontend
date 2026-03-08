@import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,700;0,900;1,400&family=Lora:wght@400;500;600&family=DM+Sans:wght@300;400;500&display=swap');

:root {
  --cream: #fdf6ec;
  --warm-white: #fffbf4;
  --caramel: #c8783a;
  --caramel-dark: #a85e24;
  --caramel-light: #e8a265;
  --brown: #4a2c17;
  --brown-light: #7a4f35;
  --sage: #8b9d6e;
  --dusty-rose: #d4927a;
  --gold: #d4a843;
  --text-dark: #2d1a0a;
  --text-mid: #5c3d25;
  --text-light: #9a7560;
  --border: rgba(200, 120, 58, 0.2);
  --shadow: 0 4px 24px rgba(74, 44, 23, 0.1);
  --shadow-hover: 0 8px 40px rgba(74, 44, 23, 0.18);
}

*, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

body {
  font-family: 'DM Sans', sans-serif;
  background-color: var(--cream);
  color: var(--text-dark);
  line-height: 1.6;
}

h1, h2, h3, h4 { font-family: 'Playfair Display', serif; }

.loading-screen {
  height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  background: var(--cream);
}

.spinner {
  width: 48px; height: 48px;
  border: 3px solid var(--border);
  border-top-color: var(--caramel);
  border-radius: 50%;
  animation: spin 0.8s linear infinite;
}

@keyframes spin { to { transform: rotate(360deg); } }

/* Buttons */
.btn {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 12px 28px;
  border: none;
  border-radius: 50px;
  font-family: 'Lora', serif;
  font-size: 0.95rem;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.25s ease;
  text-decoration: none;
}

.btn-primary {
  background: var(--caramel);
  color: white;
}
.btn-primary:hover {
  background: var(--caramel-dark);
  transform: translateY(-2px);
  box-shadow: 0 6px 20px rgba(200, 120, 58, 0.35);
}

.btn-outline {
  background: transparent;
  color: var(--caramel);
  border: 2px solid var(--caramel);
}
.btn-outline:hover {
  background: var(--caramel);
  color: white;
}

.btn-dark {
  background: var(--brown);
  color: white;
}
.btn-dark:hover { background: var(--brown-light); }

.btn-sm { padding: 8px 18px; font-size: 0.85rem; }
.btn-lg { padding: 16px 40px; font-size: 1.05rem; }

/* Cards */
.card {
  background: var(--warm-white);
  border-radius: 20px;
  box-shadow: var(--shadow);
  overflow: hidden;
  transition: transform 0.25s ease, box-shadow 0.25s ease;
}
.card:hover { transform: translateY(-4px); box-shadow: var(--shadow-hover); }

/* Form elements */
.form-group { margin-bottom: 20px; }
.form-group label {
  display: block;
  font-family: 'Lora', serif;
  font-size: 0.9rem;
  color: var(--text-mid);
  margin-bottom: 6px;
}
.form-group input,
.form-group select,
.form-group textarea {
  width: 100%;
  padding: 12px 16px;
  border: 1.5px solid var(--border);
  border-radius: 12px;
  font-family: 'DM Sans', sans-serif;
  font-size: 0.95rem;
  background: white;
  color: var(--text-dark);
  transition: border-color 0.2s;
  outline: none;
}
.form-group input:focus,
.form-group select:focus,
.form-group textarea:focus {
  border-color: var(--caramel);
  box-shadow: 0 0 0 3px rgba(200, 120, 58, 0.12);
}

/* Badges */
.badge {
  display: inline-block;
  padding: 3px 12px;
  border-radius: 20px;
  font-size: 0.75rem;
  font-weight: 500;
}
.badge-caramel { background: rgba(200, 120, 58, 0.12); color: var(--caramel-dark); }
.badge-green { background: rgba(139, 157, 110, 0.15); color: #5a7040; }
.badge-red { background: rgba(212, 146, 122, 0.15); color: #a04830; }
.badge-gold { background: rgba(212, 168, 67, 0.15); color: #8a6010; }

/* Page wrapper */
.page { padding-top: 80px; min-height: 100vh; }

/* Section */
.section { padding: 60px 0; }
.container { max-width: 1200px; margin: 0 auto; padding: 0 24px; }

/* Divider */
.divider {
  width: 60px; height: 3px;
  background: var(--caramel);
  border-radius: 2px;
  margin: 16px 0 32px;
}

/* Star rating */
.stars { color: var(--gold); letter-spacing: 2px; }

/* Status badges */
.status-pending { background: #fff3cd; color: #856404; }
.status-confirmed { background: #cce5ff; color: #004085; }
.status-preparing { background: #fff3cd; color: #856404; }
.status-ready { background: #d4edda; color: #155724; }
.status-out_for_delivery { background: #d1ecf1; color: #0c5460; }
.status-delivered { background: #d4edda; color: #155724; }
.status-cancelled { background: #f8d7da; color: #721c24; }

/* Scrollbar */
::-webkit-scrollbar { width: 6px; }
::-webkit-scrollbar-track { background: var(--cream); }
::-webkit-scrollbar-thumb { background: var(--caramel-light); border-radius: 3px; }

/* Animations */
@keyframes fadeUp {
  from { opacity: 0; transform: translateY(20px); }
  to { opacity: 1; transform: translateY(0); }
}

.fade-up { animation: fadeUp 0.5s ease forwards; }

/* Admin layout */
.admin-layout { display: flex; min-height: 100vh; padding-top: 80px; }
.admin-sidebar {
  width: 240px;
  background: var(--brown);
  padding: 32px 16px;
  flex-shrink: 0;
  position: sticky;
  top: 80px;
  height: calc(100vh - 80px);
}
.admin-content { flex: 1; padding: 32px; overflow-x: auto; }
.admin-sidebar a {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 12px 16px;
  color: rgba(255,255,255,0.7);
  text-decoration: none;
  border-radius: 10px;
  margin-bottom: 4px;
  font-family: 'Lora', serif;
  font-size: 0.9rem;
  transition: all 0.2s;
}
.admin-sidebar a:hover,
.admin-sidebar a.active {
  background: rgba(255,255,255,0.12);
  color: white;
}

/* Table */
.table-wrapper { overflow-x: auto; border-radius: 16px; box-shadow: var(--shadow); }
table { width: 100%; border-collapse: collapse; background: white; }
thead { background: var(--cream); }
th { padding: 14px 16px; text-align: left; font-family: 'Lora', serif; font-size: 0.85rem; color: var(--text-mid); font-weight: 600; }
td { padding: 14px 16px; font-size: 0.9rem; border-bottom: 1px solid rgba(200,120,58,0.08); }
tr:last-child td { border-bottom: none; }
tr:hover td { background: rgba(253, 246, 236, 0.5); }
