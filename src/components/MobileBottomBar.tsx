import { Link } from 'react-router-dom';
import { Phone, MessageCircle, Mail } from 'lucide-react';
import { contactLinks } from '@/data/business';

export function MobileBottomBar() {
  return (
    <div className="fixed bottom-0 left-0 right-0 z-40 border-t border-navy-100 bg-white/95 backdrop-blur-md lg:hidden">
      <div className="grid grid-cols-3">
        <a
          href={contactLinks.phone}
          className="flex flex-col items-center gap-1 py-3 text-navy-700 transition-colors active:bg-navy-50"
        >
          <Phone className="h-5 w-5 text-electric-600" />
          <span className="text-xs font-semibold">Call</span>
        </a>
        <a
          href={contactLinks.whatsapp}
          target="_blank"
          rel="noopener noreferrer"
          className="flex flex-col items-center gap-1 border-x border-navy-100 py-3 text-[#25D366] transition-colors active:bg-[#25D366]/5"
        >
          <MessageCircle className="h-5 w-5" />
          <span className="text-xs font-semibold">WhatsApp</span>
        </a>
        <Link
          to="/contact"
          className="flex flex-col items-center gap-1 py-3 text-navy-700 transition-colors active:bg-navy-50"
        >
          <Mail className="h-5 w-5 text-electric-600" />
          <span className="text-xs font-semibold">Enquiry</span>
        </Link>
      </div>
    </div>
  );
}
