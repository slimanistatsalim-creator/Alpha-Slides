import { GoogleGenAI } from '@google/genai';
import dns from 'node:dns/promises';
import net from 'node:net';
import { Request, Response, Router } from 'express';

const router = Router();
const COURSE_MODEL = 'gemini-4-hydrogen';
const FAST_EXTRACT_MODEL = 'gemini-helium';

function getAiClient(): GoogleGenAI | null {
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

function isPrivateOrLoopbackIp(ip: string): boolean {
  const normalized = ip.toLowerCase().trim();
  if (net.isIPv4(normalized)) {
    const parts = normalized.split('.').map(Number);
    if (parts.length !== 4 || parts.some((n) => !Number.isInteger(n) || n < 0 || n > 255)) {
      return true;
    }
    const [a, b] = parts;
    if (a === 0 || a === 10 || a === 127) return true;
    if (a === 169 && b === 254) return true;
    if (a === 172 && b >= 16 && b <= 31) return true;
    if (a === 192 && b === 168) return true;
    if (a === 100 && b >= 64 && b <= 127) return true;
    if (a >= 224) return true;
    return false;
  }
  if (net.isIPv6(normalized)) {
    if (
      normalized === '::1' ||
      normalized === '::' ||
      normalized.startsWith('fc') ||
      normalized.startsWith('fd') ||
      normalized.startsWith('fe80:') ||
      normalized.startsWith('::ffff:127.') ||
      normalized.startsWith('::ffff:10.') ||
      normalized.startsWith('::ffff:192.168.') ||
      normalized.startsWith('::ffff:169.254.')
    ) {
      return true;
    }
    if (normalized.startsWith('::ffff:')) {
      const mapped = normalized.slice(7);
      if (net.isIPv4(mapped)) return isPrivateOrLoopbackIp(mapped);
    }
    return false;
  }
  return true;
}

async function assertPublicHttpUrl(rawUrl: string): Promise<URL> {
  let parsed: URL;
  try {
    parsed = new URL(rawUrl.trim());
  } catch {
    throw new Error('Invalid URL format.');
  }
  if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') {
    throw new Error('Only HTTP and HTTPS URLs are allowed.');
  }
  const hostname = parsed.hostname.toLowerCase();
  if (
    !hostname ||
    hostname === 'localhost' ||
    hostname.endsWith('.local') ||
    hostname.endsWith('.internal') ||
    hostname === 'metadata.google.internal'
  ) {
    throw new Error('Access to local or internal addresses is not allowed.');
  }
  if (net.isIP(hostname) && isPrivateOrLoopbackIp(hostname)) {
    throw new Error('Access to private IP ranges is not allowed.');
  }
  if (!net.isIP(hostname)) {
    try {
      const records = await dns.lookup(hostname, { all: true });
      if (!records.length || records.some((r) => isPrivateOrLoopbackIp(r.address))) {
        throw new Error('Target host resolves to a restricted network address.');
      }
    } catch (err) {
      if (err instanceof Error && err.message.includes('restricted')) throw err;
      throw new Error('Could not resolve target hostname.');
    }
  }
  return parsed;
}

function extractYouTubeId(rawUrl: string): string | null {
  try {
    const u = new URL(rawUrl.trim());
    const host = u.hostname.toLowerCase();
    if (host.includes('youtu.be')) {
      const id = u.pathname.replace(/^\/+/, '').split('/')[0];
      return /^[a-zA-Z0-9_-]{6,15}$/.test(id) ? id : null;
    }
    if (host.includes('youtube.com') || host.includes('youtube-nocookie.com')) {
      const v = u.searchParams.get('v');
      if (v && /^[a-zA-Z0-9_-]{6,15}$/.test(v)) return v;
      const parts = u.pathname.split('/').filter(Boolean);
      const idx = parts.findIndex((p) => p === 'embed' || p === 'shorts' || p === 'live' || p === 'v');
      if (idx >= 0 && parts[idx + 1] && /^[a-zA-Z0-9_-]{6,15}$/.test(parts[idx + 1])) {
        return parts[idx + 1];
      }
    }
  } catch {
    return null;
  }
  return null;
}

