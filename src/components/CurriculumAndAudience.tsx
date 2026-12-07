import { useState } from 'react';
import {
  ChevronDown,
  Check,
  Compass,
  LayoutGrid,
  Layers,
  FileCheck2,
  HardHat,
  GraduationCap,
  Sofa,
  Award,
  Briefcase,
  ArrowRight,
} from 'lucide-react';
import { courseConfig } from '../config/courseConfig';

const WEEK_ICONS = [Compass, LayoutGrid, Layers, FileCheck2];

const AUDIENCE_CARDS = [
  {
    title: 'Civil Engineering Students',
    note: 'Draft accurate structural and residential 2D plans.',
    icon: HardHat,
  },
  {
    title: 'Architecture Students',
    note: 'Build studio precision across plans, sections, and elevations.',
    icon: Compass,
  },
  {
    title: 'Diploma Students',
    note: 'Gain practical CAD drafting skills for real site drawings.',
    icon: GraduationCap,
  },
  {
    title: 'Interior Design Students',
    note: 'Create furniture layouts and interior execution sheets.',
    icon: Sofa,
  },
  {
    title: 'Fresh Graduates',
    note: 'Bridge academic theory with studio drafting workflows.',
    icon: Award,
  },
  {
    title: 'Working Professionals',
    note: 'Sharpen layer control, detailing speed, and plotting scales.',
    icon: Briefcase,
  },
];

