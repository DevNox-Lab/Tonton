import { useMemo, useState } from 'react';
import { CalendarDays, Clock, Users, CheckCircle2 } from 'lucide-react';

const slots = [
  '14:00', '15:00', '16:00', '17:00', '18:00', '19:00',
  '20:00', '21:00', '22:00', '23:00', '00:00', '01:00',
];

export default function Reservation() {
  const today = useMemo(() => new Date().toISOString().split('T')[0], []);
  const [date, setDate] = useState(today);
  const [time, setTime] = useState('20:00');
  const [guests, setGuests] = useState(2);
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e) {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 6000);
  }

  return (
    <section
      id="reservation"
      className="relative py-20 lg:py-28 scroll-mt-20 overflow-hidden"
    >
      <div className="container-px mx-auto max-w-7xl grid lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
        <div className="lg:col-span-5">
          <span className="eyebrow">Reserve a table</span>
          <h2 className="mt-3 section-heading text-balance">
            Save your seat for the{' '}
            <span className="bg-flame-gradient bg-clip-text text-transparent">
              Tonton experience
            </span>
            .
          </h2>
          <p className="mt-3 text-cream-50/65 max-w-md">
            Cozy seating, accessible entrance, kid-friendly. Reservations help
            us prepare your table — and skip the wait on busy nights.
          </p>

          <div className="mt-8 space-y-3 max-w-md">
            <Tip
              icon={<Users className="h-4 w-4" />}
              title="Up to 8 guests"
              text="Larger groups, please call us directly at +212 6 41 20 38 75."
            />
            <Tip
              icon={<Clock className="h-4 w-4" />}
              title="Peak hours: 3 PM – 3 AM"
              text="Book at least 2 hours ahead during weekends to guarantee a seat."
            />
            <Tip
              icon={<CalendarDays className="h-4 w-4" />}
              title="Late-night Thu & Fri"
              text="Open until 4 AM on Thursday and Friday."
            />
          </div>
        </div>

        <form
          onSubmit={handleSubmit}
          className="lg:col-span-7 card p-6 sm:p-8 grid gap-5"
        >
          <div className="grid sm:grid-cols-2 gap-4">
            <Field id="r-name" label="Full name" value={name} onChange={setName} placeholder="e.g. Sara A." />
            <Field id="r-phone" label="Phone number" value={phone} onChange={setPhone} placeholder="+212 ..." type="tel" />
          </div>

          <div className="grid sm:grid-cols-3 gap-4">
            <Field
              id="r-date"
              label="Date"
              value={date}
              onChange={setDate}
              type="date"
              min={today}
            />
            <div>
              <span className="block text-xs uppercase tracking-widest text-cream-50/50 mb-1.5">
                Time
              </span>
              <select
                value={time}
                onChange={(e) => setTime(e.target.value)}
                className="w-full appearance-none rounded-2xl bg-ink-950/60 ring-1 ring-white/10 focus:ring-flame-500/50 px-4 py-3 text-sm outline-none"
              >
                {slots.map((s) => (
                  <option key={s} value={s} className="bg-ink-900">
                    {s}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <span className="block text-xs uppercase tracking-widest text-cream-50/50 mb-1.5">
                Guests
              </span>
              <div className="flex items-center justify-between rounded-2xl bg-ink-950/60 ring-1 ring-white/10 px-3 py-2">
                <button
                  type="button"
                  onClick={() => setGuests((g) => Math.max(1, g - 1))}
                  className="h-8 w-8 rounded-full bg-white/5 hover:bg-white/10 ring-1 ring-white/10 text-lg leading-none"
                  aria-label="Fewer guests"
                >
                  −
                </button>
                <span className="font-display text-lg font-extrabold">{guests}</span>
                <button
                  type="button"
                  onClick={() => setGuests((g) => Math.min(8, g + 1))}
                  className="h-8 w-8 rounded-full bg-white/5 hover:bg-white/10 ring-1 ring-white/10 text-lg leading-none"
                  aria-label="More guests"
                >
                  +
                </button>
              </div>
            </div>
          </div>

          <label htmlFor="r-notes" className="block">
            <span className="block text-xs uppercase tracking-widest text-cream-50/50 mb-1.5">
              Notes (optional)
            </span>
            <textarea
              id="r-notes"
              rows={3}
              placeholder="Highchair, allergies, occasion..."
              className="w-full resize-none rounded-2xl bg-ink-950/60 ring-1 ring-white/10 focus:ring-flame-500/50 px-4 py-3 text-sm outline-none placeholder:text-cream-50/40"
            />
          </label>

          <button type="submit" className="btn-primary w-full !py-3.5">
            {submitted ? 'Reservation requested' : 'Reserve table'}
          </button>

          {submitted && (
            <p className="flex items-start gap-2 text-sm text-emerald-300">
              <CheckCircle2 className="h-4 w-4 mt-0.5 shrink-0" />
              Thanks {name || 'friend'} — demo reservation noted for {date} at {time} for {guests} guest{guests > 1 ? 's' : ''}.
              In production we’d confirm by SMS or call.
            </p>
          )}
        </form>
      </div>
    </section>
  );
}

function Tip({ icon, title, text }) {
  return (
    <div className="flex items-start gap-3 card px-4 py-3">
      <div className="mt-0.5 flex h-8 w-8 items-center justify-center rounded-full bg-flame-500/10 text-flame-300 ring-1 ring-flame-500/20">
        {icon}
      </div>
      <div>
        <p className="font-display font-extrabold text-sm">{title}</p>
        <p className="text-xs text-cream-50/60">{text}</p>
      </div>
    </div>
  );
}

function Field({ id, label, value, onChange, type = 'text', placeholder, min }) {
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
        min={min}
        className="w-full rounded-2xl bg-ink-950/60 ring-1 ring-white/10 focus:ring-flame-500/50 px-4 py-3 text-sm outline-none placeholder:text-cream-50/40 [color-scheme:dark]"
      />
    </label>
  );
}
