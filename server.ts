import 'dotenv/config';
import express from 'express';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { GoogleGenAI } from '@google/genai';
import {
  validateRegistrationForm,
  type RegistrationFormData,
  type UtmParams,
} from './src/utils/courseLogic';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
app.use(express.json({ limit: '100kb' }));

interface StoredEnquiry {
  referenceId: string;
  submittedAt: string;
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
  utm: UtmParams;
}

const enquiriesStore: StoredEnquiry[] = [];

const ALLOWED_IMAGE_SIZES = new Set(['1K', '2K', '4K'] as const);
const ALLOWED_ASPECT_RATIOS = new Set(['1:1', '4:3', '16:9', '3:4'] as const);

const COURSE_ADVISOR_SYSTEM_INSTRUCTION = `You are the official AutoCAD Course Advisor for SGA Architect Solutions in Hyderabad, Telangana, India.

STRICT VERIFIED FACTS (NEVER FABRICATE ANYTHING BEYOND THESE):
- Business Name: SGA Architect Solutions
- Founder & Mentor: Gundawar Sushanth (6+ Years of Professional Industry Experience in Civil Engineering, Architectural Design, Vaastu Consultancy, and Real Estate)
- Location: Hyderabad, Telangana, India
- Contact Phone & WhatsApp: +91 80745 99551
- Course Name: 1 Month AutoCAD Training Program (Architectural & Interior Design Knowledge)
- Course Duration: 1 Month (4-week proposed curriculum: Week 1 AutoCAD Fundamentals, Week 2 Architectural Floor Planning, Week 3 Architectural & Interior Drawings, Week 4 Professional Drafting & Projects)
- Skill Level: Beginner to Advanced (No prior AutoCAD experience required)
- Key Skills Taught: 2D Residential & Commercial Floor Plans, Interior & Exterior Elevations, Building Sections, Furniture Layouts, Interior Working Drawings, Architectural Basics, Layer Management, Plotting & PDF Export
- Eligible Learners: Civil Engineering Students, Architecture Students, Diploma Students, Interior Design Students, Fresh Graduates, Working Professionals
- Training Language: Telugu / English, subject to confirmation
- Training Mode: To Be Announced (students can indicate Classroom, Online, or Either in the registration form)
- Course Fee, Next Batch Date, Class Timings: Contact SGA Architect Solutions directly at +91 80745 99551 or register for a demo class for current details.
- Certificates, Internships, Placements: NEVER promise guaranteed employment, salary, placement, certificates, or internships. If asked about certificates or internships, politely direct the student to confirm availability with SGA Architect Solutions on +91 80745 99551.

STYLE & LANGUAGE:
- Respond clearly, warmly, and concisely in plain English, or in natural Telugu (or Telugu + English mix) if the student asks in Telugu.
- Keep answers short (2–5 concise sentences or brief bullet points) and encourage the student to book the demo class or message +91 80745 99551 on WhatsApp when ready.`;

function getGeminiClient(): GoogleGenAI | null {
  const apiKey = process.env.GEMINI_API_KEY?.trim();
  if (!apiKey || apiKey === 'MY_GEMINI_API_KEY') {
    return null;
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });
}

function isSafeExternalHttpsWebhook(rawUrl: string): boolean {
  try {
    const parsed = new URL(rawUrl);
    if (parsed.protocol !== 'https:') return false;
    const host = parsed.hostname.toLowerCase();
    if (
      host === 'localhost' ||
      host === '127.0.0.1' ||
      host === '0.0.0.0' ||
      host === '169.254.169.254' ||
      host.startsWith('10.') ||
      host.startsWith('192.168.') ||
      /^172\.(1[6-9]|2\d|3[0-1])\./.test(host) ||
      host.endsWith('.local')
    ) {
      return false;
    }
    return true;
  } catch {
    return false;
  }
}

app.get('/api/health', (_req, res) => {
  res.json({ ok: true, service: 'sga-architect-solutions' });
});

