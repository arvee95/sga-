import test from 'node:test';
import assert from 'node:assert/strict';
import {
  normalizeIndianMobile,
  validateRegistrationForm,
  parseDemoVideoSource,
  buildFormWhatsAppUrl,
  extractUtmParams,
  buildVideoObjectJsonLd,
  type RegistrationFormData,
} from './courseLogic';

const validSampleForm: RegistrationFormData = {
  fullName: 'Kiran Reddy',
  mobile: '+91 98765 43210',
  email: 'kiran@example.com',
  qualification: 'B.Tech Civil',
  college: 'JNTU Hyderabad',
  currentStatus: 'Student',
  trainingMode: 'Classroom',
  city: 'Madhapur, Hyderabad',
  preferredTiming: 'Evening Batch',
  message: 'Interested in the next batch.',
  consent: true,
};

test('normalizeIndianMobile accepts valid Indian mobile formats and rejects invalid ones', () => {
  assert.equal(normalizeIndianMobile('9876543210'), '9876543210');
  assert.equal(normalizeIndianMobile('+91 80745 99551'), '8074599551');
  assert.equal(normalizeIndianMobile('91-7012345678'), '7012345678');
  assert.equal(normalizeIndianMobile('06123456789'), '6123456789');

  assert.equal(normalizeIndianMobile('1234567890'), null); // starts with 1
  assert.equal(normalizeIndianMobile('98765'), null); // too short
  assert.equal(normalizeIndianMobile('987654321012'), null); // wrong length
  assert.equal(normalizeIndianMobile('abcdefghij'), null);
});

test('validateRegistrationForm succeeds on complete valid data and flags missing required fields', () => {
  const ok = validateRegistrationForm(validSampleForm);
  assert.equal(ok.valid, true);
  assert.equal(ok.normalizedMobile, '9876543210');
  assert.deepEqual(ok.errors, {});

  const optionalBlank = validateRegistrationForm({
    ...validSampleForm,
    email: '',
    college: '',
    preferredTiming: '',
    message: '',
  });
  assert.equal(optionalBlank.valid, true);

  const missingConsent = validateRegistrationForm({
    ...validSampleForm,
    mobile: '5555555555',
    consent: false,
  });
  assert.equal(missingConsent.valid, false);
  assert.ok(missingConsent.errors.mobile);
  assert.ok(missingConsent.errors.consent);
});

test('parseDemoVideoSource handles empty, YouTube, MP4, and blocks unsafe schemes', () => {
  assert.deepEqual(parseDemoVideoSource(''), { kind: 'none' });
  assert.deepEqual(parseDemoVideoSource('javascript:alert(1)'), { kind: 'none' });
  assert.deepEqual(parseDemoVideoSource('data:text/html,<script>alert(1)</script>'), {
    kind: 'none',
  });

  const ytWatch = parseDemoVideoSource('https://www.youtube.com/watch?v=dQw4w9WgXcQ');
  assert.equal(ytWatch.kind, 'youtube');
  if (ytWatch.kind === 'youtube') {
    assert.equal(ytWatch.videoId, 'dQw4w9WgXcQ');
    assert.equal(
      ytWatch.embedUrl,
      'https://www.youtube-nocookie.com/embed/dQw4w9WgXcQ?rel=0&modestbranding=1'
    );
  }

  const ytShort = parseDemoVideoSource('https://youtu.be/abcDEF12345');
  assert.equal(ytShort.kind, 'youtube');

  const localMp4 = parseDemoVideoSource('/videos/autocad-demo.mp4');
  assert.deepEqual(localMp4, { kind: 'mp4', src: '/videos/autocad-demo.mp4' });

  const httpsMp4 = parseDemoVideoSource('https://cdn.sgaarchitectsolutions.com/demo.mp4');
  assert.equal(httpsMp4.kind, 'mp4');
});

test('buildFormWhatsAppUrl properly URL-encodes student details and UTM attribution', () => {
  const url = buildFormWhatsAppUrl('918074599551', validSampleForm, {
    utm_source: 'google',
    utm_medium: 'cpc',
    utm_campaign: 'autocad_hyd',
  });
  assert.ok(url.startsWith('https://wa.me/918074599551?text='));
  const decoded = decodeURIComponent(url.split('?text=')[1]);
  assert.ok(decoded.includes('Full Name: Kiran Reddy'));
  assert.ok(decoded.includes('Mobile: +91 9876543210'));
  assert.ok(decoded.includes('Qualification: B.Tech Civil'));
  assert.ok(decoded.includes('Campaign Ref: google / cpc / autocad_hyd'));
});

test('extractUtmParams preserves campaign attribution keys and ignores unrelated params', () => {
  const utm = extractUtmParams('?utm_source=meta&utm_campaign=hyd_demo&gclid=abc123&foo=bar');
  assert.deepEqual(utm, {
    utm_source: 'meta',
    utm_campaign: 'hyd_demo',
    gclid: 'abc123',
  });
});

test('buildVideoObjectJsonLd returns null when video URL is empty and valid JSON-LD when configured', () => {
  const emptySchema = buildVideoObjectJsonLd({
    url: '',
    title: 'Demo',
    description: 'Desc',
    posterImage: '/poster.jpg',
    uploadDate: '2026-12-01',
    durationIso: 'PT15M',
    siteOrigin: 'https://sgaarchitectsolutions.com',
  });
  assert.equal(emptySchema, null);

  const ytSchema = buildVideoObjectJsonLd({
    url: 'https://youtu.be/abcDEF12345',
    title: 'AutoCAD Demo Class',
    description: 'Demo description',
    posterImage: '/poster.jpg',
    uploadDate: '2026-12-01',
    durationIso: 'PT15M',
    siteOrigin: 'https://sgaarchitectsolutions.com',
  });
  assert.ok(ytSchema);
  assert.equal(ytSchema['@type'], 'VideoObject');
  assert.equal(
    ytSchema.embedUrl,
    'https://www.youtube-nocookie.com/embed/abcDEF12345?rel=0&modestbranding=1'
  );
});
