import { BOOKING_URL } from './BookingButton';

const services = [
  { name: 'Driveway Cleaning', price: '$69–$189' },
  { name: 'Driveway + Sidewalk Combo', price: '$109–$249' },
  { name: 'Extended Concrete', price: '$299' },
  { name: 'Curb Appeal Package', price: '$429' },
  { name: 'House Soft Wash', price: 'Free Quote' },
  { name: 'Deck, Fence & Patio', price: 'Free Quote' }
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
            </span>
            <span className="font-display font-bold text-sm text-brand-red tracking-tight shrink-0">
              {svc.price}
            </span>
          </div>
        ))}
      </div>

      <p className="text-xs text-gray-500 mt-6 leading-relaxed">
        Concrete pricing scales with size &mdash; short 1&ndash;2 car driveways start at{' '}
        <span className="font-bold text-brand-navy">$69</span>. No water on site? Add{' '}
        <span className="font-bold text-brand-navy">+$35</span> and we'll bring our own.{' '}
        <a
          href={BOOKING_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="text-brand-red font-bold hover:underline"
        >
          See full pricing &amp; book
        </a>
      </p>
    </div>
  );
}
