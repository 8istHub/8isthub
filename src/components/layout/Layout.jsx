import { useCallback, useEffect, useState } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import Navbar from './Navbar';
import Footer from './Footer';
import OffCanvasMenu from './OffCanvasMenu';
import ScrollToTop from './ScrollToTop';

export default function Layout() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { pathname } = useLocation();
  const closeMenu = useCallback(() => setMenuOpen(false), []);

  // Close the off-canvas menu after navigating.
  useEffect(() => {
    closeMenu();
  }, [pathname, closeMenu]);

  return (
    <>
      <ScrollToTop />
      <Navbar onMenuClick={() => setMenuOpen(true)} />
      <OffCanvasMenu open={menuOpen} onClose={closeMenu} />
      <main>
        <Outlet />
      </main>
      <Footer />
    </>
  );
}
