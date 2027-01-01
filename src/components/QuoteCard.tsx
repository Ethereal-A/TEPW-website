import React, { useState } from 'react';
import { Camera, Mail, MessageSquare } from 'lucide-react';
import { EMAIL, smsHref, trackContact } from '../contact';

const services = [
  'House soft wash',
  'Deck, fence or patio',
  'Driveway or concrete',
  'Commercial property',
  'Something else',
];

const field =
  'w-full rounded-xl border border-gray-300 bg-white px-4 py-3 text-base text-brand-navy focus:outline-none focus:ring-2 focus:ring-brand-red';
const label = 'block text-sm font-bold text-brand-navy mb-1.5';

/**
 * Free-quote form. It writes the message and opens the visitor's own texting or
 * email app, so nothing is stored on (or sent by) this website.
 */
export function QuoteCard() {
  const [form, setForm] = useState({ name: '', town: '', service: services[0], details: '' });
  const [opened, setOpened] = useState(false);

  const update = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>,
  ) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const button = (e.nativeEvent as SubmitEvent).submitter as HTMLButtonElement | null;
    const byEmail = button?.value === 'email';
    const message = [
      "Hi! I'd like a free quote.",
      `Name: ${form.name.trim()}`,
      `Town: ${form.town.trim()}`,
      `Service: ${form.service}`,
      form.details.trim() && `Details: ${form.details.trim()}`,
    ]
      .filter(Boolean)
      .join('\n');

    trackContact(byEmail ? 'quote-email' : 'quote-text', 'quote-form');
    window.location.href = byEmail
      ? `mailto:${EMAIL}?subject=${encodeURIComponent('Free quote request')}&body=${encodeURIComponent(message)}`
      : smsHref(message);
    setOpened(true);
  };

  return (
    <section id="quote" className="bg-white rounded-[2rem] p-8 lg:p-12 shadow-sm border border-gray-100 grid grid-cols-1 lg:grid-cols-2 gap-10 scroll-mt-4">
      <div>
        <h2 className="font-display text-4xl font-bold italic tracking-tight text-brand-navy mb-4">
          Get a free quote
        </h2>
        <p className="text-gray-600 text-lg leading-relaxed mb-6">
          House washing, decks, fences and patios are priced by size and condition. Tell us
          what you need and we'll quote it within 24 hours.
        </p>
        <p className="flex items-start gap-3 text-gray-600">
          <Camera className="w-6 h-6 text-brand-red shrink-0" />
          <span>
            <strong className="text-brand-navy">Photos help.</strong> Your message opens ready
            to go. Attach a few pictures before you hit send.
          </span>
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label htmlFor="quote-name" className={label}>Your name</label>
            <input id="quote-name" name="name" autoComplete="name" required value={form.name} onChange={update} className={field} />
          </div>
          <div>
            <label htmlFor="quote-town" className={label}>Town</label>
            <input id="quote-town" name="town" autoComplete="address-level2" required placeholder="Sealy" value={form.town} onChange={update} className={field} />
          </div>
        </div>
        <div>
          <label htmlFor="quote-service" className={label}>What needs cleaning?</label>
          <select id="quote-service" name="service" value={form.service} onChange={update} className={field}>
            {services.map((s) => <option key={s}>{s}</option>)}
          </select>
        </div>
        <div>
          <label htmlFor="quote-details" className={label}>Anything we should know? (optional)</label>
          <textarea id="quote-details" name="details" rows={3} maxLength={500} placeholder="Rough size, stains, best time to reach you" value={form.details} onChange={update} className={field} />
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <button type="submit" value="text" className="inline-flex items-center justify-center gap-2 rounded-lg bg-brand-red hover:bg-red-700 text-white font-semibold px-6 py-3 transition-colors cursor-pointer">
            <MessageSquare size={18} /> Text my request
          </button>
          <button type="submit" value="email" className="inline-flex items-center justify-center gap-2 rounded-lg border-2 border-brand-navy text-brand-navy hover:bg-brand-navy hover:text-white font-semibold px-6 py-3 transition-colors cursor-pointer">
            <Mail size={18} /> Email it instead
          </button>
        </div>
        <p role="status" className="text-sm text-gray-500">
          {opened
            ? `Your message should be open now. Press send there to reach us. Nothing opened? Email ${EMAIL} or call 832-361-7856.`
            : 'This opens your own texting or email app. Nothing is sent until you press send.'}
        </p>
      </form>
    </section>
  );
}
