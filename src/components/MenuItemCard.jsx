import { Plus, Flame } from 'lucide-react';
import { useCart } from '../context/CartContext.jsx';

export default function MenuItemCard({ item }) {
  const { addItem } = useCart();

  return (
    <article className="group card overflow-hidden flex flex-col">
      <div className="relative aspect-[4/3] overflow-hidden">
        <img
          src={item.image}
          alt={item.name}
          loading="lazy"
          className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink-900/80 via-ink-900/10 to-transparent" />

        {item.badge && (
          <span
            className={`absolute top-3 left-3 chip ring-white/20 ${
              item.badge === 'Spicy'
                ? 'bg-chili-500/90 text-white'
                : item.badge === 'Veggie'
                  ? 'bg-emerald-500/90 text-white'
                  : item.badge === 'Bestseller'
                    ? 'bg-saffron-400 text-ink-900'
                    : item.badge === 'Late-Night' || item.badge === 'After 10 PM'
                      ? 'bg-ink-950/70 text-flame-300'
                      : 'bg-white/15 text-white backdrop-blur'
            }`}
          >
            {item.badge}
          </span>
        )}

        {item.spice > 0 && (
          <div className="absolute top-3 right-3 flex items-center gap-0.5 rounded-full bg-ink-950/70 px-2 py-1 ring-1 ring-white/10 backdrop-blur">
            {Array.from({ length: item.spice }).map((_, i) => (
              <Flame key={i} className="h-3 w-3 text-flame-400" />
            ))}
          </div>
        )}
      </div>

      <div className="p-4 sm:p-5 flex flex-col flex-1 gap-3">
        <div className="flex items-start justify-between gap-3">
          <h3 className="font-display text-lg font-extrabold leading-tight">
            {item.name}
          </h3>
          <span className="font-display text-base font-extrabold text-flame-300 whitespace-nowrap">
            {item.price} MAD
          </span>
        </div>
        <p className="text-sm text-cream-50/65 leading-relaxed flex-1">
          {item.description}
        </p>

        <button
          type="button"
          onClick={() => addItem(item)}
          className="btn-primary w-full sm:w-auto self-start"
          aria-label={`Add ${item.name} to cart`}
        >
          <Plus className="h-4 w-4" />
          Add to order
        </button>
      </div>
    </article>
  );
}
