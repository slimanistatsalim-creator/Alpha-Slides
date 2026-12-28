import { RAW_FIGURES_PART_A } from './famousFiguresDataA';
import { RAW_FIGURES_PART_B } from './famousFiguresDataB';
import { RAW_FIGURES_PART_C } from './famousFiguresDataC';
import { RAW_FIGURES_PART_D } from './famousFiguresDataD';
import { RAW_FIGURES_PART_E } from './famousFiguresDataE';
import { RAW_FIGURES_PART_F } from './famousFiguresDataF';
import { RAW_FIGURES_PART_G } from './famousFiguresDataG';
import { RAW_FIGURES_PART_H } from './famousFiguresDataH';
import { RAW_FIGURES_PART_I } from './famousFiguresDataI';
import { RAW_FIGURES_PART_J } from './famousFiguresDataJ';

export type FigureFieldId =
  | 'science'
  | 'medicine'
  | 'math_cs'
  | 'philosophy'
  | 'literature'
  | 'art_music'
  | 'history_leader'
  | 'inventor_tech'
  | 'space_explore'
  | 'sports';

export type FigureEraId = 'ancient' | 'islamic_golden' | 'modern' | 'contemporary';

export interface FamousFigureEntry {
  id: string;
  nameAr: string;
  nameEn: string;
  aliases: string[];
  field: FigureFieldId;
  era: FigureEraId;
  years: string;
  titleAr: string;
  countryAr: string;
  wikiSlug: string;
  accentColor: string;
  searchBlob: string;
}

export const FIGURE_FIELDS_META: Record<
  FigureFieldId,
  { id: FigureFieldId; labelAr: string; labelEn: string; color: string; badgeChar: string }
> = {
  science: { id: 'science', labelAr: 'العلوم والفيزياء والكيمياء', labelEn: 'Science & Physics', color: '#2563eb', badgeChar: '⚛' },
  medicine: { id: 'medicine', labelAr: 'الطب والأحياء', labelEn: 'Medicine & Biology', color: '#059669', badgeChar: '⚕' },
  math_cs: { id: 'math_cs', labelAr: 'الرياضيات والحوسبة والذكاء', labelEn: 'Math & Computing', color: '#7c3aed', badgeChar: '∑' },
  philosophy: { id: 'philosophy', labelAr: 'الفلسفة والفكر والاقتصاد', labelEn: 'Philosophy & Thought', color: '#d97706', badgeChar: '◈' },
  literature: { id: 'literature', labelAr: 'الأدب والشعر', labelEn: 'Literature & Poetry', color: '#db2777', badgeChar: '✒' },
  art_music: { id: 'art_music', labelAr: 'الفنون والعمارة والموسيقى', labelEn: 'Art, Music & Cinema', color: '#ea580c', badgeChar: '♫' },
  history_leader: { id: 'history_leader', labelAr: 'القادة والتاريخ', labelEn: 'History & Leaders', color: '#b45309', badgeChar: '♛' },
  inventor_tech: { id: 'inventor_tech', labelAr: 'المخترعون والتقنية', labelEn: 'Inventors & Tech', color: '#0891b2', badgeChar: '⚙' },
  space_explore: { id: 'space_explore', labelAr: 'الفضاء والرحالة', labelEn: 'Space & Exploration', color: '#0284c7', badgeChar: '✦' },
  sports: { id: 'sports', labelAr: 'الرياضة والأبطال', labelEn: 'Sports Legends', color: '#16a34a', badgeChar: '★' },
};

export const FIGURE_ERAS_META: Record<
  FigureEraId,
  { id: FigureEraId; labelAr: string; labelEn: string }
> = {
  ancient: { id: 'ancient', labelAr: 'العصور القديمة', labelEn: 'Ancient' },
  islamic_golden: { id: 'islamic_golden', labelAr: 'العصر الذهبي والوسيط', labelEn: 'Golden & Medieval Era' },
  modern: { id: 'modern', labelAr: 'العصر الحديث', labelEn: 'Modern Era' },
  contemporary: { id: 'contemporary', labelAr: 'العصر المعاصر', labelEn: 'Contemporary' },
};