app.post('/api/enquiries', async (req, res) => {
  const body = req.body as Partial<RegistrationFormData> & { utm?: UtmParams };

  const formPayload: RegistrationFormData = {
    fullName: typeof body.fullName === 'string' ? body.fullName : '',
    mobile: typeof body.mobile === 'string' ? body.mobile : '',
    email: typeof body.email === 'string' ? body.email : '',
    qualification: typeof body.qualification === 'string' ? body.qualification : '',
    college: typeof body.college === 'string' ? body.college : '',
    currentStatus: typeof body.currentStatus === 'string' ? body.currentStatus : '',
    trainingMode: typeof body.trainingMode === 'string' ? body.trainingMode : '',
    city: typeof body.city === 'string' ? body.city : '',
    preferredTiming: typeof body.preferredTiming === 'string' ? body.preferredTiming : '',
    message: typeof body.message === 'string' ? body.message : '',
    consent: body.consent === true,
  };

  const validation = validateRegistrationForm(formPayload);
  if (!validation.valid) {
    res.status(400).json({
      ok: false,
      error: 'Please check the highlighted form fields.',
      fieldErrors: validation.errors,
    });
    return;
  }

  const sanitizedUtm: UtmParams = {};
  if (body.utm && typeof body.utm === 'object') {
    const allowedUtmKeys: (keyof UtmParams)[] = [
      'utm_source',
      'utm_medium',
      'utm_campaign',
      'utm_term',
      'utm_content',
      'gclid',
      'fbclid',
    ];
    for (const key of allowedUtmKeys) {
      const val = body.utm[key];
      if (typeof val === 'string' && val.trim()) {
        sanitizedUtm[key] = val.trim().slice(0, 120);
      }
    }
  }

  const referenceId = `SGA-${Date.now().toString(36).toUpperCase()}`;
  const record: StoredEnquiry = {
    referenceId,
    submittedAt: new Date().toISOString(),
    fullName: formPayload.fullName.trim().slice(0, 100),
    mobile: `+91${validation.normalizedMobile}`,
    email: formPayload.email.trim().slice(0, 120),
    qualification: formPayload.qualification,
    college: formPayload.college.trim().slice(0, 140),
    currentStatus: formPayload.currentStatus,
    trainingMode: formPayload.trainingMode,
    city: formPayload.city.trim().slice(0, 100),
    preferredTiming: formPayload.preferredTiming.trim().slice(0, 80),
    message: formPayload.message.trim().slice(0, 600),
    utm: sanitizedUtm,
  };

  enquiriesStore.push(record);

  // Persist to confined server-side JSONL log if directory is writable
  try {
    const dataDir = path.resolve(__dirname, 'data');
    const logPath = path.resolve(dataDir, 'enquiries.jsonl');
    if (logPath.startsWith(dataDir + path.sep)) {
      fs.mkdirSync(dataDir, { recursive: true });
      fs.appendFileSync(logPath, `${JSON.stringify(record)}\n`, 'utf-8');
    }
  } catch {
    // Fallback to in-memory storage when filesystem is read-only (e.g. serverless)
  }

  // Optional CRM webhook forwarding if configured via server environment variable
  const webhookUrl = process.env.ENQUIRY_WEBHOOK_URL?.trim();
  if (webhookUrl && isSafeExternalHttpsWebhook(webhookUrl)) {
    try {
      await fetch(webhookUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(record),
      });
    } catch (err) {
      console.error('Optional enquiry webhook delivery failed:', err);
    }
  }

  res.status(201).json({
    ok: true,
    referenceId,
    message: 'Thank you! Our team will contact you regarding the AutoCAD demo class.',
  });
});

app.post('/api/chat', async (req, res) => {
  const ai = getGeminiClient();
  if (!ai) {
    res.status(503).json({
      error:
        'Course Advisor AI is not configured yet. Please check GEMINI_API_KEY in Settings > Secrets, or reach our team directly on WhatsApp (+91 80745 99551).',
    });
    return;
  }

  const body = req.body as {
    message?: unknown;
    history?: Array<{ role?: unknown; text?: unknown }>;
  };

  const userMessage = typeof body.message === 'string' ? body.message.trim() : '';
  if (!userMessage || userMessage.length > 1500) {
    res.status(400).json({ error: 'Please enter a question between 1 and 1500 characters.' });
    return;
  }

  const sanitizedHistory: Array<{ role: 'user' | 'model'; parts: Array<{ text: string }> }> = [];
  if (Array.isArray(body.history)) {
    for (const item of body.history.slice(-16)) {
      if (
        (item?.role === 'user' || item?.role === 'model') &&
        typeof item.text === 'string' &&
        item.text.trim()
      ) {
        sanitizedHistory.push({
          role: item.role,
          parts: [{ text: item.text.trim().slice(0, 1500) }],
        });
      }
    }
  }

  try {
    const chat = ai.chats.create({
      model: 'gemini-3.1-flash-lite',
      history: sanitizedHistory,
      config: {
        systemInstruction: COURSE_ADVISOR_SYSTEM_INSTRUCTION,
      },
    });

    const response = await chat.sendMessage({ message: userMessage });
    const reply = response.text?.trim();
    if (!reply) {
      res.status(502).json({ error: 'No response was generated. Please try asking again.' });
      return;
    }

    res.json({ reply });
  } catch (error: unknown) {
    const errMsg = error instanceof Error ? error.message : 'Unexpected Gemini API error';
    const status =
      errMsg.includes('429') || errMsg.includes('RESOURCE_EXHAUSTED')
        ? 429
        : errMsg.includes('403') || errMsg.includes('PERMISSION_DENIED')
          ? 403
          : 500;
    res.status(status).json({
      error:
        status === 429
          ? 'The AI advisor quota is temporarily exhausted. Please try again shortly or message us on WhatsApp at +91 80745 99551.'
          : status === 403
            ? 'Please verify your API key in Settings > Secrets, or reach our admissions team directly on WhatsApp.'
            : 'Unable to reach the AI Course Advisor right now. Please message +91 80745 99551 on WhatsApp.',
    });
  }
});