export function CurriculumRoadmapSection() {
  const [openWeeks, setOpenWeeks] = useState<number[]>([1]);

  const toggleWeek = (weekNum: number) => {
    setOpenWeeks((prev) =>
      prev.includes(weekNum) ? prev.filter((w) => w !== weekNum) : [...prev, weekNum]
    );
  };

  const allExpanded = openWeeks.length === courseConfig.curriculum.length;

  const handleToggleAll = () => {
    if (allExpanded) {
      setOpenWeeks([]);
    } else {
      setOpenWeeks(courseConfig.curriculum.map((w) => w.week));
    }
  };

  return (
    <section
      id="curriculum"
      className="bg-[#F7F5EF] py-11 sm:py-14 lg:py-[88px] border-b border-[#EAE5DA]"
    >
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="max-w-2xl">
            <div className="flex items-center gap-3 mb-3">
              <span className="h-[2px] w-7 bg-[#C9A34E] shrink-0" aria-hidden="true" />
              <p className="text-xs font-semibold tracking-[0.14em] text-[#8B6B1E]">
                FOUR-WEEK COURSE ROADMAP
              </p>
            </div>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-[42px] font-bold tracking-tight text-[#111111] leading-tight text-balance">
              From Beginner to Confident Drafting.
            </h2>
            <p className="mt-3 text-sm sm:text-base text-[#4A4A4A] leading-relaxed">
              A proposed four-week AutoCAD roadmap structured around practical studio workflows.
            </p>
          </div>

          <button
            type="button"
            onClick={handleToggleAll}
            className="self-start sm:self-end text-sm font-semibold text-[#064629] hover:text-[#8B6B1E] underline underline-offset-4 transition-colors whitespace-nowrap shrink-0 cursor-pointer py-1"
          >
            {allExpanded ? 'Collapse All Weeks' : 'Expand All Weeks'}
          </button>
        </div>

        {/* Interactive 4-Week Roadmap Accordion */}
        <div className="mt-9 lg:mt-11 space-y-3.5">
          {courseConfig.curriculum.map((weekItem, idx) => {
            const isOpen = openWeeks.includes(weekItem.week);
            const panelId = `curriculum-week-panel-${weekItem.week}`;
            const WeekIcon = WEEK_ICONS[idx % WEEK_ICONS.length];

            return (
              <div
                key={weekItem.week}
                className="bg-white border border-[#E5E0D5] rounded-xl overflow-hidden transition-colors"
              >
                <h3 className="m-0">
                  <button
                    type="button"
                    onClick={() => toggleWeek(weekItem.week)}
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    className="w-full px-5 sm:px-7 py-5 flex items-center justify-between gap-4 text-left hover:bg-[#FAF8F4] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-[#064629]"
                  >
                    <div className="flex items-start sm:items-center gap-4 min-w-0">
                      <span
                        className={`w-10 h-10 rounded-lg flex items-center justify-center shrink-0 transition-colors ${
                          isOpen
                            ? 'bg-[#064629] text-[#C9A34E]'
                            : 'bg-[#F7F5EF] border border-[#E5E0D5] text-[#064629]'
                        }`}
                      >
                        <WeekIcon className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
                      </span>
                      <div className="min-w-0">
                        <span className="block font-mono text-[11px] font-semibold tracking-[0.12em] text-[#8B6B1E]">
                          WEEK 0{weekItem.week} · {weekItem.topics.length} MODULES
                        </span>
                        <span className="block font-display text-base sm:text-lg font-bold text-[#111111] mt-0.5">
                          {weekItem.title}
                        </span>
                        <span className="block text-xs sm:text-sm text-[#555555] mt-0.5">
                          {weekItem.subtitle}
                        </span>
                      </div>
                    </div>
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
                    className="px-5 sm:px-7 pb-6 pt-3 bg-[#FAF8F3] border-t border-[#EFECE3]"
                  >
                    <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-3 pt-1">
                      {weekItem.topics.map((topic) => (
                        <li
                          key={topic}
                          className="flex items-start gap-2.5 text-sm text-[#222222]"
                        >
                          <Check
                            className="w-4 h-4 text-[#064629] shrink-0 mt-0.5"
                            aria-hidden="true"
                          />
                          <span>{topic}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        <p className="mt-4 text-xs text-[#666666]">
          Proposed 1 Month AutoCAD learning roadmap by SGA Architect Solutions; editable for
          upcoming batch schedules.
        </p>
      </div>
    </section>
  );
}

export function WhoCanJoinSection() {
  return (
    <section
      id="who-can-join"
      className="bg-white py-11 sm:py-14 lg:py-[88px] border-b border-[#EAE5DA]"
    >
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <div className="flex items-center gap-3 mb-3">
              <span className="h-[2px] w-7 bg-[#C9A34E] shrink-0" aria-hidden="true" />
              <p className="text-xs font-semibold tracking-[0.14em] text-[#8B6B1E]">
                WHO CAN JOIN
              </p>
            </div>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-[42px] font-bold tracking-tight text-[#111111] leading-tight text-balance">
              Designed for Your Next Career Step.
            </h2>
            <p className="mt-3 text-sm sm:text-base text-[#4A4A4A] leading-relaxed">
              Start learning AutoCAD even with zero prior software experience.
            </p>
          </div>

          <a
            href="#register"
            className="self-start lg:self-end inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-[#064629] hover:bg-[#04321D] rounded-md transition-colors whitespace-nowrap shrink-0"
          >
            <span>Book Demo Class</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </a>
        </div>

        <div className="mt-9 lg:mt-11 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {AUDIENCE_CARDS.map((card) => {
            const Icon = card.icon;
            return (
              <div
                key={card.title}
                className="bg-[#F7F5EF] border border-[#EAE5DA] rounded-xl p-6 flex items-start gap-4 transition-transform duration-200 hover:-translate-y-0.5"
              >
                <div className="w-10 h-10 rounded-lg bg-white border border-[#E5E0D5] text-[#064629] flex items-center justify-center shrink-0">
                  <Icon className="w-5 h-5" strokeWidth={1.75} aria-hidden="true" />
                </div>
                <div className="min-w-0">
                  <h3 className="font-display text-base font-bold text-[#111111]">
                    {card.title}
                  </h3>
                  <p className="mt-1 text-sm text-[#4A4A4A] leading-relaxed">{card.note}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
