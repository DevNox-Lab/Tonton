import { useEffect } from 'react';
import { Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react';
import { useCart } from '../context/CartContext.jsx';

export default function CartDrawer() {
  const {
    items,
    isOpen,
    setIsOpen,
    updateQty,
    removeItem,
    clear,
    totals,
    orderType,
    setOrderType,
  } = useCart();

  useEffect(() => {
    if (!isOpen) return;
    function onKey(e) {
      if (e.key === 'Escape') setIsOpen(false);
    }
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen, setIsOpen]);

  return (
    <div
      aria-hidden={!isOpen}
      className={`fixed inset-0 z-50 ${isOpen ? '' : 'pointer-events-none'}`}
    >
      <div
        className={`absolute inset-0 bg-ink-950/70 backdrop-blur-sm transition-opacity duration-300 ${
          isOpen ? 'opacity-100' : 'opacity-0'
        }`}
        onClick={() => setIsOpen(false)}
      />

      <aside
        className={`absolute right-0 top-0 h-full w-full sm:w-[420px] bg-ink-900 ring-1 ring-white/10 shadow-2xl flex flex-col transition-transform duration-300 ${
          isOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
        role="dialog"
        aria-label="Your cart"
      >
        <header className="flex items-center justify-between gap-3 px-5 py-4 border-b border-white/5">
          <div className="flex items-center gap-2">
            <ShoppingBag className="h-5 w-5 text-flame-300" />
            <h2 className="font-display text-lg font-extrabold">Your order</h2>
            <span className="chip bg-white/5 text-cream-50/70 ring-white/10">
              {totals.count} item{totals.count !== 1 ? 's' : ''}
            </span>
          </div>
          <button
            type="button"
            onClick={() => setIsOpen(false)}
            className="btn-ghost !px-2 !py-2"
            aria-label="Close cart"
          >
            <X className="h-5 w-5" />
          </button>
        </header>

        {/* Order type switch */}
        <div className="px-5 pt-4">
          <div className="grid grid-cols-3 rounded-2xl bg-ink-950/60 p-1 ring-1 ring-white/5 text-xs">
            {[
              { id: 'takeaway', label: 'Takeaway' },
              { id: 'dinein', label: 'Dine-in' },
              { id: 'delivery', label: 'Delivery' },
            ].map((o) => {
              const active = o.id === orderType;
              return (
                <button
                  key={o.id}
                  type="button"
                  onClick={() => setOrderType(o.id)}
                  className={`px-3 py-2 rounded-xl font-semibold transition ${
                    active
                      ? 'bg-flame-gradient text-white shadow-glow-flame'
                      : 'text-cream-50/70 hover:text-cream-50'
                  }`}
                >
                  {o.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="flex-1 overflow-y-auto px-5 py-4">
          {items.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center py-16">
              <div className="h-14 w-14 rounded-full bg-flame-500/10 ring-1 ring-flame-500/20 flex items-center justify-center mb-4">
                <ShoppingBag className="h-6 w-6 text-flame-300" />
              </div>
              <p className="font-display text-lg font-extrabold">Cart is empty</p>
              <p className="mt-1 text-sm text-cream-50/60 max-w-xs">
                Add a Tonton Classic, a side of fries, and you’re ready for any
                Ifrane night.
              </p>
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                className="mt-5 btn-primary"
              >
                Browse menu
              </button>
            </div>
          ) : (
            <ul className="space-y-3">
              {items.map((item) => (
                <li
                  key={item.id}
                  className="flex gap-3 rounded-2xl bg-ink-950/40 ring-1 ring-white/5 p-3"
                >
                  <img
                    src={item.image}
                    alt=""
                    className="h-16 w-16 rounded-xl object-cover ring-1 ring-white/10"
                  />
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-2">
                      <p className="font-display font-extrabold leading-tight truncate">
                        {item.name}
                      </p>
                      <button
                        type="button"
                        onClick={() => removeItem(item.id)}
                        className="text-cream-50/40 hover:text-chili-500"
                        aria-label={`Remove ${item.name}`}
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                    <p className="text-xs text-cream-50/55">
                      {item.price} MAD each
                    </p>
                    <div className="mt-2 flex items-center justify-between">
                      <div className="inline-flex items-center rounded-full bg-white/5 ring-1 ring-white/10">
                        <button
                          type="button"
                          onClick={() => updateQty(item.id, item.qty - 1)}
                          className="h-8 w-8 flex items-center justify-center hover:bg-white/10 rounded-l-full"
                          aria-label={`Decrease ${item.name}`}
                        >
                          <Minus className="h-3.5 w-3.5" />
                        </button>
                        <span className="px-3 text-sm font-display font-extrabold">
                          {item.qty}
                        </span>
                        <button
                          type="button"
                          onClick={() => updateQty(item.id, item.qty + 1)}
                          className="h-8 w-8 flex items-center justify-center hover:bg-white/10 rounded-r-full"
                          aria-label={`Increase ${item.name}`}
                        >
                          <Plus className="h-3.5 w-3.5" />
                        </button>
                      </div>
                      <span className="font-display font-extrabold text-flame-300">
                        {item.price * item.qty} MAD
                      </span>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        <footer className="border-t border-white/5 px-5 py-4 space-y-3">
          <div className="flex items-center justify-between text-sm text-cream-50/70">
            <span>Subtotal</span>
            <span>{totals.subtotal} MAD</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-cream-50/60 text-sm">Total</span>
            <span className="font-display text-2xl font-extrabold text-flame-300">
              {totals.subtotal} MAD
            </span>
          </div>
          <a
            href="#order"
            onClick={() => setIsOpen(false)}
            className="btn-primary w-full !py-3.5"
          >
            Continue to checkout
          </a>
          {items.length > 0 && (
            <button
              type="button"
              onClick={clear}
              className="w-full text-xs text-cream-50/50 hover:text-cream-50/80"
            >
              Clear cart
            </button>
          )}
          <p className="text-[11px] text-cream-50/40 text-center">
            Demo cart — no payment is processed.
          </p>
        </footer>
      </aside>
    </div>
  );
}
