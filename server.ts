import 'dotenv/config';
import express from 'express';
import fs from 'fs';
import path from 'path';
import crypto from 'crypto';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;
const IS_PROD = process.env.NODE_ENV === 'production';

const FRESHA_VENUE_URL =
  'https://www.fresha.com/a/blackbeard-barbershop-dublin-9-james-joyce-street-rylp82hz';

const ALLOWED_TOPICS = new Set([
  'Haircuts',
  'Skin & Taper Fades',
  'Beard Trimming',
  'Beard Therapy',
  'Hair Treatments',
  'Combined Grooming',
  'General Question',
]);

interface StoredEnquiry {
  referenceId: string;
  name: string;
  phone: string;
  email: string;
  topic: string;
  message: string;
  createdAt: string;
}

function sanitizeText(value: unknown, maxLen: number): string {
  if (typeof value !== 'string') return '';
  return value
    .replace(/[<>]/g, '')
    .replace(/[\u0000-\u001F\u007F]/g, ' ')
    .trim()
    .slice(0, maxLen);
}

const DATA_DIR = path.resolve(__dirname, 'data');
const ENQUIRIES_FILE = path.resolve(DATA_DIR, 'enquiries.json');

function saveEnquiryRecord(record: StoredEnquiry): void {
  if (!ENQUIRIES_FILE.startsWith(DATA_DIR + path.sep)) {
    throw new Error('Invalid storage path');
  }
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
  let existing: StoredEnquiry[] = [];
  if (fs.existsSync(ENQUIRIES_FILE)) {
    try {
      const raw = fs.readFileSync(ENQUIRIES_FILE, 'utf8');
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) {
        existing = parsed;
      }
    } catch {
      existing = [];
    }
  }
  existing.push(record);
  fs.writeFileSync(ENQUIRIES_FILE, JSON.stringify(existing.slice(-200), null, 2), 'utf8');
}

interface CachedFreshaPayload {
  fetchedAt: number;
  data: {
    available: boolean;
    freshaRating?: number;
    freshaReviewCount?: number;
    barbers: Array<{ id: string; name: string; role: string; rating: string }>;
    reviews: Array<{
      id: string;
      source: 'Fresha';
      author: string;
      rating: number;
      dateText: string;
      serviceNote?: string;
      text: string;
    }>;
  };
}

let freshaCache: CachedFreshaPayload | null = null;
const FRESHA_CACHE_TTL_MS = 15 * 60 * 1000;

async function fetchLiveFreshaMetadata() {
  if (freshaCache && Date.now() - freshaCache.fetchedAt < FRESHA_CACHE_TTL_MS) {
    return freshaCache.data;
  }

  try {
    const response = await fetch(FRESHA_VENUE_URL, {
      headers: {
        'User-Agent': 'Mozilla/5.0 (compatible; BlackbeardDublinSite/1.0)',
        Accept: 'text/html',
      },
    });
    if (!response.ok) {
      throw new Error(`Fresha returned ${response.status}`);
    }
    const html = await response.text();
    const match = html.match(/<script id="__NEXT_DATA__"[^>]*>([\s\S]*?)<\/script>/);
    if (!match?.[1]) {
      throw new Error('Missing NEXT_DATA');
    }

    const parsed = JSON.parse(match[1]) as {
      props?: { pageProps?: { data?: { location?: Record<string, unknown> } } };
    };
    const loc = parsed?.props?.pageProps?.data?.location as Record<string, unknown> | undefined;
    if (!loc) {
      throw new Error('Missing Fresha location node');
    }

    const empEdges = ((loc.employeeProfiles as { edges?: Array<{ node?: Record<string, unknown> }> })?.edges) || [];
    const barbers = empEdges
      .map((edge) => edge?.node)
      .filter((n): n is Record<string, unknown> => Boolean(n && typeof n.displayName === 'string'))
      .map((n) => ({
        id: String(n.employeeId || ''),
        name: String(n.displayName || '').trim(),
        role: String(n.jobTitle || 'Barber').trim(),
        rating: String((n.ratingV2 as { valueFormatted?: string })?.valueFormatted || '5.0'),
      }));

    const reviewEdges = ((loc.reviews as { edges?: Array<{ node?: Record<string, unknown> }> })?.edges) || [];
    const reviews = reviewEdges
      .map((edge) => edge?.node)
      .filter((n): n is Record<string, unknown> => {
        if (!n) return false;
        const txt = typeof n.text === 'string' ? n.text.trim() : '';
        return txt.length >= 12 && Number(n.rating || 0) >= 4;
      })
      .slice(0, 6)
      .map((n) => {
        const authorObj = n.author as { name?: string } | undefined;
        const footerObj = n.footer as { fallbackText?: string } | undefined;
        const dateObj = n.date as { formattedDateWithTime?: string } | undefined;
        return {
          id: String(n.id || ''),
          source: 'Fresha' as const,
          author: String(authorObj?.name || 'Verified Client').trim(),
          rating: Number(n.rating || 5),
          dateText: String(dateObj?.formattedDateWithTime || 'Verified Fresha Visit'),
          serviceNote: footerObj?.fallbackText
            ? String(footerObj.fallbackText).replace(/\u00a0/g, ' ').trim()
            : undefined,
          text: String(n.text || '').trim(),
        };
      });

    const ratingV2 = loc.ratingV2 as { value?: number } | undefined;
    const reviewsTotal = loc.reviewsTotal as { value?: number } | undefined;

    const payload = {
      available: true,
      freshaRating: typeof ratingV2?.value === 'number' ? ratingV2.value : undefined,
      freshaReviewCount: typeof reviewsTotal?.value === 'number' ? reviewsTotal.value : undefined,
      barbers,
      reviews,
    };

    freshaCache = { fetchedAt: Date.now(), data: payload };
    return payload;
  } catch {
    return {
      available: false,
      barbers: [],
      reviews: [],
    };
  }
}

