# SGA Architect Solutions — AutoCAD Training Course Landing Page

Production-ready, mobile-responsive, SEO-optimized AutoCAD Training Course landing page built for **SGA Architect Solutions** (Hyderabad, Telangana, India) using React, Vite, TypeScript, Tailwind CSS, and Express.

---

## Centralized Administrator Configuration

All editable course details live in a single file: **`src/config/courseConfig.ts`**. You can update business assets, demo video links, batch schedules, fees, curriculum, optional benefits, mentor photo, social links, and ad tracking without editing any UI components.

### 1. Original SGA Logo
1. Copy your original SGA Architect Solutions logo file into `public/sga-logo.png` (or `.svg` / `.webp`).
2. In `src/config/courseConfig.ts`, set:
   ```ts
   brand: {
     logoUrl: '/sga-logo.png',
   }
   ```
   The logo renders with `object-contain` so its exact original shape, colours, and proportions are never modified.

### 2. Demo Video Integration (YouTube or MP4)
In `src/config/courseConfig.ts`, update `demoVideo.url`:
- **YouTube watch URL**: `'https://www.youtube.com/watch?v=YOUR_VIDEO_ID'`
- **YouTube short URL**: `'https://youtu.be/YOUR_VIDEO_ID'`
- **YouTube embed URL**: `'https://www.youtube.com/embed/YOUR_VIDEO_ID'`
- **Self-hosted MP4**: `'/videos/sga-autocad-demo.mp4'` (place file in `public/videos/`)

Set `demoVideo.uploadDate` (ISO format, e.g. `'2026-12-15'`) when publishing the demo video to automatically emit valid Schema.org `VideoObject` structured data. Leave `demoVideo.url: ''` to show the official **Coming Soon** placeholder.

### 3. Course Fees, Batch Dates, Timings & Optional Benefits
Update `courseDetails` in `src/config/courseConfig.ts`:
- `duration`, `skillLevel`, `courseFocus`, `learningMethod`, `trainingLanguage`, `trainingMode`
- `courseFee`, `nextBatch`, `classTimings`

To enable optional benefit cards after business confirmation, toggle:
```ts
optionalBenefits: {
  showCertificate: true,
  showInternship: true,
  showCareerGuidance: true,
}
```

### 4. Mentor Photograph & Social Media Links
- Place the founder portrait at `public/mentor-sushanth.jpg` and set `mentor.photoUrl: '/mentor-sushanth.jpg'`.
- Add verified profile URLs under `socialLinks`. Empty URLs are hidden automatically.

---

## Paid Advertising & Analytics Setup (GA4, GTM, Google Ads, Meta Pixel)

Set environment variables (see `.env.example`) or populate `courseConfig.tracking`:
- `VITE_GA4_MEASUREMENT_ID`
- `VITE_GTM_ID`
- `VITE_GOOGLE_ADS_ID` & `VITE_GOOGLE_ADS_CONVERSION_LABEL`
- `VITE_META_PIXEL_ID`

Supported events with automatic UTM & click-ID attribution (`utm_source`, `utm_medium`, `utm_campaign`, `utm_term`, `utm_content`, `gclid`, `fbclid`):
- `demo_video_play`, `demo_video_25_percent`, `demo_video_50_percent`, `demo_video_complete`
- `demo_registration_submit` (fires strictly after verified server submission)
- `whatsapp_click`, `phone_click`, `course_fee_enquiry`

---

## Local Development & Deployment

```bash
# Install dependencies
npm install

# Run full-stack dev server on http://localhost:3000
npm run dev

# Run unit tests
npx tsx --test src/utils/courseLogic.test.ts

# Type-check and build for production
npm run lint
npm run build

# Start production server
npm start
```

### Server Environment Variables (Keep Server-Side Only)
- `GEMINI_API_KEY`: Powers the server-side `/api/chat` (Course Advisor) and `/api/generate-concept` (Architectural Visual Concept Studio) routes. Never expose in client code.
- `ENQUIRY_WEBHOOK_URL` *(optional)*: HTTPS webhook URL (e.g., Google Sheets Apps Script or CRM endpoint) to forward validated demo class registrations from `POST /api/enquiries`.
- `APP_URL`: Production domain URL used for canonical metadata.

### Deploying to Vercel or Node Hosting
- **Node / Cloud Run / Render**: Build with `npm run build` and run `npm start` (serves `dist/` + `/api/*` routes on port 3000 or `process.env.PORT`).
- **Vercel Static Deployment**: Run `npm run build` with output directory `dist`. If deploying purely statically without an Express backend, student enquiries remain functional via the validated **Register via WhatsApp** option.
