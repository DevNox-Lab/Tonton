import { ArrowRight, CalendarDays, Clock, MapPin, Star } from 'lucide-react';

export default function Hero() {
  return (
    <section
      id="home"
      className="relative pt-28 lg:pt-36 pb-16 lg:pb-24 overflow-hidden"
    >
      {/* Atmospheric backdrop */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-night-gradient" />
        <div
          className="absolute inset-0 opacity-30 mix-blend-soft-light"
          style={{
            backgroundImage:
              "radial-gradient(circle at 20% 20%, rgba(247,91,18,0.4), transparent 40%), radial-gradient(circle at 80% 60%, rgba(214,50,43,0.3), transparent 45%)",
          }}
        />
      </div>

      <div className="container-px mx-auto max-w-7xl grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">
        <div className="lg:col-span-7 animate-fade-up">
          <span className="eyebrow">
            <span className="h-1.5 w-1.5 rounded-full bg-flame-400 animate-pulse-soft" />
            Open late · Fri & Thu till 4 AM
          </span>

          <h1 className="mt-5 section-heading text-balance">
            Late-night{' '}
            <span className="bg-flame-gradient bg-clip-text text-transparent">
              flame-grilled
            </span>{' '}
            shawarma in the heart of Ifrane.
          </h1>

          <p className="mt-5 max-w-xl text-base sm:text-lg text-cream-50/75 leading-relaxed">
            Order your favorite Shawarma and enjoy it at any time of the day or
            night. We’re here for you, from lunch to late-night cravings.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a href="#order" className="btn-primary text-base !px-6 !py-3.5">
              Order Now
              <ArrowRight className="h-4 w-4" />
            </a>
            <a href="#reservation" className="btn-outline text-base !px-6 !py-3.5">
              <CalendarDays className="h-4 w-4" />
              Book a Table
            </a>
          </div>

          <dl className="mt-10 grid grid-cols-3 gap-3 sm:gap-6 max-w-xl">
            <Stat
              icon={<Star className="h-4 w-4 text-saffron-400" />}
              label="Google rating"
              value="4.7"
              hint="18 reviews"
            />
            <Stat
              icon={<Clock className="h-4 w-4 text-flame-300" />}
              label="Late-night"
              value="till 4 AM"
              hint="Thu · Fri"
            />
            <Stat
              icon={<MapPin className="h-4 w-4 text-cream-100" />}
              label="Location"
              value="Ifrane"
              hint="53000 · MA"
            />
          </dl>
        </div>

        <div className="lg:col-span-5 relative animate-fade-up [animation-delay:120ms]">
          <HeroVisual />
        </div>
      </div>

      {/* Marquee strip */}
      <div className="mt-14 lg:mt-20 border-y border-white/5 bg-ink-900/40 overflow-hidden">
        <div className="flex animate-marquee whitespace-nowrap py-4 text-sm font-display font-bold uppercase tracking-[0.2em] text-cream-50/40">
          {Array.from({ length: 2 }).map((_, i) => (
            <div key={i} className="flex shrink-0 items-center gap-10 px-5">
              <Marq>Tonton Classic</Marq>
              <Marq>Open till 4 AM</Marq>
              <Marq>Garlic Toum Forever</Marq>
              <Marq>Fire Tonton</Marq>
              <Marq>Late-Night Combo</Marq>
              <Marq>Ifrane 53000</Marq>
              <Marq>Cheesy Night Wrap</Marq>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Stat({ icon, label, value, hint }) {
  return (
    <div className="card px-4 py-3">
      <div className="flex items-center gap-1.5 text-[11px] uppercase tracking-widest text-cream-50/60">
        {icon}
        <span>{label}</span>
      </div>
      <div className="mt-1 font-display text-xl font-extrabold">{value}</div>
      <div className="text-xs text-cream-50/50">{hint}</div>
    </div>
  );
}

function Marq({ children }) {
  return (
    <span className="inline-flex items-center gap-10">
      <span>{children}</span>
      <span className="h-1.5 w-1.5 rounded-full bg-flame-500" aria-hidden />
    </span>
  );
}

function HeroVisual() {
  return (
    <div className="relative mx-auto w-full max-w-md lg:max-w-none">
      {/* Glow */}
      <div className="absolute -inset-6 -z-10 rounded-[3rem] bg-flame-gradient opacity-30 blur-3xl" />

      <div className="relative aspect-[4/5] rounded-[2.25rem] overflow-hidden ring-1 ring-white/10 shadow-glow-flame">
        <img
          src="https://images.unsplash.com/photo-1561651823-34feb02250e4?auto=format&fit=crop&w=1200&q=70"
          alt="Tonton Shawarma — chicken shawarma plate, garlic toum, fries"
          className="absolute inset-0 h-full w-full object-cover"
          loading="eager"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink-950 via-ink-950/30 to-transparent" />

        {/* Floating "open now" badge */}
        <div className="absolute top-4 left-4 flex items-center gap-2 rounded-full bg-ink-950/70 backdrop-blur px-3 py-1.5 ring-1 ring-white/10">
          <span className="relative flex h-2 w-2">
            <span className="absolute inset-0 rounded-full bg-emerald-400 animate-ping opacity-75" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
          </span>
          <span className="text-xs font-semibold">Open now · 14:00 — 04:00</span>
        </div>

        {/* Floating order card */}
        <div className="absolute bottom-4 left-4 right-4 card !bg-ink-900/85 p-4 sm:p-5">
          <div className="flex items-center justify-between gap-3">
            <div>
              <p className="text-xs uppercase tracking-widest text-flame-300">
                Bestseller
              </p>
              <p className="mt-0.5 font-display text-lg font-extrabold">
                Tonton Classic
              </p>
              <p className="text-xs text-cream-50/60">
                Garlic toum · pickles · fries
              </p>
            </div>
            <div className="text-right">
              <p className="font-display text-xl font-extrabold text-flame-300">
                35 MAD
              </p>
              <a
                href="#menu"
                className="mt-1 inline-flex text-xs font-semibold text-cream-50/80 hover:text-cream-50"
              >
                See menu →
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Floating sticker */}
      <div className="absolute -top-3 -right-3 sm:-top-4 sm:-right-4 rotate-6 rounded-full bg-saffron-400 text-ink-900 px-4 py-1.5 font-display text-xs font-extrabold shadow-glow-soft">
        4.7 ★ on Google
      </div>
    </div>
  );
}
