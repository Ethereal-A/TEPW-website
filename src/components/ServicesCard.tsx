import { BOOKING_URL } from './BookingButton';

// Prices match the Setmore booking page. When one changes, change the other, plus
// index.html (search listing data) and FAQCard.tsx.
const services = [
  { name: 'Driveway Cleaning', note: 'Up to 500 sq ft', price: '$50' },
  { name: 'Driveway + Sidewalk', note: 'Adds up to 200 sq ft of walkway', price: '$75' },
  { name: 'Extended Concrete', note: '3-car driveway, or driveway + sidewalk + patio, up to 1,000 sq ft', price: '$150' },
  { name: 'Curb Appeal Package', note: 'Driveway + sidewalk + soft-washed house front', price: '$199' },
  { name: 'House Soft Wash', note: 'Free quote', price: 'From $299' },
  { name: 'Deck, Fence & Patio', note: 'Free quote', price: 'From $119' }
];

export function ServicesCard() {
  return (
    <div className="bg-white rounded-[2rem] p-8 lg:p-10 shadow-sm border border-gray-100 flex flex-col justify-center h-full">
      <div className="flex items-baseline justify-between gap-4 mb-8">
        <h2 className="font-display text-sm font-bold text-brand-navy uppercase tracking-[0.2em]">
          Our Services
        </h2>
        <span className="text-[10px] font-bold text-brand-red uppercase tracking-widest shrink-0">
          Upfront Pricing
        </span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-1 gap-x-8">
        {services.map((svc) => (
          <div
            key={svc.name}
            className="flex items-baseline justify-between gap-3 border-b border-gray-100 py-3"
          >
            <span className="font-bold text-sm text-brand-navy tracking-tight">
              {svc.name}
              <span className="block font-normal text-xs text-gray-500 mt-0.5">{svc.note}</span>
            </span>
            <span className="font-display font-bold text-sm text-brand-red tracking-tight shrink-0">
              {svc.price}
            </span>
          </div>
        ))}
      </div>

      <p className="text-xs text-gray-500 mt-6 leading-relaxed">
        Bigger area? <a href="#quote" className="text-brand-red font-bold hover:underline">Get a free quote</a>.
        No water on site? Add{' '}
        <span className="font-bold text-brand-navy">+$35</span> and we'll bring our own.{' '}
        <a
          href={BOOKING_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="text-brand-red font-bold hover:underline"
        >
          See details &amp; book
        </a>
      </p>
    </div>
  );
}
