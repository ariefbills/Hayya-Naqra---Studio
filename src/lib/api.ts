export async function postJson<T>(
  url: string,
  body: unknown,
  fallbackError: string
): Promise<T> {
  const resp = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  });

  const rawText = await resp.text();
  if (!rawText || !rawText.trim()) {
    throw new Error(
      resp.ok
        ? `${fallbackError} (Respons server kosong.)`
        : `${fallbackError} (Server tidak mengembalikan data, kode HTTP ${resp.status}.)`
    );
  }

  let parsed: (T & { error?: string }) | null = null;
  try {
    parsed = JSON.parse(rawText) as T & { error?: string };
  } catch {
    throw new Error(
      `${fallbackError} (Respons server bukan JSON yang valid, kode HTTP ${resp.status}.)`
    );
  }

  if (!resp.ok) {
    throw new Error(parsed?.error || `${fallbackError} (HTTP ${resp.status})`);
  }

  return parsed;
}
