import { useEffect, useRef, useState } from 'react';
import { NavLink } from 'react-router-dom';
import { Menu } from 'lucide-react';
import Container from '@/components/ui/Container';
import Button from '@/components/ui/Button';
import Logo from '@/components/common/Logo';
import { navLinks } from '@/data/navigation';
import { cn } from '@/utils/cn';

export default function Navbar({ onMenuClick }) {
  const [hidden, setHidden] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const lastY = useRef(0);

  useEffect(() => {
    lastY.current = window.scrollY;

    const handleScroll = () => {
      const currentY = window.scrollY;
      const delta = currentY - lastY.current;

      setScrolled(currentY > 24);

      if (currentY < 80) {
        setHidden(false);
      } else if (delta > 4) {
        setHidden(true);
      } else if (delta < -4) {
        setHidden(false);
      }

      lastY.current = currentY;
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header
      className={cn(
        'fixed inset-x-0 top-0 z-40 border-b border-transparent transition-all duration-500 ease-out',
        hidden
          ? '-translate-y-full opacity-0'
          : 'translate-y-0 opacity-100',
        scrolled
          ? 'border-white/10 bg-ink/55 shadow-[0_8px_32px_rgba(0,0,0,0.18)] backdrop-blur-xl backdrop-saturate-150'
          : 'bg-transparent backdrop-blur-0',
      )}
    >
      <Container className="flex h-24 items-center justify-between">
        <Logo />

        <nav className="hidden items-center gap-8 lg:flex" aria-label="Main">
          {navLinks.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              className={({ isActive }) =>
                cn(
                  'text-sm font-medium transition hover:text-accent',
                  isActive ? 'text-accent' : 'text-white/80',
                )
              }
            >
              {link.label}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <Button to="/contact" className="hidden sm:inline-flex">
            Book a Call
          </Button>
          <button
            type="button"
            onClick={onMenuClick}
            aria-label="Open menu"
            className="flex h-11 w-11 items-center justify-center rounded-full border border-line text-white transition hover:border-accent hover:text-accent lg:hidden"
          >
            <Menu size={20} />
          </button>
        </div>
      </Container>
    </header>
  );
}