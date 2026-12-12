import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { X } from 'lucide-react';
import Logo from '@/components/common/Logo';
import useLockBodyScroll from '@/hooks/useLockBodyScroll';
import { navLinks } from '@/data/navigation';
import { site } from '@/data/site';

export default function OffCanvasMenu({ open, onClose }) {
  useLockBodyScroll(open);

  useEffect(() => {
    if (!open) return undefined;
    const onKey = (event) => event.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            key="backdrop"
            className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
          />
          <motion.aside
            key="panel"
            role="dialog"
            aria-modal="true"
            aria-label="Site menu"
            className="fixed right-0 top-0 z-50 flex h-full w-full max-w-md flex-col overflow-y-auto border-l border-line bg-surface p-8"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'tween', duration: 0.35 }}
          >
            <div className="flex items-center justify-between">
              <Logo />
              <button
                type="button"
                onClick={onClose}
                aria-label="Close menu"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-line transition hover:border-accent hover:text-accent"
              >
                <X size={20} />
              </button>
            </div>

            <p className="mt-10 font-display text-2xl text-white/90">Hello There!</p>
            <p className="mt-2 text-muted">{site.tagline}</p>

            <nav className="mt-10 flex flex-col gap-1" aria-label="Menu">
              {[{ label: 'Home', to: '/' }, ...navLinks, { label: 'Contact', to: '/contact' }].map(
                (link) => (
                  <Link
                    key={link.to}
                    to={link.to}
                    onClick={onClose}
                    className="border-b border-line py-4 font-display text-3xl font-medium transition hover:pl-2 hover:text-accent"
                  >
                    {link.label}
                  </Link>
                ),
              )}
            </nav>

            <div className="mt-auto pt-10">
              <h3 className="text-xs font-semibold uppercase tracking-[0.25em] text-accent">
                Information
              </h3>
              <a href={`mailto:${site.email}`} className="mt-3 block text-white/90 hover:text-accent">
                {site.email}
              </a>
              <p className="mt-1 text-muted">{site.location}</p>

              <h3 className="mt-8 text-xs font-semibold uppercase tracking-[0.25em] text-accent">
                Follow Us
              </h3>
              <div className="mt-3 flex gap-3">
                {site.socials.map(({ label, href, icon: Icon }) => (
                  <a
                    key={label}
                    href={href}
                    aria-label={label}
                    className="flex h-10 w-10 items-center justify-center rounded-full border border-line transition hover:border-accent hover:text-accent"
                  >
                    <Icon size={18} />
                  </a>
                ))}
              </div>
            </div>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
