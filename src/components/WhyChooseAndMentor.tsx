import { useState } from 'react';
import {
  ArrowRight,
  MessageCircle,
  UserRound,
  Building2,
  Compass,
  PenTool,
  ShieldCheck,
  BookOpen,
  Layers,
  Check,
} from 'lucide-react';
import { courseConfig } from '../config/courseConfig';
import { buildGeneralWhatsAppUrl } from '../utils/courseLogic';
import { trackEvent } from '../utils/tracking';
import { SgaLogo } from './SgaLogo';

const WHY_CHOOSE_ITEMS = [
  {
    title: 'Industry-Oriented Learning',
    description: 'Drafting workflows grounded in active residential and commercial studio projects.',
    icon: Building2,
  },
  {
    title: 'Architectural Drawing Knowledge',
    description: 'Learn space planning, proportions, and engineering intent behind every line.',
    icon: Compass,
  },
  {
    title: 'Practical Drafting Exercises',
    description: 'Weekly hands-on CAD assignments focused on speed, accuracy, and clean geometry.',
    icon: PenTool,
  },
  {
    title: 'Professional Guidance',
    description: 'Direct feedback from an active architectural and civil engineering founder.',
    icon: ShieldCheck,
  },
  {
    title: 'Beginner-Friendly Curriculum',
    description: 'Clear step-by-step progression from AutoCAD basics to complete sheets.',
    icon: BookOpen,
  },
  {
    title: 'Project-Based Learning',
    description: 'Practice floor plans, elevations, sections, and execution working drawings.',
    icon: Layers,
  },
];

const MENTOR_EXPERTISE = [
  'Civil Engineering',
  'Architectural Design',
  'Vaastu Consultancy',
  'Real Estate',
];