async function startServer() {
  const app = express();
  app.use(express.json({ limit: '32kb' }));

  app.get('/api/health', (_req, res) => {
    res.json({ status: 'ok' });
  });

  // Validated customer general enquiry endpoint (never simulates Fresha appointment confirmation)
  app.post('/api/enquiry', (req, res) => {
    const body = req.body as Record<string, unknown> | null;
    if (!body || typeof body !== 'object') {
      return res.status(400).json({ error: 'Invalid enquiry payload.' });
    }

    const name = sanitizeText(body.name, 100);
    const phone = sanitizeText(body.phone, 32);
    const email = sanitizeText(body.email, 120);
    const requestedTopic = sanitizeText(body.topic, 80);
    const topic = ALLOWED_TOPICS.has(requestedTopic) ? requestedTopic : 'General Question';
    const message = sanitizeText(body.message, 1000);

    if (name.length < 2) {
      return res.status(400).json({ error: 'Please enter your full name (at least 2 characters).' });
    }

    if (!/^[+0-9()\-\s]{7,30}$/.test(phone)) {
      return res.status(400).json({ error: 'Please enter a valid contact phone number.' });
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return res.status(400).json({ error: 'Please enter a valid email address.' });
    }

    if (message.length < 5) {
      return res.status(400).json({ error: 'Please write a short message or question.' });
    }

    const referenceId = `BB-${crypto.randomBytes(3).toString('hex').toUpperCase()}`;
    const record: StoredEnquiry = {
      referenceId,
      name,
      phone,
      email,
      topic,
      message,
      createdAt: new Date().toISOString(),
    };

    try {
      saveEnquiryRecord(record);
    } catch (err) {
      console.error('Failed to persist enquiry:', err);
      return res
        .status(500)
        .json({ error: 'Unable to record message right now. Please call +353 83 088 2425.' });
    }

    return res.status(201).json({
      ok: true,
      referenceId,
      message:
        'Message received by Blackbeard Dublin. Note: this is a general enquiry — for confirmed appointment slots, please book directly on Fresha or call +353 83 088 2425.',
    });
  });

  // Live verified Fresha barbers & client reviews
  app.get('/api/fresha-menu', async (_req, res) => {
    const data = await fetchLiveFreshaMetadata();
    res.json(data);
  });

  // Server-side Places API (New) lookup for Blackbeard Dublin 1
  app.get('/api/place-details', async (_req, res) => {
    const apiKey = process.env.VITE_GOOGLE_MAPS_API_KEY || process.env.GOOGLE_MAPS_API_KEY;
    if (!apiKey) {
      return res.json({ available: false, reason: 'missing_key' });
    }

    try {
      const response = await fetch('https://places.googleapis.com/v1/places:searchText', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'X-Goog-Api-Key': apiKey,
          'X-Goog-FieldMask':
            'places.id,places.displayName,places.formattedAddress,places.location,places.rating,places.userRatingCount,places.reviews,places.googleMapsUri,places.googleMapsLinks',
          'X-Goog-Maps-Solution-ID': 'gmp_mcp_codeassist_v1_aistudio',
        },
        body: JSON.stringify({
          textQuery: 'Blackbeard Liberty Corner Unit 9 James Joyce Street Mountjoy Dublin 1 D01 K7N1 Ireland',
          regionCode: 'IE',
          languageCode: 'en',
          pageSize: 1,
        }),
      });

      const payload = (await response.json()) as Record<string, unknown>;
      const errorObj = payload?.error as Record<string, unknown> | undefined;

      if (response.status === 429 || errorObj?.status === 'RESOURCE_EXHAUSTED') {
        return res.status(429).json({
          available: false,
          quotaExceeded: true,
          reason: 'quota_exceeded',
        });
      }

      if (!response.ok) {
        return res.json({
          available: false,
          reason: 'places_api_unavailable',
        });
      }

      const places = Array.isArray(payload.places) ? payload.places : [];
      const firstPlace = places[0] as Record<string, unknown> | undefined;
      if (!firstPlace) {
        return res.json({ available: false, reason: 'not_found' });
      }

      return res.json({
        available: true,
        place: {
          id: firstPlace.id ?? null,
          displayName: firstPlace.displayName ?? null,
          formattedAddress: firstPlace.formattedAddress ?? null,
          location: firstPlace.location ?? null,
          rating: firstPlace.rating ?? null,
          userRatingCount: firstPlace.userRatingCount ?? null,
          googleMapsUri: firstPlace.googleMapsUri ?? null,
          googleMapsLinks: firstPlace.googleMapsLinks ?? null,
          reviews: Array.isArray(firstPlace.reviews) ? firstPlace.reviews : [],
        },
      });
    } catch {
      return res.json({ available: false, reason: 'network_error' });
    }
  });

  if (IS_PROD) {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distDir, 'index.html'));
    });
  } else {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Blackbeard Dublin server listening on http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Server failed to start:', err);
  process.exit(1);
});
