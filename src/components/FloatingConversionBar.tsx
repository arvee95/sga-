import { MessageCircle, Phone, CalendarCheck } from 'lucide-react';
import { courseConfig } from '../config/courseConfig';
import { buildGeneralWhatsAppUrl } from '../utils/courseLogic';
import { trackEvent } from '../utils/tracking';

export function FloatingConversionBar() {
  const { brand } = courseConfig;
  const whatsappUrl = buildGeneralWhatsAppUrl(
    brand.whatsappNumber,
    brand.defaultWhatsAppMessage
  );

  return (
    <>
      {/* Floating WhatsApp Button (All Devices — compact 48px circular FAB sits cleanly in outer margin on desktop) */}
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        onClick={() => trackEvent('whatsapp_click', { location: 'floating_button' })}
        aria-label="Chat with SGA Architect Solutions on WhatsApp"
        title="WhatsApp SGA Architect Solutions"
        className="group fixed bottom-[68px] md:bottom-5 right-3.5 md:right-4 z-40 w-12 h-12 rounded-full bg-[#1F8A4C] hover:bg-[#18703D] text-white shadow-lg flex items-center justify-center transition-transform duration-150 hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C9A34E]"
      >
        <MessageCircle className="w-5 h-5 fill-white/15 shrink-0" aria-hidden="true" />
      </a>

      {/* Mobile Sticky Bottom Navigation Bar (56px height, <= 15% combined sticky cap) */}
      <nav
        aria-label="Mobile Quick Conversion Actions"
        className="md:hidden fixed bottom-0 inset-x-0 z-40 bg-white border-t border-[#DCD5C6] shadow-[0_-4px_16px_rgba(0,0,0,0.08)]"
      >
        <div className="grid grid-cols-3 h-14 divide-x divide-[#EFEADD]">
          <a
            href={brand.phoneHref}
            onClick={() => trackEvent('phone_click', { location: 'mobile_sticky_bar' })}
            className="flex items-center justify-center gap-1.5 text-xs font-bold text-[#111111] hover:bg-[#F8F6EF] active:bg-[#EFEADD] whitespace-nowrap"
          >
            <Phone className="w-4 h-4 text-[#064629] shrink-0" aria-hidden="true" />
            <span>Call Now</span>
          </a>

          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackEvent('whatsapp_click', { location: 'mobile_sticky_bar' })}
            className="flex items-center justify-center gap-1.5 text-xs font-bold text-[#146B39] hover:bg-[#F8F6EF] active:bg-[#EFEADD] whitespace-nowrap"
          >
            <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>WhatsApp</span>
          </a>

          <a
            href="#register"
            className="flex items-center justify-center gap-1.5 text-xs font-bold text-white bg-[#064629] hover:bg-[#04321D] whitespace-nowrap"
          >
            <CalendarCheck className="w-4 h-4 text-[#C9A34E] shrink-0" aria-hidden="true" />
            <span>Book Demo</span>
          </a>
        </div>
      </nav>
    </>
  );
}
