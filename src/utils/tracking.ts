import { courseConfig } from '../config/courseConfig';
import { extractUtmParams, type UtmParams } from './courseLogic';

export type TrackEventName =
  | 'demo_video_play'
  | 'demo_video_25_percent'
  | 'demo_video_50_percent'
  | 'demo_video_complete'
  | 'demo_registration_submit'
  | 'whatsapp_click'
  | 'phone_click'
  | 'course_fee_enquiry';

declare global {
  interface Window {
    dataLayer?: Record<string, unknown>[];
    gtag?: (...args: unknown[]) => void;
    fbq?: (...args: unknown[]) => void;
  }
}

const UTM_STORAGE_KEY = 'sga_utm_params';
const CONSENT_STORAGE_KEY = 'sga_analytics_consent';

let trackingScriptsLoaded = false;

export function getAnalyticsConsent(): 'accepted' | 'declined' | null {
  try {
    const val = window.localStorage.getItem(CONSENT_STORAGE_KEY);
    if (val === 'accepted' || val === 'declined') return val;
    return null;
  } catch {
    return null;
  }
}

export function setAnalyticsConsent(choice: 'accepted' | 'declined'): void {
  try {
    window.localStorage.setItem(CONSENT_STORAGE_KEY, choice);
  } catch {
    // Ignore storage restriction errors in private iframes
  }
  if (choice === 'accepted') {
    initializeTrackingPixels();
  }
}

export function captureAndPersistUtmParams(): UtmParams {
  const fromUrl = extractUtmParams(window.location.search);
  let stored: UtmParams = {};
  try {
    const raw = window.sessionStorage.getItem(UTM_STORAGE_KEY);
    if (raw) {
      stored = JSON.parse(raw) as UtmParams;
    }
  } catch {
    stored = {};
  }

  const merged: UtmParams = { ...stored, ...fromUrl };
  if (Object.keys(merged).length > 0) {
    try {
      window.sessionStorage.setItem(UTM_STORAGE_KEY, JSON.stringify(merged));
    } catch {
      // Ignore storage errors
    }
  }
  return merged;
}

export function getStoredUtmParams(): UtmParams {
  try {
    const raw = window.sessionStorage.getItem(UTM_STORAGE_KEY);
    if (raw) return JSON.parse(raw) as UtmParams;
  } catch {
    // Ignore storage errors
  }
  return {};
}

/**
 * Dynamically initializes configured GA4, GTM, Google Ads, and Meta Pixel tags
 * strictly after visitor analytics consent is granted.
 */
export function initializeTrackingPixels(): void {
  if (trackingScriptsLoaded || typeof window === 'undefined') return;
  const { ga4MeasurementId, gtmId, googleAdsId, metaPixelId } = courseConfig.tracking;

  if (!ga4MeasurementId && !gtmId && !googleAdsId && !metaPixelId) {
    return;
  }

  trackingScriptsLoaded = true;
  window.dataLayer = window.dataLayer || [];

  const primaryGtagId = ga4MeasurementId || googleAdsId;
  if (primaryGtagId) {
    const script = document.createElement('script');
    script.async = true;
    script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(primaryGtagId)}`;
    document.head.appendChild(script);

    window.gtag = function gtag(...args: unknown[]) {
      window.dataLayer?.push(args as unknown as Record<string, unknown>);
    };
    window.gtag('js', new Date());
    if (ga4MeasurementId) {
      window.gtag('config', ga4MeasurementId, { anonymize_ip: true });
    }
    if (googleAdsId) {
      window.gtag('config', googleAdsId);
    }
  }

  if (gtmId) {
    window.dataLayer.push({ 'gtm.start': Date.now(), event: 'gtm.js' });
    const gtmScript = document.createElement('script');
    gtmScript.async = true;
    gtmScript.src = `https://www.googletagmanager.com/gtm.js?id=${encodeURIComponent(gtmId)}`;
    document.head.appendChild(gtmScript);
  }

  if (metaPixelId) {
    const fbScript = document.createElement('script');
    fbScript.async = true;
    fbScript.src = 'https://connect.facebook.net/en_US/fbevents.js';
    document.head.appendChild(fbScript);
    if (typeof window.fbq === 'function') {
      window.fbq('init', metaPixelId);
      window.fbq('track', 'PageView');
    }
  }
}

/**
 * Tracks a verified conversion or engagement event across GA4, GTM, Google Ads,
 * and Meta Pixel while preserving UTM campaign attribution.
 */
export function trackEvent(
  eventName: TrackEventName,
  payload: Record<string, string | number | boolean> = {}
): void {
  if (typeof window === 'undefined') return;
  const consent = getAnalyticsConsent();
  if (consent === 'declined') return;

  const utm = getStoredUtmParams();
  const enrichedPayload = {
    ...payload,
    ...utm,
    page_location: window.location.pathname,
  };

  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({
    event: eventName,
    ...enrichedPayload,
  });

  if (typeof window.gtag === 'function') {
    window.gtag('event', eventName, enrichedPayload);

    if (
      eventName === 'demo_registration_submit' &&
      courseConfig.tracking.googleAdsId &&
      courseConfig.tracking.googleAdsConversionLabel
    ) {
      window.gtag('event', 'conversion', {
        send_to: `${courseConfig.tracking.googleAdsId}/${courseConfig.tracking.googleAdsConversionLabel}`,
      });
    }
  }

  if (typeof window.fbq === 'function') {
    if (eventName === 'demo_registration_submit') {
      window.fbq('track', 'Lead', enrichedPayload);
    } else if (eventName === 'whatsapp_click' || eventName === 'phone_click') {
      window.fbq('track', 'Contact', enrichedPayload);
    } else {
      window.fbq('trackCustom', eventName, enrichedPayload);
    }
  }
}
