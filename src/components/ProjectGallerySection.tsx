import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, Expand, X } from 'lucide-react';
import { courseConfig, type GalleryItem } from '../config/courseConfig';
import { CadVectorPlate } from './SgaLogo';

function GalleryMedia({ item }: { item: GalleryItem }) {
  const [imgFailed, setImgFailed] = useState(false);

  if (item.svgPlateType) {
    return (
      <CadVectorPlate
        type={item.svgPlateType}
        className="transition-transform duration-300 group-hover:scale-[1.03]"
      />
    );
  }

  if (item.imageUrl && !imgFailed) {
    return (
      <img
        src={item.imageUrl}
        alt={`${item.title} – ${item.description}`}
        loading="lazy"
        referrerPolicy="no-referrer"
        onError={() => setImgFailed(true)}
        className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
      />
    );
  }

  return (
    <div className="w-full h-full bg-[#064629] flex flex-col items-center justify-center p-6 text-white text-center">
      <p className="font-mono text-xs text-[#C9A34E]">{item.sheetCode}</p>
      <p className="font-display font-bold mt-1">{item.title}</p>
    </div>
  );
}

// Alternating editorial 12-column portfolio spans for 6 gallery items (zero orphan cards)
const PORTFOLIO_SPANS = [
  'lg:col-span-7',
  'lg:col-span-5',
  'lg:col-span-5',
  'lg:col-span-7',
  'lg:col-span-6',
  'lg:col-span-6',
];

const PORTFOLIO_DISPLAY_TITLES: Record<string, string> = {
  'residential-floor-plans': 'Residential 2D Floor Plans',
  'commercial-floor-plans': 'Commercial Floor Plans',
  'building-elevations': 'Building Elevations',
  'building-sections': 'Sectional Drawings',
  'furniture-layouts': 'Furniture Layouts',
  'interior-working-drawings': 'Interior Working Drawings',
};

export function ProjectGallerySection() {
  const items = courseConfig.gallery.slice(0, 6);
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  useEffect(() => {
    if (activeIndex === null) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setActiveIndex(null);
      } else if (e.key === 'ArrowRight') {
        setActiveIndex((prev) => (prev === null ? null : (prev + 1) % items.length));
      } else if (e.key === 'ArrowLeft') {
        setActiveIndex((prev) =>
          prev === null ? null : (prev - 1 + items.length) % items.length
        );
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeIndex, items.length]);

  const activeItem = activeIndex !== null ? items[activeIndex] : null;
  const activeTitle = activeItem
    ? PORTFOLIO_DISPLAY_TITLES[activeItem.id] ?? activeItem.title
    : '';

  return (
    <section
      id="projects"
      className="bg-white py-11 sm:py-14 lg:py-[88px] border-b border-[#EAE5DA]"
    >
      <div id="project-gallery" className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <div className="flex items-center gap-3 mb-3">
              <span className="h-[2px] w-7 bg-[#C9A34E] shrink-0" aria-hidden="true" />
              <p className="text-xs font-semibold tracking-[0.14em] text-[#8B6B1E]">
                PRACTICAL PROJECT GALLERY
              </p>
            </div>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-[42px] font-bold tracking-tight text-[#111111] leading-tight text-balance">
              Learn by Doing.
            </h2>
            <p className="mt-3 text-sm sm:text-base text-[#4A4A4A] leading-relaxed">
              Click any drawing sheet to inspect the architectural drafting standards practiced in
              our training program.
            </p>
          </div>

          <p className="text-xs text-[#666666] max-w-xs lg:text-right leading-relaxed">
            Illustrative training examples shown below represent course practice categories until
            original student drawings are uploaded.
          </p>
        </div>

        {/* Asymmetric Architectural Portfolio Grid */}
        <div className="mt-9 lg:mt-11 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-5">
          {items.map((item, idx) => {
            const displayTitle = PORTFOLIO_DISPLAY_TITLES[item.id] ?? item.title;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveIndex(idx)}
                aria-label={`Inspect ${displayTitle} drawing in lightbox`}
                className={`group text-left bg-[#F7F5EF] border border-[#E5E0D5] rounded-xl overflow-hidden transition-transform duration-200 hover:-translate-y-0.5 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#064629] flex flex-col ${
                  PORTFOLIO_SPANS[idx] ?? 'lg:col-span-6'
                }`}
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#064629] border-b border-[#E5E0D5]">
                  <GalleryMedia item={item} />
                  <span className="absolute top-3 right-3 w-9 h-9 rounded-md bg-black/65 text-white flex items-center justify-center opacity-90 group-hover:bg-[#064629] transition-colors">
                    <Expand className="w-4 h-4" aria-hidden="true" />
                  </span>
                </div>

                <div className="px-5 py-4 bg-white flex items-center justify-between gap-4">
                  <div className="min-w-0">
                    <div className="flex items-center gap-2 text-[11px] text-[#666666]">
                      <span className="font-mono font-semibold text-[#8B6B1E]">
                        {item.sheetCode}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{item.scale}</span>
                    </div>
                    <h3 className="mt-1 font-display text-base sm:text-lg font-bold text-[#111111] truncate">
                      {displayTitle}
                    </h3>
                  </div>
                  {item.isSampleIllustration && (
                    <span className="text-[11px] text-[#666666] whitespace-nowrap shrink-0">
                      Illustrative example
                    </span>
                  )}
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Full-Screen Accessible Lightbox */}
      {activeItem && activeIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${activeTitle} Lightbox Preview`}
          className="fixed inset-0 z-50 bg-black/88 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6"
          onClick={() => setActiveIndex(null)}
        >
          <div
            className="relative w-full max-w-5xl bg-white rounded-xl overflow-hidden border border-[#E5E0D5]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-4 px-5 py-4 bg-[#064629] text-white">
              <div className="min-w-0">
                <p className="font-mono text-xs text-[#C9A34E]">
                  {activeItem.sheetCode} · {activeItem.category} · {activeItem.scale}
                </p>
                <h3 className="font-display text-lg font-bold truncate">{activeTitle}</h3>
              </div>
              <button
                type="button"
                onClick={() => setActiveIndex(null)}
                aria-label="Close lightbox"
                className="w-10 h-10 rounded-md bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors shrink-0 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="relative aspect-[4/3] sm:aspect-[16/10] w-full bg-[#111111]">
              {activeItem.svgPlateType ? (
                <CadVectorPlate type={activeItem.svgPlateType} className="w-full h-full" />
              ) : (
                <img
                  src={activeItem.imageUrl}
                  alt={activeTitle}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-contain bg-[#111111]"
                />
              )}

              <button
                type="button"
                onClick={() => setActiveIndex((activeIndex - 1 + items.length) % items.length)}
                aria-label="Previous practice example"
                className="absolute left-3 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-black/70 hover:bg-[#064629] text-white flex items-center justify-center transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>

              <button
                type="button"
                onClick={() => setActiveIndex((activeIndex + 1) % items.length)}
                aria-label="Next practice example"
                className="absolute right-3 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-black/70 hover:bg-[#064629] text-white flex items-center justify-center transition-colors cursor-pointer"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>

            <div className="px-5 py-4 bg-[#F7F5EF] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <p className="text-sm text-[#333333] leading-relaxed">{activeItem.description}</p>
              <span className="font-mono text-xs text-[#666666] tabular-nums shrink-0">
                {activeIndex + 1} / {items.length}
              </span>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
