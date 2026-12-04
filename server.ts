import express from 'express';
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { createServer as createViteServer } from 'vite';
import {
  createDefaultSurprise,
  isPublicHttpsUrl,
  makeCuteSlug,
  sanitizeGiftPayload,
  validateSurpriseInput,
} from './src/utils/surpriseLogic.ts';
import type { SurpriseData } from './src/types/surprise.ts';

const PORT = Number(process.env.PORT || 3000);
const DATA_DIR = path.resolve(process.cwd(), 'data');
const STORE_FILE = path.join(DATA_DIR, 'surprises.json');

interface StoredRecord {
  id: string;
  createdAt: string;
  data: SurpriseData;
}

function ensureStore(): Record<string, StoredRecord> {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
  if (!fs.existsSync(STORE_FILE)) {
    const demo = createDefaultSurprise();
    const initial: Record<string, StoredRecord> = {
      demo: {
        id: 'demo',
        createdAt: new Date().toISOString(),
        data: demo,
      },
    };
    fs.writeFileSync(STORE_FILE, JSON.stringify(initial, null, 2), 'utf-8');
    return initial;
  }
  try {
    const raw = fs.readFileSync(STORE_FILE, 'utf-8');
    return JSON.parse(raw) as Record<string, StoredRecord>;
  } catch {
    return {};
  }
}

function saveStore(store: Record<string, StoredRecord>): void {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
  const tmpFile = `${STORE_FILE}.tmp`;
  fs.writeFileSync(tmpFile, JSON.stringify(store, null, 2), 'utf-8');
  fs.renameSync(tmpFile, STORE_FILE);
}

function maskPasscode(data: SurpriseData): SurpriseData {
  const clone = { ...data };
  delete clone.passcode;
  return clone;
}

async function startServer() {
  const app = express();
  app.use(express.json({ limit: '15mb' }));

  app.get('/api/health', (_req, res) => {
    res.json({ ok: true });
  });

  app.post('/api/surprises', (req, res) => {
    const sanitized = sanitizeGiftPayload(req.body ?? {});
    const errors = validateSurpriseInput(sanitized);
    if (Object.keys(errors).length > 0) {
      res.status(400).json({ error: 'Validation failed', errors });
      return;
    }

    const store = ensureStore();
    const existingIds = new Set(Object.keys(store));
    const randIndex = crypto.randomInt(0, 1000);
    const requestedSlug =
      typeof req.body?.customSlug === 'string' ? req.body.customSlug : undefined;
    const id = makeCuteSlug(
      sanitized.recipientName,
      requestedSlug,
      existingIds,
      randIndex
    );
    const record: StoredRecord = {
      id,
      createdAt: new Date().toISOString(),
      data: {
        ...sanitized,
        id,
      },
    };
    store[id] = record;
    saveStore(store);

    res.status(201).json({
      id,
      hasPasscode: Boolean(sanitized.passcode && sanitized.passcode.length > 0),
    });
  });

  app.get('/api/surprises/:id', (req, res) => {
    const id = String(req.params.id || '').trim();
    if (id === 'demo') {
      res.json({
        locked: false,
        surprise: maskPasscode(createDefaultSurprise()),
      });
      return;
    }

    const store = ensureStore();
    const record = store[id];
    if (!record) {
      res.status(404).json({ error: 'Birthday surprise not found.' });
      return;
    }

    const passcode = record.data.passcode?.trim();
    if (passcode && passcode.length > 0) {
      res.json({
        locked: true,
        recipientName: record.data.recipientName,
        senderName: record.data.senderName,
        theme: record.data.theme,
      });
      return;
    }

    res.json({
      locked: false,
      surprise: maskPasscode(record.data),
    });
  });

  app.post('/api/surprises/:id/unlock', (req, res) => {
    const id = String(req.params.id || '').trim();
    const attempt = String(req.body?.passcode ?? '').trim();
    const store = ensureStore();
    const record = store[id];

    if (!record) {
      res.status(404).json({ error: 'Birthday surprise not found.' });
      return;
    }

    const expected = (record.data.passcode ?? '').trim();
    if (expected && attempt.toLowerCase() !== expected.toLowerCase()) {
      res.status(403).json({ error: 'Incorrect passcode. Try again or ask the sender.' });
      return;
    }

    res.json({
      locked: false,
      surprise: maskPasscode(record.data),
    });
  });

  app.post('/api/surprises/:id/wishes', (req, res) => {
    const id = String(req.params.id || '').trim();
    const author = String(req.body?.author ?? '').trim().slice(0, 50);
    const message = String(req.body?.message ?? '').trim().slice(0, 240);

    if (!author || !message) {
      res.status(400).json({ error: 'Please include both your name and message.' });
      return;
    }

    const newWish = {
      id: `w-${Date.now()}`,
      author,
      message,
      createdAt: new Date().toISOString(),
    };

    if (id === 'demo') {
      res.status(201).json({ wish: newWish });
      return;
    }

    const store = ensureStore();
    const record = store[id];
    if (!record) {
      res.status(404).json({ error: 'Birthday surprise not found.' });
      return;
    }

    record.data.wishes = [newWish, ...record.data.wishes].slice(0, 40);
    saveStore(store);
    res.status(201).json({ wish: newWish });
  });

  app.post('/api/shorten', async (req, res) => {
    const rawUrl = String(req.body?.url ?? '').trim();
    if (!isPublicHttpsUrl(rawUrl)) {
      res.json({ shortUrl: null });
      return;
    }

    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 5000);
    try {
      const tinyRes = await fetch(
        `https://tinyurl.com/api-create.php?url=${encodeURIComponent(rawUrl)}`,
        { signal: controller.signal }
      );
      if (tinyRes.ok) {
        const text = (await tinyRes.text()).trim();
        if (text.startsWith('https://tinyurl.com/')) {
          res.json({ shortUrl: text });
          return;
        }
      }

      const isGdRes = await fetch(
        `https://is.gd/create.php?format=simple&url=${encodeURIComponent(rawUrl)}`,
        { signal: controller.signal }
      );
      if (isGdRes.ok) {
        const text = (await isGdRes.text()).trim();
        if (text.startsWith('https://is.gd/')) {
          res.json({ shortUrl: text });
          return;
        }
      }
    } catch {
      // Fall back cleanly to original URL if shortener is unreachable
    } finally {
      clearTimeout(timer);
    }

    res.json({ shortUrl: null });
  });

  const isProd = process.env.NODE_ENV === 'production';
  if (!isProd) {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(process.cwd(), 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distDir, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Wishcraft server listening on http://localhost:${PORT}`);
  });
}

startServer();
