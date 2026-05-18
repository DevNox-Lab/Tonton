import { Moon, Clock4, Flame, ArrowRight } from 'lucide-react';
import { useCart } from '../context/CartContext.jsx';
import { menu } from '../data/menu.js';

export default function LateNight() {
  const { addItem } = useCart();
  const lateItems = menu.filter((m) => m.category === 'late-night');

  return (
    <section
      id="late-night"
      className="relative py-20 lg:py-28 scroll-mt-20 overflow-hidden"
    >
      <div className="absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-gradient-to-b from-ink-950 via-ink-900 to-ink-950" />
        <div
          className="absolute inset-0 opacity-50"
          style={{
            backgroundImage:
              "radial-gradient(circle at 80% 20%, rgba(247,91,18,0.18), transparent 35%), radial-gradient(circle at 10% 80%, rgba(214,50,43,0.18), transparent 35%)",
          }}
        />
      </div>

      <div className="container-px mx-auto max-w-7xl">
        <div className="grid lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-5">
            <span className="eyebrow">
              <Moon className="h-3.5 w-3.5" />
              Late-Night Menu
            </span>
            <h2 className="mt-3 section-heading text-balance">
              When the rest of Ifrane sleeps,{' '}
              <span className="bg-flame-gradient bg-clip-text text-transparent">
                Tonton stays lit.
              </span>
            </h2>
            <p className="mt-4 text-cream-50/70 max-w-md">
              Thursday & Friday until 4 AM. A focused late-night menu —
              cheesy, smoky, fast — built for cravings that hit after midnight.
            </p>

            <div className="mt-8 grid grid-cols-2 gap-3 max-w-md">
              <Pill icon={<Clock4 className="h-4 w-4" />} label="Thu / Fri" value="till 4 AM" />
              <Pill icon={<Moon className="h-4 w-4" />} label="Mon–Wed" value="till midnight" />
            </div>

            <a href="#order" className="mt-8 inline-flex btn-primary !px-6 !py-3.5">
              Start a late-night order
              <ArrowRight className="h-4 w-4" />
            </a>
          </div>

          <div className="lg:col-span-7">
            <div className="grid sm:grid-cols-2 gap-5">
              {lateItems.map((item) => (
                <article
                  key={item.id}
                  className="group relative card overflow-hidden"
                >
                  <div className="aspect-[4/3] relative">
                    <img
                      src={item.image}
                      alt={item.name}
                      loading="lazy"
                      className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-ink-950 via-ink-950/30 to-transparent" />
                    <div className="absolute top-3 left-3 chip bg-ink-950/80 text-flame-300 ring-flame-500/30 backdrop-blur">
                      <Flame className="h-3 w-3" />
                      {item.badge || 'Late-Night'}
                    </div>
                  </div>
                  <div className="p-5">
                    <div className="flex items-start justify-between gap-2">
                      <h3 className="font-display text-lg font-extrabold">
                        {item.name}
                      </h3>
                      <span className="font-display font-extrabold text-flame-300 whitespace-nowrap">
                        {item.price} MAD
                      </span>
                    </div>
                    <p className="mt-1.5 text-sm text-cream-50/65">
                      {item.description}
                    </p>
                    <button
                      type="button"
                      onClick={() => addItem(item)}
                      className="mt-4 btn-primary w-full"
                    >
                      Add to order
                    </button>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Pill({ icon, label, value }) {
  return (
    <div className="card px-4 py-3">
      <div className="flex items-center gap-2 text-[11px] uppercase tracking-widest text-cream-50/60">
        {icon}
        <span>{label}</span>
      </div>
      <div className="mt-1 font-display text-base font-extrabold">{value}</div>
    </div>
  );
}
