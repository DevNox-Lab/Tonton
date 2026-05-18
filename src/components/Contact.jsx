import {
  MapPin,
  Phone,
  Mail,
  Clock,
  Accessibility,
  Wallet,
  Baby,
} from 'lucide-react';

const hours = [
  { day: 'Monday', time: '2 PM – 12 AM' },
  { day: 'Tuesday', time: '2 PM – 12 AM' },
  { day: 'Wednesday', time: '2 PM – 12 AM' },
  { day: 'Thursday', time: '2 PM – 4 AM', late: true },
  { day: 'Friday', time: '2 PM – 4 AM', late: true },
  { day: 'Saturday', time: 'Closed' },
  { day: 'Sunday', time: 'Closed' },
];

export default function Contact() {
  return (
    <section id="contact" className="py-20 lg:py-28 scroll-mt-20">
      <div className="container-px mx-auto max-w-7xl grid lg:grid-cols-12 gap-10">
        <div className="lg:col-span-5">
          <span className="eyebrow">Visit Tonton</span>
          <h2 className="mt-3 section-heading text-balance">
            Find us in{' '}
            <span className="bg-flame-gradient bg-clip-text text-transparent">
              Ifrane.
            </span>
          </h2>
          <p className="mt-3 text-cream-50/65 max-w-md">
            Walk in, grab a wrap, or call ahead. We’re in the heart of Ifrane —
            and we’re here later than most.
          </p>

          <div className="mt-8 grid gap-3">
            <InfoRow
              icon={<MapPin className="h-4 w-4" />}
              label="Address"
              value="Ifrane 53000, Morocco"
              href="https://www.google.com/maps/search/?api=1&query=Tonton+Shawarma+Ifrane"
              cta="Open in Maps"
            />
            <InfoRow
              icon={<Phone className="h-4 w-4" />}
              label="Phone"
              value="+212 6 41 20 38 75"
              href="tel:+212641203875"
              cta="Call now"
            />
            <InfoRow
              icon={<Mail className="h-4 w-4" />}
              label="Email"
              value="hello@tontonshawarma.ma"
              href="mailto:hello@tontonshawarma.ma"
              cta="Send email"
            />
          </div>

          <div className="mt-6 grid grid-cols-3 gap-3">
            <Mini icon={<Accessibility className="h-4 w-4" />} label="Wheelchair" hint="entrance & seating" />
            <Mini icon={<Baby className="h-4 w-4" />} label="Kids menu" hint="family friendly" />
            <Mini icon={<Wallet className="h-4 w-4" />} label="Cash only" hint="MAD 1 – 50" />
          </div>
        </div>

        <div className="lg:col-span-7 grid gap-5">
          <div className="card overflow-hidden">
            <div className="aspect-[16/10] bg-ink-900 relative">
              <iframe
                title="Tonton Shawarma map"
                src="https://www.google.com/maps?q=Ifrane%2053000%2C%20Morocco&z=14&output=embed"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="absolute inset-0 h-full w-full grayscale-[20%] contrast-110"
                allowFullScreen
              />
            </div>
            <div className="p-5 flex flex-wrap items-center justify-between gap-3">
              <div>
                <p className="font-display text-base font-extrabold">Tonton Shawarma</p>
                <p className="text-xs text-cream-50/60">Ifrane, 53000 · Morocco</p>
              </div>
              <a
                href="https://www.google.com/maps/dir/?api=1&destination=Tonton+Shawarma+Ifrane"
                target="_blank"
                rel="noreferrer"
                className="btn-ghost !px-4 !py-2"
              >
                Get directions
              </a>
            </div>
          </div>

          <div className="card p-6 sm:p-7">
            <div className="flex items-center gap-2">
              <Clock className="h-4 w-4 text-flame-300" />
              <h3 className="font-display text-xl font-extrabold">Hours</h3>
            </div>
            <ul className="mt-4 divide-y divide-white/5">
              {hours.map((h) => (
                <li
                  key={h.day}
                  className="flex items-center justify-between py-2.5 text-sm"
                >
                  <span className="text-cream-50/80">{h.day}</span>
                  <span
                    className={`font-display font-bold ${
                      h.late
                        ? 'text-flame-300'
                        : h.time === 'Closed'
                          ? 'text-cream-50/40'
                          : 'text-cream-50'
                    }`}
                  >
                    {h.time}
                    {h.late && (
                      <span className="ml-2 chip bg-flame-500/15 text-flame-300 ring-flame-500/30 text-[10px]">
                        Late-night
                      </span>
                    )}
                  </span>
                </li>
              ))}
            </ul>
            <p className="mt-4 text-xs text-cream-50/50">
              Peak hours 3 PM – 3 AM. Hours may vary on Moroccan holidays.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

function InfoRow({ icon, label, value, href, cta }) {
  return (
    <a
      href={href}
      target={href?.startsWith('http') ? '_blank' : undefined}
      rel={href?.startsWith('http') ? 'noreferrer' : undefined}
      className="card flex items-center gap-4 p-4 hover:ring-flame-500/30 transition"
    >
      <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-flame-500/10 text-flame-300 ring-1 ring-flame-500/20">
        {icon}
      </div>
      <div className="flex-1">
        <p className="text-[11px] uppercase tracking-widest text-cream-50/55">
          {label}
        </p>
        <p className="font-display font-extrabold">{value}</p>
      </div>
      <span className="hidden sm:inline text-xs font-semibold text-flame-300">
        {cta} →
      </span>
    </a>
  );
}

function Mini({ icon, label, hint }) {
  return (
    <div className="card px-3 py-3 text-center">
      <div className="mx-auto flex h-8 w-8 items-center justify-center rounded-full bg-white/5 text-cream-50">
        {icon}
      </div>
      <p className="mt-1.5 font-display text-xs font-extrabold">{label}</p>
      <p className="text-[10px] text-cream-50/55">{hint}</p>
    </div>
  );
}
