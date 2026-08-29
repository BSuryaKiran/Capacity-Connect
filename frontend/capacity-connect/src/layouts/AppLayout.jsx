import { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import Navbar from '../components/Navbar/Navbar';
import Sidebar from '../components/Sidebar/Sidebar';
import './AppLayout.css';

/**
 * AppLayout — Shared layout for all authenticated/internal pages.
 *
 * Provides:
 *  - Fixed top Navbar
 *  - Fixed Sidebar (desktop) / Drawer (mobile)
 *  - Main content area (children rendered here)
 *
 * Usage:
 *  <AppLayout>
 *    <DashboardPage />
 *  </AppLayout>
 */
function AppLayout({ children }) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const location = useLocation();

  // Close sidebar on route change (mobile)
  useEffect(() => {
    setSidebarOpen(false);
  }, [location.pathname]);

  // Prevent body scroll when mobile sidebar is open
  useEffect(() => {
    if (sidebarOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => { document.body.style.overflow = ''; };
  }, [sidebarOpen]);

  const handleMenuToggle = () => setSidebarOpen((prev) => !prev);
  const handleClose = () => setSidebarOpen(false);

  return (
    <div className="app-layout">
      <Navbar onMenuToggle={handleMenuToggle} sidebarOpen={sidebarOpen} />
      <Sidebar isOpen={sidebarOpen} onClose={handleClose} />

      <main className="app-layout__main" id="main-content">
        <div className="app-layout__content">
          {children}
        </div>
      </main>
    </div>
  );
}

export default AppLayout;
