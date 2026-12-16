import { GoogleGenAI } from '@google/genai';

interface Env {
  GEMINI_API_KEY?: string;
}

interface PagesContext {
  request: Request;
  env: Env;
}

function jsonResponse(data: unknown, status = 200): Response {
  return new Response(JSON.stringify(data), {
    status,
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
  });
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

export async function onRequestOptions(): Promise<Response> {
  return new Response(null, { status: 204 });
}

export async function onRequestPost(context: PagesContext): Promise<Response> {
  try {
    const apiKey = context.env?.GEMINI_API_KEY;
    if (!apiKey) {
      return jsonResponse(
        {
          error:
            'GEMINI_API_KEY belum diatur di Environment Variables Cloudflare Pages.',
        },
        500
      );
    }

    let body: {
      audioBase64?: string;
      mimeType?: string;
      targetArabic?: string;
      targetLatin?: string;
      level?: number;
      pageNumber?: number;
      pageTitle?: string;
    } = {};

    try {
      body = (await context.request.json()) as typeof body;
    } catch {
      return jsonResponse({ error: 'Format permintaan JSON tidak valid.' }, 400);
    }

    const { audioBase64, mimeType, targetArabic, targetLatin, level, pageNumber, pageTitle } =
      body;

    if (!audioBase64 || !mimeType || !targetArabic) {
      return jsonResponse(
        { error: 'Data rekaman audio dan teks target wajib diisi.' },
        400
      );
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

    const normalizedMime = mimeType.split(';')[0].trim() || 'audio/webm';

    const transcriptionRes = await withRetry(() =>
      withTimeout(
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
      )
    );

    const heardText = transcriptionRes.output_text?.trim() || '';
    if (!heardText) {
      return jsonResponse({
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
    }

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

    const evaluationRes = await withRetry(() =>
      withTimeout(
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
      )
    );

    const raw = evaluationRes.output_text?.trim();
    if (!raw) {
      return jsonResponse({ error: 'Respons koreksi tidak diterima dari AI.' }, 502);
    }

    try {
      const parsed = parseModelJson(raw);
      return jsonResponse(parsed);
    } catch {
      return jsonResponse(
        { error: 'Format hasil koreksi dari AI tidak valid. Silakan coba lagi.' },
        502
      );
    }
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Gagal mengevaluasi rekaman bacaan.';
    return jsonResponse({ error: message }, 500);
  }
}
