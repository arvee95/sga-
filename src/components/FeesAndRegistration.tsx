import { useState } from 'react';
import {
  CheckCircle2,
  MessageCircle,
  Phone,
  AlertCircle,
  ArrowRight,
  MapPin,
} from 'lucide-react';
import { courseConfig } from '../config/courseConfig';
import {
  buildFormWhatsAppUrl,
  buildGeneralWhatsAppUrl,
  validateRegistrationForm,
  type RegistrationFormData,
} from '../utils/courseLogic';
import { getStoredUtmParams, trackEvent } from '../utils/tracking';

const QUALIFICATION_OPTIONS = [
  'Diploma Civil',
  'B.Tech Civil',
  'B.Arch',
  'Interior Design',
  'Other Graduate',
  'Other',
];

const STATUS_OPTIONS = ['Student', 'Fresher', 'Working Professional', 'Other'];

const MODE_OPTIONS = ['Classroom', 'Online', 'Either'];

const INITIAL_FORM: RegistrationFormData = {
  fullName: '',
  mobile: '',
  email: '',
  qualification: '',
  college: '',
  currentStatus: '',
  trainingMode: '',
  city: '',
  preferredTiming: '',
  message: '',
  consent: false,
};

export function FeesAndRegistration() {
  const [form, setForm] = useState<RegistrationFormData>(INITIAL_FORM);
  const [fieldErrors, setFieldErrors] = useState<
    Partial<Record<keyof RegistrationFormData, string>>
  >({});
  const [submitting, setSubmitting] = useState(false);
  const [serverError, setServerError] = useState<string | null>(null);
  const [submittedState, setSubmittedState] = useState<{
    referenceId: string;
    message: string;
    whatsappUrl: string;
  } | null>(null);

  const feeEnquiryWhatsAppUrl = buildGeneralWhatsAppUrl(
    courseConfig.brand.whatsappNumber,
    courseConfig.brand.defaultWhatsAppMessage
  );

  const updateField = <K extends keyof RegistrationFormData>(
    key: K,
    value: RegistrationFormData[K]
  ) => {
    setForm((prev) => ({ ...prev, [key]: value }));
    if (fieldErrors[key]) {
      setFieldErrors((prev) => {
        const next = { ...prev };
        delete next[key];
        return next;
      });
    }
    if (serverError) setServerError(null);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setServerError(null);

    const validation = validateRegistrationForm(form);
    if (!validation.valid) {
      setFieldErrors(validation.errors);
      return;
    }

    setFieldErrors({});
    setSubmitting(true);

    const utm = getStoredUtmParams();
    const whatsappUrl = buildFormWhatsAppUrl(courseConfig.brand.whatsappNumber, form, utm);

    try {
      const response = await fetch('/api/enquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...form, utm }),
      });

      const payload = (await response.json()) as {
        ok?: boolean;
        referenceId?: string;
        message?: string;
        error?: string;
        fieldErrors?: Partial<Record<keyof RegistrationFormData, string>>;
      };

      if (!response.ok || !payload.ok) {
        if (payload.fieldErrors) {
          setFieldErrors(payload.fieldErrors);
        }
        setServerError(
          payload.error ||
            'Could not complete registration right now. You can register immediately via WhatsApp below.'
        );
        return;
      }

      // Fire verified lead conversion tracking strictly AFTER confirmed server response
      trackEvent('demo_registration_submit', {
        qualification: form.qualification,
        training_mode: form.trainingMode,
        current_status: form.currentStatus,
      });

      setSubmittedState({
        referenceId: payload.referenceId || 'CONFIRMED',
        message:
          payload.message ||
          'Thank you! Our team will contact you regarding the AutoCAD demo class.',
        whatsappUrl,
      });
      setForm(INITIAL_FORM);
    } catch {
      setServerError(
        'Our registration server is currently unreachable. Use the WhatsApp Registration button below to send your details directly.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  const handleDirectWhatsAppRegister = () => {
    const validation = validateRegistrationForm(form);
    if (!validation.valid) {
      setFieldErrors(validation.errors);
      return;
    }
    setFieldErrors({});
    const utm = getStoredUtmParams();
    const url = buildFormWhatsAppUrl(courseConfig.brand.whatsappNumber, form, utm);
    trackEvent('whatsapp_click', { location: 'registration_form_whatsapp' });
    const link = document.createElement('a');
    link.href = url;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    link.click();
  };

  const { courseDetails, brand } = courseConfig;

  return (
    <section
      id="register"
      className="bg-[#F7F5EF] bg-blueprint-light py-11 sm:py-14 lg:py-[88px] border-b border-[#EAE5DA]"
    >
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Left Column: Heading, Course Highlights & Batch/Contact Info */}
          <div className="lg:col-span-5">
            <div className="flex items-center gap-3 mb-3">
              <span className="h-[2px] w-7 bg-[#C9A34E] shrink-0" aria-hidden="true" />
              <p className="text-xs font-semibold tracking-[0.14em] text-[#8B6B1E]">
                DEMO CLASS REGISTRATION
              </p>
            </div>

            <h2 className="font-display text-3xl sm:text-4xl lg:text-[42px] font-bold tracking-tight text-[#111111] leading-tight text-balance">
              Your Design Journey Starts Here.
            </h2>

            <p className="mt-4 text-[15px] sm:text-base text-[#4A4A4A] leading-relaxed">
              Register for the AutoCAD demo class and discover how professional architectural
              drawings are created.
            </p>

            <p className="mt-3 font-telugu text-[15px] font-semibold text-[#064629]">
              మీ AutoCAD నేర్చుకునే ప్రయాణాన్ని ఈరోజే ప్రారంభించండి!
            </p>

            {/* Editable Batch & Fee Details Card */}
            <div
              id="fees-and-batches"
              className="mt-7 bg-white border border-[#E5E0D5] rounded-xl p-5 sm:p-6"
            >
              <p className="font-mono text-[11px] font-semibold tracking-[0.14em] text-[#8B6B1E]">
                PROGRAM &amp; BATCH DETAILS
              </p>
              <dl className="mt-3 divide-y divide-[#EFECE3]">
                {[
                  { label: 'Program', value: courseDetails.shortCourseName },
                  { label: 'Course Fee', value: courseDetails.courseFee },
                  { label: 'Next Batch', value: courseDetails.nextBatch },
                  { label: 'Class Timings', value: courseDetails.classTimings },
                  { label: 'Training Mode', value: courseDetails.trainingMode },
                ].map((row) => (
                  <div
                    key={row.label}
                    className="py-2.5 flex items-center justify-between gap-4 text-sm"
                  >
                    <dt className="text-[#555555]">{row.label}</dt>
                    <dd className="font-semibold text-[#111111] text-right">{row.value}</dd>
                  </div>
                ))}
              </dl>

              <div className="mt-5 pt-4 border-t border-[#EFECE3] space-y-2.5">
                <a
                  href={feeEnquiryWhatsAppUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => {
                    trackEvent('course_fee_enquiry', { channel: 'whatsapp' });
                    trackEvent('whatsapp_click', { location: 'registration_left_card' });
                  }}
                  className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 text-xs sm:text-sm font-semibold text-[#064629] bg-[#F7F5EF] hover:bg-[#ECE8DC] border border-[#DDD7C8] rounded-md transition-colors whitespace-nowrap"
                >
                  <MessageCircle className="w-4 h-4" aria-hidden="true" />
                  <span>Enquire About Course Fees on WhatsApp</span>
                </a>

                <div className="flex flex-wrap items-center justify-between gap-2 pt-1 text-xs text-[#4A4A4A]">
                  <a
                    href={brand.phoneHref}
                    onClick={() => trackEvent('phone_click', { location: 'registration_left_card' })}
                    className="inline-flex items-center gap-1.5 font-mono font-semibold text-[#111111] hover:text-[#064629] tabular-nums"
                  >
                    <Phone className="w-3.5 h-3.5 text-[#064629]" aria-hidden="true" />
                    <span>{brand.phoneDisplay}</span>
                  </a>
                  <span className="inline-flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5 text-[#8B6B1E]" aria-hidden="true" />
                    <span>Hyderabad, Telangana</span>
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Premium White Registration Form Card */}
          <div className="lg:col-span-7 bg-white border border-[#E5E0D5] rounded-xl p-6 sm:p-8 lg:p-9">
            {submittedState ? (
              <div
                data-testid="registration-success"
                role="status"
                aria-live="polite"
                className="py-8 text-center max-w-lg mx-auto"
              >
                <div className="w-14 h-14 rounded-full bg-[#064629] text-[#C9A34E] flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-7 h-7" aria-hidden="true" />
                </div>
                <p className="mt-4 font-mono text-xs font-semibold tracking-[0.12em] text-[#8B6B1E]">
                  REFERENCE ID: {submittedState.referenceId}
                </p>
                <h3 className="mt-2 font-display text-2xl font-bold text-[#111111]">
                  {submittedState.message}
                </h3>
                <p className="mt-3 text-sm text-[#4A4A4A] leading-relaxed">
                  Prefer an instant WhatsApp conversation about batch timings and fees? Send your
                  submitted enquiry directly below.
                </p>

                <div className="mt-6 flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3">
                  <a
                    href={submittedState.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() =>
                      trackEvent('whatsapp_click', { location: 'post_registration_confirm' })
                    }
                    className="inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-[#064629] hover:bg-[#04321D] rounded-md transition-colors whitespace-nowrap"
                  >
                    <MessageCircle className="w-4 h-4 text-[#C9A34E]" aria-hidden="true" />
                    <span>Send Details on WhatsApp</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => setSubmittedState(null)}
                    className="px-5 py-3 text-sm font-semibold text-[#064629] bg-[#F7F5EF] hover:bg-[#ECE8DC] border border-[#E5E0D5] rounded-md transition-colors cursor-pointer"
                  >
                    Submit Another Enquiry
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <div className="pb-2 border-b border-[#EFECE3]">
                  <h3 className="font-display text-xl font-bold text-[#111111]">
                    Book Your AutoCAD Demo Class
                  </h3>
                  <p className="mt-1 text-xs sm:text-sm text-[#555555]">
                    Fill in your details below and our admissions desk will reach out with upcoming
                    demo class dates.
                  </p>
                </div>

                {serverError && (
                  <div
                    role="alert"
                    className="bg-red-50 border border-red-200 text-red-900 rounded-lg p-3.5 flex items-start gap-2.5 text-sm"
                  >
                    <AlertCircle className="w-5 h-5 text-red-700 shrink-0 mt-0.5" />
                    <span>{serverError}</span>
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
                  {/* Full Name */}
                  <div>
                    <label
                      htmlFor="reg-fullName"
                      className="block text-sm font-semibold text-[#111111]"
                    >
                      Full Name <span className="text-red-700">*</span>
                    </label>
                    <input
                      id="reg-fullName"
                      name="fullName"
                      type="text"
                      required
                      autoComplete="name"
                      value={form.fullName}
                      onChange={(e) => updateField('fullName', e.target.value)}
                      placeholder="e.g. Sai Kiran Reddy"
                      aria-invalid={Boolean(fieldErrors.fullName)}
                      className="mt-1.5 w-full px-3.5 py-2.5 text-sm bg-[#FAF9F5] border border-[#D8D2C3] rounded-md text-[#111111] placeholder:text-[#7A7A7A] focus:outline-none focus:ring-2 focus:ring-[#064629] focus:border-[#064629]"
                    />
                    {fieldErrors.fullName && (
                      <p className="mt-1.5 text-xs text-red-700 font-medium">
                        {fieldErrors.fullName}
                      </p>
                    )}
                  </div>

                  {/* Mobile Number */}
                  <div>
                    <label
                      htmlFor="reg-mobile"
                      className="block text-sm font-semibold text-[#111111]"
                    >
                      Mobile Number <span className="text-red-700">*</span>
                    </label>
                    <input
                      id="reg-mobile"
                      name="mobile"
                      type="tel"
                      required
                      autoComplete="tel"
                      inputMode="tel"
                      value={form.mobile}
                      onChange={(e) => updateField('mobile', e.target.value)}
                      placeholder="e.g. 98765 43210"
                      aria-invalid={Boolean(fieldErrors.mobile)}
                      className="mt-1.5 w-full px-3.5 py-2.5 text-sm font-mono tabular-nums bg-[#FAF9F5] border border-[#D8D2C3] rounded-md text-[#111111] placeholder:font-sans placeholder:text-[#7A7A7A] focus:outline-none focus:ring-2 focus:ring-[#064629] focus:border-[#064629]"
                    />
                    {fieldErrors.mobile && (
                      <p className="mt-1.5 text-xs text-red-700 font-medium">
                        {fieldErrors.mobile}
                      </p>
                    )}
                  </div>

                  {/* Qualification */}
                  <div>
                    <label
                      htmlFor="reg-qualification"
                      className="block text-sm font-semibold text-[#111111]"
                    >
                      Qualification <span className="text-red-700">*</span>
                    </label>
                    <select
                      id="reg-qualification"
                      name="qualification"
                      required
                      value={form.qualification}
                      onChange={(e) => updateField('qualification', e.target.value)}
                      aria-invalid={Boolean(fieldErrors.qualification)}
                      className="mt-1.5 w-full px-3.5 py-2.5 text-sm bg-[#FAF9F5] border border-[#D8D2C3] rounded-md text-[#111111] focus:outline-none focus:ring-2 focus:ring-[#064629] focus:border-[#064629]"
                    >
                      <option value="">Select qualification</option>
                      {QUALIFICATION_OPTIONS.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                    {fieldErrors.qualification && (
                      <p className="mt-1.5 text-xs text-red-700 font-medium">
                        {fieldErrors.qualification}
                      </p>
                    )}
                  </div>

                  {/* Current Status: Student / Fresher / Working Professional */}
                  <div>
                    <label
                      htmlFor="reg-currentStatus"
                      className="block text-sm font-semibold text-[#111111]"
                    >
                      Current Status <span className="text-red-700">*</span>
                    </label>
                    <select
                      id="reg-currentStatus"
                      name="currentStatus"
                      required
                      value={form.currentStatus}
                      onChange={(e) => updateField('currentStatus', e.target.value)}
                      aria-invalid={Boolean(fieldErrors.currentStatus)}
                      className="mt-1.5 w-full px-3.5 py-2.5 text-sm bg-[#FAF9F5] border border-[#D8D2C3] rounded-md text-[#111111] focus:outline-none focus:ring-2 focus:ring-[#064629] focus:border-[#064629]"
                    >
                      <option value="">Student / Fresher / Professional</option>
                      {STATUS_OPTIONS.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                    {fieldErrors.currentStatus && (
                      <p className="mt-1.5 text-xs text-red-700 font-medium">
                        {fieldErrors.currentStatus}
                      </p>
                    )}
                  </div>

                  {/* Preferred Training Mode */}
                  <div>
                    <label
                      htmlFor="reg-trainingMode"
                      className="block text-sm font-semibold text-[#111111]"
                    >
                      Preferred Training Mode <span className="text-red-700">*</span>
                    </label>
                    <select
                      id="reg-trainingMode"
                      name="trainingMode"
                      required
                      value={form.trainingMode}
                      onChange={(e) => updateField('trainingMode', e.target.value)}
                      aria-invalid={Boolean(fieldErrors.trainingMode)}
                      className="mt-1.5 w-full px-3.5 py-2.5 text-sm bg-[#FAF9F5] border border-[#D8D2C3] rounded-md text-[#111111] focus:outline-none focus:ring-2 focus:ring-[#064629] focus:border-[#064629]"
                    >
                      <option value="">Select training mode</option>
                      {MODE_OPTIONS.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                    {fieldErrors.trainingMode && (
                      <p className="mt-1.5 text-xs text-red-700 font-medium">
                        {fieldErrors.trainingMode}
                      </p>
                    )}
                  </div>

                  {/* City */}
                  <div>
                    <label htmlFor="reg-city" className="block text-sm font-semibold text-[#111111]">
                      City <span className="text-red-700">*</span>
                    </label>
                    <input
                      id="reg-city"
                      name="city"
                      type="text"
                      required
                      value={form.city}
                      onChange={(e) => updateField('city', e.target.value)}
                      placeholder="e.g. Kukatpally, Hyderabad"
                      aria-invalid={Boolean(fieldErrors.city)}
                      className="mt-1.5 w-full px-3.5 py-2.5 text-sm bg-[#FAF9F5] border border-[#D8D2C3] rounded-md text-[#111111] placeholder:text-[#7A7A7A] focus:outline-none focus:ring-2 focus:ring-[#064629] focus:border-[#064629]"
                    />
                    {fieldErrors.city && (
                      <p className="mt-1.5 text-xs text-red-700 font-medium">{fieldErrors.city}</p>
                    )}
                  </div>

                  {/* Email – Optional */}
                  <div className="sm:col-span-2">
                    <label
                      htmlFor="reg-email"
                      className="block text-sm font-semibold text-[#111111]"
                    >
                      Email <span className="text-xs font-normal text-[#666666]">(Optional)</span>
                    </label>
                    <input
                      id="reg-email"
                      name="email"
                      type="email"
                      autoComplete="email"
                      value={form.email}
                      onChange={(e) => updateField('email', e.target.value)}
                      placeholder="you@example.com"
                      aria-invalid={Boolean(fieldErrors.email)}
                      className="mt-1.5 w-full px-3.5 py-2.5 text-sm bg-[#FAF9F5] border border-[#D8D2C3] rounded-md text-[#111111] placeholder:text-[#7A7A7A] focus:outline-none focus:ring-2 focus:ring-[#064629] focus:border-[#064629]"
                    />
                    {fieldErrors.email && (
                      <p className="mt-1.5 text-xs text-red-700 font-medium">{fieldErrors.email}</p>
                    )}
                  </div>
                </div>

                {/* Contact Consent Checkbox */}
                <div>
                  <label className="flex items-start gap-3 cursor-pointer">
                    <input
                      id="reg-consent"
                      type="checkbox"
                      checked={form.consent}
                      onChange={(e) => updateField('consent', e.target.checked)}
                      aria-invalid={Boolean(fieldErrors.consent)}
                      className="mt-1 h-4 w-4 rounded border-[#B8B09E] text-[#064629] focus:ring-[#064629] shrink-0"
                    />
                    <span className="text-xs sm:text-[13px] text-[#3A3A3A] leading-relaxed">
                      I agree to be contacted by SGA Architect Solutions via phone call, WhatsApp,
                      or email regarding the AutoCAD demo class and course details.
                    </span>
                  </label>
                  {fieldErrors.consent && (
                    <p className="mt-1.5 text-xs text-red-700 font-medium">{fieldErrors.consent}</p>
                  )}
                </div>

                {/* Action Buttons */}
                <div className="pt-1 flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                  <button
                    type="submit"
                    disabled={submitting}
                    className="flex-1 inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm sm:text-[15px] font-semibold text-white bg-[#064629] hover:bg-[#04321D] disabled:opacity-60 rounded-md transition-colors cursor-pointer"
                  >
                    <span>{submitting ? 'Booking Demo Class...' : 'Book My Demo Class'}</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>

                  <button
                    type="button"
                    onClick={handleDirectWhatsAppRegister}
                    className="inline-flex items-center justify-center gap-2 px-5 py-3.5 text-sm font-semibold text-[#064629] bg-[#F7F5EF] hover:bg-[#ECE8DC] border border-[#D8D2C3] rounded-md transition-colors whitespace-nowrap cursor-pointer"
                  >
                    <MessageCircle className="w-4 h-4" aria-hidden="true" />
                    <span>WhatsApp Register</span>
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
