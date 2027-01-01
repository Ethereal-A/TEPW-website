import { Calendar, MessageSquare, Phone } from 'lucide-react';
import { BOOKING_URL } from './BookingButton';
import { PHONE_HREF, TEXT_HREF, trackContact } from '../contact';

const item = 'flex items-center justify-center gap-2 rounded-xl py-3 font-bold text-sm';

/** Call / Text / Book bar pinned to the bottom of the screen on phones. */
export function MobileContactBar() {
  return (
    <nav
      aria-label="Contact us"
      className="md:hidden fixed bottom-0 inset-x-0 z-50 bg-white border-t border-gray-200 shadow-lg grid grid-cols-3 gap-2 px-3 pt-2 pb-[calc(0.5rem+env(safe-area-inset-bottom))]"
    >
      <a href={PHONE_HREF} onClick={() => trackContact('call', 'mobile-bar')} className={`${item} bg-brand-navy text-white`}>
        <Phone size={18} /> Call
      </a>
      <a href={TEXT_HREF} onClick={() => trackContact('text', 'mobile-bar')} className={`${item} border-2 border-brand-navy text-brand-navy`}>
        <MessageSquare size={18} /> Text
      </a>
      <a
        href={BOOKING_URL}
        target="_blank"
        rel="noopener noreferrer"
        onClick={() => trackContact('book', 'mobile-bar')}
        className={`${item} bg-brand-red text-white`}
      >
        <Calendar size={18} /> Book
      </a>
    </nav>
  );
}
