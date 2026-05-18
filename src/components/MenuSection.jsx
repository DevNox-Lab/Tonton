import { useMemo, useState } from 'react';
import { Search } from 'lucide-react';
import { categories, menu } from '../data/menu.js';
import MenuItemCard from './MenuItemCard.jsx';

export default function MenuSection() {
  const [active, setActive] = useState('all');
  const [query, setQuery] = useState('');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return menu.filter((m) => {
      const matchCat = active === 'all' || m.category === active;
      const matchQ =
        !q ||
        m.name.toLowerCase().includes(q) ||
        m.description.toLowerCase().includes(q);
      return matchCat && matchQ;
    });
  }, [active, query]);

  return (
    <section id="menu" className="py-20 lg:py-28 scroll-mt-20">
      <div className="container-px mx-auto max-w-7xl">
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">
          <div>
            <span className="eyebrow">The Menu</span>
            <h2 className="mt-3 section-heading text-balance max-w-2xl">
              Built around the{' '}
              <span className="bg-flame-gradient bg-clip-text text-transparent">
                shawarma
              </span>
              . Made for Ifrane nights.
            </h2>
            <p className="mt-3 text-cream-50/60 max-w-xl">
              Filter by category or search a craving. Add items to your cart and
              check out for takeaway, dine-in, or delivery.
            </p>
          </div>

          <label className="relative flex w-full lg:w-80">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-cream-50/50" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search the menu..."
              className="w-full rounded-full bg-ink-900/70 ring-1 ring-white/10 focus:ring-flame-500/50 pl-11 pr-4 py-3 text-sm text-cream-50 placeholder:text-cream-50/40 outline-none"
              aria-label="Search the menu"
            />
          </label>
        </div>

        <div
          className="mt-8 -mx-5 sm:mx-0 px-5 sm:px-0 flex gap-2 overflow-x-auto scrollbar-none"
          role="tablist"
          aria-label="Menu categories"
        >
          {categories.map((c) => {
            const selected = c.id === active;
            return (
              <button
                key={c.id}
                role="tab"
                aria-selected={selected}
                onClick={() => setActive(c.id)}
                className={`chip whitespace-nowrap shrink-0 px-4 py-2 text-sm ${
                  selected
                    ? 'bg-flame-gradient text-white ring-flame-400/40 shadow-glow-flame'
                    : 'bg-white/5 text-cream-50/80 ring-white/10 hover:bg-white/10'
                }`}
              >
                {c.label}
              </button>
            );
          })}
        </div>

        {filtered.length > 0 ? (
          <div className="mt-10 grid gap-5 sm:gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((item) => (
              <MenuItemCard key={item.id} item={item} />
            ))}
          </div>
        ) : (
          <div className="mt-10 card p-10 text-center">
            <p className="font-display text-lg font-bold">Nothing matches.</p>
            <p className="mt-1 text-sm text-cream-50/60">
              Try a different category or clear your search.
            </p>
          </div>
        )}
      </div>
    </section>
  );
}
