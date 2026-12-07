export interface UtmParams {
  utm_source?: string;
  utm_medium?: string;
  utm_campaign?: string;
  utm_term?: string;
  utm_content?: string;
  gclid?: string;
  fbclid?: string;
}

export interface RegistrationFormData {
  fullName: string;
  mobile: string;
  email: string;
  qualification: string;
  college: string;
  currentStatus: string;
  trainingMode: string;
  city: string;
  preferredTiming: string;
  message: string;
  consent: boolean;
}

export interface ValidationResult {
  valid: boolean;
  normalizedMobile: string;
  errors: Partial<Record<keyof RegistrationFormData, string>>;
}

export type ParsedVideoSource =
  | { kind: 'none' }
  | { kind: 'youtube'; videoId: string; embedUrl: string }
  | { kind: 'mp4'; src: string };

const ALLOWED_QUALIFICATIONS = new Set([
  'Diploma Civil',
  'B.Tech Civil',
  'B.Arch',
  'Interior Design',
  'Other Graduate',
  'Other',
]);

const ALLOWED_STATUSES = new Set([
  'Student',
  'Fresher',
  'Working Professional',
  'Other',
]);

const ALLOWED_MODES = new Set(['Classroom', 'Online', 'Either']);

/**
 * Validates and normalizes Indian 10-digit mobile numbers.
 * Accepts formats like: 9876543210, +91 98765 43210, 91-9876543210, 09876543210.
 * Returns normalized 10-digit string or null if invalid.
 */
export function normalizeIndianMobile(raw: string): string | null {
  const digits = raw.replace(/[\s\-().+]/g, '');
  let tenDigit = digits;

  if (digits.length === 12 && digits.startsWith('91')) {
    tenDigit = digits.slice(2);
  } else if (digits.length === 11 && digits.startsWith('0')) {
    tenDigit = digits.slice(1);
  }

  if (!/^[6-9]\d{9}$/.test(tenDigit)) {
    return null;
  }
  return tenDigit;
}

export function validateEmailOptional(raw: string): boolean {
  const trimmed = raw.trim();
  if (!trimmed) return true;
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(trimmed);
}

export function validateRegistrationForm(data: RegistrationFormData): ValidationResult {
  const errors: Partial<Record<keyof RegistrationFormData, string>> = {};

  const fullName = data.fullName.trim();
  if (fullName.length < 2) {
    errors.fullName = 'Please enter your full name (at least 2 characters).';
  } else if (fullName.length > 100) {
    errors.fullName = 'Name must be under 100 characters.';
  }

  const normalizedMobile = normalizeIndianMobile(data.mobile);
  if (!normalizedMobile) {
    errors.mobile = 'Please enter a valid 10-digit Indian mobile number (starting with 6–9).';
  }

  if (!validateEmailOptional(data.email)) {
    errors.email = 'Please enter a valid email address or leave this field blank.';
  }

  if (!ALLOWED_QUALIFICATIONS.has(data.qualification)) {
    errors.qualification = 'Please select your qualification.';
  }

  if (!ALLOWED_STATUSES.has(data.currentStatus)) {
    errors.currentStatus = 'Please select your current status.';
  }

  if (!ALLOWED_MODES.has(data.trainingMode)) {
    errors.trainingMode = 'Please select your preferred training mode.';
  }

  if (data.city.trim().length < 2) {
    errors.city = 'Please enter your city or area in Hyderabad / Telangana.';
  }

  if (!data.consent) {
    errors.consent =
      'Please provide consent so SGA Architect Solutions can contact you about the demo class.';
  }

  return {
    valid: Object.keys(errors).length === 0,
    normalizedMobile: normalizedMobile ?? '',
    errors,
  };
}

/**
 * Safely parses an administrator-configured demo video URL into either a
 * YouTube embed (privacy-enhanced nocookie domain, no sound autoplay surprise),
 * a safe MP4 URL, or 'none' if unconfigured / unsafe.
 */
