import { Instagram, Phone, MapPin, Mail, Wallet } from 'lucide-react';
import Logo from './Logo.jsx';

export default function Footer() {
  return (
    <footer className="relative pt-16 pb-10 border-t border-white/5 bg-ink-950/80">
      <div className="container-px mx-auto max-w-7xl grid gap-10 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <a href="#home" className="inline-flex items-center gap-3">
            <Logo className="h-10 w-10" />
            <span className="flex flex-col leading-none">
              <span className="font-display text-xl font-extrabold">Tonton</span>
              <span className="text-xs uppercase tracking-[0.25em] text-flame-300/80">
                Shawarma · Ifrane
              </span>
            </span>
          </a>
          <p className="mt-4 text-sm text-cream-50/60 max-w-sm">
            Late-night flame-grilled shawarma in Ifrane. Order takeaway, dine
            in, or have it delivered through our partners.
          </p>

          <div className="mt-5 flex flex-wrap gap-2">
            <a
              href="https://www.instagram.com/tontonfood_ifrane/"
              target="_blank"
              rel="noreferrer"
              className="btn-ghost !px-3 !py-2 text-xs"
              aria-label="Instagram"
            >
              <Instagram className="h-4 w-4" />
              @tontonfood_ifrane
            </a>
            <a href="tel:+212641203875" className="btn-ghost !px-3 !py-2 text-xs">
              <Phone className="h-4 w-4" />
              +212 6 41 20 38 75
            </a>
          </div>
        </div>

        <div className="lg:col-span-3 grid gap-2">
          <p className="text-xs uppercase tracking-widest text-cream-50/55">
            Explore
          </p>
          <a href="#home" className="text-sm text-cream-50/85 hover:text-cream-50">Home</a>
          <a href="#menu" className="text-sm text-cream-50/85 hover:text-cream-50">Menu</a>
          <a href="#late-night" className="text-sm text-cream-50/85 hover:text-cream-50">Late-Night</a>
          <a href="#order" className="text-sm text-cream-50/85 hover:text-cream-50">Order</a>
          <a href="#reservation" className="text-sm text-cream-50/85 hover:text-cream-50">Reserve</a>
          <a href="#reviews" className="text-sm text-cream-50/85 hover:text-cream-50">Reviews</a>
          <a href="#social" className="text-sm text-cream-50/85 hover:text-cream-50">Social</a>
          <a href="#contact" className="text-sm text-cream-50/85 hover:text-cream-50">Contact</a>
        </div>

        <div className="lg:col-span-4 grid gap-3">
          <p className="text-xs uppercase tracking-widest text-cream-50/55">
            Visit
          </p>
          <p className="text-sm text-cream-50/85 inline-flex items-center gap-2">
            <MapPin className="h-4 w-4 text-flame-300" />
            Ifrane 53000, Morocco
          </p>
          <p className="text-sm text-cream-50/85 inline-flex items-center gap-2">
            <Mail className="h-4 w-4 text-flame-300" />
            hello@tontonshawarma.ma
          </p>

          <div className="mt-2">
            <p className="text-xs uppercase tracking-widest text-cream-50/55">
              Hours
            </p>
            <p className="text-sm text-cream-50/85 mt-2">
              Mon – Wed · 2 PM – 12 AM
            </p>
            <p className="text-sm text-flame-300 font-semibold">
              Thu – Fri · 2 PM – 4 AM
            </p>
          </div>

          <div className="mt-3 inline-flex items-center gap-2 chip bg-white/5 text-cream-50/80 ring-white/10 self-start">
            <Wallet className="h-3.5 w-3.5" />
            Cash only · MAD 1 – 50
          </div>
        </div>
      </div>

      <div className="container-px mx-auto max-w-7xl mt-12 pt-6 border-t border-white/5 flex flex-col sm:flex-row gap-3 items-start sm:items-center justify-between text-xs text-cream-50/45">
        <p>
          © {new Date().getFullYear()} Tonton Shawarma. Built with care in Ifrane.
        </p>
        <p>
          Demo site by a friend of the brand · Frontend mockup, no real orders processed.
        </p>
      </div>
    </footer>
  );
}
