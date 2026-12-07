import { useEffect, useState } from 'react';
import { courseConfig } from './config/courseConfig';
import { buildVideoObjectJsonLd } from './utils/courseLogic';
import {
  captureAndPersistUtmParams,
  getAnalyticsConsent,
  initializeTrackingPixels,
  setAnalyticsConsent,
} from './utils/tracking';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { DemoVideoSection } from './components/DemoVideoSection';
import { CourseOverviewAndLearn } from './components/CourseOverviewAndLearn';
import {
  CurriculumRoadmapSection,
  WhoCanJoinSection,
} from './components/CurriculumAndAudience';
import { ProjectGallerySection } from './components/ProjectGallerySection';
import { ConceptStudioSection } from './components/ConceptStudioSection';
import { WhyChooseAndMentor } from './components/WhyChooseAndMentor';
import { FeesAndRegistration } from './components/FeesAndRegistration';
import { FaqFinalCtaFooter } from './components/FaqFinalCtaFooter';
import { CourseAdvisorChat } from './components/CourseAdvisorChat';
import { FloatingConversionBar } from './components/FloatingConversionBar';

export default function App() {
  const [showConsentNotice, setShowConsentNotice] = useState(false);

  useEffect(() => {
    // 1. Preserve UTM & Ad Click IDs for lead attribution
    captureAndPersistUtmParams();

    // 2. Sync canonical URL dynamically to actual deployed host
    const canonical = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (canonical && window.location.origin.startsWith('http')) {
      canonical.href = `${window.location.origin}${window.location.pathname}`;
    }

    // 3. Inject Schema.org VideoObject structured data ONLY when a real demo video URL is configured
    const videoSchema = buildVideoObjectJsonLd({
      url: courseConfig.demoVideo.url,
      title: courseConfig.demoVideo.title,
      description: courseConfig.demoVideo.description,
      posterImage: courseConfig.demoVideo.posterImage,
      uploadDate: courseConfig.demoVideo.uploadDate,
      durationIso: courseConfig.demoVideo.durationIso,
      siteOrigin: window.location.origin,
    });

    let scriptEl: HTMLScriptElement | null = null;
    if (videoSchema) {
      scriptEl = document.createElement('script');
      scriptEl.type = 'application/ld+json';
      scriptEl.id = 'sga-video-schema';
      scriptEl.text = JSON.stringify(videoSchema);
      document.head.appendChild(scriptEl);
    }

    // 4. Respect consent-based tracking if any GA4 / GTM / Google Ads / Meta Pixel ID is configured
    const hasConfiguredPixels = Boolean(
      courseConfig.tracking.ga4MeasurementId ||
        courseConfig.tracking.gtmId ||
        courseConfig.tracking.googleAdsId ||
        courseConfig.tracking.metaPixelId
    );

    if (hasConfiguredPixels) {
      const existingConsent = getAnalyticsConsent();
      if (existingConsent === 'accepted') {
        initializeTrackingPixels();
      } else if (existingConsent === null) {
        setShowConsentNotice(true);
      }
    }

    return () => {
      if (scriptEl && scriptEl.parentNode) {
        scriptEl.parentNode.removeChild(scriptEl);
      }
    };
  }, []);

  const handleConsentChoice = (choice: 'accepted' | 'declined') => {
    setAnalyticsConsent(choice);
    setShowConsentNotice(false);
  };

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#111111]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:px-4 focus:py-2 focus:bg-[#064629] focus:text-white focus:rounded-md"
      >
        Skip to main content
      </a>

      {/* 03. Sticky White Header with Original Uploaded SGA Logo */}
      <Header />

      <main id="main-content" className="flex-1">
        {/* 04 & 05. Split Hero (48%/52%) + Course Highlights Strip */}
        <HeroSection />

        {/* 06. Demo Video Section (65%/35% Conversion Area) */}
        <DemoVideoSection />

        {/* 07. What You Will Learn – Architectural Bento Grid */}
        <CourseOverviewAndLearn />

        {/* 08. Course Curriculum – Four Week Roadmap */}
        <CurriculumRoadmapSection />

        {/* 09. Practical Project Gallery with Full-Screen Lightbox */}
        <ProjectGallerySection />

        {/* Interactive Architectural Visual Concept Studio (1K / 2K / 4K) */}
        <ConceptStudioSection />

        {/* 10. Who Can Join? */}
        <WhoCanJoinSection />

        {/* 11 & 12. Mentor Introduction + Why Choose SGA (Dark Green Band) */}
        <WhyChooseAndMentor />

        {/* 13. Two-Column Demo Registration Section */}
        <FeesAndRegistration />

        {/* 14, 15 & 16. Two-Column FAQ, Final CTA & 4-Column Dark Footer */}
        <FaqFinalCtaFooter />
      </main>

      {/* 17. Floating WhatsApp Button & Mobile Sticky Bottom Action Bar */}
      <FloatingConversionBar />

      {/* Low-Latency Multi-Turn AutoCAD Course Advisor */}
      <CourseAdvisorChat />

      {/* Consent-Based Tracking Notice (Only shown when GA4/GTM/Ads/Meta IDs are active & undecided) */}
      {showConsentNotice && (
        <div
          role="region"
          aria-label="Analytics Cookie Consent"
          className="fixed bottom-16 md:bottom-6 left-4 right-4 sm:right-auto sm:max-w-md z-50 bg-[#111111] text-white border border-[#C9A34E]/50 rounded-xl p-4 shadow-2xl"
        >
          <p className="text-xs leading-relaxed text-white/85">
            We use optional analytics cookies to measure demo class interest and ad campaign
            performance. You can accept or decline non-essential tracking.
          </p>
          <div className="mt-3 flex items-center gap-2">
            <button
              type="button"
              onClick={() => handleConsentChoice('accepted')}
              className="px-3.5 py-1.5 text-xs font-bold text-[#111111] bg-[#C9A34E] hover:bg-[#D5B260] rounded-md cursor-pointer"
            >
              Accept Analytics
            </button>
            <button
              type="button"
              onClick={() => handleConsentChoice('declined')}
              className="px-3.5 py-1.5 text-xs font-semibold text-white/85 bg-white/10 hover:bg-white/20 rounded-md cursor-pointer"
            >
              Decline
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
