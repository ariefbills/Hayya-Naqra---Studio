import 'dotenv/config';
import express from 'express';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { GoogleGenAI } from '@google/genai';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT || 3000);

function getClients() {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    throw new Error('GEMINI_API_KEY belum dikonfigurasi pada server.');
  }
  const ai = new GoogleGenAI({
    apiKey,
    httpOptions: { headers: { 'User-Agent': 'aistudio-build' } },
  });
  const audioAi = new GoogleGenAI({
    apiKey,
    apiVersion: 'v1beta',
    httpOptions: { headers: { 'User-Agent': 'aistudio-build' } },
  });
  return { ai, audioAi };
}

let cachedClients: ReturnType<typeof getClients> | null = null;
function ensureClients() {
  if (!cachedClients) {
    cachedClients = getClients();
  }
  return cachedClients;
}

function withTimeout<T>(promise: Promise<T>, ms: number, timeoutMessage: string): Promise<T> {
  return new Promise<T>((resolve, reject) => {
    const timer = setTimeout(() => reject(new Error(timeoutMessage)), ms);
    promise.then(
      (val) => {
        clearTimeout(timer);
        resolve(val);
      },
      (err) => {
        clearTimeout(timer);
        reject(err);
      }
    );
  });
}

async function withRetry<T>(fn: () => Promise<T>): Promise<T> {
  try {
    return await fn();
  } catch (err) {
    const msg = err instanceof Error ? err.message : String(err);
    if (msg.includes('429') || msg.includes('503') || msg.includes('RESOURCE_EXHAUSTED')) {
      await new Promise((r) => setTimeout(r, 900));
      return await fn();
    }
    throw err;
  }
}

function parseModelJson(raw: string): unknown {
  const cleaned = raw
    .trim()
    .replace(/^```(?:json)?\s*/i, '')
    .replace(/\s*```$/i, '')
    .trim();
  return JSON.parse(cleaned);
}

