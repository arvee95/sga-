import { useState } from 'react';
import { ChevronDown, ArrowRight, MessageCircle, Phone, MapPin, X } from 'lucide-react';
import { courseConfig } from '../config/courseConfig';
import { buildGeneralWhatsAppUrl } from '../utils/courseLogic';
import { trackEvent } from '../utils/tracking';
import { SgaLogo } from './SgaLogo';

type LegalModalType = 'privacy' | 'terms' | null;

export function FaqFinalCtaFooter() {
  const [openFaqId, setOpenFaqId] = useState<string | null>(courseConfig.faqs[0]?.id ?? null);
  const [legalModal, setLegalModal] = useState<LegalModalType>(null);

  const { brand, faqs, curriculum, socialLinks, demoVideo } = courseConfig;
  const configuredSocials = socialLinks.filter((s) => s.url.trim().length > 0);
  const generalWhatsAppUrl = buildGeneralWhatsAppUrl(
    brand.whatsappNumber,
    brand.defaultWhatsAppMessage
  );

  return (
    <>
      {/* SECTION 14 – TWO-COLUMN FAQ SECTION */}
      <section id="faqs" className="bg-white py-11 sm:py-14 lg:py-[88px] border-b border-[#EAE5DA]">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            {/* Left Column: Heading & Direct Contact CTA */}
            <div className="lg:col-span-4 lg:sticky lg:top-28">
              <div className="flex items-center gap-3 mb-3">
                <span className="h-[2px] w-7 bg-[#C9A34E] shrink-0" aria-hidden="true" />
                <p className="text-xs font-semibold tracking-[0.14em] text-[#8B6B1E]">
                  COURSE QUESTIONS
                </p>
              </div>
              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#111111] leading-tight text-balance">
                Frequently Asked Questions
              </h2>
              <p className="mt-3 text-sm sm:text-base text-[#4A4A4A] leading-relaxed">
                Clear, verified answers about duration, eligibility, AutoCAD fundamentals, demo
                registration, and batch enquiries.
              </p>

              <div className="mt-6 bg-[#F7F5EF] border border-[#E5E0D5] rounded-xl p-5">
                <p className="text-sm font-bold text-[#111111]">Still have a specific question?</p>
                <p className="mt-1 text-xs text-[#555555] leading-relaxed">
                  Speak directly with SGA Architect Solutions for upcoming batch dates, fees, and
                  class timings.
                </p>
                <div className="mt-4 flex flex-col gap-2.5">
                  <a
                    href={generalWhatsAppUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => trackEvent('whatsapp_click', { location: 'faq_sidebar' })}
                    className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 text-xs sm:text-sm font-semibold text-white bg-[#064629] hover:bg-[#04321D] rounded-md transition-colors whitespace-nowrap"
                  >
                    <MessageCircle className="w-4 h-4 text-[#C9A34E]" aria-hidden="true" />
                    <span>Ask on WhatsApp</span>
                  </a>
                  <a
                    href={brand.phoneHref}
                    onClick={() => trackEvent('phone_click', { location: 'faq_sidebar' })}
                    className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 text-xs sm:text-sm font-mono font-semibold text-[#111111] bg-white hover:bg-[#ECE8DC] border border-[#DDD7C8] rounded-md transition-colors tabular-nums whitespace-nowrap"
                  >
                    <Phone className="w-3.5 h-3.5 text-[#064629]" aria-hidden="true" />
                    <span>{brand.phoneDisplay}</span>
                  </a>
                </div>
              </div>
            </div>

            {/* Right Column: Expandable Minimal FAQ Accordion */}
            <div className="lg:col-span-8 divide-y divide-[#EAE5DA] border-y border-[#EAE5DA]">
              {faqs.map((faq, idx) => {
                const isOpen = openFaqId === faq.id;
                const panelId = `faq-panel-${faq.id}`;

                return (
                  <div key={faq.id}>
                    <h3 className="m-0">
                      <button
                        type="button"
                        onClick={() => setOpenFaqId(isOpen ? null : faq.id)}
                        aria-expanded={isOpen}
                        aria-controls={panelId}
                        className="w-full py-5 flex items-center justify-between gap-4 text-left hover:text-[#064629] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#064629]"
                      >
                        <span className="flex items-start gap-3.5 min-w-0">
                          <span className="font-mono text-xs font-semibold text-[#8B6B1E] tabular-nums mt-1 shrink-0">
                            {String(idx + 1).padStart(2, '0')}
                          </span>
                          <span className="font-display text-[15px] sm:text-base font-bold text-[#111111] leading-snug">
                            {faq.question}
                          </span>
                        </span>
                        <ChevronDown
                          className={`w-5 h-5 text-[#064629] shrink-0 transition-transform duration-200 ${
                            isOpen ? 'rotate-180' : ''
                          }`}
                          aria-hidden="true"
                        />
                      </button>
                    </h3>

                    {isOpen && (
                      <div
                        id={panelId}
                        className="pb-5 pl-8 sm:pl-9 pr-4 text-sm sm:text-[15px] text-[#4A4A4A] leading-relaxed"
                      >
                        {faq.answer}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 15 – FINAL CALL TO ACTION WITH ARCHITECTURAL IMAGE & DARK GREEN OVERLAY */}
      <section className="relative overflow-hidden bg-[#064629] text-white py-14 sm:py-16 lg:py-[96px]">
        <img
          src={demoVideo.posterImage}
          alt=""
          aria-hidden="true"
          loading="lazy"
          referrerPolicy="no-referrer"
          className="absolute inset-0 w-full h-full object-cover object-center opacity-25"
        />
        <div
          className="absolute inset-0 bg-gradient-to-r from-[#04321D]/95 via-[#064629]/90 to-[#04321D]/92"
          aria-hidden="true"
        />

        <div className="relative max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="font-mono text-xs font-semibold tracking-[0.18em] text-[#C9A34E]">
            SGA ARCHITECT SOLUTIONS · HYDERABAD
          </p>
          <h2 className="mt-4 font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white text-balance">
            Learn. Design. Build Your Career.
          </h2>
          <p className="mt-4 font-telugu text-base sm:text-xl font-semibold text-[#C9A34E]">
            మీ భవిష్యత్తుకు సరైన డిజైన్ ఈరోజే ప్రారంభించండి!
          </p>

          <div className="mt-8 flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3.5 max-w-md sm:max-w-none mx-auto">
            <a
              href="#register"
              className="inline-flex items-center justify-center gap-2 px-7 py-3.5 text-sm sm:text-base font-bold text-[#111111] bg-[#C9A34E] hover:bg-[#D5B260] rounded-md transition-colors whitespace-nowrap"
            >
              <span>Book Demo Class</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </a>

            <a
              href={generalWhatsAppUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackEvent('whatsapp_click', { location: 'final_cta' })}
              className="inline-flex items-center justify-center gap-2 px-7 py-3.5 text-sm sm:text-base font-semibold text-white bg-white/10 hover:bg-white/20 border border-white/25 rounded-md transition-colors whitespace-nowrap"
            >
              <MessageCircle className="w-4 h-4 text-[#C9A34E]" aria-hidden="true" />
              <span>WhatsApp Now</span>
            </a>
          </div>

          <div className="mt-7">
            <a
              href={brand.phoneHref}
              onClick={() => trackEvent('phone_click', { location: 'final_cta' })}
              className="inline-flex items-center gap-2 text-sm sm:text-base font-mono font-semibold text-white/90 hover:text-[#C9A34E] transition-colors tabular-nums"
            >
              <Phone className="w-4 h-4 text-[#C9A34E]" aria-hidden="true" />
              <span>{brand.phoneDisplay}</span>
            </a>
          </div>
        </div>
      </section>

      {/* SECTION 16 – PROFESSIONAL 4-COLUMN DARK FOOTER */}
      <footer className="bg-[#111111] text-white/85 pt-14 pb-24 md:pb-12">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-white/10">
            {/* Column 1: Original SGA Logo (Clean White Backdrop) & Business Intro */}
            <div className="lg:col-span-4">
              <div className="flex items-center gap-3.5">
                <SgaLogo placement="footer" />
                <span className="font-display text-lg font-bold text-white leading-tight">
                  {brand.name}
                </span>
              </div>
              <p className="mt-4 text-sm text-white/70 leading-relaxed max-w-sm">
                Architectural design, civil engineering, 2D &amp; 3D planning, Vaastu consultancy,
                and career-oriented AutoCAD training in Hyderabad with 6+ years of professional
                industry experience.
              </p>
            </div>

            {/* Column 2: Quick Links */}
            <div className="lg:col-span-2">
              <h3 className="font-display text-sm font-bold text-white tracking-wide">
                Quick Links
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm text-white/70">
                {[
                  { label: 'Home', href: '#home' },
                  { label: 'About Course', href: '#about-course' },
                  { label: 'Demo Class', href: '#demo-class' },
                  { label: 'Curriculum', href: '#curriculum' },
                  { label: 'Projects', href: '#projects' },
                  { label: 'FAQs', href: '#faqs' },
                  { label: 'Book Demo Class', href: '#register' },
                ].map((link) => (
                  <li key={link.href}>
                    <a href={link.href} className="hover:text-[#C9A34E] transition-colors">
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Column 3: AutoCAD Course Curriculum */}
            <div className="lg:col-span-3">
              <h3 className="font-display text-sm font-bold text-white tracking-wide">
                AutoCAD Course Curriculum
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm text-white/70">
                {curriculum.map((week) => (
                  <li key={week.week}>
                    <a href="#curriculum" className="hover:text-[#C9A34E] transition-colors">
                      {week.title}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Column 4: Contact Information & Configured Social Media Links */}
            <div className="lg:col-span-3">
              <h3 className="font-display text-sm font-bold text-white tracking-wide">
                Contact Information
              </h3>
              <ul className="mt-4 space-y-3 text-sm text-white/70">
                <li>
                  <a
                    href={brand.phoneHref}
                    onClick={() => trackEvent('phone_click', { location: 'footer' })}
                    className="inline-flex items-center gap-2 font-mono text-white hover:text-[#C9A34E] transition-colors tabular-nums"
                  >
                    <Phone className="w-4 h-4 text-[#C9A34E] shrink-0" aria-hidden="true" />
                    <span>{brand.phoneDisplay}</span>
                  </a>
                </li>
                <li>
                  <a
                    href={generalWhatsAppUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => trackEvent('whatsapp_click', { location: 'footer' })}
                    className="inline-flex items-center gap-2 text-white/80 hover:text-[#C9A34E] transition-colors"
                  >
                    <MessageCircle className="w-4 h-4 text-[#C9A34E] shrink-0" aria-hidden="true" />
                    <span>WhatsApp Admissions Desk</span>
                  </a>
                </li>
                <li className="flex items-start gap-2">
                  <MapPin className="w-4 h-4 text-[#C9A34E] shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{brand.location}</span>
                </li>
              </ul>

              {configuredSocials.length > 0 && (
                <div className="mt-5 pt-4 border-t border-white/10">
                  <p className="text-xs font-semibold text-white/55 mb-2">Connect</p>
                  <div className="flex flex-wrap items-center gap-4">
                    {configuredSocials.map((social) => (
                      <a
                        key={social.id}
                        href={social.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-xs font-semibold text-white/80 hover:text-[#C9A34E] transition-colors"
                      >
                        {social.label}
                      </a>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>

          <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-white/55">
            <p>© {new Date().getFullYear()} {brand.name}. All rights reserved.</p>
            <div className="flex items-center gap-6">
              <button
                type="button"
                onClick={() => setLegalModal('privacy')}
                className="hover:text-white transition-colors cursor-pointer"
              >
                Privacy Policy
              </button>
              <button
                type="button"
                onClick={() => setLegalModal('terms')}
                className="hover:text-white transition-colors cursor-pointer"
              >
                Terms &amp; Conditions
              </button>
            </div>
          </div>
        </div>
      </footer>

      {/* Privacy Policy & Terms Modal */}
      {legalModal && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={legalModal === 'privacy' ? 'Privacy Policy' : 'Terms and Conditions'}
          className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setLegalModal(null)}
        >
          <div
            className="w-full max-w-xl bg-white text-[#111111] rounded-xl overflow-hidden border border-[#E5E0D5]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="px-6 py-4 bg-[#064629] text-white flex items-center justify-between">
              <h3 className="font-display text-lg font-bold">
                {legalModal === 'privacy' ? 'Privacy Policy' : 'Terms & Conditions'}
              </h3>
              <button
                type="button"
                onClick={() => setLegalModal(null)}
                aria-label="Close legal dialog"
                className="w-9 h-9 rounded-md bg-white/10 hover:bg-white/20 flex items-center justify-center cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-6 space-y-4 text-sm text-[#3A3A3A] leading-relaxed max-h-[70vh] overflow-y-auto">
              {legalModal === 'privacy' ? (
                <>
                  <p>
                    <strong>SGA Architect Solutions</strong> (Hyderabad, Telangana, India) collects
                    only the information you voluntarily submit in our AutoCAD Demo Class
                    Registration Form (such as your name, mobile number, qualification, current
                    status, preferred mode, city, and optional email).
                  </p>
                  <p>
                    Your contact information is used solely to communicate demo class schedules,
                    batch updates, course syllabus details, and admission information in response
                    to your explicit consent. We do not sell or rent student data to third parties.
                  </p>
                  <p>
                    Where analytics or advertising tags (such as Google Analytics 4, Google Ads, or
                    Meta Pixel) are configured, event measurement respects visitor consent
                    preferences and preserves campaign attribution parameters (UTM tags).
                  </p>
                  <p>
                    To request deletion or correction of your enquiry details, contact us directly
                    at <strong>{brand.phoneDisplay}</strong>.
                  </p>
                </>
              ) : (
                <>
                  <p>
                    The <strong>1 Month AutoCAD Training Program</strong> curriculum displayed on
                    this website is a proposed learning plan designed by SGA Architect Solutions
                    for educational guidance and may be updated based on batch requirements.
                  </p>
                  <p>
                    Sample architectural floor plans, elevations, sections, and concept visuals
                    displayed on this page are illustrative training examples only and are not
                    presented as completed client projects.
                  </p>
                  <p>
                    Course fees, batch dates, class timings, training modes, and any optional
                    certificate or studio internship availability must be confirmed directly with
                    SGA Architect Solutions before enrollment. No guaranteed job placement, salary,
                    or internship is promised.
                  </p>
                </>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
