import { Heart, MessageCircle, Instagram } from 'lucide-react';
import { instagramPosts } from '../data/instagramPosts.js';

export default function SocialFeed() {
  return (
    <section
      id="social"
      className="py-20 lg:py-28 scroll-mt-20 bg-ink-900/30 border-y border-white/5"
    >
      <div className="container-px mx-auto max-w-7xl">
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">
          <div>
            <span className="eyebrow">
              <Instagram className="h-3.5 w-3.5" />
              Instagram
            </span>
            <h2 className="mt-3 section-heading text-balance max-w-2xl">
              Hot off the grill on{' '}
              <a
                href="https://www.instagram.com/tontonfood_ifrane/"
                target="_blank"
                rel="noreferrer"
                className="bg-flame-gradient bg-clip-text text-transparent hover:underline underline-offset-4"
              >
                @tontonfood_ifrane
              </a>
            </h2>
            <p className="mt-3 text-cream-50/65 max-w-xl">
              Daily specials, late-night drops, and a whole lot of garlic toum.
              Follow us — we’ll keep your feed delicious.
            </p>
          </div>

          <a
            href="https://www.instagram.com/tontonfood_ifrane/"
            target="_blank"
            rel="noreferrer"
            className="btn-primary !px-5 !py-3.5 self-start"
          >
            <Instagram className="h-4 w-4" />
            Follow on Instagram
          </a>
        </div>

        <div className="mt-10 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 sm:gap-4">
          {instagramPosts.map((p) => (
            <a
              key={p.id}
              href="https://www.instagram.com/tontonfood_ifrane/"
              target="_blank"
              rel="noreferrer"
              className="group relative aspect-square overflow-hidden rounded-2xl ring-1 ring-white/10 hover:ring-flame-500/40 transition"
            >
              <img
                src={p.image}
                alt={p.caption}
                loading="lazy"
                className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink-950 via-ink-950/40 to-transparent opacity-70 group-hover:opacity-90 transition" />
              <div className="absolute inset-x-0 bottom-0 p-3 text-[11px] sm:text-xs text-white opacity-0 group-hover:opacity-100 transition">
                <p className="line-clamp-2 leading-snug">{p.caption}</p>
                <div className="mt-2 flex items-center gap-3">
                  <span className="inline-flex items-center gap-1">
                    <Heart className="h-3.5 w-3.5" />
                    {p.likes}
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <MessageCircle className="h-3.5 w-3.5" />
                    {p.comments}
                  </span>
                </div>
              </div>
              <Instagram className="absolute top-3 right-3 h-4 w-4 text-white/80" />
            </a>
          ))}
        </div>

        <div className="mt-8 text-center text-sm text-cream-50/55">
          203 followers · Help us reach 500 — share your Tonton order story and
          tag us!
        </div>
      </div>
    </section>
  );
}