export function normalizeArabicSearch(input: string): string {
  return String(input || '')
    .toLowerCase()
    .replace(/[\u064B-\u065F\u0670]/g, '')
    .replace(/[أإآٱ]/g, 'ا')
    .replace(/ة/g, 'ه')
    .replace(/ى/g, 'ي')
    .replace(/ؤ/g, 'و')
    .replace(/ئ/g, 'ي')
    .replace(/[^\p{L}\p{N}\s]/gu, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function parseRawChunk(raw: string, seenIds: Set<string>, out: FamousFigureEntry[]): void {
  const lines = raw.split('\n');
  for (const line of lines) {
    const trimmed = line.trim();
    if (!trimmed || !trimmed.includes('|')) continue;
    const parts = trimmed.split('|');
    if (parts.length < 10) continue;
    const [idRaw, nameAr, nameEn, aliasesRaw, fieldRaw, eraRaw, years, titleAr, countryAr, wikiSlug] = parts;
    const id = idRaw.trim();
    if (!id || seenIds.has(id)) continue;
    seenIds.add(id);

    const field: FigureFieldId = (fieldRaw.trim() in FIGURE_FIELDS_META
      ? fieldRaw.trim()
      : 'science') as FigureFieldId;
    const era: FigureEraId = (eraRaw.trim() in FIGURE_ERAS_META
      ? eraRaw.trim()
      : 'modern') as FigureEraId;
    const aliases = aliasesRaw
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean);
    const meta = FIGURE_FIELDS_META[field];

    const searchBlob = normalizeArabicSearch(
      [nameAr, nameEn, ...aliases, titleAr, countryAr, meta.labelAr, meta.labelEn].join(' ')
    );

    out.push({
      id,
      nameAr: nameAr.trim(),
      nameEn: nameEn.trim(),
      aliases,
      field,
      era,
      years: years.trim(),
      titleAr: titleAr.trim(),
      countryAr: countryAr.trim(),
      wikiSlug: wikiSlug.trim(),
      accentColor: meta.color,
      searchBlob,
    });
  }
}

function buildCatalog(): FamousFigureEntry[] {
  const out: FamousFigureEntry[] = [];
  const seenIds = new Set<string>();
  const chunks = [
    RAW_FIGURES_PART_A,
    RAW_FIGURES_PART_B,
    RAW_FIGURES_PART_C,
    RAW_FIGURES_PART_D,
    RAW_FIGURES_PART_E,
    RAW_FIGURES_PART_F,
    RAW_FIGURES_PART_G,
    RAW_FIGURES_PART_H,
    RAW_FIGURES_PART_I,
    RAW_FIGURES_PART_J,
  ];
  for (const chunk of chunks) {
    parseRawChunk(chunk, seenIds, out);
  }
  return out;
}

export const FAMOUS_FIGURES_CATALOG: FamousFigureEntry[] = buildCatalog();

const FIGURES_BY_ID = new Map<string, FamousFigureEntry>(
  FAMOUS_FIGURES_CATALOG.map((fig) => [fig.id, fig])
);

export function getFamousFigureById(id: string): FamousFigureEntry | undefined {
  return FIGURES_BY_ID.get(id);
}

export function searchFamousFigures(
  query: string,
  options?: {
    field?: FigureFieldId | 'all';
    era?: FigureEraId | 'all';
    limit?: number;
    offset?: number;
  }
): { items: FamousFigureEntry[]; total: number } {
  const q = normalizeArabicSearch(query);
  const field = options?.field || 'all';
  const era = options?.era || 'all';
  const limit = Math.max(1, options?.limit ?? 60);
  const offset = Math.max(0, options?.offset ?? 0);

  const tokens = q ? q.split(' ').filter((t) => t.length >= 1) : [];

  const filtered = FAMOUS_FIGURES_CATALOG.filter((fig) => {
    if (field !== 'all' && fig.field !== field) return false;
    if (era !== 'all' && fig.era !== era) return false;
    if (!tokens.length) return true;
    return tokens.every((tk) => fig.searchBlob.includes(tk));
  });

  if (q) {
    filtered.sort((a, b) => {
      const aName = normalizeArabicSearch(`${a.nameAr} ${a.nameEn}`);
      const bName = normalizeArabicSearch(`${b.nameAr} ${b.nameEn}`);
      const aExact = aName === q || aName.startsWith(q) ? 1 : 0;
      const bExact = bName === q || bName.startsWith(q) ? 1 : 0;
      if (aExact !== bExact) return bExact - aExact;
      return 0;
    });
  }

  return {
    items: filtered.slice(offset, offset + limit),
    total: filtered.length,
  };
}

// Precompute longest-first searchable names/aliases for text entity mention extraction
interface FigureMatchPattern {
  norm: string;
  figure: FamousFigureEntry;
  weight: number;
}

let cachedMatchPatterns: FigureMatchPattern[] | null = null;

function getMatchPatterns(): FigureMatchPattern[] {
  if (cachedMatchPatterns) return cachedMatchPatterns;
  const patterns: FigureMatchPattern[] = [];

  for (const fig of FAMOUS_FIGURES_CATALOG) {
    const candidates: Array<{ text: string; weight: number }> = [
      { text: fig.nameAr, weight: 10 },
      { text: fig.nameEn, weight: 10 },
    ];
    for (const al of fig.aliases) {
      candidates.push({ text: al, weight: 6 });
    }
    for (const cand of candidates) {
      const norm = normalizeArabicSearch(cand.text);
      const wordCount = norm.split(' ').length;
      // Avoid tiny ambiguous 1-word aliases < 4 chars
      if (!norm) continue;
      if (wordCount === 1 && norm.length < 4) continue;
      if (norm.length < 4) continue;
      patterns.push({ norm, figure: fig, weight: cand.weight + norm.length * 0.25 });
    }
  }

  // Match longer specific full names before shorter surname aliases
  patterns.sort((a, b) => b.norm.length - a.norm.length);
  cachedMatchPatterns = patterns;
  return patterns;
}

export interface FigureMentionHit {
  figure: FamousFigureEntry;
  matchIndex: number;
  matchRatio: number;
}

/**
 * Automatically detects any scientists, historical leaders, scholars, writers, or celebrities mentioned in Arabic/English text,
 * returning exact character offset and 0..1 position ratio so portraits appear right when spoken.
 */
export function findMentionedFiguresWithPositions(text: string, limit = 6): FigureMentionHit[] {
  const normCore = normalizeArabicSearch(text);
  const normText = ` ${normCore} `;
  if (normCore.length < 3) return [];

  const patterns = getMatchPatterns();
  const matched = new Map<string, { figure: FamousFigureEntry; score: number; matchIndex: number }>();

  for (const p of patterns) {
    const needle = ` ${p.norm} `;
    let idx = normText.indexOf(needle);
    // Also check "وال..." / "بال..." / "لل..." / "كال..." / "فال..." / "ال..." Arabic prefixes
    if (idx === -1 && /[\u0600-\u06FF]/.test(p.norm)) {
      const prefixes = [' و', ' ب', ' ل', ' ف', ' ك', ' ال', ' وال', ' بال', ' لل', ' كال', ' فال'];
      for (const pre of prefixes) {
        idx = normText.indexOf(`${pre}${p.norm} `);
        if (idx !== -1) break;
      }
    }
    if (idx !== -1) {
      const existing = matched.get(p.figure.id);
      if (!existing || p.weight > existing.score) {
        matched.set(p.figure.id, { figure: p.figure, score: p.weight, matchIndex: Math.max(0, idx) });
      }
      if (matched.size >= limit * 2) break;
    }
  }

  const denom = Math.max(1, normCore.length);
  return Array.from(matched.values())
    .sort((a, b) => a.matchIndex - b.matchIndex || b.score - a.score)
    .slice(0, limit)
    .map((x) => ({
      figure: x.figure,
      matchIndex: x.matchIndex,
      matchRatio: Math.min(1, Math.max(0, x.matchIndex / denom)),
    }));
}

/**
 * Automatically detects any scientists, historical leaders, scholars, writers, or celebrities mentioned in Arabic/English text.
 */
export function findMentionedFiguresInText(text: string, limit = 6): FamousFigureEntry[] {
  return findMentionedFiguresWithPositions(text, limit).map((h) => h.figure);
}

function escapeXml(str: string): string {
  return String(str || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

const fallbackPortraitCache = new Map<string, string>();

/**
 * Instant, zero-network, 100% CORS-safe museum-grade medallion portrait SVG for any of the 2,035+ figures.
 */
export function getFigureFallbackPortraitDataUrl(figure: FamousFigureEntry): string {
  const cached = fallbackPortraitCache.get(figure.id);
  if (cached) return cached;

  const meta = FIGURE_FIELDS_META[figure.field];
  const color = figure.accentColor || meta.color || '#2563eb';
  const initials = figure.nameEn
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0]?.toUpperCase() || '')
    .join('') || '★';

  const shortTitle = figure.nameAr.slice(0, 22);
  const eraBadge = FIGURE_ERAS_META[figure.era]?.labelAr || '';

  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 180 200" width="180" height="200">
  <defs>
    <linearGradient id="bg-${escapeXml(figure.id)}" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#0f172a"/>
      <stop offset="55%" stop-color="#1e293b"/>
      <stop offset="100%" stop-color="${escapeXml(color)}"/>
    </linearGradient>
    <linearGradient id="rim-${escapeXml(figure.id)}" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#fde68a"/>
      <stop offset="50%" stop-color="#f59e0b"/>
      <stop offset="100%" stop-color="#fbbf24"/>
    </linearGradient>
  </defs>
  <rect x="4" y="4" width="172" height="192" rx="22" fill="url(#bg-${escapeXml(figure.id)})" stroke="url(#rim-${escapeXml(figure.id)})" stroke-width="3"/>
  <circle cx="90" cy="82" r="46" fill="#0b1220" fill-opacity="0.55" stroke="url(#rim-${escapeXml(figure.id)})" stroke-width="2.5"/>
  <circle cx="90" cy="68" r="16" fill="#e2e8f0" fill-opacity="0.92"/>
  <path d="M58 112 C58 92, 122 92, 122 112 L118 122 C100 128, 80 128, 62 122 Z" fill="#cbd5e1" fill-opacity="0.9"/>
  <circle cx="132" cy="44" r="15" fill="${escapeXml(color)}" stroke="#ffffff" stroke-width="2"/>
  <text x="132" y="49" text-anchor="middle" font-size="13" font-family="sans-serif" font-weight="700" fill="#ffffff">${escapeXml(meta.badgeChar)}</text>
  <rect x="14" y="138" width="152" height="46" rx="10" fill="#020617" fill-opacity="0.72" stroke="${escapeXml(color)}" stroke-opacity="0.6"/>
  <text x="90" y="159" text-anchor="middle" font-size="13" font-family="sans-serif" font-weight="800" fill="#f8fafc">${escapeXml(shortTitle)}</text>
  <text x="90" y="176" text-anchor="middle" font-size="9.5" font-family="sans-serif" font-weight="600" fill="#cbd5e1">${escapeXml(initials)} · ${escapeXml(eraBadge)}</text>
</svg>`;

  const url = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
  fallbackPortraitCache.set(figure.id, url);
  return url;
}

const realPortraitCache = new Map<string, string>();
const inFlightPortraits = new Map<string, Promise<string | null>>();

export function getCachedFigurePortraitDataUrl(figureId: string): string | null {
  return realPortraitCache.get(figureId) || null;
}

async function blobToDataUrl(blob: Blob): Promise<string | null> {
  if (typeof FileReader !== 'undefined') {
    return await new Promise<string | null>((resolve) => {
      const reader = new FileReader();
      reader.onloadend = () => resolve(typeof reader.result === 'string' ? reader.result : null);
      reader.onerror = () => resolve(null);
      reader.readAsDataURL(blob);
    });
  }
  return null;
}

/**
 * Resolves a genuine CORS-safe base64 portrait from Wikipedia REST summary API (or backend proxy fallback)
 * so HTML5 <canvas> video export can render historical & celebrity photos without SecurityError taints.
 */
export async function resolveFigureRealPortraitDataUrl(figure: FamousFigureEntry): Promise<string | null> {
  const cached = realPortraitCache.get(figure.id);
  if (cached) return cached;

  const existing = inFlightPortraits.get(figure.id);
  if (existing) return existing;

  const task = (async (): Promise<string | null> => {
    try {
      const slug = figure.wikiSlug || figure.nameEn.replace(/\s+/g, '_');
      const wikiApi = `https://en.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(slug)}`;
      const res = await fetch(wikiApi, { mode: 'cors' });
      let imageUrl = '';
      if (res.ok) {
        const json = await res.json();
        imageUrl = String(json?.thumbnail?.source || json?.originalimage?.source || '');
      }

      if (imageUrl) {
        try {
          const imgRes = await fetch(imageUrl, { mode: 'cors' });
          if (imgRes.ok) {
            const blob = await imgRes.blob();
            const dataUrl = await blobToDataUrl(blob);
            if (dataUrl && dataUrl.startsWith('data:image/')) {
              realPortraitCache.set(figure.id, dataUrl);
              return dataUrl;
            }
          }
        } catch {
          // Fall through to server proxy if image CDN blocks browser CORS
        }

        // Fallback via local server image fetcher proxy (keeps canvas taint-free)
        try {
          const proxyRes = await fetch('/api/courses/fetch-image-url', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ url: imageUrl }),
          });
          if (proxyRes.ok) {
            const proxyJson = await proxyRes.json();
            const dataUrl = String(proxyJson?.dataUrl || '');
            if (dataUrl.startsWith('data:image/')) {
              realPortraitCache.set(figure.id, dataUrl);
              return dataUrl;
            }
          }
        } catch {
          // Graceful fallback to ornate portrait SVG
        }
      }
      return null;
    } catch {
      return null;
    } finally {
      inFlightPortraits.delete(figure.id);
    }
  })();

  inFlightPortraits.set(figure.id, task);
  return task;
}
