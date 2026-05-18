import { Star, Quote } from 'lucide-react';
import { reviews } from '../data/reviews.js';

export default function Reviews() {
  return (
    <section id="reviews" className="py-20 lg:py-28 scroll-mt-20">
      <div className="container-px mx-auto max-w-7xl">
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">
          <div>
            <span className="eyebrow">Customers · 4.7 ★</span>
            <h2 className="mt-3 section-heading text-balance max-w-2xl">
              Words from the{' '}
              <span className="bg-flame-gradient bg-clip-text text-transparent">
                Tonton regulars
              </span>
              .
            </h2>
          </div>
          <div className="card px-5 py-4 flex items-center gap-4">
            <div>
              <p className="text-xs uppercase tracking-widest text-cream-50/55">
                Average rating
              </p>
              <div className="flex items-center gap-1 mt-0.5">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star
                    key={i}
                    className="h-5 w-5 fill-saffron-400 text-saffron-400"
                  />
                ))}
                <span className="ml-2 font-display text-lg font-extrabold">
                  4.7
                </span>
              </div>
            </div>
            <div className="h-10 w-px bg-white/10" />
            <div>
              <p className="text-xs uppercase tracking-widest text-cream-50/55">
                Based on
              </p>
              <p className="font-display text-lg font-extrabold">18 reviews</p>
            </div>
          </div>
        </div>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {reviews.map((r, i) => (
            <article
              key={r.id}
              className="card p-6 relative overflow-hidden flex flex-col"
              style={{ animationDelay: `${i * 60}ms` }}
            >
              <Quote className="absolute -top-2 -right-2 h-20 w-20 text-flame-500/[0.06]" />
              <div className="flex items-center gap-3">
                <div
                  className="flex h-11 w-11 items-center justify-center rounded-full bg-flame-gradient font-display font-extrabold text-white"
                  aria-hidden="true"
                >
                  {r.initials}
                </div>
                <div>
                  <p className="font-display font-extrabold leading-tight">
                    {r.name}
                  </p>
                  <p className="text-xs text-cream-50/55">{r.location}</p>
                </div>
              </div>

              <div className="mt-3 flex items-center gap-0.5">
                {Array.from({ length: r.rating }).map((_, i2) => (
                  <Star
                    key={i2}
                    className="h-4 w-4 fill-saffron-400 text-saffron-400"
                  />
                ))}
              </div>

              <p className="mt-3 text-sm text-cream-50/80 leading-relaxed">
                “{r.text}”
              </p>

              <span className="mt-5 chip self-start bg-white/5 text-cream-50/70 ring-white/10">
                {r.tag}
              </span>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