async function startServer() {
  const app = express();
  app.use(express.json({ limit: '15mb' }));

  app.get('/api/health', (_req, res) => {
    res.json({ ok: true });
  });

  // TTS endpoint: pronounces Arabic Hijaiyah letters, words, or Quranic phrases
  app.post('/api/tts', async (req, res) => {
    try {
      const { arabicText, level } = req.body as {
        arabicText?: string;
        level?: number;
      };
      if (!arabicText || typeof arabicText !== 'string' || arabicText.trim().length === 0) {
        res.status(400).json({ error: 'Teks Arab tidak boleh kosong.' });
        return;
      }

      const cleanedArabic = arabicText
        .replace(/←|≠|↔|۝|ۜ|ۛ|ۖ|ۗ|ۚ/g, ' ')
        .replace(/\s+/g, ' ')
        .trim()
        .slice(0, 400);

      if (!cleanedArabic) {
        res.status(400).json({ error: 'Teks Arab tidak valid untuk dilafalkan.' });
        return;
      }

      const { audioAi } = ensureClients();
      const speedNote =
        level === 1
          ? 'Clear, slow, crisp Arabic Quranic teacher pronouncing each short Fathah syllable distinctly without stretching.'
          : 'Clear, measured, tartil Arabic Quranic teacher pronouncing the letters and tajwid accurately.';

      const interaction = await withRetry(() =>
        withTimeout(
          audioAi.interactions.create({
            model: 'gemini-3.8-flash-lite-tts',
            input: [
              {
                type: 'text',
                text: cleanedArabic,
                annotations: [
                  {
                    type: 'speech_metadata',
                    style: speedNote,
                  },
                ],
              },
            ],
            response_format: { type: 'audio' },
            generation_config: {
              speech_config: [
                {
                  voice: 'Charon',
                },
              ],
            },
            store: false,
          }),
          25000,
          'Permintaan audio pelafalan melebihi batas waktu. Silakan coba lagi.'
        )
      );

      const audioData = interaction.output_audio?.data;
      if (!audioData) {
        res.status(502).json({ error: 'Audio pelafalan tidak tersedia dari server.' });
        return;
      }

      res.json({
        audioBase64: audioData,
        mimeType: interaction.output_audio?.mime_type || 'audio/wav',
      });
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Gagal membuat audio pelafalan.';
      console.error('TTS error:', message);
      res.status(500).json({ error: message });
    }
  });

  // Evaluate student voice recitation against target page
  app.post('/api/evaluate-recitation', async (req, res) => {
    try {
      const { audioBase64, mimeType, targetArabic, targetLatin, level, pageNumber, pageTitle } =
        req.body as {
          audioBase64?: string;
          mimeType?: string;
          targetArabic?: string;
          targetLatin?: string;
          level?: number;
          pageNumber?: number;
          pageTitle?: string;
        };

      if (!audioBase64 || !mimeType || !targetArabic) {
        res.status(400).json({ error: 'Data rekaman audio dan teks target wajib diisi.' });
        return;
      }

      const { ai, audioAi } = ensureClients();
      const normalizedMime = mimeType.split(';')[0].trim() || 'audio/webm';

      // Step 1: Fast speech transcription using dedicated audioAi (v1beta)
      const transcriptionRes = await withTimeout(
        audioAi.interactions.create({
          model: 'gemini-3.5-transcribe',
          input: [
            {
              type: 'audio',
              mime_type: normalizedMime,
              data: audioBase64,
            },
            {
              type: 'text',
              text: 'Transkripsikan bacaan huruf hijaiyah atau ayat Arab yang terdengar dalam audio ini dengan tepat. Jika tidak ada suara bacaan yang terdengar, kembalikan teks kosong.',
            },
          ],
          store: false,
        }),
        20000,
        'Proses pembacaan rekaman suara melebihi batas waktu. Silakan rekam ulang lebih singkat.'
      );

      const heardText = transcriptionRes.output_text?.trim() || '';
      if (!heardText) {
        res.json({
          isCorrect: false,
          accuracyScore: 0,
          heardTranscription: '(Tidak terdengar suara bacaan yang jelas)',
          makhrajFeedback:
            'Suara bacaan belum terdengar jelas pada rekaman. Pastikan mikrofon aktif dan dekat dengan sumber suara.',
          harakatTajwidFeedback:
            'Belum dapat menilai panjang-pendek harakat karena audio terlalu pelan atau hening.',
          encouragement:
            'Silakan ulangi rekaman dengan suara yang jelas dan lantang agar dapat dikoreksi.',
        });
        return;
      }

      // Step 2: Fast structured tajwid & makhraj evaluation
      const prompt = `Anda adalah Guru/Ustadz pengampu bacaan Al-Qur'an yang ramah, teliti, dan ahli Tajwid serta Makharijul Huruf.
Siswa sedang berlatih:
- Jilid: ${level || 1}, Halaman: ${pageNumber || 1} (${pageTitle || ''})
- Teks Arab Target: ${targetArabic}
- Panduan Latin: ${targetLatin || '-'}
- Hasil Transkripsi Suara Siswa yang Terdengar: "${heardText}"

Evaluasi hasil bacaan siswa tersebut dibandingkan dengan teks target:
1. Apakah bacaan siswa sesuai dengan teks Arab target? Berikan skor 0-100 secara objektif (skor >= 75 dianggap lulus/benar).
2. Evaluasi Makharijul Huruf (ketepatan bunyi huruf seperti ع vs ا, ح vs هـ, ص vs س, ق vs ك, ث/ذ/ظ).
3. Evaluasi Harakat & Tajwid sesuai tingkat Jilid ${level || 1} (pendek 1 ketukan pada Jilid 1, panjang 2 harakat Mad Thabi'i pada Jilid 2, Qalqalah/Sukun/Ghunnah pada Jilid 3, Mad Far'i/Waqaf pada Jilid 4).
Berikan umpan balik dalam Bahasa Indonesia yang santun, jelas, dan memotivasi.`;

      const evaluationRes = await withTimeout(
        ai.interactions.create({
          model: 'gemini-3.5-flash-lite',
          system_instruction:
            'Berikan penilaian bacaan Al-Quran secara akurat, objektif, ringkas, dan mendidik dalam Bahasa Indonesia.',
          input: prompt,
          response_format: {
            type: 'text',
            mime_type: 'application/json',
            schema: {
              type: 'object',
              properties: {
                isCorrect: {
                  type: 'boolean',
                  description: 'True jika bacaan sudah cukup baik dan dapat lanjut (skor >= 75).',
                },
                accuracyScore: {
                  type: 'integer',
                  description: 'Skor ketepatan bacaan dari 0 sampai 100.',
                },
                heardTranscription: {
                  type: 'string',
                  description: 'Apa yang terdengar dibaca oleh siswa (tulisan Arab atau Latin singkat).',
                },
                makhrajFeedback: {
                  type: 'string',
                  description: 'Koreksi atau apresiasi mengenai makharijul huruf.',
                },
                harakatTajwidFeedback: {
                  type: 'string',
                  description: 'Koreksi atau apresiasi mengenai panjang-pendek harakat dan tajwid.',
                },
                encouragement: {
                  type: 'string',
                  description: 'Pesan motivasi singkat yang hangat dari pengampu.',
                },
              },
              required: [
                'isCorrect',
                'accuracyScore',
                'heardTranscription',
                'makhrajFeedback',
                'harakatTajwidFeedback',
                'encouragement',
              ],
            },
          },
          store: false,
        }),
        20000,
        'Proses penilaian bacaan melebihi batas waktu. Silakan coba lagi.'
      );

      const raw = evaluationRes.output_text?.trim();
      if (!raw) {
        res.status(502).json({ error: 'Respons koreksi tidak diterima dari AI.' });
        return;
      }

      try {
        const parsed = parseModelJson(raw);
        res.json(parsed);
      } catch {
        res.status(502).json({ error: 'Format hasil koreksi dari AI tidak valid. Silakan coba lagi.' });
      }
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Gagal mengevaluasi rekaman bacaan.';
      console.error('Evaluate error:', message);
      res.status(500).json({ error: message });
    }
  });

  // Ensure unknown /api/* routes always return JSON
  app.use('/api', (_req, res) => {
    res.status(404).json({ error: 'Endpoint API tidak ditemukan.' });
  });

  // Ensure Express body-parser or middleware errors on /api return JSON
  app.use(
    (
      err: Error & { status?: number; type?: string },
      req: express.Request,
      res: express.Response,
      next: express.NextFunction
    ) => {
      if (req.path.startsWith('/api')) {
        const status = err.status || (err.type === 'entity.too.large' ? 413 : 400);
        const msg =
          err.type === 'entity.too.large'
            ? 'Ukuran rekaman audio terlalu besar. Silakan rekam lebih singkat.'
            : err.message || 'Permintaan API tidak valid.';
        res.status(status).json({ error: msg });
        return;
      }
      next(err);
    }
  );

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
      const indexFile = path.join(distDir, 'index.html');
      if (fs.existsSync(indexFile)) {
        res.sendFile(indexFile);
      } else {
        res.status(404).send('Build output not found.');
      }
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Hayya Naqra server listening on port ${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
