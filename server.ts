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

async function startServer() {
  const app = express();
  app.use(express.json({ limit: '10mb' }));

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

      const { audioAi } = ensureClients();
      const speedNote =
        level === 1
          ? 'Clear, slow, crisp Arabic Quranic teacher pronouncing each short Fathah syllable distinctly without stretching.'
          : 'Clear, measured, tartil Arabic Quranic teacher pronouncing the letters and tajwid accurately.';

      const interaction = await audioAi.interactions.create({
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
      });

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

  // Evaluate student voice recitation against target Iqra page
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

      const { ai } = ensureClients();

      const prompt = `Anda adalah Guru/Ustadz pengampu metode Iqra' & Qiraati yang ramah, teliti, dan ahli Tajwid serta Makharijul Huruf.
Siswa sedang berlatih:
- Jilid: ${level || 1}, Halaman: ${pageNumber || 1} (${pageTitle || ''})
- Teks Arab Target: ${targetArabic}
- Panduan Latin: ${targetLatin || '-'}

Dengarkan rekaman suara siswa pada lampiran audio ini dengan cermat.
Evaluasi:
1. Apakah bacaan siswa sesuai dengan teks Arab target? (Jujur berdasarkan suara yang benar-benar terdengar; jika audio sunyi/tidak jelas/berbeda jauh, beri skor rendah dan jelaskan).
2. Ketepatan Makharijul Huruf (kejelasan huruf seperti ع vs ا, ح vs هـ, ص vs س, ق vs ك, ث/ذ/ظ).
3. Ketepatan Harakat & Tajwid (pendek 1 ketukan pada Jilid 1, panjang 2 harakat Mad Thabi'i pada Jilid 2, Qalqalah/Sukun/Ghunnah pada Jilid 3, Mad Far'i/Waqaf pada Jilid 4).
Berikan umpan balik dalam Bahasa Indonesia yang santun, jelas, dan memotivasi.`;

      const interaction = await ai.interactions.create({
        model: 'gemini-4-hydrogen',
        system_instruction:
          'Berikan penilaian bacaan Iqra/Al-Quran secara akurat, objektif, dan mendidik dalam Bahasa Indonesia berdasarkan audio yang diunggah.',
        input: [
          {
            type: 'audio',
            mime_type: mimeType,
            data: audioBase64,
          },
          {
            type: 'text',
            text: prompt,
          },
        ],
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
      });

      const raw = interaction.output_text?.trim();
      if (!raw) {
        res.status(502).json({ error: 'Respons koreksi tidak diterima dari AI.' });
        return;
      }

      const parsed = JSON.parse(raw);
      res.json(parsed);
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Gagal mengevaluasi rekaman bacaan.';
      console.error('Evaluate error:', message);
      res.status(500).json({ error: message });
    }
  });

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
