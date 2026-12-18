import { ChevronDown, CircleHelp, Download, Home, Menu, Users, X } from 'lucide-react';
import { useState } from 'react';
import { Outlet, useNavigate } from 'react-router';
import { ToastContainer } from 'react-toastify';

import BrandMark from './BrandMark';
import ThemeSwitcher from './ThemeSwitcher';

import '../Sidebar.less';

const navItems = [
  { label: 'Dashboard', icon: Home, url: '/' },
  { label: 'Transactions', icon: Users, url: '/transactions' }
];

function Layout() {
  const navigate = useNavigate();
  const [activeNav, setActiveNav] = useState('Dashboard');
  const [mobileNav, setMobileNav] = useState(false);

  return (
    <>
      <div className="app">
        <aside className={`sidebar ${mobileNav ? 'sidebar-open' : ''}`}>
          <div className="brand">
            <BrandMark />
            <span>DCA Flow</span>
            <button className="icon-btn mobile-close" onClick={() => setMobileNav(false)} aria-label="Close menu">
              <X size={18} />
            </button>
          </div>
          <nav className="nav-list">
            {navItems.map(({ label, icon: Icon, url }) => (
              <button
                key={label}
                className={`nav-item ${activeNav === label ? 'active' : ''}`}
                onClick={() => {
                  setActiveNav(label);
                  setMobileNav(false);
                  navigate(url);
                }}
              >
                <Icon size={18} />
                <span>{label}</span>
              </button>
            ))}
          </nav>
          <div className="sidebar-footer">
            <CircleHelp size={16} /> GitHub <span className="version">v1.0.0</span>
          </div>
        </aside>

        {mobileNav && <button className="scrim" onClick={() => setMobileNav(false)} aria-label="Закрыть меню" />}
        <main className="main">
          <header className="topbar">
            <button className="icon-btn mobile-menu" onClick={() => setMobileNav(true)} aria-label="Открыть меню">
              <Menu size={21} />
            </button>
            <div className="breadcrumb">
              <span>DCA Flow</span>
              <span className="crumb-slash">/</span>
              <strong>{activeNav}</strong>
            </div>
            <div className="top-actions">
              <ThemeSwitcher />
              <button className="profile">
                <span className="avatar">А</span>
                <span className="profile-text">
                  <b>Armar</b>
                  <small>Owner</small>
                </span>
                <ChevronDown size={15} />
              </button>
            </div>
          </header>

          <section className="welcome">
            <div>
              <h1>Welcome to DCA Flow!</h1>
              <p>Current status of your cryptocurrency portfolio</p>
            </div>
            <button className="export-btn" onClick={() => window.print()}>
              <Download size={16} /> Export data
            </button>
          </section>

          <Outlet />

          <footer className="footer">
            <span>© 2026 DCA Flow from SideEffect Software</span>
          </footer>
        </main>
      </div>
      <ToastContainer position="bottom-right" pauseOnHover />
    </>
  );
}

export default Layout;
