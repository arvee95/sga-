import { useMemo, useRef, useState } from 'react';
import {
  ArrowRight,
  Play,
  MessageCircle,
  Video,
  Monitor,
  PenTool,
  LayoutGrid,
  Compass,
} from 'lucide-react';
import { courseConfig } from '../config/courseConfig';
import { buildGeneralWhatsAppUrl, parseDemoVideoSource } from '../utils/courseLogic';
import { trackEvent } from '../utils/tracking';

const DEMO_POINT_ICONS = [Monitor, PenTool, LayoutGrid, Compass];

export function DemoVideoSection() {
  const [playerActive, setPlayerActive] = useState(false);
  const [posterError, setPosterError] = useState(false);
  const milestonesFired = useRef<{ p25: boolean; p50: boolean; done: boolean }>({
    p25: false,
    p50: false,
    done: false,
  });

  const parsedVideo = useMemo(() => parseDemoVideoSource(courseConfig.demoVideo.url), []);

  const whatsappDemoNotifyUrl = buildGeneralWhatsAppUrl(
    courseConfig.brand.whatsappNumber,
    'Hello SGA Architect Solutions, please share the AutoCAD Demo Class video link and upcoming demo batch details.'
  );

  const handlePlayClick = () => {
    setPlayerActive(true);
    trackEvent('demo_video_play', {
      video_mode: parsedVideo.kind,
    });
  };

  const handleMp4TimeUpdate = (e: React.SyntheticEvent<HTMLVideoElement>) => {
    const video = e.currentTarget;
    if (!video.duration || Number.isNaN(video.duration)) return;
    const ratio = video.currentTime / video.duration;
    if (ratio >= 0.25 && !milestonesFired.current.p25) {
      milestonesFired.current.p25 = true;
      trackEvent('demo_video_25_percent', { video_mode: 'mp4' });
    }
    if (ratio >= 0.5 && !milestonesFired.current.p50) {
      milestonesFired.current.p50 = true;
      trackEvent('demo_video_50_percent', { video_mode: 'mp4' });
    }
  };

  const handleMp4Ended = () => {
    if (!milestonesFired.current.done) {
      milestonesFired.current.done = true;
      trackEvent('demo_video_complete', { video_mode: 'mp4' });
    }
  };

  return (
    <section
      id="demo-class"
      className="bg-[#F7F5EF] py-11 sm:py-14 lg:py-[88px] border-b border-[#EAE5DA]"
    >
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-2xl">
          <div className="flex items-center gap-3 mb-3">
            <span className="h-[2px] w-7 bg-[#C9A34E] shrink-0" aria-hidden="true" />
            <p className="text-xs font-semibold tracking-[0.14em] text-[#8B6B1E]">
              EXPERIENCE OUR TRAINING
            </p>
          </div>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-[42px] font-bold tracking-tight text-[#111111] leading-tight text-balance">
            Watch Before You Join.
          </h2>
          <p className="mt-3 text-base text-[#4A4A4A] leading-relaxed">
            Understand how AutoCAD is used in real architectural drafting.
          </p>
        </div>

        {/* 65% Video Player / 35% Inside the Demo Class */}
        <div className="mt-8 lg:mt-10 grid grid-cols-1 lg:grid-cols-[65fr_35fr] gap-6 lg:gap-8 items-stretch">
          {/* Left 65%: 16:9 Responsive Click-to-Play Video Container */}
          <div className="rounded-xl overflow-hidden border border-[#DDD7C8] bg-[#064629] flex flex-col">
            <div className="relative aspect-video w-full flex-1">
              {!playerActive ? (
                <button
                  type="button"
                  onClick={handlePlayClick}
                  aria-label="Play AutoCAD Demo Class Video"
                  className="group relative w-full h-full block text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C9A34E] cursor-pointer"
                >
                  {!posterError ? (
                    <img
                      src={courseConfig.demoVideo.posterImage}
                      alt="AutoCAD Demo Class preview showing architectural floor plan drafting on a studio workstation"
                      loading="lazy"
                      referrerPolicy="no-referrer"
                      onError={() => setPosterError(true)}
                      className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                    />
                  ) : (
                    <div className="w-full h-full bg-[#064629]" />
                  )}

                  <div
                    className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-black/25 transition-opacity duration-200 group-hover:via-black/30"
                    aria-hidden="true"
                  />

                  <div className="absolute inset-0 flex flex-col items-center justify-center px-6 text-center">
                    <span className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-[#C9A34E] text-[#111111] flex items-center justify-center transition-transform duration-200 group-hover:scale-105">
                      <Play className="w-7 h-7 sm:w-8 sm:h-8 fill-[#111111] ml-1" aria-hidden="true" />
                    </span>
                    <p className="mt-4 font-mono text-xs font-semibold tracking-[0.16em] text-[#C9A34E]">
                      AUTOCAD DEMO CLASS
                    </p>
                    <p className="mt-1.5 font-display text-lg sm:text-2xl font-bold text-white tracking-tight">
                      Learn. Design. Build Your Career.
                    </p>
                  </div>
                </button>
              ) : parsedVideo.kind === 'youtube' ? (
                <iframe
                  src={`${parsedVideo.embedUrl}&autoplay=1`}
                  title={courseConfig.demoVideo.title}
                  className="w-full h-full border-0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  loading="lazy"
                />
              ) : parsedVideo.kind === 'mp4' ? (
                <video
                  src={parsedVideo.src}
                  poster={courseConfig.demoVideo.posterImage}
                  controls
                  playsInline
                  onTimeUpdate={handleMp4TimeUpdate}
                  onEnded={handleMp4Ended}
                  className="w-full h-full object-contain bg-black"
                >
                  Your browser does not support HTML5 video playback.
                </video>
              ) : (
                <div
                  data-testid="demo-video-coming-soon"
                  className="w-full h-full bg-[#064629] bg-blueprint-dark flex flex-col items-center justify-center p-6 sm:p-8 text-center text-white"
                >
                  <div className="w-12 h-12 rounded-full bg-white/10 border border-[#C9A34E]/60 flex items-center justify-center mb-3.5">
                    <Video className="w-5 h-5 text-[#C9A34E]" aria-hidden="true" />
                  </div>
                  <p className="font-mono text-xs font-semibold tracking-[0.16em] text-[#C9A34E]">
                    DEMO VIDEO COMING SOON
                  </p>
                  <h3 className="mt-2 font-display text-xl sm:text-2xl font-bold text-white max-w-md text-balance">
                    Official SGA AutoCAD Demo Recording Coming Soon
                  </h3>
                  <p className="mt-2.5 text-sm text-white/80 max-w-md leading-relaxed">
                    Reserve a seat in our next live AutoCAD demo session or message us on WhatsApp
                    for immediate updates.
                  </p>
                  <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
                    <a
                      href="#register"
                      className="inline-flex items-center justify-center gap-2 px-5 py-2.5 text-xs sm:text-sm font-semibold text-[#111111] bg-[#C9A34E] hover:bg-[#D4B05F] rounded-md transition-colors whitespace-nowrap"
                    >
                      <span>Register for Demo Class</span>
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </a>
                    <a
                      href={whatsappDemoNotifyUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => trackEvent('whatsapp_click', { location: 'demo_coming_soon' })}
                      className="inline-flex items-center justify-center gap-2 px-4 py-2.5 text-xs sm:text-sm font-semibold text-white bg-white/10 hover:bg-white/20 border border-white/20 rounded-md transition-colors whitespace-nowrap"
                    >
                      <MessageCircle className="w-4 h-4 text-[#C9A34E]" aria-hidden="true" />
                      <span>WhatsApp Updates</span>
                    </a>
                    <button
                      type="button"
                      onClick={() => setPlayerActive(false)}
                      className="text-xs font-medium text-white/75 hover:text-white underline underline-offset-4 cursor-pointer px-2 py-1"
                    >
                      Back to Thumbnail
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Right 35%: Inside the Demo Class */}
          <div className="bg-white border border-[#E5E0D5] rounded-xl p-6 sm:p-8 flex flex-col justify-between">
            <div>
              <p className="font-mono text-[11px] font-semibold tracking-[0.14em] text-[#8B6B1E]">
                SESSION PREVIEW
              </p>
              <h3 className="mt-2 font-display text-xl sm:text-2xl font-bold text-[#111111]">
                Inside the Demo Class
              </h3>
              <p className="mt-2 text-sm text-[#555555] leading-relaxed">
                See how professional architects approach 2D drafting from the first command.
              </p>

              <ul className="mt-6 space-y-4">
                {courseConfig.demoVideo.expectations.map((point, index) => {
                  const Icon = DEMO_POINT_ICONS[index % DEMO_POINT_ICONS.length];
                  return (
                    <li key={point} className="flex items-center gap-3.5">
                      <span className="w-8 h-8 rounded-md bg-[#F7F5EF] border border-[#E7E2D6] text-[#064629] flex items-center justify-center shrink-0">
                        <Icon className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
                      </span>
                      <span className="text-sm sm:text-[15px] font-medium text-[#111111]">
                        {point}
                      </span>
                    </li>
                  );
                })}
              </ul>
            </div>

            <div className="mt-8 pt-6 border-t border-[#EFECE3]">
              <a
                href="#register"
                className="w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 text-sm font-semibold text-white bg-[#064629] hover:bg-[#04321D] rounded-md transition-colors duration-150 whitespace-nowrap"
              >
                <span>Register for Demo Class</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </a>
              <p className="mt-2.5 text-center text-xs text-[#666666]">
                Limited seats per demo batch · Hyderabad &amp; Online enquiries open
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
