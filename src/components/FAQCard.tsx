// Keep these answers in step with Terms.tsx.
const faqs = [
  {
    q: 'How much does it cost?',
    a: 'Driveways up to 500 sq ft are $50, and a driveway plus sidewalk is $75. House soft washing starts at $299, and decks, fences and patios start at $119. Larger areas or heavy staining may need a custom quote, which you approve before we start.',
  },
  {
    q: 'Do I need to provide water?',
    a: "Our standard service uses your outdoor spigot. No water on site? Add $35 and we'll bring our own.",
  },
  {
    q: 'Is it safe for my siding?',
    a: 'We use a low-pressure soft wash on siding instead of high pressure. Tell us about cracked, loose or freshly painted surfaces before we begin.',
  },
  {
    q: 'What if it rains?',
    a: "Light rain is fine. For storms, sustained heavy rain or high winds we'll text you by 6 AM and reschedule at no charge.",
  },
  {
    q: 'Can I reschedule?',
    a: 'Yes, free with at least 24 hours of notice. Same-day changes forfeit any deposit paid.',
  },
  {
    q: "What if I'm not happy with the result?",
    a: "Tell us before we leave and we'll re-clean the area at no charge or refund that portion of the service. Your choice.",
  },
];

export function FAQCard() {
  return (
    <section className="bg-white rounded-[2rem] p-8 lg:p-12 shadow-sm border border-gray-100">
      <h2 className="font-display text-4xl font-bold italic tracking-tight text-brand-navy mb-8">
        Common questions
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-7">
        {faqs.map((f) => (
          <div key={f.q}>
            <h3 className="font-bold text-brand-navy mb-1.5">{f.q}</h3>
            <p className="text-gray-600 leading-relaxed">{f.a}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
