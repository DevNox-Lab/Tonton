import { useEffect, useState } from 'react';
import { Menu as MenuIcon, ShoppingBag, X, Phone } from 'lucide-react';
import Logo from './Logo.jsx';
import { useCart } from '../context/CartContext.jsx';

const links = [
  { href: '#home', label: 'Home' },
  { href: '#menu', label: 'Menu' },
  { href: '#order', label: 'Order' },
  { href: '#reviews', label: 'Reviews' },
  { href: '#social', label: 'Social' },
  { href: '#contact', label: 'Contact' },
];

export default function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { totals, setIsOpen } = useCart();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-40 transition-colors duration-300 ${
        scrolled
          ? 'bg-ink-950/85 backdrop-blur-md ring-1 ring-white/5'
          : 'bg-transparent'
      }`}
    >
      <div className="container-px mx-auto max-w-7xl flex items-center justify-between h-16 lg:h-20">
        <a href="#home" className="flex items-center gap-3 group">
          <Logo className="h-9 w-9 sm:h-10 sm:w-10" />
          <span className="flex flex-col leading-none">
            <span className="font-display text-lg sm:text-xl font-extrabold tracking-tight">
              Tonton
            </span>
            <span className="text-[10px] sm:text-xs uppercase tracking-[0.25em] text-flame-300/80">
              Shawarma · Ifrane
            </span>
          </span>
        </a>

        <nav className="hidden lg:flex items-center gap-1">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="px-3 py-2 text-sm font-medium text-cream-50/80 hover:text-cream-50 rounded-full transition-colors"
            >
              {l.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2 sm:gap-3">
          <a
            href="tel:+212641203875"
            className="hidden sm:inline-flex btn-ghost !px-3 !py-2"
            aria-label="Call Tonton Shawarma"
          >
            <Phone className="h-4 w-4" />
            <span className="hidden md:inline">Call</span>
          </a>

          <button
            type="button"
            onClick={() => setIsOpen(true)}
            className="relative btn-primary !px-4 !py-2"
            aria-label="Open cart"
          >
            <ShoppingBag className="h-4 w-4" />
            <span className="hidden sm:inline">Cart</span>
            {totals.count > 0 && (
              <span className="absolute -top-1 -right-1 h-5 min-w-5 px-1 rounded-full bg-cream-50 text-ink-900 text-[11px] font-bold flex items-center justify-center ring-2 ring-ink-950">
                {totals.count}
              </span>
            )}
          </button>

          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            className="lg:hidden btn-ghost !px-3 !py-2"
            aria-label="Toggle navigation"
            aria-expanded={open}
          >
            {open ? <X className="h-5 w-5" /> : <MenuIcon className="h-5 w-5" />}
          </button>
        </div>
      </div>

      <div
        className={`lg:hidden overflow-hidden transition-[max-height,opacity] duration-300 ${
          open ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
        }`}
      >
        <nav className="container-px mx-auto max-w-7xl pb-6 grid gap-1">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className="px-4 py-3 rounded-2xl text-base font-medium text-cream-50/90 bg-white/[0.03] hover:bg-white/[0.07] ring-1 ring-white/5"
            >
              {l.label}
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
}