export function WhyChooseAndMentor() {
  const [mentorImgFailed, setMentorImgFailed] = useState(false);
  const { mentor, optionalBenefits, brand } = courseConfig;

  const connectMentorWhatsApp = buildGeneralWhatsAppUrl(
    brand.whatsappNumber,
    'Hello Gundawar Sushanth / SGA Architect Solutions, I would like to connect regarding the 1 Month AutoCAD Training Course and demo class.'
  );

  const visibleOptionalBenefits: Array<{ title: string; detail: string }> = [];
  if (optionalBenefits.showCertificate) {
    visibleOptionalBenefits.push({
      title: 'Course Completion Certificate',
      detail: 'Issued upon completion as confirmed for the scheduled batch.',
    });
  }
  if (optionalBenefits.showInternship) {
    visibleOptionalBenefits.push({
      title: 'Internship Opportunities',
      detail: 'Availability subject to current studio project requirements.',
    });
  }
  if (optionalBenefits.showCareerGuidance) {
    visibleOptionalBenefits.push({
      title: 'Career Guidance',
      detail: 'Portfolio review and architectural drafting career orientation.',
    });
  }

  return (
    <>
      {/* SECTION 11 – MENTOR INTRODUCTION */}
      <section
        id="mentor"
        className="bg-[#F7F5EF] py-11 sm:py-14 lg:py-[88px] border-b border-[#EAE5DA]"
      >
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            {/* Left: Mentor Photograph Slot (Exact Real Photo When Provided) */}
            <div className="lg:col-span-5">
              <div className="relative aspect-[4/5] w-full max-w-md mx-auto rounded-xl overflow-hidden border border-[#DDD7C8] bg-[#064629] bg-blueprint-dark flex flex-col justify-between p-6 text-white">
                {mentor.photoUrl && !mentorImgFailed ? (
                  <img
                    src={mentor.photoUrl}
                    alt={`${mentor.name} – ${mentor.role}`}
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    onError={() => setMentorImgFailed(true)}
                    className="absolute inset-0 w-full h-full object-cover"
                  />
                ) : (
                  <>
                    <div className="flex items-center justify-between gap-3">
                      <SgaLogo placement="compact" />
                      <span className="font-mono text-[11px] tracking-[0.14em] text-[#C9A34E]">
                        HYDERABAD STUDIO
                      </span>
                    </div>

                    <div className="flex flex-col items-center text-center my-auto py-8">
                      <div className="w-24 h-24 rounded-full bg-white/10 border border-[#C9A34E]/60 flex items-center justify-center mb-4">
                        <UserRound className="w-10 h-10 text-[#C9A34E]" strokeWidth={1.6} aria-hidden="true" />
                      </div>
                      <p className="font-display text-xl font-bold text-white">{mentor.name}</p>
                      <p className="mt-1 text-xs text-white/75">{mentor.role}</p>
                      <p className="mt-4 font-mono text-[11px] text-[#C9A34E]/90">
                        Mentor Photograph Slot (Upload Real Photo)
                      </p>
                    </div>

                    <div className="border-t border-white/15 pt-4 flex items-center justify-between text-xs text-white/75">
                      <span>{brand.experienceYears} Experience</span>
                      <span>SGA Architect Solutions</span>
                    </div>
                  </>
                )}
              </div>
            </div>

            {/* Right: Founder Bio & Expertise */}
            <div className="lg:col-span-7">
              <div className="flex items-center gap-3 mb-3">
                <span className="h-[2px] w-7 bg-[#C9A34E] shrink-0" aria-hidden="true" />
                <p className="text-xs font-semibold tracking-[0.14em] text-[#8B6B1E]">
                  MEET YOUR MENTOR
                </p>
              </div>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-[42px] font-bold tracking-tight text-[#111111]">
                {mentor.name}
              </h2>
              <p className="mt-1.5 text-base sm:text-lg font-semibold text-[#064629]">
                {mentor.role}
              </p>
              <p className="mt-1 text-sm font-medium text-[#555555]">
                6+ Years of Professional Industry Experience
              </p>

              <p className="mt-5 text-[15px] sm:text-base text-[#3A3A3A] leading-relaxed max-w-2xl">
                {mentor.description} With over six years of hands-on experience across Hyderabad,
                training focuses on how real architectural drawings are structured, dimensioned,
                and prepared for residential and commercial execution.
              </p>

              <div className="mt-6">
                <p className="text-xs font-semibold tracking-[0.1em] text-[#777777] uppercase">
                  Core Expertise
                </p>
                <ul className="mt-3 grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {MENTOR_EXPERTISE.map((area) => (
                    <li
                      key={area}
                      className="flex items-center gap-2.5 bg-white border border-[#E5E0D5] rounded-lg px-4 py-3 text-sm font-semibold text-[#111111]"
                    >
                      <Check className="w-4 h-4 text-[#064629] shrink-0" aria-hidden="true" />
                      <span>{area}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-7 flex flex-wrap items-center gap-3.5">
                <a
                  href="#register"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-[#064629] hover:bg-[#04321D] rounded-md transition-colors whitespace-nowrap"
                >
                  <span>Book Demo With Mentor</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </a>
                <a
                  href={connectMentorWhatsApp}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => trackEvent('whatsapp_click', { location: 'mentor_section' })}
                  className="inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-[#064629] bg-white hover:bg-[#EFECE3] border border-[#D8D2C3] rounded-md transition-colors whitespace-nowrap"
                >
                  <MessageCircle className="w-4 h-4" aria-hidden="true" />
                  <span>WhatsApp Enquiry</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 12 – WHY CHOOSE SGA? (DARK GREEN & GOLD ARCHITECTURAL BAND) */}
      <section
        id="why-choose-us"
        className="bg-[#064629] bg-blueprint-dark text-white py-11 sm:py-14 lg:py-[88px] border-b border-[#C9A34E]/25"
      >
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <div className="flex items-center gap-3 mb-3">
              <span className="h-[2px] w-7 bg-[#C9A34E] shrink-0" aria-hidden="true" />
              <p className="text-xs font-semibold tracking-[0.14em] text-[#C9A34E]">
                WHY CHOOSE SGA ARCHITECT SOLUTIONS
              </p>
            </div>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-[42px] font-bold tracking-tight text-white leading-tight text-balance">
              More Than Just Software Training.
            </h2>
            <p className="mt-3 text-base text-white/80 leading-relaxed">
              Learn how architectural and civil engineering professionals structure real drawings
              in AutoCAD.
            </p>
          </div>

          <div className="mt-9 lg:mt-11 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {WHY_CHOOSE_ITEMS.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="bg-[#04321D]/90 border border-white/12 rounded-xl p-6 flex flex-col"
                >
                  <div className="w-10 h-10 rounded-lg bg-white/8 border border-[#C9A34E]/40 text-[#C9A34E] flex items-center justify-center">
                    <Icon className="w-5 h-5" strokeWidth={1.75} aria-hidden="true" />
                  </div>
                  <h3 className="mt-4 font-display text-lg font-bold text-white leading-snug">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm text-white/78 leading-relaxed">{item.description}</p>
                </div>
              );
            })}

            {/* Optional benefit cards remain hidden until SGA confirms availability */}
            {visibleOptionalBenefits.map((opt) => (
              <div
                key={opt.title}
                className="bg-[#04321D]/90 border border-[#C9A34E]/45 rounded-xl p-6 flex flex-col"
              >
                <h3 className="font-display text-lg font-bold text-[#C9A34E]">{opt.title}</h3>
                <p className="mt-2 text-sm text-white/80 leading-relaxed">{opt.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