export function parseDemoVideoSource(rawUrl: string): ParsedVideoSource {
  const trimmed = rawUrl.trim();
  if (!trimmed) return { kind: 'none' };

  // Block dangerous schemes
  const lower = trimmed.toLowerCase();
  if (lower.startsWith('javascript:') || lower.startsWith('data:') || lower.startsWith('vbscript:')) {
    return { kind: 'none' };
  }

  // Allow relative local self-hosted MP4 paths like /videos/demo.mp4
  if (trimmed.startsWith('/') && !trimmed.startsWith('//') && /\.mp4(\?.*)?$/i.test(trimmed)) {
    return { kind: 'mp4', src: trimmed };
  }

  try {
    const url = new URL(trimmed);
    if (url.protocol !== 'https:' && url.protocol !== 'http:') {
      return { kind: 'none' };
    }

    const host = url.hostname.replace(/^www\./, '').toLowerCase();

    // YouTube watch / embed / shorts / youtu.be
    if (host === 'youtube.com' || host === 'm.youtube.com' || host === 'youtube-nocookie.com') {
      let videoId = url.searchParams.get('v') || '';
      if (!videoId && url.pathname.startsWith('/embed/')) {
        videoId = url.pathname.split('/embed/')[1]?.split(/[/?]/)[0] || '';
      } else if (!videoId && url.pathname.startsWith('/shorts/')) {
        videoId = url.pathname.split('/shorts/')[1]?.split(/[/?]/)[0] || '';
      }
      if (/^[a-zA-Z0-9_-]{11}$/.test(videoId)) {
        return {
          kind: 'youtube',
          videoId,
          embedUrl: `https://www.youtube-nocookie.com/embed/${videoId}?rel=0&modestbranding=1`,
        };
      }
      return { kind: 'none' };
    }

    if (host === 'youtu.be') {
      const videoId = url.pathname.replace(/^\//, '').split(/[/?]/)[0] || '';
      if (/^[a-zA-Z0-9_-]{11}$/.test(videoId)) {
        return {
          kind: 'youtube',
          videoId,
          embedUrl: `https://www.youtube-nocookie.com/embed/${videoId}?rel=0&modestbranding=1`,
        };
      }
      return { kind: 'none' };
    }

    // Remote HTTPS MP4 file
    if (url.protocol === 'https:' && /\.mp4(\?.*)?$/i.test(url.pathname)) {
      return { kind: 'mp4', src: url.toString() };
    }
  } catch {
    return { kind: 'none' };
  }

  return { kind: 'none' };
}

/**
 * Builds a properly URL-encoded WhatsApp enquiry link.
 */
export function buildGeneralWhatsAppUrl(phoneDigits: string, message: string): string {
  return `https://wa.me/${phoneDigits}?text=${encodeURIComponent(message)}`;
}

/**
 * Builds a URL-encoded WhatsApp registration link containing all submitted student details.
 */
export function buildFormWhatsAppUrl(
  phoneDigits: string,
  data: RegistrationFormData,
  utm?: UtmParams
): string {
  const lines = [
    'Hello SGA Architect Solutions, I would like to register for the 1 Month AutoCAD Training Demo Class.',
    '',
    `Full Name: ${data.fullName.trim()}`,
    `Mobile: +91 ${normalizeIndianMobile(data.mobile) ?? data.mobile.trim()}`,
  ];

  if (data.email.trim()) {
    lines.push(`Email: ${data.email.trim()}`);
  }
  lines.push(`Qualification: ${data.qualification}`);
  if (data.college.trim()) {
    lines.push(`College / University: ${data.college.trim()}`);
  }
  lines.push(`Current Status: ${data.currentStatus}`);
  lines.push(`Preferred Training Mode: ${data.trainingMode}`);
  lines.push(`City / Location: ${data.city.trim()}`);
  if (data.preferredTiming.trim()) {
    lines.push(`Preferred Class Timing: ${data.preferredTiming.trim()}`);
  }

  if (data.message.trim()) {
    lines.push(`Additional Message: ${data.message.trim()}`);
  }

  if (utm?.utm_campaign || utm?.utm_source) {
    const campaignRef = [utm.utm_source, utm.utm_medium, utm.utm_campaign]
      .filter(Boolean)
      .join(' / ');
    if (campaignRef) {
      lines.push(`Campaign Ref: ${campaignRef}`);
    }
  }

  return `https://wa.me/${phoneDigits}?text=${encodeURIComponent(lines.join('\n'))}`;
}

/**
 * Extracts supported UTM & paid click attribution parameters from a query string.
 */
export function extractUtmParams(search: string): UtmParams {
  const params = new URLSearchParams(search);
  const keys: (keyof UtmParams)[] = [
    'utm_source',
    'utm_medium',
    'utm_campaign',
    'utm_term',
    'utm_content',
    'gclid',
    'fbclid',
  ];
  const result: UtmParams = {};
  for (const key of keys) {
    const val = params.get(key)?.trim();
    if (val) {
      result[key] = val.slice(0, 120);
    }
  }
  return result;
}

/**
 * Generates Schema.org VideoObject structured data ONLY when an actual
 * demo video URL has been configured by the administrator.
 */
export function buildVideoObjectJsonLd(config: {
  url: string;
  title: string;
  description: string;
  posterImage: string;
  uploadDate: string;
  durationIso: string;
  siteOrigin: string;
}): Record<string, unknown> | null {
  const parsed = parseDemoVideoSource(config.url);
  if (parsed.kind === 'none') return null;

  const thumbnailUrl = config.posterImage.startsWith('http')
    ? config.posterImage
    : `${config.siteOrigin}${config.posterImage}`;

  return {
    '@context': 'https://schema.org',
    '@type': 'VideoObject',
    name: config.title,
    description: config.description,
    thumbnailUrl: [thumbnailUrl],
    ...(config.uploadDate ? { uploadDate: config.uploadDate } : {}),
    duration: config.durationIso,
    ...(parsed.kind === 'youtube'
      ? { embedUrl: parsed.embedUrl }
      : {
          contentUrl: parsed.src.startsWith('http')
            ? parsed.src
            : `${config.siteOrigin}${parsed.src}`,
        }),
    publisher: {
      '@type': 'Organization',
      name: 'SGA Architect Solutions',
    },
  };
}
