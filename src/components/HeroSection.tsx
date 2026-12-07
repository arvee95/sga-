import { useState } from 'react';
import {
  ArrowRight,
  Play,
  Compass,
  Clock,
  Layers,
  PenTool,
  Award,
  Check,
} from 'lucide-react';
import { courseConfig } from '../config/courseConfig';

const INLINE_HIGHLIGHTS = [
  '1 Month Training',
  'Practical Learning',
  'Industry Guidance',
];

const STRIP_ITEMS = [
  {
    icon: Clock,
    title: '1 Month Program',
    detail: 'Structured 4-week studio schedule',
  },
  {
    icon: Layers,
    title: 'Basic to Advanced Curriculum',
    detail: 'Step-by-step architectural drafting',
  },
  {
    icon: PenTool,
    title: 'Practical Drawing Exercises',
    detail: 'Hands-on 2D plans, elevations & sections',
  },
  {
    icon: Award,
    title: 'Professional Guidance',
    detail: '6+ years of real industry experience',
  },
];

export function HeroSection() {
  const [imgError, setImgError] = useState(false);

  return (
    <>
      {/* SECTION 04 – PREMIUM SPLIT HERO (48% LEFT / 52% RIGHT) */}
      <section
        id="home"
        className="relative bg-[#F7F5EF] bg-blueprint-light border-b border-[#E7E2D6] overflow-x-clip"
      >
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-12 lg:py-[72px]">
          <div className="grid grid-cols-1 lg:grid-cols-[48fr_52fr] gap-8 lg:gap-12 items-stretch">
            {/* Left Column (48%) */}
            <div className="flex flex-col justify-center animate-fade-up">
              <div className="flex items-center gap-3 mb-4">
                <span className="h-[2px] w-7 bg-[#C9A34E] shrink-0" aria-hidden="true" />
                <p className="text-xs font-semibold tracking-[0.14em] text-[#8B6B1E]">
                  PRACTICAL AUTOCAD TRAINING
                </p>
              </div>

              <h1 className="font-display font-extrabold text-[#111111] tracking-tight leading-[1.07] text-[clamp(2.25rem,4.1vw,3.75rem)] text-balance">
                Learn AutoCAD.
                <span className="block text-[#064629] mt-1">Design Your Future.</span>
              </h1>

              <p className="mt-5 text-[15px] sm:text-[17px] text-[#3B3B3B] leading-relaxed max-w-lg">
                Master architectural drafting, floor plans, elevations and professional working
                drawings through practical training in Hyderabad.
              </p>

              {/* Regional Telugu Hook */}
              <p className="mt-4 font-telugu text-[15px] sm:text-base font-semibold text-[#064629]">
                మీ డిజైన్ కెరీర్‌కు సరైన తొలి అడుగు!
              </p>

              {/* Primary & Secondary CTAs */}
              <div className="mt-7 flex flex-wrap items-center gap-3.5">
                <a
                  href="#register"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm sm:text-[15px] font-semibold text-white bg-[#064629] hover:bg-[#04321D] rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C9A34E]"
                >
                  <span>Book Demo Class</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </a>

                <a
                  href="#demo-class"
                  className="inline-flex items-center justify-center gap-2 px-5 py-3.5 text-sm sm:text-[15px] font-semibold text-[#111111] bg-white hover:bg-[#EFECE3] border border-[#D8D2C3] rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#064629]"
                >
                  <Play className="w-3.5 h-3.5 fill-[#064629] text-[#064629]" aria-hidden="true" />
                  <span>Watch Demo</span>
                </a>
              </div>

              {/* Three Compact Course Highlights */}
              <div className="mt-7 pt-6 border-t border-[#E2DDD0] flex flex-wrap items-center gap-x-6 gap-y-2.5">
                {INLINE_HIGHLIGHTS.map((item) => (
                  <span
                    key={item}
                    className="inline-flex items-center gap-2 text-xs sm:text-[13px] font-medium text-[#2B2B2B] whitespace-nowrap"
                  >
                    <Check className="w-3.5 h-3.5 text-[#064629] shrink-0" aria-hidden="true" />
                    <span>{item}</span>
                  </span>
                ))}
              </div>
            </div>

            {/* Right Column (52%) – Photorealistic Architectural Studio Visual */}
            <div className="flex flex-col">
              <div className="relative flex-1 min-h-[290px] sm:min-h-[380px] lg:min-h-[470px] rounded-xl overflow-hidden border border-[#DDD7C8] bg-[#064629]">
                {!imgError ? (
                  <img
                    src={courseConfig.assets.heroWorkspaceImage}
                    alt="Modern architectural studio desk with laptop displaying a detailed 2D AutoCAD floor plan, technical blueprints, brass scale ruler, and interior material samples"
                    referrerPolicy="no-referrer"
                    fetchPriority="high"
                    onError={() => setImgError(true)}
                    className="w-full h-full object-cover object-center"
                  />
                ) : (
                  <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center text-white bg-[#064629]">
                    <Compass className="w-12 h-12 text-[#C9A34E] mb-3" />
                    <p className="font-display font-semibold text-lg">
                      Architectural Drafting Studio
                    </p>
                    <p className="text-sm text-white/75 mt-1">SGA Architect Solutions · Hyderabad</p>
                  </div>
                )}

                <div
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-black/50 to-transparent"
                  aria-hidden="true"
                />

                {/* Compact Floating Information Card */}
                <div className="absolute bottom-4 left-4 right-4 sm:right-auto sm:max-w-[290px] bg-white/95 backdrop-blur-sm border border-[#E5E0D5] rounded-lg px-4 py-3.5">
                  <p className="font-display text-sm sm:text-[15px] font-bold text-[#064629] leading-snug">
                    6+ Years of Industry Experience
                  </p>
                  <p className="mt-1 text-xs text-[#555555]">
                    SGA Architect Solutions · Hyderabad
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 05 – HORIZONTAL COURSE HIGHLIGHTS STRIP */}
      <section
        aria-label="Course Highlights"
        className="bg-white border-b border-[#EAE5DA]"
      >
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 lg:divide-x divide-[#EAE5DA]">
            {STRIP_ITEMS.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="py-5 sm:py-6 lg:px-6 first:lg:pl-0 last:lg:pr-0 flex items-start gap-3.5"
                >
                  <div className="w-9 h-9 rounded-md bg-[#F7F5EF] border border-[#E7E2D6] text-[#064629] flex items-center justify-center shrink-0">
                    <Icon className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
                  </div>
                  <div className="min-w-0">
                    <h2 className="font-display text-sm font-bold text-[#111111] leading-snug">
                      {item.title}
                    </h2>
                    <p className="mt-0.5 text-xs text-[#555555] leading-relaxed">
                      {item.detail}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