function decodeHtmlEntities(str: string): string {
  return str
    .replace(/&nbsp;/gi, ' ')
    .replace(/&amp;/gi, '&')
    .replace(/&lt;/gi, '<')
    .replace(/&gt;/gi, '>')
    .replace(/&quot;/gi, '"')
    .replace(/&#39;/gi, "'")
    .replace(/&#(\d+);/g, (_m, n) => {
      const code = Number(n);
      return Number.isFinite(code) && code > 0 && code < 0x10ffff ? String.fromCodePoint(code) : '';
    });
}

function stripHtmlToText(html: string): { title: string; description: string; text: string } {
  const titleMatch = html.match(/<title[^>]*>([\s\S]*?)<\/title>/i);
  const ogTitleMatch = html.match(/<meta[^>]+property=["']og:title["'][^>]+content=["']([^"']+)["']/i);
  const descMatch =
    html.match(/<meta[^>]+name=["']description["'][^>]+content=["']([^"']+)["']/i) ||
    html.match(/<meta[^>]+property=["']og:description["'][^>]+content=["']([^"']+)["']/i);

  const cleaned = html
    .replace(/<script[\s\S]*?<\/script>/gi, ' ')
    .replace(/<style[\s\S]*?<\/style>/gi, ' ')
    .replace(/<noscript[\s\S]*?<\/noscript>/gi, ' ')
    .replace(/<svg[\s\S]*?<\/svg>/gi, ' ')
    .replace(/<nav[\s\S]*?<\/nav>/gi, ' ')
    .replace(/<footer[\s\S]*?<\/footer>/gi, ' ')
    .replace(/<(h1|h2|h3|p|li|br|div|section|article)[^>]*>/gi, '\n')
    .replace(/<[^>]+>/g, ' ');

  const text = decodeHtmlEntities(cleaned)
    .split('\n')
    .map((line) => line.replace(/\s+/g, ' ').trim())
    .filter((line) => line.length >= 18)
    .slice(0, 160)
    .join('\n')
    .slice(0, 14000);

  return {
    title: decodeHtmlEntities((ogTitleMatch?.[1] || titleMatch?.[1] || '').trim()).slice(0, 180),
    description: decodeHtmlEntities((descMatch?.[1] || '').trim()).slice(0, 600),
    text,
  };
}

async function readBoundedText(response: globalThis.Response, maxBytes = 1_500_000): Promise<string> {
  if (!response.body) return '';
  const reader = response.body.getReader();
  const chunks: Uint8Array[] = [];
  let total = 0;
  try {
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      if (value) {
        total += value.byteLength;
        if (total > maxBytes) {
          chunks.push(value.subarray(0, Math.max(0, maxBytes - (total - value.byteLength))));
          break;
        }
        chunks.push(value);
      }
    }
  } finally {
    reader.releaseLock();
  }
  const merged = new Uint8Array(chunks.reduce((s, c) => s + c.byteLength, 0));
  let offset = 0;
  for (const c of chunks) {
    merged.set(c, offset);
    offset += c.byteLength;
  }
  return new TextDecoder('utf-8', { fatal: false }).decode(merged);
}

function sendFriendlyAiError(res: Response, err: unknown) {
  const msg = err instanceof Error ? err.message : 'Unexpected server error.';
  const lower = msg.toLowerCase();
  if (lower.includes('403') || lower.includes('permission_denied')) {
    res.status(403).json({ error: 'API key permission denied (403). Verify GEMINI_API_KEY in Settings > Secrets.' });
    return;
  }
  if (lower.includes('api_key_invalid') || lower.includes('api key not valid')) {
    res.status(400).json({ error: 'Invalid GEMINI_API_KEY. Please check Settings > Secrets.' });
    return;
  }
  if (lower.includes('429') || lower.includes('resource_exhausted')) {
    res.status(429).json({ error: 'Rate limit reached (429). Please retry shortly.' });
    return;
  }
  res.status(500).json({ error: msg });
}

// POST /api/courses/extract-url — Safely extract metadata & readable text from websites, YouTube, or Vimeo
router.post('/extract-url', async (req: Request, res: Response) => {
  const rawUrl = typeof req.body?.url === 'string' ? req.body.url.trim() : '';
  if (!rawUrl) {
    res.status(400).json({ error: 'Please provide a valid URL.' });
    return;
  }

  try {
    const safeUrl = await assertPublicHttpUrl(rawUrl);
    const ytId = extractYouTubeId(safeUrl.href);

    if (ytId) {
      const watchUrl = `https://www.youtube.com/watch?v=${ytId}`;
      const oembedUrl = `https://www.youtube.com/oembed?format=json&url=${encodeURIComponent(watchUrl)}`;
      let title = `YouTube Video (${ytId})`;
      let author = '';
      let description = '';

      try {
        const oeRes = await fetch(oembedUrl, {
          signal: AbortSignal.timeout(8000),
          headers: { 'User-Agent': 'AlphaSlidesCourseStudio/1.0' },
        });
        if (oeRes.ok) {
          const oe = (await oeRes.json()) as { title?: string; author_name?: string };
          if (oe.title) title = oe.title.slice(0, 180);
          if (oe.author_name) author = oe.author_name.slice(0, 120);
        }
      } catch {
        // ignore oEmbed failure and proceed
      }

      try {
        const pageRes = await fetch(watchUrl, {
          signal: AbortSignal.timeout(8000),
          headers: { 'User-Agent': 'Mozilla/5.0 (compatible; AlphaSlidesCourseStudio/1.0)' },
        });
        if (pageRes.ok) {
          const html = await readBoundedText(pageRes, 800_000);
          const extracted = stripHtmlToText(html);
          description = extracted.description;
          if (!title || title.startsWith('YouTube Video (')) {
            title = extracted.title || title;
          }
        }
      } catch {
        // fallback to oEmbed only
      }

      const contentParts = [
        `Video Title: ${title}`,
        author ? `Channel / Instructor: ${author}` : '',
        `Source URL: ${watchUrl}`,
        description ? `Summary / Description:\n${description}` : 'Add transcript or notes if you want deeper slide coverage from this video.',
      ].filter(Boolean);

      res.json({
        kind: 'youtube',
        title,
        location: watchUrl,
        embedUrl: `https://www.youtube.com/embed/${ytId}`,
        content: contentParts.join('\n\n'),
      });
      return;
    }

    // Vimeo or direct video URL
    if (/vimeo\.com\/(\d+)/i.test(safeUrl.href)) {
      const m = safeUrl.href.match(/vimeo\.com\/(\d+)/i);
      const vid = m ? m[1] : '';
      let title = `Vimeo Video (${vid})`;
      let description = '';
      try {
        const oeRes = await fetch(`https://vimeo.com/api/oembed.json?url=${encodeURIComponent(safeUrl.href)}`, {
          signal: AbortSignal.timeout(8000),
        });
        if (oeRes.ok) {
          const oe = (await oeRes.json()) as { title?: string; description?: string };
          if (oe.title) title = oe.title.slice(0, 180);
          if (oe.description) description = oe.description.slice(0, 800);
        }
      } catch {
        // ignore
      }
      res.json({
        kind: 'video',
        title,
        location: safeUrl.href,
        embedUrl: vid ? `https://player.vimeo.com/video/${vid}` : safeUrl.href,
        content: `Video Title: ${title}\nSource URL: ${safeUrl.href}\n${description}`,
      });
      return;
    }

    if (/\.(mp4|webm|mov|m3u8)(\?|#|$)/i.test(safeUrl.pathname)) {
      const name = decodeURIComponent(safeUrl.pathname.split('/').pop() || 'External Video');
      res.json({
        kind: 'video',
        title: name,
        location: safeUrl.href,
        embedUrl: safeUrl.href,
        content: `External Video Source: ${name}\nURL: ${safeUrl.href}`,
      });
      return;
    }

    // Standard website / article extraction (re-validating redirects)
    const response = await fetch(safeUrl.href, {
      redirect: 'manual',
      signal: AbortSignal.timeout(10000),
      headers: {
        'User-Agent': 'Mozilla/5.0 (compatible; AlphaSlidesCourseStudio/1.0)',
        Accept: 'text/html,application/xhtml+xml,text/plain;q=0.9',
      },
    });

    if (response.status >= 300 && response.status < 400) {
      const loc = response.headers.get('location');
      if (!loc) throw new Error('Website redirected without a destination.');
      const nextUrl = new URL(loc, safeUrl).href;
      await assertPublicHttpUrl(nextUrl);
      const redirRes = await fetch(nextUrl, {
        redirect: 'error',
        signal: AbortSignal.timeout(10000),
        headers: {
          'User-Agent': 'Mozilla/5.0 (compatible; AlphaSlidesCourseStudio/1.0)',
          Accept: 'text/html,application/xhtml+xml,text/plain;q=0.9',
        },
      });
      if (!redirRes.ok) throw new Error(`Website returned HTTP ${redirRes.status}.`);
      const html = await readBoundedText(redirRes);
      const extracted = stripHtmlToText(html);
      res.json({
        kind: 'website',
        title: extracted.title || safeUrl.hostname,
        location: nextUrl,
        content: [extracted.description, extracted.text].filter(Boolean).join('\n\n') || `Fetched content from ${nextUrl}`,
      });
      return;
    }

    if (!response.ok) {
      throw new Error(`Website returned HTTP ${response.status}.`);
    }

    const contentType = (response.headers.get('content-type') || '').toLowerCase();
    const rawBody = await readBoundedText(response);

    if (contentType.includes('text/plain') || contentType.includes('text/markdown')) {
      res.json({
        kind: 'website',
        title: safeUrl.pathname.split('/').pop() || safeUrl.hostname,
        location: safeUrl.href,
        content: rawBody.slice(0, 14000),
      });
      return;
    }

    const extracted = stripHtmlToText(rawBody);
    res.json({
      kind: 'website',
      title: extracted.title || safeUrl.hostname,
      location: safeUrl.href,
      content: [extracted.description, extracted.text].filter(Boolean).join('\n\n') || `No readable body text extracted from ${safeUrl.href}.`,
    });
  } catch (err) {
    res.status(400).json({ error: err instanceof Error ? err.message : 'Failed to extract URL content.' });
  }
});

// POST /api/courses/extract-file — Multimodal AI extraction for PDF, image, audio, or video files
router.post('/extract-file', async (req: Request, res: Response) => {
  const ai = getAiClient();
  if (!ai) {
    res.status(503).json({
      error: 'AI file extraction requires GEMINI_API_KEY configured in Settings > Secrets.',
    });
    return;
  }

  const fileName = typeof req.body?.fileName === 'string' ? req.body.fileName.trim().slice(0, 180) : 'Uploaded Source';
  const mimeType = typeof req.body?.mimeType === 'string' ? req.body.mimeType.trim().toLowerCase() : '';
  const dataBase64 = typeof req.body?.dataBase64 === 'string' ? req.body.dataBase64.trim() : '';
  const language = typeof req.body?.language === 'string' ? req.body.language : 'ar';

  if (!dataBase64 || !mimeType) {
    res.status(400).json({ error: 'Missing file content or MIME type.' });
    return;
  }
  if (dataBase64.length > 22_000_000) {
    res.status(413).json({ error: 'File is too large for direct multimodal extraction (max ~15 MB).' });
    return;
  }

  let blockType: 'document' | 'image' | 'audio' | 'video' | null = null;
  if (mimeType === 'application/pdf') blockType = 'document';
  else if (mimeType.startsWith('image/')) blockType = 'image';
  else if (mimeType.startsWith('audio/')) blockType = 'audio';
  else if (mimeType.startsWith('video/')) blockType = 'video';

  if (!blockType) {
    res.status(400).json({ error: `Unsupported binary MIME type (${mimeType}). Upload PDF, image, audio, video, Office, or text files.` });
    return;
  }

  const langLabel = language === 'ar' ? 'Arabic' : language === 'fr' ? 'French' : 'English';

  try {
    const interaction = await ai.interactions.create({
      model: FAST_EXTRACT_MODEL,
      input: [
        {
          type: blockType,
          mime_type: mimeType,
          data: dataBase64,
        },
        {
          type: 'text',
          text: `Extract a rich, structured educational summary from this ${blockType} file ("${fileName}") suitable for building a complete school/university course. Include: main topic, key sections/headings, essential facts, definitions, formulas/equations (if any), and practical examples. Write in ${langLabel}.`,
        },
      ],
      store: false,
    });

    const content = (interaction.output_text ?? '').trim();
    if (!content) {
      res.status(422).json({ error: 'No readable educational content was extracted from this file.' });
      return;
    }

    res.json({
      title: fileName,
      kind: blockType === 'video' ? 'video' : blockType === 'audio' ? 'audio' : 'file',
      content: content.slice(0, 14000),
    });
  } catch (err) {
    sendFriendlyAiError(res, err);
  }
});

// POST /api/courses/generate — Generate a complete structured CourseBlueprint via Interactions API
router.post('/generate', async (req: Request, res: Response) => {
  const ai = getAiClient();
  if (!ai) {
    res.status(503).json({
      error: 'AI Course Generator requires GEMINI_API_KEY configured in Settings > Secrets.',
    });
    return;
  }

  const topic = typeof req.body?.topic === 'string' ? req.body.topic.trim() : '';
  const level = typeof req.body?.level === 'string' ? req.body.level : 'university';
  const field = typeof req.body?.field === 'string' ? req.body.field : 'general';
  const language = typeof req.body?.language === 'string' ? req.body.language : 'ar';
  const instructor = typeof req.body?.instructor === 'string' ? req.body.instructor.trim() : '';
  const moduleCount = Math.min(Math.max(Number(req.body?.moduleCount) || 4, 2), 8);
  const lessonsPerModule = Math.min(Math.max(Number(req.body?.lessonsPerModule) || 2, 1), 3);
  const includeEquations = req.body?.includeEquations !== false;
  const includeQuizzes = req.body?.includeQuizzes !== false;
  const includeActivities = req.body?.includeActivities !== false;

  const sourcesInput = Array.isArray(req.body?.sources)
    ? (req.body.sources as { title?: string; kind?: string; location?: string; content?: string; embedUrl?: string }[])
        .slice(0, 12)
    : [];

  if (!topic && sourcesInput.length === 0) {
    res.status(400).json({ error: 'Provide a course topic or attach at least one source.' });
    return;
  }

  const levelInstructions: Record<string, string> = {
    elementary: 'Elementary school (Grades 1–6, ages 6–12): simple, warm, engaging language, everyday analogies, fun hands-on activities, short clear quizzes.',
    middle: 'Middle school (Grades 7–9, ages 12–15): clear structured concepts, guided reasoning, practical exercises, moderate vocabulary.',
    high: 'High school (Grades 10–12, ages 15–18): rigorous exam-ready content, formal definitions, worked problems, formulas where relevant.',
    university: 'University / Postgraduate level: deep academic rigor, theoretical frameworks, formal mathematical/scientific models, case studies, scholarly references.',
  };

  const langInstruction =
    language === 'ar'
      ? 'Write ALL course text (title, subtitle, description, objectives, modules, lessons, bullets, examples, activities, quizzes, grading labels, references, speaker notes) in eloquent, accurate Modern Standard Arabic.'
      : language === 'fr'
        ? 'Write ALL course text in clear, academic French.'
        : 'Write ALL course text in clear, authoritative English.';

  const sourcesDigest = sourcesInput
    .map(
      (s, i) =>
        `Source ${i + 1} [${s.kind || 'source'}] "${s.title || 'Untitled'}" (${s.location || ''}):\n${String(s.content || '').slice(0, 2600)}`
    )
    .join('\n\n---\n\n')
    .slice(0, 18000);

  const courseSchema = {
    type: 'object',
    properties: {
      code: { type: 'string' },
      title: { type: 'string' },
      subtitle: { type: 'string' },
      description: { type: 'string' },
      durationWeeks: { type: 'integer' },
      objectives: { type: 'array', items: { type: 'string' } },
      grading: {
        type: 'array',
        items: {
          type: 'object',
          properties: {
            label: { type: 'string' },
            weight: { type: 'integer' },
          },
          required: ['label', 'weight'],
        },
      },
      references: { type: 'array', items: { type: 'string' } },
      modules: {
        type: 'array',
        items: {
          type: 'object',
          properties: {
            weekLabel: { type: 'string' },
            title: { type: 'string' },
            summary: { type: 'string' },
            objectives: { type: 'array', items: { type: 'string' } },
            keyConcepts: { type: 'array', items: { type: 'string' } },
            activity: { type: 'string' },
            lessons: {
              type: 'array',
              items: {
                type: 'object',
                properties: {
                  title: { type: 'string' },
                  bullets: { type: 'array', items: { type: 'string' } },
                  example: { type: 'string' },
                  equation: { type: 'string' },
                  speakerNotes: { type: 'string' },
                },
                required: ['title', 'bullets', 'speakerNotes'],
              },
            },
            quiz: {
              type: 'array',
              items: {
                type: 'object',
                properties: {
                  question: { type: 'string' },
                  options: { type: 'array', items: { type: 'string' } },
                  correctIndex: { type: 'integer' },
                  explanation: { type: 'string' },
                },
                required: ['question', 'options', 'correctIndex', 'explanation'],
              },
            },
          },
          required: ['weekLabel', 'title', 'summary', 'objectives', 'keyConcepts', 'lessons', 'activity', 'quiz'],
        },
      },
    },
    required: ['code', 'title', 'subtitle', 'description', 'durationWeeks', 'objectives', 'grading', 'references', 'modules'],
  };

  try {
    const promptText = `Design a COMPLETE, cohesive educational course curriculum:
Topic / Goal: "${topic || 'Synthesize comprehensive course from the attached sources'}"
Academic Field: ${field}
Academic Level: ${level} — ${levelInstructions[level] || levelInstructions.university}
Structure: EXACTLY ${moduleCount} modules, with ${lessonsPerModule} rich lessons per module.
Options:
- Include worked examples on lessons.
- ${includeEquations ? 'Include clean LaTeX equations in the "equation" field whenever mathematically or scientifically appropriate.' : 'Leave "equation" empty unless essential.'}
- ${includeActivities ? 'Include engaging, level-appropriate hands-on "activity" on every module.' : 'Keep "activity" brief.'}
- ${includeQuizzes ? 'Include 1–2 multiple-choice quiz questions (4 options each, correctIndex 0..3) with explanations per module.' : 'Return an empty quiz array if omitted.'}
- Ensure grading weights sum to exactly 100.
${instructor ? `Instructor / Department: ${instructor}` : ''}

${sourcesDigest ? `Attached Multi-Source Material (ground the curriculum tightly in these sources):\n\n${sourcesDigest}` : 'Generate authoritative, accurate, up-to-date educational content from scratch.'}`;

    const interaction = await ai.interactions.create({
      model: COURSE_MODEL,
      input: promptText,
      system_instruction: `You are a Principal Curriculum Architect and Master Educator. ${langInstruction} Every lesson bullet must be substantive, accurate, and tailored precisely to the requested age/academic level.`,
      generation_config: {
        thinking_level: moduleCount >= 6 ? 'medium' : 'high',
      },
      response_format: {
        type: 'text',
        mime_type: 'application/json',
        schema: courseSchema,
      },
      store: false,
    });

    const rawJson = (interaction.output_text ?? '').trim();
    if (!rawJson) {
      res.status(502).json({ error: 'AI returned an empty course blueprint. Please retry.' });
      return;
    }

    const parsed = JSON.parse(rawJson) as Record<string, unknown>;
    res.json({ course: parsed });
  } catch (err) {
    sendFriendlyAiError(res, err);
  }
});

export default router;
