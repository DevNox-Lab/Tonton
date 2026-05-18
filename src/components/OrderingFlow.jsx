import { useState } from 'react';
import {
  ShoppingBag,
  UtensilsCrossed,
  Bike,
  CheckCircle2,
  ArrowRight,
} from 'lucide-react';
import { useCart } from '../context/CartContext.jsx';

const options = [
  {
    id: 'takeaway',
    label: 'Takeaway',
    icon: ShoppingBag,
    eta: '8 – 12 min',
    desc: 'Order ahead, walk in, grab, go. The fastest way to eat Tonton.',
    highlight: 'Most popular',
  },
  {
    id: 'dinein',
    label: 'Dine-in',
    icon: UtensilsCrossed,
    eta: 'Ready at your table',
    desc: 'Cozy seating, wheelchair-accessible. We’ll bring your order over.',
    highlight: 'Wheelchair friendly',
  },
  {
    id: 'delivery',
    label: 'Delivery',
    icon: Bike,
    eta: 'via Glovo / partners',
    desc: 'We send your order through 3rd-party delivery partners across Ifrane.',
    highlight: '3rd-party app',
  },
];

const steps = [
  { n: 1, title: 'Pick your wraps', desc: 'Browse the menu and add to cart.' },
  { n: 2, title: 'Choose how you want it', desc: 'Takeaway, dine-in, or delivery.' },
  { n: 3, title: 'Confirm & cook', desc: 'We start grilling the moment you confirm.' },
  { n: 4, title: 'Eat happy', desc: 'Hot, fast, and very Tonton.' },
];

export default function OrderingFlow() {
  const { orderType, setOrderType, totals, setIsOpen } = useCart();
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e) {
    e.preventDefault();
    if (totals.count === 0) {
      setIsOpen(true);
      return;
    }
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 6000);
  }

  return (
    <section id="order" className="py-20 lg:py-28 scroll-mt-20">
      <div className="container-px mx-auto max-w-7xl">
        <div className="text-center max-w-2xl mx-auto">
          <span className="eyebrow justify-center">Order in 4 steps</span>
          <h2 className="mt-3 section-heading text-balance">
            Three ways to{' '}
            <span className="bg-flame-gradient bg-clip-text text-transparent">
              get Tonton
            </span>
            .
          </h2>
          <p className="mt-3 text-cream-50/60">
            Pick what works for you. We’ll handle the rest from grill to table —
            or doorstep.
          </p>
        </div>

        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {options.map((o) => {
            const Icon = o.icon;
            const active = o.id === orderType;
            return (
              <button
                key={o.id}
                type="button"
                onClick={() => setOrderType(o.id)}
                className={`group text-left card p-6 transition-all relative ${
                  active
                    ? 'ring-2 ring-flame-500 shadow-glow-flame -translate-y-0.5'
                    : 'hover:-translate-y-0.5 hover:ring-white/15'
                }`}
                aria-pressed={active}
              >
                <span
                  className={`chip absolute top-4 right-4 ${
                    active
                      ? 'bg-flame-500/15 text-flame-300 ring-flame-400/30'
                      : 'bg-white/5 text-cream-50/60 ring-white/10'
                  }`}
                >
                  {o.highlight}
                </span>
                <div
                  className={`flex h-12 w-12 items-center justify-center rounded-2xl ${
                    active
                      ? 'bg-flame-gradient text-white'
                      : 'bg-white/5 text-cream-50'
                  }`}
                >
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="mt-4 font-display text-xl font-extrabold">
                  {o.label}
                </h3>
                <p className="mt-1 text-sm text-cream-50/60">{o.desc}</p>
                <p className="mt-3 text-xs uppercase tracking-widest text-cream-50/50">
                  ETA · {o.eta}
                </p>
                {active && (
                  <span className="absolute bottom-4 right-4 inline-flex items-center gap-1 text-xs font-semibold text-flame-300">
                    <CheckCircle2 className="h-4 w-4" /> Selected
                  </span>
                )}
              </button>
            );
          })}
        </div>

        <div className="mt-12 grid lg:grid-cols-12 gap-8 lg:gap-10">
          {/* Steps */}
          <div className="lg:col-span-7">
            <h3 className="font-display text-2xl font-extrabold">
              How it works
            </h3>
            <ol className="mt-5 space-y-4">
              {steps.map((s) => (
                <li key={s.n} className="flex items-start gap-4 card p-5">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-flame-gradient font-display font-extrabold text-sm text-white shadow-glow-flame">
                    {s.n}
                  </div>
                  <div>
                    <p className="font-display text-base font-extrabold">
                      {s.title}
                    </p>
                    <p className="mt-0.5 text-sm text-cream-50/65">{s.desc}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>

          {/* Quick contact form to confirm pickup/delivery */}
          <div className="lg:col-span-5">
            <form
              onSubmit={handleSubmit}
              className="card p-6 sm:p-7 sticky top-24"
            >
              <h3 className="font-display text-2xl font-extrabold">
                Quick checkout
              </h3>
              <p className="mt-1 text-sm text-cream-50/60">
                Demo only — no real orders are placed. Add items, then confirm.
              </p>

              <div className="mt-5 space-y-3">
                <Field
                  id="name"
                  label="Your name"
                  value={name}
                  onChange={setName}
                  placeholder="e.g. Younes"
                />
                <Field
                  id="phone"
                  label="Phone number"
                  value={phone}
                  onChange={setPhone}
                  placeholder="+212 ..."
                  type="tel"
                />
                <div className="flex items-center justify-between rounded-2xl bg-ink-950/40 ring-1 ring-white/5 px-4 py-3">
                  <div>
                    <p className="text-xs uppercase tracking-widest text-cream-50/50">
                      Order method
                    </p>
                    <p className="font-display font-extrabold capitalize">
                      {orderType === 'dinein' ? 'Dine-in' : orderType}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setIsOpen(true)}
                    className="btn-ghost !px-3 !py-2 text-xs"
                  >
                    {totals.count} in cart
                  </button>
                </div>
              </div>

              <div className="mt-5 flex items-center justify-between rounded-2xl bg-ink-900/60 ring-1 ring-white/5 p-4">
                <span className="text-cream-50/70 text-sm">Estimated total</span>
                <span className="font-display text-2xl font-extrabold text-flame-300">
                  {totals.subtotal} MAD
                </span>
              </div>

              <button type="submit" className="mt-5 btn-primary w-full !py-3.5">
                {submitted ? 'Order received!' : 'Confirm order'}
                {!submitted && <ArrowRight className="h-4 w-4" />}
              </button>

              {submitted && (
                <p className="mt-3 flex items-start gap-2 text-sm text-emerald-300">
                  <CheckCircle2 className="h-4 w-4 mt-0.5 shrink-0" />
                  Demo confirmed. In production, this would send the order to
                  the kitchen and SMS you a pickup ETA.
                </p>
              )}

              <p className="mt-4 text-[11px] text-cream-50/40 text-center">
                Cash only · Pricing in MAD · Tonton Shawarma, Ifrane
              </p>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}

function Field({ id, label, value, onChange, placeholder, type = 'text' }) {
  return (
    <label htmlFor={id} className="block">
      <span className="block text-xs uppercase tracking-widest text-cream-50/50 mb-1.5">
        {label}
      </span>
      <input
        id={id}
        type={type}
        required
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="w-full rounded-2xl bg-ink-950/60 ring-1 ring-white/10 focus:ring-flame-500/50 px-4 py-3 text-sm outline-none placeholder:text-cream-50/40"
      />
    </label>
  );
}
