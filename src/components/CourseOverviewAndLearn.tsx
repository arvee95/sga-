import { useState } from 'react';
import { DraftingCompass } from 'lucide-react';
import { courseConfig } from '../config/courseConfig';
import { CadVectorPlate } from './SgaLogo';

function BentoCardVisual({
  imageUrl,
  svgPlateType,
  alt,
  title,
}: {
  imageUrl?: string;
  svgPlateType?: 'commercial-plan' | 'furniture-layout' | 'architectural-drafting';
  alt: string;
  title: string;
}) {
  const [failed, setFailed] = useState(false);

  if (svgPlateType) {
    return (
      <CadVectorPlate
        type={svgPlateType}
        className="transition-transform duration-300 group-hover:scale-[1.03]"
      />
    );
  }

  if (imageUrl && !failed) {
    return (
      <img
        src={imageUrl}
        alt={alt}
        loading="lazy"
        referrerPolicy="no-referrer"
        onError={() => setFailed(true)}
        className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
      />
    );
  }

  return (
    <div className="w-full h-full bg-[#064629] flex flex-col items-center justify-center p-6 text-center text-white">
      <DraftingCompass className="w-8 h-8 text-[#C9A34E] mb-2" />
      <p className="font-display font-semibold text-sm">{title}</p>
    </div>
  );
}

const BENTO_LAYOUT_CLASSES = [
  // Card 1: Marquee large 2D Floor Plans (7 cols × 2 rows on desktop)
  'sm:col-span-2 lg:col-span-7 lg:row-span-2',
  // Card 2: Interior & Exterior Elevations
  'lg:col-span-5',
  // Card 3: Building Sections
  'lg:col-span-5',
  // Card 4: Furniture Layout
  'lg:col-span-4',
  // Card 5: Interior Working Drawings (wide horizontal feature)
  'lg:col-span-5',
  // Card 6: Architectural Basics
  'lg:col-span-3',
];

const BENTO_MEDIA_HEIGHTS = [
  'aspect-[4/3] lg:aspect-auto lg:flex-1 lg:min-h-[380px]',
  'aspect-[16/10] lg:aspect-[16/9]',
  'aspect-[16/10] lg:aspect-[16/9]',
  'aspect-[4/3]',
  'aspect-[4/3] lg:aspect-[16/10]',
  'aspect-[4/3]',
];

export function CourseOverviewAndLearn() {
  const { courseDetails, learnModules } = courseConfig;

  const courseSpecItems = [
    { label: 'Duration', value: courseDetails.duration },
    { label: 'Level', value: courseDetails.skillLevel },
    { label: 'Focus', value: courseDetails.courseFocus },
    { label: 'Language', value: courseDetails.trainingLanguage },
    { label: 'Mode', value: courseDetails.trainingMode },
  ];

  return (
    <section
      id="about-course"
      className="bg-white py-11 sm:py-14 lg:py-[88px] border-b border-[#EAE5DA]"
    >
      <div id="course-overview" className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading & Concise Intro */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <div className="flex items-center gap-3 mb-3">
              <span className="h-[2px] w-7 bg-[#C9A34E] shrink-0" aria-hidden="true" />
              <p className="text-xs font-semibold tracking-[0.14em] text-[#8B6B1E]">
                WHAT YOU WILL LEARN · {courseDetails.programTitle.toUpperCase()}
              </p>
            </div>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-[42px] font-bold tracking-tight text-[#111111] leading-tight text-balance">
              Architectural Drafting Skills You Will Master.
            </h2>
          </div>

          <p className="text-sm sm:text-base text-[#4A4A4A] max-w-md leading-relaxed">
            Build studio-ready 2D AutoCAD drawings covering residential planning, interior
            execution, and building drafting conventions.
          </p>
        </div>

        {/* Architectural Bento Grid (6 visual cards with asymmetric desktop spans) */}
        <div className="mt-9 lg:mt-11 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-5">
          {learnModules.map((mod, idx) => (
            <article
              key={mod.id}
              className={`group bg-[#F7F5EF] border border-[#E5E0D5] rounded-xl overflow-hidden flex flex-col transition-transform duration-200 hover:-translate-y-0.5 ${
                BENTO_LAYOUT_CLASSES[idx] ?? 'lg:col-span-4'
              }`}
            >
              <div
                className={`w-full overflow-hidden bg-[#064629] border-b border-[#E5E0D5] ${
                  BENTO_MEDIA_HEIGHTS[idx] ?? 'aspect-[4/3]'
                }`}
              >
                <BentoCardVisual
                  imageUrl={'imageUrl' in mod ? mod.imageUrl : undefined}
                  svgPlateType={'svgPlateType' in mod ? mod.svgPlateType : undefined}
                  alt={mod.alt}
                  title={mod.title}
                />
              </div>
              <div className="p-5 sm:p-6 bg-white flex flex-col justify-between">
                <div className="flex items-baseline justify-between gap-3">
                  <h3
                    className={`font-display font-bold text-[#111111] leading-snug ${
                      idx === 0 ? 'text-xl sm:text-2xl' : 'text-lg'
                    }`}
                  >
                    {mod.title}
                  </h3>
                  <span className="font-mono text-xs font-semibold text-[#8B6B1E] tabular-nums shrink-0">
                    {mod.number}
                  </span>
                </div>
                <p className="mt-1.5 text-sm text-[#4A4A4A] leading-relaxed">{mod.description}</p>
              </div>
            </article>
          ))}
        </div>

        {/* Clean Editable Course Specification Bar */}
        <div className="mt-10 pt-7 border-t border-[#EAE5DA] grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-6">
          {courseSpecItems.map((spec) => (
            <div key={spec.label}>
              <p className="text-[11px] font-semibold tracking-[0.1em] text-[#777777] uppercase">
                {spec.label}
              </p>
              <p className="mt-1 font-display text-sm font-bold text-[#111111] leading-snug">
                {spec.value}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
