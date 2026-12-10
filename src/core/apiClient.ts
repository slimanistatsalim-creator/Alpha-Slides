export async function safeParseJsonResponse<T>(res: Response): Promise<T> {
  const rawText = await res.text();
  const trimmed = rawText.trim();

  if (!trimmed) {
    if (!res.ok) {
      throw new Error(`HTTP ${res.status}: Empty response from server.`);
    }
    return {} as T;
  }

  if (trimmed.startsWith('<')) {
    if (res.status === 502 || res.status === 503 || res.status === 504 || res.status === 408) {
      throw new Error(
        `Request timed out or server restarted temporarily (HTTP ${res.status}). Please click Retry.`
      );
    }
    throw new Error(
      `Server returned an HTML page (HTTP ${res.status}) instead of JSON. Please refresh or click Retry.`
    );
  }

  let parsed: T & { error?: string };
  try {
    parsed = JSON.parse(trimmed) as T & { error?: string };
  } catch {
    throw new Error(
      `Invalid response from server (HTTP ${res.status}). Please retry in a moment.`
    );
  }

  if (!res.ok) {
    throw new Error(parsed.error || `Request failed (HTTP ${res.status}).`);
  }

  return parsed;
}

export async function fetchJson<T>(url: string, init?: RequestInit): Promise<T> {
  const res = await fetch(url, init);
  return safeParseJsonResponse<T>(res);
}