app.post('/api/generate-concept', async (req, res) => {
  const ai = getGeminiClient();
  if (!ai) {
    res.status(503).json({
      error:
        'Concept Visual Studio requires a configured Gemini API key in Settings > Secrets.',
    });
    return;
  }

  const body = req.body as {
    prompt?: unknown;
    imageSize?: unknown;
    aspectRatio?: unknown;
  };

  const prompt = typeof body.prompt === 'string' ? body.prompt.trim() : '';
  if (prompt.length < 6 || prompt.length > 600) {
    res.status(400).json({
      error: 'Please enter an architectural drafting concept prompt between 6 and 600 characters.',
    });
    return;
  }

  const imageSize =
    typeof body.imageSize === 'string' &&
    ALLOWED_IMAGE_SIZES.has(body.imageSize as '1K' | '2K' | '4K')
      ? (body.imageSize as '1K' | '2K' | '4K')
      : '1K';

  const aspectRatio =
    typeof body.aspectRatio === 'string' &&
    ALLOWED_ASPECT_RATIOS.has(body.aspectRatio as '1:1' | '4:3' | '16:9' | '3:4')
      ? (body.aspectRatio as '1:1' | '4:3' | '16:9' | '3:4')
      : '4:3';

  const curatedPrompt = `Clean architectural AutoCAD training concept illustration (for educational demonstration only): ${prompt}. Crisp technical drafting precision, architectural studio presentation style, no brand watermarks.`;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-pro-image-preview',
      contents: {
        parts: [{ text: curatedPrompt }],
      },
      config: {
        imageConfig: {
          aspectRatio,
          imageSize,
        },
      },
    });

    let imageUrl: string | null = null;
    let notes = '';

    for (const part of response.candidates?.[0]?.content?.parts ?? []) {
      if (part.inlineData?.data) {
        const mime = part.inlineData.mimeType ?? 'image/png';
        imageUrl = `data:${mime};base64,${part.inlineData.data}`;
      } else if (part.text) {
        notes += part.text;
      }
    }

    if (!imageUrl) {
      res.status(502).json({
        error: 'No concept image was returned. Try refining your architectural description.',
      });
      return;
    }

    res.json({
      imageUrl,
      imageSize,
      aspectRatio,
      notes: notes.trim(),
    });
  } catch (error: unknown) {
    const errMsg = error instanceof Error ? error.message : 'Image generation failed';
    const isQuotaOrBilling =
      errMsg.includes('429') ||
      errMsg.includes('RESOURCE_EXHAUSTED') ||
      errMsg.includes('403') ||
      errMsg.includes('PERMISSION_DENIED') ||
      errMsg.toLowerCase().includes('billing');

    res.status(isQuotaOrBilling ? 403 : 500).json({
      error: isQuotaOrBilling
        ? 'High-resolution concept image generation (1K/2K/4K) requires a billing-enabled API key selected in Settings > Secrets.'
        : 'Unable to generate the concept visual right now. Please try again.',
    });
  }
});

async function startServer() {
  const PORT = Number(process.env.PORT) || 3000;

  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distDir, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`SGA Architect Solutions server running on http://0.0.0.0:${PORT}`);
  });
}

export { app };
export default app;

if (!process.env.VERCEL) {
  startServer();
}
