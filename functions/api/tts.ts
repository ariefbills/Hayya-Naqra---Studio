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

    let body: { arabicText?: string; level?: number } = {};
    try {
      body = (await context.request.json()) as { arabicText?: string; level?: number };
    } catch {
      return jsonResponse({ error: 'Format permintaan JSON tidak valid.' }, 400);
    }

    const { arabicText, level } = body;
    if (!arabicText || typeof arabicText !== 'string' || arabicText.trim().length === 0) {
      return jsonResponse({ error: 'Teks Arab tidak boleh kosong.' }, 400);
    }

    const cleanedArabic = arabicText
      .replace(/←|≠|↔|۝|ۜ|ۛ|ۖ|ۗ|ۚ/g, ' ')
      .replace(/\s+/g, ' ')
      .trim()
      .slice(0, 400);

    if (!cleanedArabic) {
      return jsonResponse({ error: 'Teks Arab tidak valid untuk dilafalkan.' }, 400);
    }

    const audioAi = new GoogleGenAI({
      apiKey,
      apiVersion: 'v1beta',
      httpOptions: { headers: { 'User-Agent': 'aistudio-build' } },
    });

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
            speech_config: [{ voice: 'Charon' }],
          },
          store: false,
        }),
        25000,
        'Permintaan audio pelafalan melebihi batas waktu. Silakan coba lagi.'
      )
    );

    const audioData = interaction.output_audio?.data;
    if (!audioData) {
      return jsonResponse({ error: 'Audio pelafalan tidak tersedia dari server.' }, 502);
    }

    return jsonResponse({
      audioBase64: audioData,
      mimeType: interaction.output_audio?.mime_type || 'audio/wav',
    });
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Gagal membuat audio pelafalan.';
    return jsonResponse({ error: message }, 500);
  }
}
