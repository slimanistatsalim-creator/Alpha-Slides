import express, { Request, Response, Router } from 'express';
import {
  buildSourcesDigest,
  CourseSourcePayload,
  createInteractionWithFallback,
  extractCleanJsonText,
  getAiClient,
  resolveFreeModelChain,
} from './courses.ts';
import {
  getArabicDialectMeta,
  getRhetoricLevelMeta,
  VALID_ARABIC_DIALECT_IDS,
  VALID_RHETORIC_LEVEL_IDS,
  type ArabicDialectId,
  type RhetoricLevelId,
} from '../src/core/arabicDialects.ts';

const router = Router();

const ALLOWED_ART_STYLES = new Set([
  'cinematic_comic',
  'franco_belgian',
  'manga_noir',
  'manhwa_color',
  'vintage_silver_age',
  'noir_detective',
  'spider_verse',
  'ghibli_anime',
  'modern_anime',
  'retro_90s_anime',
  'pixar_3d',
  'classic_90s_2d',
  'arcane_painterly',
  'claymation',
  'felt_wool_stopmotion',
  'tim_burton_gothic',
  'vintage_rubber_hose',
  'cartoon_90s_upa',
  'paper_diorama',
  'low_poly_3d',
  'watercolor_storybook',
  'arabic_miniature',
  'oil_impasto',
  'gouache_editorial',
  'charcoal_pastel',
  'ink_wash_sumie',
  'stickman_director',
  'flat_editorial',
  'cyber_sketch',
]);

const ALLOWED_LAYOUTS = new Set([
  'classic_2x2',
  'cinema_3_rows',
  'hero_top_3',
  'splash_full',
  'dynamic_5',
]);

const ALLOWED_BUBBLE_TYPES = new Set(['speech', 'thought', 'shout', 'whisper', 'narration']);

const ALLOWED_MOODS = new Set([
  'heroic',
  'mysterious',
  'warm',
  'tense',
  'joyful',
  'melancholic',
  'dramatic',
  'scientific',
]);

const ALLOWED_PRODUCTION_FORMATS = new Set([
  'graphic_comic',
  'children_picture_book',
  'illustrated_novel',
  'video_storyboard',
  'manga_webtoon',
  'bedtime_fairy_tale',
  'motion_comic_reel',
  'newspaper_strip',
  'visual_novel',
  'documentary_explainer',
]);

function buildFormatPromptGuide(format: string): string {
  switch (format) {
    case 'children_picture_book':
      return `PRODUCTION FORMAT: CHILDREN'S PICTURE BOOK
- Write warm, joyful, age-appropriate read-aloud storytelling with gentle rhythm and a heartwarming moral lesson.
- Use "caption" as the primary storybook text on each page (20–38 clear, poetic words).
- Keep speech "bubbles" minimal (0 or at most 1 short gentle line) so the illustration breathes.
- Set "sfx" to "" (empty string) on every page — NO loud comic sound effects.
- Favor full-page scenic wonder ("splash_full") showcasing lovable characters, clear emotions, and warm lighting.`;
    case 'illustrated_novel':
      return `PRODUCTION FORMAT: ILLUSTRATED NOVEL / CHAPTER STORY
- Write evocative, literary narrative prose in "caption" (24–42 vivid words per panel/plate) with rich atmosphere and emotional depth.
- Each page acts like a chapter beat with a poetic chapter title in "pageTitle".
- Keep "bubbles" subtle or empty (0–1 brief meaningful quote per plate) and set "sfx" to "" (empty string).
- Treat every "visualPrompt" like an heirloom full-page book illustration capturing the exact pivotal moment of the prose.`;
    case 'video_storyboard':
      return `PRODUCTION FORMAT: CINEMATIC VIDEO STORY / STORYBOARD
- Craft every panel as a sequential film shot ready for voiceover narration and motion video editing.
- Write crisp, natural voiceover narration in "caption" (12–24 words — easy to read as subtitles).
- Populate "cameraAngle" with purposeful cinematography directions (e.g., "Establishing Wide Shot", "Slow Dolly In", "Over-the-Shoulder", "Close-Up Reaction", "Crane Pull Back").
- Set "sfx" to "" (empty string) unless a rare cinematic impact truly helps.`;
    case 'manga_webtoon':
      return `PRODUCTION FORMAT: MANGA / VERTICAL WEBTOON
- Build vertical scroll pacing with strong cliffhanger reveals at the bottom of each page.
- Emphasize expressive facial close-ups, dramatic framing, and crisp punchy dialogue bubbles (1–2 per panel).
- Use occasional dynamic action "sfx" where appropriate and keep narration concise.`;
    case 'bedtime_fairy_tale':
      return `PRODUCTION FORMAT: BEDTIME FAIRY TALE
- Write soothing, lyrical, dreamy storytelling meant to calm and enchant listeners before sleep.
- Focus on moonlight, glowing lanterns, cozy homes, gentle kindness, and a peaceful reassuring ending on the final page.
- Use warm poetic "caption" (18–36 words), minimal bubbles (0–1), and empty "sfx" ("").`;
    case 'motion_comic_reel':
      return `PRODUCTION FORMAT: SHORT-FORM MOTION COMIC / REEL (SHORTS/TIKTOK)
- Start Panel 1 with an irresistible hook that grabs attention immediately.
- Keep every "caption" and bubble ultra-punchy (6–14 words max) for fast animated kinetic typography.
- Build rapid momentum leading to a memorable twist or takeaway on the final page.`;
    case 'newspaper_strip':
      return `PRODUCTION FORMAT: CLASSIC NEWSPAPER COMIC STRIP
- Structure every 3-panel page strictly as: Panel 1 Setup -> Panel 2 Escalation/Misunderstanding -> Panel 3 Witty Punchline!
- Focus on sharp, humorous character banter inside speech bubbles and concise captions.
- Keep visual staging clear and readable like an iconic daily comic strip.`;
    case 'visual_novel':
      return `PRODUCTION FORMAT: VISUAL NOVEL / CHARACTER DRAMA
- Focus strongly on expressive character interactions, emotional subtext, and inner thoughts ("thought" bubbles).
- Make "caption" read cleanly inside a bottom dialogue window (14–28 words) paired with distinct speaker names.
- Set "sfx" to "" (empty string) and emphasize atmospheric backgrounds and consistent character poses.`;
    case 'documentary_explainer':
      return `PRODUCTION FORMAT: ILLUSTRATED DOCUMENTARY / EXPLAINER
- Present clear, accurate, engaging educational/historical storytelling grounded in the attached sources.
- Use authoritative narrator "caption" text (16–30 words) explaining cause-and-effect, discoveries, and real details.
- Set "sfx" to "" (empty string) and vary visualPrompt shots between maps/artifacts/environments and key historical figures.`;
    case 'graphic_comic':
    default:
      return `PRODUCTION FORMAT: CLASSIC GRAPHIC NOVEL / COMIC BOOK
- Balance dynamic action storytelling, crisp speech bubbles (1–2 per panel), vivid narration captions, and sparing dramatic SFX.`;
  }
}

function panelsPerLayout(layout: string): number {
  switch (layout) {
    case 'splash_full':
      return 1;
    case 'cinema_3_rows':
      return 3;
    case 'hero_top_3':
      return 4;
    case 'dynamic_5':
      return 5;
    case 'classic_2x2':
    default:
      return 4;
  }
}

function cleanNarrativeStyleWords(text: string): string {
  if (!text) return '';
  return String(text)
    .replace(
      /\s*[\(\[—–-]?\s*(?:بأسلوب|بنمط|بطراز|بشكل|على طريقة|في أسلوب|في عالم|بجرافيك|بتصميم)\s+(?:ال)?(?:بيكسار|ديزني|جيبلي|أنمي|انمي|مانغا|مانجا|ويب\s*تون|كوميكس|كوميك|كاريكاتير|رسوم\s+(?:ال)?متحركة|صلصال|طين|صوف|لباد|سبايدر\s*فيرس|آركين|تيم\s*برتون|ألوان\s+(?:ال)?مائية|لوحة\s+(?:ال)?زيتية|فحم|باستيل|حبر|غواش|فيكتور|ثلاثي\s+الأبعاد|ثنائي\s+الأبعاد|رواية\s+(?:ال)?مصورة|قصة\s+(?:ال)?مصورة|كلاسيكي\s+(?:ال)?قديم|خط\s+(?:ال)?واضح|3D|2D|CGI)(?:\s+(?:ال)?(?:حديث|كلاسيكي|قديم|متحركة|ثلاثية\s+الأبعاد|ثنائية\s+الأبعاد|ملوّن|ملون|ياباني|أوروبي|سينمائي|وديزني|وبيكسار|عالية\s+الجودة))*\s*[\)\]]?/gi,
      ' '
    )
    .replace(
      /\s*[\(\[—–-]?\s*(?:in\s+(?:the\s+)?|rendered\s+in\s+|drawn\s+in\s+|en\s+style\s+|style\s+)?(?:3D\s+)?(?:Disney\s+)?(?:Pixar|Studio\s+Ghibli|Ghibli|Makoto\s+Shinkai|Anime|Manga|Webtoon|Manhwa|Comic(?:\s+Book)?|Graphic\s+Novel|Cartoon(?:\s+Network)?|Claymation|Stop[- ]Motion|Spider[- ]Verse|Arcane|Fortiche|Tim\s+Burton|Rubber\s+Hose|Watercolor|Oil\s+Painting|Impasto|Gouache|Sumi[- ]?e|Ligne\s+Claire|Halftone|Cel[- ]Shad(?:ed|ing)|Flat\s+Vector|Low[- ]Poly|Paper\s+Diorama|Storybook\s+Illustration)(?:\s+(?:animation|art|illustration|aesthetic|render))?(?:\s+style)?[\)\]]?/gi,
      ' '
    )
    .replace(/\s+([.,!؟?;:،])/g, '$1')
    .replace(/\(\s*\)|\[\s*\]/g, '')
    .replace(/\s{2,}/g, ' ')
    .replace(/^[\s.,،—–-]+|[\s—–-]+$/g, '')
    .trim();
}

function sanitizeJsonCommonQuirks(raw: string): string {
  // Replace smart quotes around keys/values only if they aren't valid JSON strings,
  // escape raw control characters inside double-quoted JSON strings, and strip trailing commas.
  let out = '';
  let inString = false;
  let escaped = false;
  for (let i = 0; i < raw.length; i++) {
    const ch = raw[i];
    if (inString) {
      if (escaped) {
        out += ch;
        escaped = false;
      } else if (ch === '\\') {
        out += ch;
        escaped = true;
      } else if (ch === '"') {
        out += ch;
        inString = false;
      } else if (ch === '\n') {
        out += '\\n';
      } else if (ch === '\r') {
        out += '\\r';
      } else if (ch === '\t') {
        out += '\\t';
      } else {
        const code = ch.charCodeAt(0);
        out += code < 0x20 ? ' ' : ch;
      }
    } else {
      if (ch === '"') {
        inString = true;
      }
      out += ch;
    }
  }
  // Remove trailing commas before closing } or ] outside strings
  let final = '';
  inString = false;
  escaped = false;
  for (let i = 0; i < out.length; i++) {
    const ch = out[i];
    if (inString) {
      final += ch;
      if (escaped) escaped = false;
      else if (ch === '\\') escaped = true;
      else if (ch === '"') inString = false;
      continue;
    }
    if (ch === '"') {
      inString = true;
      final += ch;
      continue;
    }
    if (ch === ',') {
      let j = i + 1;
      while (j < out.length && /\s/.test(out[j])) j++;
      if (out[j] === '}' || out[j] === ']') {
        continue;
      }
    }
    final += ch;
  }
  return final;
}

export function repairTruncatedJson(input: string): string {
  const firstObj = input.indexOf('{');
  const firstArr = input.indexOf('[');
  const start =
    firstArr >= 0 && (firstObj < 0 || firstArr < firstObj) ? firstArr : firstObj;
  if (start < 0) return input;
  let s = input.slice(start).trim();
  const stack: string[] = [];
  let inString = false;
  let escaped = false;
  for (let i = 0; i < s.length; i++) {
    const ch = s[i];
    if (inString) {
      if (escaped) escaped = false;
      else if (ch === '\\') escaped = true;
      else if (ch === '"') inString = false;
      continue;
    }
    if (ch === '"') {
      inString = true;
    } else if (ch === '{') {
      stack.push('}');
    } else if (ch === '[') {
      stack.push(']');
    } else if ((ch === '}' || ch === ']') && stack.length > 0 && stack[stack.length - 1] === ch) {
      stack.pop();
    }
  }
  if (inString) {
    if (escaped && s.endsWith('\\')) s = s.slice(0, -1);
    s += '"';
  }
  // Clean up truncated key/value tails after ',', '{', or '[' before closing containers
  for (let pass = 0; pass < 3; pass++) {
    s = s.replace(/(?:,|(?:\{))\s*"[^"]*"\s*:\s*$/, (m) => (m.startsWith('{') ? '{' : ''));
    s = s.replace(/(?:,|(?:\{)|(?:\[))\s*"[^"]*"\s*$/, (m) => (m.startsWith('{') ? '{' : m.startsWith('[') ? '[' : ''));
    s = s.replace(/,\s*\{\s*$/, '');
    s = s.replace(/[,:]\s*$/, '');
  }
  while (stack.length > 0) {
    s = s.replace(/,\s*$/, '');
    s += stack.pop();
  }
  return sanitizeJsonCommonQuirks(s);
}

function wrapParsedArrayIfNeeded(parsed: unknown): Record<string, unknown> | null {
  if (!parsed || typeof parsed !== 'object') return null;
  if (!Array.isArray(parsed)) return parsed as Record<string, unknown>;
  if (parsed.length === 0) return null;
  const first = parsed[0] as Record<string, unknown> | undefined;
  if (first && typeof first === 'object') {
    if ('panels' in first || 'pageTitle' in first || 'layoutTemplate' in first) {
      return { pages: parsed };
    }
    if ('narration' in first || 'actors' in first || 'headline' in first || 'motionKind' in first) {
      return { scenes: parsed };
    }
  }
  return { items: parsed };
}

export function safeParseJsonObject(raw: string): Record<string, unknown> | null {
  const cleaned = extractCleanJsonText(raw);
  if (!cleaned) return null;

  const tryParse = (txt: string): Record<string, unknown> | null => {
    try {
      return wrapParsedArrayIfNeeded(JSON.parse(txt) as unknown);
    } catch {
      return null;
    }
  };

  const direct = tryParse(cleaned);
  if (direct) return direct;

  const sanitized = sanitizeJsonCommonQuirks(cleaned);
  const afterSanitize = tryParse(sanitized);
  if (afterSanitize) return afterSanitize;

  const firstObj = sanitized.indexOf('{');
  const firstArr = sanitized.indexOf('[');
  const first =
    firstArr >= 0 && (firstObj < 0 || firstArr < firstObj) ? firstArr : firstObj;
  const lastObj = sanitized.lastIndexOf('}');
  const lastArr = sanitized.lastIndexOf(']');
  const last = Math.max(lastObj, lastArr);
  if (first >= 0 && last > first) {
    const sliced = tryParse(sanitized.slice(first, last + 1));
    if (sliced) return sliced;
  }

  // Auto-close truncated JSON objects/arrays so we recover complete scenes/pages
  const repaired = tryParse(repairTruncatedJson(sanitized));
  if (repaired) return repaired;

  // Walk backwards through up to 6 object boundaries '},' to salvage all intact earlier scenes/pages
  if (first >= 0) {
    const partial = sanitized.slice(first);
    let searchFrom = partial.length;
    for (let step = 0; step < 6; step++) {
      const boundary = partial.lastIndexOf('},', searchFrom);
      if (boundary <= 20) break;
      const trimmedBack = partial.slice(0, boundary + 1);
      const recovered = tryParse(repairTruncatedJson(trimmedBack));
      if (recovered) return recovered;
      searchFrom = boundary - 1;
    }
  }
  return null;
}

export function unwrapStoryContainer(
  parsed: Record<string, unknown> | null,
  key: 'pages' | 'scenes',
  depth = 0
): Record<string, unknown> | null {
  if (!parsed || depth > 2) return null;
  const altKeys =
    key === 'pages'
      ? ['pages', 'chapters', 'comicPages', 'storyPages', 'bookPages', 'episodes']
      : ['scenes', 'shots', 'slides', 'storyScenes', 'videoScenes', 'storyboardScenes', 'segments', 'frames', 'steps'];

  for (const k of altKeys) {
    if (Array.isArray(parsed[k]) && (parsed[k] as unknown[]).length > 0) {
      return k === key ? parsed : { ...parsed, [key]: parsed[k] };
    }
  }
  if (key === 'pages' && Array.isArray(parsed.panels) && (parsed.panels as unknown[]).length > 0) {
    return {
      ...parsed,
      pages: [
        {
          pageTitle: String(parsed.title || 'Page 1'),
          layoutTemplate: String(parsed.layoutTemplate || 'classic_2x2'),
          panels: parsed.panels,
        },
      ],
    };
  }
  if (key === 'scenes' && Array.isArray(parsed.pages) && (parsed.pages as unknown[]).length > 0) {
    const convertedScenes = (parsed.pages as Array<Record<string, unknown>>).map((pg, idx) => {
      const panels = Array.isArray(pg.panels) ? (pg.panels as Array<Record<string, unknown>>) : [];
      const narration = panels
        .map((p) => String(p?.caption || '').trim())
        .filter(Boolean)
        .join(' ') || String(pg.pageTitle || `Scene ${idx + 1}`);
      return {
        title: String(pg.pageTitle || `Scene ${idx + 1}`),
        durationSec: 6,
        backgroundId: 'pixar_piazza_2d',
        camera: idx % 2 === 0 ? 'zoom_in' : 'pan_ltr',
        transition: idx === 0 ? 'cut' : 'fade',
        headline: String(pg.pageTitle || `Scene ${idx + 1}`),
        subtitle: narration.slice(0, 140),
        narration,
        motionKind: 'floating_card',
        fx: 'particles',
        actors: [],
      };
    });
    return { ...parsed, scenes: convertedScenes };
  }
  for (const wrapperKey of ['story', 'storyboard', 'comic', 'video', 'data', 'result', 'output', 'response', 'payload']) {
    const inner = parsed[wrapperKey];
    if (inner && typeof inner === 'object' && !Array.isArray(inner)) {
      const resolved = unwrapStoryContainer(inner as Record<string, unknown>, key, depth + 1);
      if (resolved) {
        return {
          ...parsed,
          ...resolved,
        };
      }
    }
  }
  return null;
}

export function parseStoryFromAiProseFallback(
  rawText: string,
  key: 'pages' | 'scenes',
  targetCount: number,
  language: string
): Record<string, unknown> | null {
  const clean = String(rawText || '')
    .replace(/```[\s\S]*?```/g, ' ')
    .replace(/[{}\[\]]/g, ' ')
    .trim();
  if (clean.length < 60 || clean.trimStart().startsWith('"')) return null;
  const blocks = clean
    .split(/\n{2,}|(?=\n?\s*(?:\*\*|#+)?\s*(?:Scene|Page|المشهد|الصفحة|\d+[\).:\-])\s+)/i)
    .map((b) => b.replace(/^\s*(?:\*\*|#+)?\s*(?:Scene|Page|المشهد|الصفحة)?\s*\d*[\).:\-]?\s*/i, '').trim())
    .filter((b) => b.length >= 24);
  if (blocks.length === 0) return null;

  const chosen = blocks.slice(0, Math.max(1, targetCount));
  if (key === 'pages') {
    return {
      title: language === 'ar' ? 'قصة مصورة' : 'Graphic Story',
      logline: chosen[0].slice(0, 140),
      characters: [{ name: language === 'ar' ? 'الراوي' : 'Narrator', role: 'Lead', visualDescription: 'Warm expressive storyteller' }],
      pages: chosen.map((txt, idx) => ({
        pageTitle: `${language === 'ar' ? 'الصفحة' : 'Page'} ${idx + 1}`,
        layoutTemplate: 'cinema_3_rows',
        panels: txt
          .split(/(?<=[.!؟])\s+/)
          .filter(Boolean)
          .slice(0, 3)
          .map((sentence) => ({
            title: `${language === 'ar' ? 'مشهد' : 'Panel'}`,
            caption: sentence.slice(0, 240),
            visualPrompt: sentence.slice(0, 220),
            mood: 'warm',
            bubbles: [],
          })),
      })),
    };
  }

  return {
    title: chosen[0].split(/[.!؟\n]/)[0].slice(0, 64) || (language === 'ar' ? 'قصة متحركة' : 'Animated Story'),
    bgAudioPresetId: 'warm_acoustic',
    primaryBackgroundId: 'pixar_piazza_2d',
    characters: [{ id: 'char_1', name: language === 'ar' ? 'البطل' : 'Hero', prop: 'tie', outfit: 'none', accentColor: '#2563EB' }],
    scenes: chosen.map((txt, idx) => ({
      title: `${language === 'ar' ? 'المشهد' : 'Scene'} ${idx + 1}`,
      durationSec: 6,
      backgroundId: 'pixar_piazza_2d',
      camera: idx === 0 ? 'zoom_in' : 'pan_ltr',
      transition: idx === 0 ? 'cut' : 'fade',
      headline: txt.split(/[.!؟\n]/)[0].slice(0, 64),
      subtitle: txt.slice(0, 140),
      narration: txt.slice(0, 600),
      motionKind: 'floating_card',
      fx: 'particles',
      actors: [{ characterId: 'char_1', name: language === 'ar' ? 'البطل' : 'Hero', action: 'talking_calm', mood: 'warm', prop: 'tie', speaking: true }],
    })),
  };
}

function pickArtStyleCue(style: string): string {
  switch (style) {
    case 'franco_belgian':
      return 'European Ligne Claire comic art, crisp uniform black ink outlines, luminous flat colors, rich architectural detail';
    case 'manga_noir':
      return 'High-contrast Japanese black-and-white manga G-pen ink illustration, halftone screentone shading, dynamic speed lines';
    case 'manhwa_color':
      return 'Polished Korean webtoon manhwa digital illustration, sleek sharp lineart, radiant soft-cell shading';
    case 'vintage_silver_age':
      return 'Classic 1960s comic book panel art, aged cream newsprint texture, Ben-Day halftone dots, bold black ink crosshatching';
    case 'noir_detective':
      return 'Moody graphic novel noir illustration, stark heavy black ink shadows, high-contrast chiaroscuro, selective crimson accent light';
    case 'spider_verse':
      return 'Into the Spider-Verse animation style, comic book aesthetic, halftone dots, chromatic aberration, bold ink lines, vibrant neon colors, 2.5D render';
    case 'ghibli_anime':
      return 'Studio Ghibli style, Hayao Miyazaki aesthetic, hand-drawn 2D animation, soft watercolor backgrounds, lush nature, nostalgic warm atmosphere, whimsical';
    case 'modern_anime':
      return 'modern Japanese anime style, Makoto Shinkai aesthetic, vibrant cel shading, dramatic sky, glowing light particles, crisp lineart, highly detailed background';
    case 'retro_90s_anime':
      return '1990s retro anime aesthetic, vintage cel animation, soft VHS glow, film grain, muted pastel color palette, classic anime eyes, nostalgic lo-fi atmosphere';
    case 'pixar_3d':
      return '3D Disney Pixar animation style, expressive big eyes, soft volumetric lighting, vibrant colors, highly detailed textures, cute proportions, Unreal Engine 5 render';
    case 'classic_90s_2d':
      return '1990s classic 2D Disney animation style, hand-drawn cel animation, fluid linework, painted watercolor backgrounds, nostalgic warm color palette';
    case 'arcane_painterly':
      return 'Arcane League of Legends art style, Fortiche Studio aesthetic, 3D character with hand-painted oil brush textures, dramatic chiaroscuro lighting, gritty atmosphere';
    case 'claymation':
      return 'claymation style, Aardman Animations aesthetic, stop-motion animation, visible clay fingerprints, handmade miniature set, soft studio lighting, depth of field';
    case 'felt_wool_stopmotion':
      return 'needle felted wool animation style, stop-motion puppet, fuzzy felt textures, miniature handmade world, cozy soft lighting, shallow depth of field';
    case 'tim_burton_gothic':
      return 'Tim Burton stop-motion animation style, gothic whimsical aesthetic, elongated thin proportions, large hollow eyes, moody desaturated colors, eerie moonlight';
    case 'vintage_rubber_hose':
      return '1930s vintage rubber hose cartoon style, classic black and white monochrome animation, pie-eyed expressive characters, aged film grain, subtle sepia tint';
    case 'cartoon_90s_upa':
      return '1990s Cartoon Network style, thick bold black outlines, exaggerated dynamic poses, vibrant flat colors, retro UPA animation influence, playful and energetic';
    case 'paper_diorama':
      return 'Layered architectural paper-cutout shadowbox diorama, stacked cardstock planes, crisp soft shadows';
    case 'low_poly_3d':
      return 'Clean stylized low-poly 3D geometric illustration, faceted polygon planes, atmospheric gradient lighting';
    case 'watercolor_storybook':
      return 'Hand-painted watercolor children storybook illustration, cold-press textured cotton paper, luminous translucent washes';
    case 'arabic_miniature':
      return 'Contemporary Arabic illustrated storybook art, subtle geometric elegance, jewel-toned pigments, golden rim lighting';
    case 'oil_impasto':
      return 'Expressive fine-art oil painting illustration, visible impasto brushwork, warm gallery chiaroscuro lighting';
    case 'gouache_editorial':
      return 'Mid-century gouache editorial illustration, velvety opaque matte paint strokes, warm harmonious muted palette';
    case 'charcoal_pastel':
      return 'Fine-art charcoal and soft chalk pastel sketch on toned cream paper, expressive hatched shading, warm spotlight';
    case 'ink_wash_sumie':
      return 'Poetic East Asian sumi-e ink wash painting on rice paper, sweeping calligraphic brush strokes, misty negative space';
    case 'stickman_director':
      return 'Expressive minimalist stickman storyboard illustration, bold black marker ink gestures, crisp visual metaphors';
    case 'flat_editorial':
      return 'modern flat vector illustration style, clean geometric shapes, lineless art, bold harmonious colors, minimalist editorial animation aesthetic, smooth gradients';
    case 'cyber_sketch':
      return 'Technical architectural ink sketchbook illustration, fine hatching lines, cobalt accent washes';
    case 'cinematic_comic':
    default:
      return 'Modern graphic novel cinematic painted comic panel, bold inked contours, dramatic chiaroscuro lighting, rich depth';
  }
}

// POST /api/stories/generate — Create a complete multi-page Graphic Story / Comic Book from scratch, AI sources, or external files/URLs/videos
router.post('/generate', async (req: Request, res: Response) => {
  const ai = getAiClient();
  if (!ai) {
    res.status(503).json({
      error: 'Graphic Story Studio requires GEMINI_API_KEY configured in Settings > Secrets.',
    });
    return;
  }

  const rawTitle = typeof req.body?.title === 'string' ? req.body.title.trim().slice(0, 140) : '';
  const avoidTitlesRaw: string[] = Array.isArray(req.body?.avoidTitles)
    ? req.body.avoidTitles.map((t: unknown) => String(t || '').trim().slice(0, 140)).filter(Boolean).slice(0, 16)
    : [];
  const normTitle = (s: string) => s.trim().toLowerCase().replace(/\s+/g, ' ');
  const starterTitles = new Set([
    'رحلة الضوء: قصة مصورة تفاعلية',
    'journey of light: graphic story',
    'untitled graphic story',
    'graphic story',
  ]);
  const blockedTitles = new Set([
    ...Array.from(starterTitles),
    ...avoidTitlesRaw.map(normTitle),
  ]);
  const strictSourceOnly = req.body?.strictSourceOnly === true;
  // Never pass a default starter title or a previous story's title as a hint
  const title = rawTitle && !blockedTitles.has(normTitle(rawTitle)) ? rawTitle : '';

  const premise = typeof req.body?.premise === 'string' ? req.body.premise.trim().slice(0, 2000) : '';
  const genre = typeof req.body?.genre === 'string' ? req.body.genre.trim().slice(0, 48) : 'adventure';
  const rawStyle = typeof req.body?.artStyle === 'string' ? req.body.artStyle.trim() : 'cinematic_comic';
  const artStyle = ALLOWED_ART_STYLES.has(rawStyle) ? rawStyle : 'cinematic_comic';
  const rawFormat = typeof req.body?.productionFormat === 'string' ? req.body.productionFormat.trim() : 'graphic_comic';
  const productionFormat = ALLOWED_PRODUCTION_FORMATS.has(rawFormat) ? rawFormat : 'graphic_comic';
  const language = ['ar', 'en', 'fr'].includes(String(req.body?.language))
    ? String(req.body.language)
    : 'ar';
  const orientation = req.body?.orientation === 'portrait' ? 'portrait' : 'landscape';
  const pageCount = Math.min(Math.max(Number(req.body?.pageCount) || 3, 1), 6);
  const preferredLayout =
    typeof req.body?.preferredLayout === 'string' && ALLOWED_LAYOUTS.has(req.body.preferredLayout)
      ? req.body.preferredLayout
      : 'mixed';

  const sourcesInput = Array.isArray(req.body?.sources)
    ? (req.body.sources as CourseSourcePayload[])
    : [];

  const { digest: sourcesDigest, usableSources } = buildSourcesDigest(sourcesInput, {
    maxSources: 16,
    maxCharsPerSource: 4500,
    maxTotalChars: 30000,
  });

  if (!title && !premise && usableSources.length === 0) {
    res.status(400).json({
      error:
        language === 'ar'
          ? 'اكتب عنوان القصة أو فكرتها أو أضف مصدراً واحداً على الأقل.'
          : 'Please enter a story title, premise, or attach at least one source.',
    });
    return;
  }

  const autoGenerateCharacters =
    req.body?.autoGenerateCharacters === true || (strictSourceOnly && usableSources.length > 0);
  const rawCharacters = !autoGenerateCharacters && Array.isArray(req.body?.characters)
    ? req.body.characters.slice(0, 6)
    : [];
  // Ignore unedited starter placeholder names unless user explicitly disabled autoGenerateCharacters
  const looksLikeStarterPlaceholder =
    rawCharacters.length === 2 &&
    rawCharacters.every((c: unknown) => {
      const n = String((c as { name?: string })?.name || '').trim().toLowerCase();
      return n === 'ليلى' || n === 'طارق' || n === 'layla' || n === 'tariq';
    });

  const rosterInput =
    !autoGenerateCharacters && (!looksLikeStarterPlaceholder || req.body?.autoGenerateCharacters === false)
      ? rawCharacters
          .map((c: unknown) => {
            const obj = c as { name?: string; role?: string; look?: string };
            return obj?.name
              ? `- ${String(obj.name).trim()} (${String(obj.role || 'character').trim()}): ${String(obj.look || '').trim()}`
              : '';
          })
          .filter(Boolean)
          .join('\n')
      : '';

  const langRule =
    language === 'ar'
      ? 'Write ALL story text (title, logline, pageTitle, caption, bubbles[].speaker, bubbles[].text, sfx, characters[].name, characters[].role) strictly in vivid, expressive Arabic. Write visualPrompt and characters[].visualDescription strictly in English for accurate image synthesis.'
      : language === 'fr'
        ? 'Write ALL story text (title, logline, pageTitle, caption, bubbles[].speaker, bubbles[].text, sfx, characters[].name, characters[].role) strictly in vivid French. Write visualPrompt and characters[].visualDescription strictly in English for accurate image synthesis.'
        : 'Write ALL story text (title, logline, pageTitle, caption, bubbles[].speaker, bubbles[].text, sfx, characters[].name, characters[].role) and visualPrompt in crisp, vivid English.';

  const singlePlateFormats = new Set(['children_picture_book', 'illustrated_novel', 'bedtime_fairy_tale', 'visual_novel']);
  const allowFullSplashMix = singlePlateFormats.has(productionFormat);
  const layoutGuide =
    preferredLayout === 'mixed'
      ? allowFullSplashMix
        ? 'Use "splash_full" (1 rich full-page illustration per page) for storybook/novel flow.'
        : 'Vary page layouts naturally across pages using ONLY multi-panel layouts (e.g., hero_top_3 on page 1, classic_2x2 or dynamic_5 on middle pages, cinema_3_rows on the finale). Do NOT use single-panel "splash_full" unless explicitly requested.'
      : `Use layoutTemplate "${preferredLayout}" for every page (${panelsPerLayout(preferredLayout)} panels per page).`;

  const avoidTitleBlock =
    avoidTitlesRaw.length > 0
      ? `\nUNIQUE TITLE RULE (CRITICAL):\n- Invent a brand-new, captivating, source-specific title for THIS story.\n- NEVER reuse or closely repeat any of these previous/placeholder titles: ${avoidTitlesRaw.map((t) => `"${t}"`).join(', ')}.`
      : `\nUNIQUE TITLE RULE (CRITICAL):\n- Invent a brand-new, captivating, specific title unique to THIS story's subject and sources.`;

  const sourceBlock =
    usableSources.length > 0
      ? `CURRENTLY IMPORTED SOURCES ONLY (STRICT GROUNDING — DO NOT USE PREVIOUS STORIES):\n${sourcesDigest}\n- Reference source IDs like "S1", "S2" in panel "sourceRef".\n- Derive the TITLE, characters, era/world, plot events, facts, captions, and dialogue EXCLUSIVELY from these newly attached sources above.\n- STRICTLY IGNORE any previous story topics, starter examples, or unrelated outside concepts not present in these sources.`
      : `CREATIVE BRIEF (NO EXTERNAL SOURCES — CREATE AN ORIGINAL STORY FROM SCRATCH):\nTitle hint: "${title || 'Invent a unique title'}"\nPremise / Idea: "${premise || title}"\n- Set "sourceRef" to "ORIGINAL".`;

  const castDirection = rosterInput
    ? `REQUIRED CHARACTERS (keep visual look when present, AND introduce supporting characters or varied environments as the plot demands):\n${rosterInput}`
    : `TOPIC-DRIVEN CAST DESIGN (CRITICAL):
- Invent 3 to 5 brand-new, memorable characters 100% tailored to this exact story topic, genre (${genre}), setting/era${usableSources.length > 0 ? ', and ONLY the currently attached sources above' : `, title ("${title || premise}"), and premise`} (NEVER use generic placeholder names like Layla/Tariq!).
- Give each character an authentic name & role fitting the story subject (historical figures, scientists, astronauts, doctors, merchants, kids, detectives, talking creatures, etc. as dictated by the current sources/topic).
- Give each character a distinct age, gender/silhouette, and topic-authentic visualDescription in English (face, hair/headwear, specific clothing/uniform/robe + signature prop).`;

  const prompt = `You are a master comic book writer, graphic novelist, and storyboard director.
Craft a complete, publication-grade graphic story with tight pacing, memorable visual storytelling, crisp dialogue bubbles, and strong panel-to-panel continuity.

Title Hint: "${title || '(invent a brand-new unique title directly from the attached sources)'}"
Genre: ${genre}
Production Format: ${productionFormat}
Art Style Direction: ${artStyle} — ${pickArtStyleCue(artStyle)}
Page Format: ${orientation}
Exact Page Count: ${pageCount} pages
Layout Plan: ${layoutGuide}
${premise ? `User Premise / Creative Direction: "${premise}"` : ''}
${avoidTitleBlock}
${castDirection}

${buildFormatPromptGuide(productionFormat)}

${sourceBlock}

LANGUAGE RULES:
${langRule}

PANEL COUNTS BY LAYOUT (MUST MATCH EXACTLY):
- "splash_full": 1 panel
- "cinema_3_rows": 3 panels
- "classic_2x2": 4 panels
- "hero_top_3": 4 panels
- "dynamic_5": 5 panels

QUALITY & VISUAL CONTINUITY GUIDELINES (CRITICAL):
- Dynamic Cast & Scene Diversity: Do NOT put the same single character alone in every panel! Rotate who appears across panels (Character A, Character B, supporting figures, crowds, two-character interactions, and pure landscape/object shots with characterNames: []). Vary locations, times of day, and camera framings (Wide Establishing Shot, Two-Shot, Over the Shoulder, Close-Up, Low Angle, Bird's-Eye View).
- Character Appearance Stability: Whenever a recurring character DOES appear, describe their traits in characters[].visualDescription in vivid English (distinctive hairstyle, face/glasses, exact jacket/shirt/robe color and prop) so that specific character stays recognizable whenever they reappear, WITHOUT forcing them into scenes where they don't belong.
- In every panel, populate "characterNames" ONLY with the exact names from characters[] who physically appear in that specific panel (or [] for scenery/crowd/object panels).
- Single Art Style Lock: Do NOT mention conflicting rendering mediums (such as photo, 3D, watercolor, manga, oil, sketch) inside panel "visualPrompt" — write 30–48 concrete English words with ZERO text or speech bubbles.
- NO GRAPHIC-STYLE MENTIONS IN STORY TEXT (CRITICAL): NEVER mention the graphic type, art style, or animation medium (e.g., Pixar, Disney, anime, Ghibli, comic, manga, webtoon, graphic novel, cartoon, watercolor, oil painting, claymation, 3D, 2D, "بأسلوب بيكسار", "كوميكس", "أنمي", "رسوم متحركة") inside "title", "logline", "pageTitle", "caption", "bubbles[].text", or "sfx"! Keep the art style ONLY in "visualPrompt". Tell the story purely from inside the story world!
- Exact Story-to-Image Match (CRITICAL): Every panel's "visualPrompt" MUST literally depict the EXACT event, action, and setting described in THAT panel's "caption" and "bubbles" (including the story's era/world/location, specific named props, who is performing the action, facial expressions, lighting, and camera framing). Never write vague generic backdrops like "a person talking in a room" and never repeat another panel's visualPrompt.
- Each panel must have an evocative narration "caption" (10–22 words) OR crisp speech "bubbles" (1–2 concise bubbles per panel, max 16 words each so bubbles never crowd art!).
- Use "sfx" sparingly for dramatic moments (e.g., "WHOOSH!", "طراخ!", "BOOM!", or empty string "").
- Give each page a distinct dramatic beat (hook, discovery, escalation, twist/climax, resolution).

Return ONLY valid JSON matching the exact schema.`;

  const storySchema = {
    type: 'object',
    properties: {
      title: { type: 'string' },
      logline: { type: 'string' },
      genre: { type: 'string' },
      characters: {
        type: 'array',
        items: {
          type: 'object',
          properties: {
            id: { type: 'string' },
            name: { type: 'string' },
            role: { type: 'string' },
            visualDescription: { type: 'string' },
            accentColor: { type: 'string' },
          },
          required: ['name', 'role', 'visualDescription'],
        },
      },
      pages: {
        type: 'array',
        items: {
          type: 'object',
          properties: {
            pageTitle: { type: 'string' },
            layoutTemplate: {
              type: 'string',
              enum: ['classic_2x2', 'cinema_3_rows', 'hero_top_3', 'splash_full', 'dynamic_5'],
            },
            panels: {
              type: 'array',
              items: {
                type: 'object',
                properties: {
                  title: { type: 'string' },
                  caption: { type: 'string' },
                  sfx: { type: 'string' },
                  cameraAngle: { type: 'string' },
                  mood: {
                    type: 'string',
                    enum: ['heroic', 'mysterious', 'warm', 'tense', 'joyful', 'melancholic', 'dramatic', 'scientific'],
                  },
                  visualPrompt: { type: 'string' },
                  sourceRef: { type: 'string' },
                  characterNames: { type: 'array', items: { type: 'string' } },
                  bubbles: {
                    type: 'array',
                    items: {
                      type: 'object',
                      properties: {
                        speaker: { type: 'string' },
                        text: { type: 'string' },
                        type: { type: 'string', enum: ['speech', 'thought', 'shout', 'whisper', 'narration'] },
                        x: { type: 'number' },
                        y: { type: 'number' },
                      },
                      required: ['speaker', 'text', 'type'],
                    },
                  },
                },
                required: ['caption', 'visualPrompt', 'mood', 'bubbles'],
              },
            },
          },
          required: ['pageTitle', 'layoutTemplate', 'panels'],
        },
      },
    },
    required: ['title', 'logline', 'characters', 'pages'],
  };

  try {
    const chain = resolveFreeModelChain(req.body?.model);
    let interaction = await createInteractionWithFallback(
      ai,
      {
        model: chain[0],
        input: prompt,
        system_instruction:
          'You are an award-winning graphic novelist and storyboard architect. Output strictly valid JSON conforming to the provided schema, with vivid concise dialogue and English visualPrompts free of rendered text.',
        generation_config: {
          max_output_tokens: 8192,
        },
        response_format: {
          type: 'text',
          mime_type: 'application/json',
          schema: storySchema,
        },
        store: false,
      },
      {
        modelChain: chain,
        totalBudgetMs: 110_000,
        validateOutput: (text) => Boolean(unwrapStoryContainer(safeParseJsonObject(text), 'pages')),
      }
    );

    let parsed = unwrapStoryContainer(safeParseJsonObject(interaction.output_text || ''), 'pages');

    // Schema-free compact JSON recovery pass if strict schema output came back truncated/incomplete
    if (!parsed || !Array.isArray(parsed.pages) || parsed.pages.length === 0) {
      const compactPrompt = `Return ONLY raw valid JSON (no markdown) with keys "title", "logline", "characters": [{"name","role","visualDescription"}], "pages": [{"pageTitle","layoutTemplate":"classic_2x2","panels":[{"caption","visualPrompt","mood":"warm","bubbles":[]}]}].
Create ${pageCount} pages in ${language === 'ar' ? 'Arabic story text + English visualDescription/visualPrompt' : language === 'fr' ? 'French story text + English visualDescription/visualPrompt' : 'English'}.
Title hint: "${title || 'Original Story'}". Premise: "${premise || title || 'Inspirational story'}".${usableSources.length > 0 ? `\nSources:\n${sourcesDigest.slice(0, 6000)}` : ''}`;
      try {
        const retryRes = await createInteractionWithFallback(
          ai,
          {
            model: chain[0],
            input: compactPrompt,
            system_instruction: 'Return ONLY a complete valid JSON object with title, characters, and pages array. No prose outside JSON.',
            generation_config: { max_output_tokens: 8192 },
            store: false,
          },
          {
            modelChain: resolveFreeModelChain('auto'),
            totalBudgetMs: 42_000,
            validateOutput: (text) => Boolean(unwrapStoryContainer(safeParseJsonObject(text), 'pages')),
          }
        );
        const retryParsed = unwrapStoryContainer(safeParseJsonObject(retryRes.output_text || ''), 'pages');
        if (retryParsed && Array.isArray(retryParsed.pages) && retryParsed.pages.length > 0) {
          parsed = retryParsed;
          interaction = retryRes;
        } else {
          parsed = parseStoryFromAiProseFallback(
            retryRes.output_text || interaction.output_text || '',
            'pages',
            pageCount,
            language
          );
        }
      } catch {
        parsed = parseStoryFromAiProseFallback(interaction.output_text || '', 'pages', pageCount, language);
      }
    }

    if (!parsed || !Array.isArray(parsed.pages) || parsed.pages.length === 0) {
      console.warn(
        `[stories] Incomplete comic story from ${interaction.modelUsed} (len=${(interaction.output_text || '').length})`
      );
      res.status(502).json({ error: 'AI returned an incomplete story structure. Please retry.' });
      return;
    }

    // Normalize panel counts & safe enum values
    const pages = (parsed.pages as Array<Record<string, unknown>>).slice(0, 6).map((pg, pIdx) => {
      const layoutRaw = String(pg.layoutTemplate || 'classic_2x2');
      let layoutTemplate = ALLOWED_LAYOUTS.has(layoutRaw)
        ? layoutRaw
        : preferredLayout !== 'mixed'
          ? preferredLayout
          : 'classic_2x2';
      if (preferredLayout === 'mixed' && !allowFullSplashMix && layoutTemplate === 'splash_full' && (parsed.pages as unknown[]).length >= 2) {
        layoutTemplate = 'cinema_3_rows';
      }
      const targetCount = panelsPerLayout(layoutTemplate);
      const rawPanels = Array.isArray(pg.panels) ? (pg.panels as Array<Record<string, unknown>>) : [];
      const panels = Array.from({ length: targetCount }, (_, i) => {
        const src = rawPanels[i] || rawPanels[rawPanels.length - 1] || {};
        const rawMood = String(src.mood || 'heroic');
        const rawBubbles = Array.isArray(src.bubbles) ? (src.bubbles as Array<Record<string, unknown>>) : [];
        const bubbles = rawBubbles.slice(0, 3).map((b, bIdx) => ({
          id: `b_${pIdx}_${i}_${bIdx}`,
          speaker: String(b.speaker || '').slice(0, 48),
          text: cleanNarrativeStyleWords(String(b.text || '')).slice(0, 200),
          type: ALLOWED_BUBBLE_TYPES.has(String(b.type)) ? String(b.type) : 'speech',
          x:
            typeof b.x === 'number' && Number.isFinite(b.x)
              ? Math.min(82, Math.max(18, b.x))
              : bIdx === 0
                ? language === 'ar'
                  ? 70
                  : 30
                : language === 'ar'
                  ? 30
                  : 70,
          y:
            typeof b.y === 'number' && Number.isFinite(b.y)
              ? Math.min(78, Math.max(18, b.y))
              : bIdx === 0
                ? 22
                : 34,
        })).filter((b) => b.text.trim().length > 0);

        return {
          id: `panel_${pIdx}_${i}`,
          title: cleanNarrativeStyleWords(String(src.title || `${language === 'ar' ? 'مشهد' : 'Panel'} ${i + 1}`)).slice(0, 90),
          caption: cleanNarrativeStyleWords(String(src.caption || '')).slice(0, 280),
          sfx: String(src.sfx || '').slice(0, 24),
          cameraAngle: String(src.cameraAngle || 'Medium Shot').slice(0, 48),
          mood: ALLOWED_MOODS.has(rawMood) ? rawMood : 'heroic',
          visualPrompt: String(src.visualPrompt || title || premise || 'Graphic novel dramatic scene').slice(0, 420),
          sourceRef: String(src.sourceRef || (usableSources.length > 0 ? 'S1' : 'ORIGINAL')).slice(0, 32),
          characterNames: Array.isArray(src.characterNames)
            ? src.characterNames.map((n) => String(n).slice(0, 48)).slice(0, 4)
            : [],
          bubbles,
        };
      });

      return {
        id: `page_${pIdx + 1}`,
        pageTitle: String(pg.pageTitle || `${language === 'ar' ? 'صفحة' : 'Page'} ${pIdx + 1}`).slice(0, 90),
        layoutTemplate,
        panels,
      };
    });

    const defaultColors = ['#0b57d0', '#0f766e', '#b45309', '#be123c', '#4338ca', '#334155'];
    const characters = Array.isArray(parsed.characters)
      ? (parsed.characters as Array<Record<string, unknown>>).slice(0, 6).map((c, idx) => {
          const name = String(c.name || `Character ${idx + 1}`).slice(0, 60);
          const role = String(c.role || 'Supporting').slice(0, 60);
          const rawDesc = String(c.visualDescription || '').trim().slice(0, 280);
          const visualDescription =
            rawDesc.length >= 8
              ? rawDesc
              : `${role || 'Protagonist'} character named ${name}, distinct silhouette, consistent face, dark hair, signature travel jacket and recurring outfit`;
          return {
            id: String(c.id || `char_${idx + 1}`),
            name,
            role,
            visualDescription,
            accentColor:
              typeof c.accentColor === 'string' && /^#[0-9a-fA-F]{6}$/.test(c.accentColor)
                ? c.accentColor
                : defaultColors[idx % defaultColors.length],
          };
        })
      : [];

    const candidateTitle = String(parsed.title || '').trim();
    let finalTitle = candidateTitle;
    if (!finalTitle || blockedTitles.has(normTitle(finalTitle))) {
      const sourceTitleClean =
        usableSources.length > 0
          ? String(usableSources[0].title || '').replace(/\.[a-z0-9]{2,5}$/i, '').trim()
          : '';
      finalTitle =
        sourceTitleClean && !blockedTitles.has(normTitle(sourceTitleClean))
          ? sourceTitleClean
          : title && !blockedTitles.has(normTitle(title))
            ? title
            : language === 'ar'
              ? `قصة مصورة: ${sourceTitleClean || genre}`
              : `Graphic Story: ${sourceTitleClean || genre}`;
      let suffix = 2;
      const base = finalTitle.slice(0, 110);
      while (blockedTitles.has(normTitle(finalTitle)) && suffix < 50) {
        finalTitle = `${base} (${suffix})`;
        suffix += 1;
      }
    }

    res.json({
      title: (cleanNarrativeStyleWords(finalTitle) || finalTitle).slice(0, 140),
      logline: cleanNarrativeStyleWords(String(parsed.logline || premise || '')).slice(0, 360),
      genre: String(parsed.genre || genre).slice(0, 48),
      artStyle,
      productionFormat,
      language,
      orientation,
      characters,
      pages,
      modelUsed: interaction.modelUsed,
      sourcesUsed: usableSources.length,
    });
  } catch (err) {
    const msg = err instanceof Error ? err.message : 'Story generation failed.';
    const status = msg.includes('503') || msg.includes('high demand') ? 503 : msg.includes('429') ? 429 : 500;
    res.status(status).json({ error: msg });
  }
});

// POST /api/stories/rewrite-panel — Rewrite/polish a single comic panel keeping story continuity
router.post('/rewrite-panel', async (req: Request, res: Response) => {
  const ai = getAiClient();
  if (!ai) {
    res.status(503).json({
      error: 'Panel rewriting requires GEMINI_API_KEY configured in Settings > Secrets.',
    });
    return;
  }

  const storyTitle = String(req.body?.storyTitle || '').trim().slice(0, 140);
  const instruction = String(req.body?.instruction || '').trim().slice(0, 600);
  const artStyle = ALLOWED_ART_STYLES.has(String(req.body?.artStyle)) ? String(req.body.artStyle) : 'cinematic_comic';
  const rawFormat = typeof req.body?.productionFormat === 'string' ? req.body.productionFormat.trim() : 'graphic_comic';
  const productionFormat = ALLOWED_PRODUCTION_FORMATS.has(rawFormat) ? rawFormat : 'graphic_comic';
  const language = ['ar', 'en', 'fr'].includes(String(req.body?.language)) ? String(req.body.language) : 'ar';
  const currentPanel = (req.body?.panel || {}) as Record<string, unknown>;

  const langRule =
    language === 'ar'
      ? 'Write title, caption, bubbles[].speaker, bubbles[].text, and sfx in crisp Arabic. Write visualPrompt in English with NO overlaid text.'
      : language === 'fr'
        ? 'Write title, caption, bubbles[].speaker, bubbles[].text, and sfx in crisp French. Write visualPrompt in English with NO overlaid text.'
        : 'Write everything in crisp English, with visualPrompt free of overlaid text.';

  try {
    const chain = resolveFreeModelChain(req.body?.model);
    const interaction = await createInteractionWithFallback(
      ai,
      {
        model: chain[0],
        input: `Rewrite and elevate this single graphic story panel.
Story: "${storyTitle}"
Production Format: ${productionFormat}
Art Style: ${artStyle} (${pickArtStyleCue(artStyle)})
Current Panel Caption: "${String(currentPanel.caption || '')}"
Current Visual Prompt: "${String(currentPanel.visualPrompt || '')}"
User Direction: "${instruction || 'Make the dialogue sharper, emotional stakes clearer, and the visual framing more cinematic.'}"
Make sure visualPrompt is 30–48 concrete English words literally showing the exact action, props, facial emotion, lighting, and era/location of the rewritten caption and dialogue (no text or speech bubbles, no conflicting art medium words).
NEVER mention the graphic type or art style (Pixar, anime, comic, manga, watercolor, 3D, etc.) inside title, caption, or dialogue bubbles!
${langRule}
Return valid JSON only.`,
        response_format: {
          type: 'text',
          mime_type: 'application/json',
          schema: {
            type: 'object',
            properties: {
              title: { type: 'string' },
              caption: { type: 'string' },
              sfx: { type: 'string' },
              cameraAngle: { type: 'string' },
              mood: {
                type: 'string',
                enum: ['heroic', 'mysterious', 'warm', 'tense', 'joyful', 'melancholic', 'dramatic', 'scientific'],
              },
              visualPrompt: { type: 'string' },
              bubbles: {
                type: 'array',
                items: {
                  type: 'object',
                  properties: {
                    speaker: { type: 'string' },
                    text: { type: 'string' },
                    type: { type: 'string', enum: ['speech', 'thought', 'shout', 'whisper', 'narration'] },
                  },
                  required: ['speaker', 'text', 'type'],
                },
              },
            },
            required: ['caption', 'visualPrompt', 'mood', 'bubbles'],
          },
        },
        store: false,
      },
      { modelChain: chain, totalBudgetMs: 65_000 }
    );

    const parsed = safeParseJsonObject(interaction.output_text || '');
    if (!parsed) {
      res.status(502).json({ error: 'Could not parse rewritten panel JSON.' });
      return;
    }

    res.json({
      panel: {
        title: String(parsed.title || currentPanel.title || '').slice(0, 90),
        caption: String(parsed.caption || currentPanel.caption || '').slice(0, 280),
        sfx: String(parsed.sfx || '').slice(0, 24),
        cameraAngle: String(parsed.cameraAngle || currentPanel.cameraAngle || 'Medium Shot').slice(0, 48),
        mood: ALLOWED_MOODS.has(String(parsed.mood)) ? String(parsed.mood) : 'heroic',
        visualPrompt: String(parsed.visualPrompt || currentPanel.visualPrompt || '').slice(0, 420),
        bubbles: Array.isArray(parsed.bubbles)
          ? (parsed.bubbles as Array<Record<string, unknown>>).slice(0, 3).map((b, idx) => ({
              id: `rb_${Date.now()}_${idx}`,
              speaker: String(b.speaker || '').slice(0, 48),
              text: String(b.text || '').slice(0, 200),
              type: ALLOWED_BUBBLE_TYPES.has(String(b.type)) ? String(b.type) : 'speech',
              x: idx === 0 ? (language === 'ar' ? 70 : 30) : language === 'ar' ? 30 : 70,
              y: idx === 0 ? 22 : 34,
            })).filter((b) => b.text.trim().length > 0)
          : [],
      },
      modelUsed: interaction.modelUsed,
    });
  } catch (err) {
    res.status(500).json({ error: err instanceof Error ? err.message : 'Panel rewrite failed.' });
  }
});

// POST /api/stories/generate-characters — Generate a diverse, topic-tailored character cast matched to title, premise, genre, and sources
router.post('/generate-characters', async (req: Request, res: Response) => {
  const ai = getAiClient();
  if (!ai) {
    res.status(503).json({
      error: 'Character generator requires GEMINI_API_KEY configured in Settings > Secrets.',
    });
    return;
  }

  const title = typeof req.body?.title === 'string' ? req.body.title.trim().slice(0, 140) : '';
  const premise = typeof req.body?.premise === 'string' ? req.body.premise.trim().slice(0, 2000) : '';
  const genre = typeof req.body?.genre === 'string' ? req.body.genre.trim().slice(0, 48) : 'adventure';
  const rawStyle = typeof req.body?.artStyle === 'string' ? req.body.artStyle.trim() : 'cinematic_comic';
  const artStyle = ALLOWED_ART_STYLES.has(rawStyle) ? rawStyle : 'cinematic_comic';
  const language = ['ar', 'en', 'fr'].includes(String(req.body?.language)) ? String(req.body.language) : 'ar';
  const count = Math.min(Math.max(Number(req.body?.count) || 4, 2), 5);

  const sourcesInput = Array.isArray(req.body?.sources) ? (req.body.sources as CourseSourcePayload[]) : [];
  const { digest: sourcesDigest, usableSources } = buildSourcesDigest(sourcesInput, {
    maxSources: 8,
    maxCharsPerSource: 2000,
    maxTotalChars: 12000,
  });

  if (!title && !premise && usableSources.length === 0) {
    res.status(400).json({
      error:
        language === 'ar'
          ? 'اكتب عنوان القصة أو فكرتها أو أضف مصدراً أولاً لتوليد الشخصيات المناسبة.'
          : 'Enter a story title, premise, or source first to generate topic-matched characters.',
    });
    return;
  }

  const langRule =
    language === 'ar'
      ? 'Write characters[].name and characters[].role in vivid Arabic fitting the exact topic/era. Write characters[].visualDescription STRICTLY in concise English (16–32 words).'
      : language === 'fr'
        ? 'Write characters[].name and characters[].role in French fitting the exact topic/era. Write characters[].visualDescription STRICTLY in concise English (16–32 words).'
        : 'Write characters[].name, characters[].role, and characters[].visualDescription (16–32 words) in crisp English.';

  try {
    const chain = resolveFreeModelChain(req.body?.model);
    const interaction = await createInteractionWithFallback(
      ai,
      {
        model: chain[0],
        input: `Design EXACTLY ${count} visually distinct, topic-accurate characters for a graphic story.

Story Title: "${title || '(derive from premise/sources)'}"
Premise / Topic: "${premise || title}"
Genre: ${genre}
Art Style Direction: ${artStyle} (${pickArtStyleCue(artStyle)})
${usableSources.length > 0 ? `Attached Sources:\n${sourcesDigest}` : ''}

STRICT CAST DESIGN RULES:
- Match names, professions, ages, historical/scientific period, clothing, and props 100% to the subject matter and sources above.
- Ensure rich diversity across the ${count} characters (different ages, roles—hero, mentor/expert, companion, rival/antagonist—silhouettes, and color accents).
- Make each English visualDescription concrete and paintable (age, face/hair or headscarf/helmet, distinct attire & colors, key prop) WITHOUT conflicting rendering-medium words.
- ${langRule}

Return valid JSON only.`,
        system_instruction:
          'You are a lead comic character designer. Output strictly valid JSON with an array of diverse, story-specific characters whose visual descriptions are concrete English character sheets.',
        response_format: {
          type: 'text',
          mime_type: 'application/json',
          schema: {
            type: 'object',
            properties: {
              characters: {
                type: 'array',
                items: {
                  type: 'object',
                  properties: {
                    name: { type: 'string' },
                    role: { type: 'string' },
                    visualDescription: { type: 'string' },
                    accentColor: { type: 'string' },
                  },
                  required: ['name', 'role', 'visualDescription'],
                },
              },
            },
            required: ['characters'],
          },
        },
        store: false,
      },
      { modelChain: chain, totalBudgetMs: 65_000 }
    );

    const parsed = safeParseJsonObject(interaction.output_text || '');
    const defaultColors = ['#0b57d0', '#0f766e', '#b45309', '#be123c', '#4338ca'];
    const rawList = Array.isArray(parsed?.characters) ? (parsed.characters as Array<Record<string, unknown>>) : [];
    const characters = rawList.slice(0, 5).map((c, idx) => {
      const name = String(c.name || `${language === 'ar' ? 'شخصية' : 'Character'} ${idx + 1}`).slice(0, 60);
      const role = String(c.role || (language === 'ar' ? 'دور رئيسي' : 'Lead')).slice(0, 60);
      const desc = String(c.visualDescription || '').trim().slice(0, 280);
      return {
        id: `char_${Date.now().toString(36)}_${idx + 1}`,
        name,
        role,
        visualDescription:
          desc.length >= 8
            ? desc
            : `${role} named ${name}, distinct silhouette, expressive face, signature story-accurate outfit and prop`,
        accentColor:
          typeof c.accentColor === 'string' && /^#[0-9a-fA-F]{6}$/.test(c.accentColor)
            ? c.accentColor
            : defaultColors[idx % defaultColors.length],
      };
    });

    if (characters.length === 0) {
      res.status(502).json({ error: 'AI returned no characters. Please retry.' });
      return;
    }

    res.json({
      characters,
      modelUsed: interaction.modelUsed,
    });
  } catch (err) {
    const msg = err instanceof Error ? err.message : 'Character generation failed.';
    const status = msg.includes('503') || msg.includes('high demand') ? 503 : msg.includes('429') ? 429 : 500;
    res.status(status).json({ error: msg });
  }
});

// Allowed Stickman Motion Graphics enums for /generate-stickman
const PIXAR_2D_BG_IDS = [
  'pixar_piazza_2d',
  'pixar_meadow_2d',
  'pixar_atelier_2d',
  'pixar_harbor_2d',
  'pixar_city_2d',
  'pixar_midnight_2d',
] as const;

const GHIBLI_2D_BG_IDS = [
  'ghibli_summer_hill',
  'ghibli_lantern_town',
  'ghibli_forest_shrine',
  'ghibli_rain_train',
  'ghibli_coastal_wind',
  'ghibli_starlight_lake',
] as const;

const OPUS_BG_IDS = [
  'opus_parchment',
  'opus_terminal',
  'opus_math_dark',
  'opus_editorial_grid',
  'opus_glass_ui',
  'opus_keynote_warm',
] as const;

const STICKMAN_3D_BG_IDS = [
  'stick3d_neon_arena',
  'stick3d_void_aurora',
  'stick3d_cyber_grid',
  'stick3d_golden_stage',
  'stick3d_crystal_lab',
  'stick3d_sunset_rooftop',
] as const;

const LEGO_BG_IDS = [
  'lego_sunny_city',
  'lego_castle_kingdom',
  'lego_space_station',
  'lego_pirate_cove',
  'lego_workshop_table',
  'lego_night_neon_bricks',
] as const;

const JOURNALIST_BG_IDS = [
  'news_anchor_desk',
  'news_field_outdoor',
  'news_interview_set',
  'news_press_podium',
  'news_breaking_room',
] as const;

const SONNET_STYLE_BG_IDS = [
  'yt_collage_cork',
  'yt_doodle_board',
  'yt_comic_halftone',
  'yt_kinetic_stage',
  'yt_action_3d_grid',
] as const;

const HAIR_STYLE_IDS = new Set([
  'short_neat',
  'curly_puff',
  'bob_cut',
  'long_flowing',
  'twin_braids',
  'spiky_youth',
  'ponytail',
  'bald',
]);

const STICKMAN_BG_IDS = new Set([
  'stick_b1_minimal',
  'stick_b2_handdrawn',
  'stick_b3_retrotv',
  'stick_b4_thriller',
  'stick_b5_presenter',
  'stick_b9_whiteboard',
  'grid_blueprint',
  'spotlight_noir',
  'warm_studio',
  'sky_horizon',
  'neon_stage',
  'solid_dark',
  ...PIXAR_2D_BG_IDS,
  ...GHIBLI_2D_BG_IDS,
  ...OPUS_BG_IDS,
  ...STICKMAN_3D_BG_IDS,
  ...LEGO_BG_IDS,
  ...JOURNALIST_BG_IDS,
  ...SONNET_STYLE_BG_IDS,
]);

const STICKMAN_ACTION_IDS = new Set([
  'idle', 'talking_calm', 'explaining', 'presenting', 'listening', 'nodding', 'pointing',
  'comparing', 'greeting_respect', 'wave',
  'thinking', 'sad_slump', 'crying', 'scared', 'surprised', 'shrugging', 'comforting',
  'pleading', 'determined', 'arms_crossed', 'warning',
  'praying', 'bowing', 'reading', 'typing', 'sitting', 'inspecting',
  'walk', 'run', 'climbing', 'jump', 'kicking', 'victory', 'celebrating',
]);

const STICKMAN_MOOD_IDS = new Set([
  'neutral', 'calm', 'happy', 'proud', 'loving', 'grateful', 'excited',
  'curious', 'focused', 'determined', 'worried', 'sad', 'crying',
  'scared', 'shocked', 'angry', 'urgent', 'suspicious', 'sleepy',
]);

const STICKMAN_PROP_IDS = new Set([
  'none', 'tie', 'hat', 'cap', 'glasses', 'crown', 'cape', 'backpack',
  'laptop', 'phone', 'briefcase', 'megaphone', 'sword', 'wand', 'coffee',
  'lightbulb', 'pointer_stick', 'shield', 'microphone',
]);

const STICKMAN_CAMERA_IDS = new Set([
  'static', 'zoom_in', 'zoom_out', 'pan_ltr', 'pan_rtl',
  'dramatic_push', 'handheld_drift', 'shake_impact',
]);

const STICKMAN_TRANSITION_IDS = new Set([
  'cut', 'fade', 'wipe_ltr', 'wipe_rtl', 'slide_up',
  'zoom_blur', 'iris_circle', 'flash_white',
]);

const STICKMAN_MUSIC_IDS = new Set([
  'epic_orchestral', 'warm_acoustic', 'mystery_noir',
  'playful_adventure', 'scifi_synth', 'calm_lofi',
]);

const STICKMAN_MOTION_KINDS = new Set([
  'kinetic_title', 'speech_bubble', 'stat_counter', 'progress_ring',
  'check_list', 'vs_badge', 'warning_banner', 'shape_burst', 'floating_card',
  'opus_terminal_code', 'opus_architecture_flow', 'opus_chart_bars', 'opus_bento_cards',
  'opus_math_curve', 'opus_timeline_steps', 'opus_comparison_split', 'opus_metric_hero',
  'news_live_bug', 'news_ticker_bar',
  'collage_cutout_card', 'doodle_sketch_note', 'comic_action_burst', 'kinetic_word_slam', 'action_3d_hook_banner',
  'none',
]);

const STICKMAN_OUTFIT_IDS = new Set([
  'none', 'gulf', 'gulf_abaya', 'european_suit', 'european_historic',
  'chinese_hanfu', 'chinese_qipao', 'african_dashiki', 'african_robe',
]);

const STICKMAN_SETTING_IDS = new Set([
  'none', 'city', 'forest', 'desert', 'ocean', 'space',
  'office', 'lab', 'classroom', 'home', 'home_interior', 'home_exterior', 'home_kitchen',
  'mosque_courtyard', 'church_square', 'temple_garden',
  'news_desk_studio', 'field_broadcast', 'interview_set', 'press_podium_hall', 'breaking_newsroom',
  'mountain', 'castle', 'market', 'tech_grid',
]);

const STICKMAN_CINEMATIC_FX_IDS = new Set([
  'none', 'sunbeams', 'rain', 'fireflies', 'stars_twinkle', 'embers',
  'smoke_mist', 'floating_clouds', 'shockwave', 'spotlight_sweep', 'lens_flare', 'matrix_tech',
]);

const STICKMAN_STAGE_OBJ_IDS = new Set([
  'tree', 'pine_tree', 'palm_tree', 'cactus', 'mountain_peak', 'sun', 'moon', 'cloud', 'flower', 'campfire', 'wave_water', 'bird_flock',
  'cat_orange', 'dog_golden', 'cow', 'horse', 'sheep',
  'house', 'villa_modern', 'mud_house', 'mosque', 'church', 'temple', 'ancient_temple', 'pagoda', 'pyramid', 'school_building', 'hospital',
  'building_tower', 'castle_tower', 'lighthouse', 'tent', 'bridge', 'bookshelf', 'desk', 'news_desk', 'press_podium', 'broadcast_camera', 'press_mic_stand', 'window_frame', 'plant_pot', 'signpost', 'lantern',
  'car', 'suv_car', 'sports_car', 'taxi', 'police_car', 'ambulance', 'fire_truck', 'bus', 'train', 'truck', 'satellite_van', 'motorcycle', 'bicycle', 'camel_caravan', 'rickshaw',
  'rocket', 'airplane', 'ship', 'boat_small', 'sailboat', 'hot_air_balloon',
  'trophy', 'treasure_chest', 'clock', 'globe', 'beaker', 'telescope', 'book_open', 'music_notes', 'idea_bulb', 'heart', 'coin_stack', 'gear', 'flag', 'fruit_basket', 'robot_helper',
]);

// POST /api/stories/generate-stickman — Generate a complete AI-directed Stickman Motion Graphics story video from a topic/title OR external sources (YouTube, PDF, pasted text)
router.post('/generate-stickman', async (req: Request, res: Response) => {
  const ai = getAiClient();
  if (!ai) {
    res.status(503).json({
      error: 'AI Stickman Story generation requires GEMINI_API_KEY configured in Settings > Secrets.',
    });
    return;
  }

  const rawTopic = typeof req.body?.topic === 'string' ? req.body.topic.trim().slice(0, 600) : '';
  const rawPremise = typeof req.body?.premise === 'string' ? req.body.premise.trim().slice(0, 2000) : '';
  const language = ['ar', 'en', 'fr'].includes(String(req.body?.language))
    ? String(req.body.language)
    : 'ar';
  const rawSceneCount = Number(req.body?.sceneCount) || 6;
  const targetDurationSec = Math.min(Math.max(Number(req.body?.targetDurationSec) || 60, 20), 240);
  const sceneCount = Math.min(Math.max(rawSceneCount, 3), 12);
  const tone = typeof req.body?.tone === 'string' ? req.body.tone.trim().slice(0, 40) : 'adventure';
  const aspectRatio = ['16:9', '9:16', '1:1'].includes(String(req.body?.aspectRatio))
    ? String(req.body.aspectRatio)
    : '16:9';
  const studioMode = ['stickman', 'stickman_3d', 'pixar_2d', 'ghibli_2d', 'lego_3d', 'opus_motion', 'journalist', 'sonnet_styles'].includes(String(req.body?.studioMode))
    ? (String(req.body.studioMode) as 'stickman' | 'stickman_3d' | 'pixar_2d' | 'ghibli_2d' | 'lego_3d' | 'opus_motion' | 'journalist' | 'sonnet_styles')
    : 'stickman';
  const journalistFormat = ['news_bulletin', 'field_report', 'interview', 'press_conference', 'breaking_news'].includes(String(req.body?.journalistFormat))
    ? String(req.body.journalistFormat)
    : 'news_bulletin';
  const sonnetStyleFormat = ['motion_collage', 'doodle_sketch', 'motion_comics', 'kinetic_typography', 'action_3d_intro'].includes(String(req.body?.sonnetStyleFormat))
    ? String(req.body.sonnetStyleFormat)
    : 'motion_collage';
  const speakerMode = ['single', 'dual', 'multi'].includes(String(req.body?.speakerMode))
    ? (String(req.body.speakerMode) as 'single' | 'dual' | 'multi')
    : 'single';
  const lockStyle = req.body?.lockStyle !== false;
  const preferredBackground =
    typeof req.body?.preferredBackground === 'string' && STICKMAN_BG_IDS.has(req.body.preferredBackground)
      ? req.body.preferredBackground
      : '';
  const preferredOutfit =
    typeof req.body?.preferredOutfit === 'string' && STICKMAN_OUTFIT_IDS.has(req.body.preferredOutfit)
      ? req.body.preferredOutfit
      : '';
  const preferredSetting =
    typeof req.body?.preferredSetting === 'string' && STICKMAN_SETTING_IDS.has(req.body.preferredSetting)
      ? req.body.preferredSetting
      : '';
  const vehicleMode =
    typeof req.body?.vehicleMode === 'string' ? req.body.vehicleMode.trim() : 'auto';
  const rawDialect = typeof req.body?.arabicDialect === 'string' ? req.body.arabicDialect.trim() : 'msa';
  const arabicDialect: ArabicDialectId = VALID_ARABIC_DIALECT_IDS.has(rawDialect as ArabicDialectId)
    ? (rawDialect as ArabicDialectId)
    : 'msa';
  const voiceEmotion = typeof req.body?.voiceEmotion === 'string' ? req.body.voiceEmotion.trim() : 'auto';
  const rawRhetoric = typeof req.body?.rhetoricLevel === 'string' ? req.body.rhetoricLevel.trim() : 'natural_human';
  const rhetoricLevel: RhetoricLevelId = VALID_RHETORIC_LEVEL_IDS.has(rawRhetoric as RhetoricLevelId)
    ? (rawRhetoric as RhetoricLevelId)
    : 'natural_human';
  const dialectMeta = language === 'ar' ? getArabicDialectMeta(arabicDialect) : null;
  const rhetoricMeta = getRhetoricLevelMeta(rhetoricLevel);

  const sourcesInput = Array.isArray(req.body?.sources)
    ? (req.body.sources as CourseSourcePayload[])
    : [];

  const { digest: sourcesDigest, usableSources } = buildSourcesDigest(sourcesInput, {
    maxSources: 12,
    maxCharsPerSource: 5000,
    maxTotalChars: 28000,
  });

  if (!rawTopic && !rawPremise && usableSources.length === 0) {
    res.status(400).json({
      error:
        language === 'ar'
          ? 'اكتب موضوع القصة أو عنوانها، أو أضف مصدراً (يوتيوب، PDF، أو نص ملصوق).'
          : 'Please enter a story topic/title or attach at least one source (YouTube, PDF, or pasted text).',
    });
    return;
  }

  const langLabel =
    language === 'ar' && dialectMeta
      ? `Arabic — ${dialectMeta.labelEn} (${dialectMeta.labelAr})`
      : language === 'fr'
        ? 'French'
        : 'English';
  const wpm = language === 'ar' ? 115 : language === 'fr' ? 132 : 142;
  const targetTotalWords = Math.max(45, Math.round((targetDurationSec / 60) * wpm));
  const avgSceneSec = Math.max(4, Math.min(22, Number((targetDurationSec / sceneCount).toFixed(1))));
  const minWordsPerScene = Math.max(10, Math.floor((targetTotalWords / sceneCount) * 0.85));
  const maxWordsPerScene = Math.max(minWordsPerScene + 6, Math.ceil((targetTotalWords / sceneCount) * 1.15));

  const stickmanSchema = {
    type: 'object',
    properties: {
      title: { type: 'string' },
      bgAudioPresetId: { type: 'string' },
      primaryBackgroundId: { type: 'string' },
      storyArc: {
        type: 'object',
        properties: {
          hook: { type: 'string' },
          conflict: { type: 'string' },
          climax: { type: 'string' },
          resolution: { type: 'string' },
        },
        required: ['hook', 'conflict', 'climax', 'resolution'],
      },
      characters: {
        type: 'array',
        items: {
          type: 'object',
          properties: {
            id: { type: 'string' },
            name: { type: 'string' },
            role: { type: 'string' },
            prop: { type: 'string' },
            outfit: { type: 'string' },
            accentColor: { type: 'string' },
            hairStyle: { type: 'string' },
            hairColor: { type: 'string' },
            skinTone: { type: 'string' },
            eyeColor: { type: 'string' },
            scale: { type: 'number' },
          },
          required: ['id', 'name', 'prop', 'outfit', 'accentColor'],
        },
      },
      scenes: {
        type: 'array',
        items: {
          type: 'object',
          properties: {
            title: { type: 'string' },
            durationSec: { type: 'number' },
            backgroundId: { type: 'string' },
            camera: { type: 'string' },
            transition: { type: 'string' },
            headline: { type: 'string' },
            subtitle: { type: 'string' },
            narration: { type: 'string' },
            speechText: { type: 'string' },
            motionKind: { type: 'string' },
            motionTitle: { type: 'string' },
            motionValue: { type: 'number' },
            motionSuffix: { type: 'string' },
            motionItems: { type: 'array', items: { type: 'string' } },
            keyConcept: { type: 'string' },
            sceneIcons: { type: 'array', items: { type: 'string' } },
            fx: { type: 'string' },
            threePreset: { type: 'string' },
            setting: { type: 'string' },
            cinematicFx: { type: 'string' },
            stageObjects: {
              type: 'array',
              items: {
                type: 'object',
                properties: {
                  kind: { type: 'string' },
                  x: { type: 'number' },
                  y: { type: 'number' },
                  scale: { type: 'number' },
                  anim: { type: 'string' },
                  layerOrder: { type: 'string' },
                },
                required: ['kind'],
              },
            },
            turns: {
              type: 'array',
              items: {
                type: 'object',
                properties: {
                  speakerRole: { type: 'string' },
                  speakerName: { type: 'string' },
                  emotion: { type: 'string' },
                  text: { type: 'string' },
                },
                required: ['speakerRole', 'speakerName', 'text'],
              },
            },
            actors: {
              type: 'array',
              items: {
                type: 'object',
                properties: {
                  characterId: { type: 'string' },
                  name: { type: 'string' },
                  action: { type: 'string' },
                  mood: { type: 'string' },
                  prop: { type: 'string' },
                  outfit: { type: 'string' },
                  speaking: { type: 'boolean' },
                },
                required: ['characterId', 'name', 'action', 'mood', 'prop', 'speaking'],
              },
            },
          },
          required: [
            'title',
            'durationSec',
            'backgroundId',
            'camera',
            'transition',
            'headline',
            'subtitle',
            'narration',
            'motionKind',
            'fx',
            'actors',
          ],
        },
      },
    },
    required: ['title', 'bgAudioPresetId', 'primaryBackgroundId', 'storyArc', 'characters', 'scenes'],
  };

  const sourceBlock = usableSources.length > 0
    ? `\nSTRICT EXTERNAL SOURCES (base the entire story, facts, events, characters, and plot strictly on these sources — do NOT invent unrelated topics):\n${sourcesDigest}\n`
    : '';

  const studioDirective =
    studioMode === 'pixar_2d'
      ? `STUDIO AESTHETIC (AUTHENTIC PIXAR 3D CINEMA): Direct a heartwarming, vibrant volumetric Pixar animated short film with golden sunlit lighting, expressive characters (curly tousled hair like curly_puff/wavy_long/twin_braids, warm subsurface skin tones, colorful hoodies/outfits/hijab), charming neighborhoods/settings, cute companion animals when relevant (cat_orange, dog_golden, horse, sheep, cow), and glossy vehicles. Prefer Pixar backdrops (${PIXAR_2D_BG_IDS.join(', ')}).`
      : studioMode === 'ghibli_2d'
        ? `STUDIO AESTHETIC (HAND-PAINTED 2D ANIME): Direct a poetic Studio Ghibli hand-painted watercolor/gouache 2D animated film full of wonder, emotion, nature, nostalgia, and quiet humanity. Prefer Ghibli backdrops (${GHIBLI_2D_BG_IDS.join(', ')}) and design warm anime characters with natural hairStyle (${Array.from(HAIR_STYLE_IDS).join(', ')}), hairColor, skinTone, and eyeColor.`
        : studioMode === 'opus_motion'
          ? `STUDIO AESTHETIC (CLAUDE OPUS / REMOTION EDITORIAL MOTION VIDEO + 3D DEPTH): Direct a clean, high-craft algorithmic motion-graphics explainer film in the signature Anthropic Claude Opus + Remotion / 3Blue1Brown style with Three.js physics depth and layered shadow cards! Set "actors": [] in EVERY scene (pure editorial canvas — NO stickman actors), setting: "none", stageObjects: [], cinematicFx: "none", vary "threePreset" across scenes (editorial_depth, glass_cards_3d, gravity_bounce, quantum_orbit), set "fx": "particles" for subtle spatial depth, and vary the featured visual across scenes using ONLY Opus motionKind values: opus_architecture_flow (3-4 connected pipeline steps in motionItems), opus_terminal_code (4-6 realistic code/command lines in motionItems + filename in motionTitle), opus_chart_bars (3-4 labeled metrics in motionItems formatted "Label: 85"), opus_bento_cards (4 staggered Bento features in motionItems formatted "Title :: Short point"), opus_math_curve (mathematical/scientific formula in motionTitle), opus_timeline_steps (3-5 roadmap stages in motionItems), opus_comparison_split (2 Before + 2 After items in motionItems), opus_metric_hero (big numeric motionValue + motionSuffix like "x" or "%"). Prefer Opus backdrops (${OPUS_BG_IDS.join(', ')}).`
          : studioMode === 'stickman_3d'
            ? `STUDIO AESTHETIC (STICKMAN 3D GLOSSY FX ARENA): Direct a sleek, high-energy 3D stickman video with glossy metallic capsule figures, glowing sphere heads, volumetric spotlights, aura trails, sparks FX, and dynamic Three.js arena rings! Use "threePreset": "stick3d_arena" or "quantum_orbit", set "fx": "particles" or "speed_lines", and prefer Stickman 3D backdrops (${STICKMAN_3D_BG_IDS.join(', ')}).`
            : studioMode === 'lego_3d'
              ? `STUDIO AESTHETIC (LEGO BRICK WORLD): Direct a joyful, imaginative stop-motion-inspired LEGO brick adventure starring glossy ABS plastic minifigures on embossed stud baseplates with bouncing 3D bricks! Use "threePreset": "lego_brick_world" or "gravity_bounce", set "fx": "particles", and prefer LEGO backdrops (${LEGO_BG_IDS.join(', ')}).`
              : studioMode === 'journalist'
                ? `STUDIO AESTHETIC (TV JOURNALIST & BROADCAST NEWSROOM — FORMAT: ${journalistFormat}): Direct an authentic TV journalism broadcast segment!
  - Formats guide:
    * news_bulletin: Studio anchor at broadcast desk (setting="news_desk_studio", stageObjects=[news_desk, broadcast_camera], prop="tie", emotion="news_anchor").
    * field_report: Outdoor live reporter with handheld mic & SNG van (setting="field_broadcast", stageObjects=[satellite_van, broadcast_camera], prop="microphone", emotion="field_reporter").
    * interview: 1-on-1 journalist interviewing a guest expert (setting="interview_set", 2 actors conversing, prop="microphone"/"glasses", emotion="interview_host").
    * press_conference: VIP / spokesperson at podium answering 2-3 journalists' questions (setting="press_podium_hall", stageObjects=[press_podium, press_mic_stand], emotion="press_conference").
    * breaking_news: Urgent breaking newsroom alert briefing (setting="breaking_newsroom", motionKind="warning_banner", emotion="breaking_urgent").
  - Use broadcast backdrops (${JOURNALIST_BG_IDS.join(', ')}) and broadcast lower-thirds / tickers ("news_live_bug", "news_ticker_bar", "warning_banner").`
                  : studioMode === 'sonnet_styles'
                    ? `STUDIO AESTHETIC (5 FACING-FREE YOUTUBE VIDEO STYLES — SELECTED STYLE: ${sonnetStyleFormat}): Direct a viral, high-retention faceless YouTube video following the selected style format strictly!
  - Style formats guide:
    * motion_collage: Vox-style documentary with archival corkboard/parchment textures, masking tape paper cutouts, maps & true-story pacing (backgroundId="yt_collage_cork", motionKind="collage_cutout_card", threePreset="editorial_depth").
    * doodle_sketch: Hand-drawn whiteboard explainer animation with marker lines & clear conceptual breakdowns for science/finance/learning (backgroundId="yt_doodle_board", motionKind="doodle_sketch_note", threePreset="spring_lattice").
    * motion_comics: Dramatic Ben-Day halftone comic panels with bold outlines, speed_lines & explosive SFX popups for mystery/adventure (backgroundId="yt_comic_halftone", motionKind="comic_action_burst", fx="speed_lines", threePreset="glass_cards_3d").
    * kinetic_typography: Beat-synced bold word-by-word animated typography & high-contrast color blocking for impactful facts & quotes (backgroundId="yt_kinetic_stage", motionKind="kinetic_word_slam", threePreset="editorial_depth").
    * action_3d_intro: Energetic blocky 3D Roblox-style action scene crafted to hook viewers in the first 5 seconds (backgroundId="yt_action_3d_grid", motionKind="action_3d_hook_banner", threePreset="lego_brick_world").
  - Use YouTube Styles backdrops (${SONNET_STYLE_BG_IDS.join(', ')}).`
                    : '';

  const speakerDirective =
    speakerMode === 'multi'
      ? 'MULTI-SPEAKER DIALOGUE MODE (3+ VOICES REQUIRED): Include 3 recurring speakers in characters (Speaker A, Speaker B, Speaker C — e.g., Host/VIP + 2 Journalists or 3 conversing characters). In EVERY scene, populate "turns" with 2-3 alternating spoken lines using speakerRole ("A", "B", "C") and speakerName, AND make "narration" equal the clean concatenated spoken text of those turns.'
      : speakerMode === 'dual'
        ? 'DUAL-SPEAKER DIALOGUE MODE (2 VOICES REQUIRED): Include 2 distinct speaking characters (Speaker A & Speaker B). In EVERY scene, populate "turns" with 2 alternating conversational lines (speakerRole "A" and "B", e.g., journalist question + guest answer, or anchor handoff + outdoor reporter response), AND make "narration" equal the clean concatenated text.'
        : 'SINGLE-VOICE NARRATION MODE: Include 1 primary speaker turn per scene in "turns" (speakerRole: "A") matching "narration".';

  const studioBgList =
    studioMode === 'pixar_2d'
      ? PIXAR_2D_BG_IDS.join(', ')
      : studioMode === 'ghibli_2d'
        ? GHIBLI_2D_BG_IDS.join(', ')
        : studioMode === 'opus_motion'
          ? OPUS_BG_IDS.join(', ')
          : studioMode === 'stickman_3d'
            ? STICKMAN_3D_BG_IDS.join(', ')
            : studioMode === 'lego_3d'
              ? LEGO_BG_IDS.join(', ')
              : studioMode === 'journalist'
                ? JOURNALIST_BG_IDS.join(', ')
                : studioMode === 'sonnet_styles'
                  ? SONNET_STYLE_BG_IDS.join(', ')
                  : Array.from(STICKMAN_BG_IDS).join(', ');

  const prompt = [
    `Write and direct a COMPLETE, emotionally satisfying ${sceneCount}-scene animated story video storyboard in ${langLabel}.`,
    `Target Video Runtime: ~${targetDurationSec} seconds (~${targetTotalWords} total spoken narration words across all scenes).`,
    `Story Tone: ${tone}. Aspect Ratio: ${aspectRatio}.`,
    studioDirective,
    speakerDirective,
    dialectMeta && arabicDialect !== 'msa'
      ? `DIALECT & AUTHENTICITY REQUIREMENT (CRITICAL): ${dialectMeta.writerDirective}`
      : dialectMeta
        ? `ARABIC ELOQUENCE & PRONUNCIATION: ${dialectMeta.writerDirective}`
        : '',
    `RHETORIC & HUMAN VOICEOVER CRAFT: ${rhetoricMeta.writerDirective}`,
    rawTopic ? `Topic / Title Request: ${rawTopic}` : 'Create an original, compelling title strictly inspired by the attached sources.',
    rawPremise ? `Extra Direction / Plot Notes: ${rawPremise}` : '',
    sourceBlock,
    preferredBackground
      ? `LOCKED VISUAL STYLE: Use backgroundId "${preferredBackground}" for EVERY scene without exception.`
      : lockStyle
        ? 'LOCKED VISUAL STYLE: Pick ONE single primaryBackgroundId that best fits the tone and use that EXACT same backgroundId for EVERY scene from start to finish!'
        : '',
    '',
    'CRITICAL RULES:',
    '1. Do NOT mention art styles, animation techniques, "stickman", "Pixar", "Ghibli", "cartoon", "anime", "whiteboard", or rendering terms inside title, headline, subtitle, speechText, or narration! Tell the actual story naturally.',
    '2. COMPLETE STORY ARC (REQUIRED): Plan storyArc FIRST (hook -> conflict -> climax -> resolution). The story MUST be 100% complete with a clear beginning, developing conflict, turning point/climax, and satisfying ending/takeaway. NEVER end abruptly or leave the story unfinished!',
    '3. CHARACTER CONSISTENCY LOCK: Define 2-3 canonical recurring characters with unique id ("char_1", "char_2", "char_3"), exact name, role, fixed signature prop (tie, hat, cap, glasses, crown, cape, backpack), fixed hex accentColor, hairStyle, hex hairColor, hex skinTone, hex eyeColor, and relative scale (0.95-1.15). In EVERY scene, each actor MUST set characterId matching the exact canonical character from the cast list so their identity, color, and signature outfit stay identical throughout the entire film!',
    `4. VISUAL STYLE LOCK: ${lockStyle ? 'Use the EXACT same backgroundId across ALL scenes so the film looks directed by one studio with one unified visual identity from frame 1 to the final frame.' : 'Use harmonious backgrounds matching the story tone.'}`,
    `5. EXACT DURATION & PACING: Return EXACTLY ${sceneCount} sequential scenes. Write ${minWordsPerScene}-${maxWordsPerScene} natural spoken words in each scene's "narration" field (target total ~${targetTotalWords} words) so the voiceover naturally fills ~${targetDurationSec} seconds! Set durationSec around ${avgSceneSec}s matching the spoken length.`,
    '6. Keep "subtitle" a crisp 1-sentence summary of the scene beat (8-16 words). Write "narration" strictly for the HUMAN EAR (vibrant, lively, emotionally resonant spoken voiceover — NOT dry essay text): vary short punchy sentences with longer lyrical ones, use natural commas (،), rhetorical questions (؟), and breathing ellipses (...) before reveals. NEVER sound robotic, sleepy, or like a translated summary. For Arabic MSA/Classical, add FULL ACCURATE GRAMMATICAL I\'RAB (تشكيل إعرابي كامل ودقيق لأواخر الكلمات: رفع الفاعل والمبتدأ والخبر، نصب المفعول واسم إنّ، جرّ المجرور والمضاف إليه، التنوين والشدّات، والسكون عند الوقف) to guarantee spotless Arabic grammar and crisp pronunciation; for Algerian/regional dialects, stay 100% pure authentic spoken dialect with light tashkeel only where needed to prevent misreading.',
    '7. Use ONLY these exact enum values:',
    `   - backgroundId / primaryBackgroundId: ${studioBgList}`,
    `   - bgAudioPresetId: ${Array.from(STICKMAN_MUSIC_IDS).join(', ')}`,
    `   - camera: ${Array.from(STICKMAN_CAMERA_IDS).join(', ')}`,
    `   - transition: ${Array.from(STICKMAN_TRANSITION_IDS).join(', ')}`,
    `   - action: ${Array.from(STICKMAN_ACTION_IDS).join(', ')}`,
    `   - mood: ${Array.from(STICKMAN_MOOD_IDS).join(', ')}`,
    `   - prop: ${Array.from(STICKMAN_PROP_IDS).join(', ')}`,
    `   - motionKind (pick an active graphic for EVERY scene — use floating_card, stat_counter, progress_ring, check_list, vs_badge, kinetic_title for Pixar/Ghibli/Stickman; and opus_* for Opus studio): ${Array.from(STICKMAN_MOTION_KINDS).join(', ')}`,
    '   - fx (choose particles or speed_lines for kinetic motion energy in scenes!): particles, speed_lines, none',
    '   - threePreset (3D Three.js physics backdrop rig per scene): editorial_depth, glass_cards_3d, gravity_bounce, spring_lattice, quantum_orbit, stick3d_arena, lego_brick_world',
    `   - outfit (match the culture/setting of the story automatically! Use gulf/gulf_abaya for Arab/Gulf stories, european_suit/european_historic for European/formal/historic, chinese_hanfu/chinese_qipao for Chinese/East Asian, african_dashiki/african_robe for African, or none when neutral): ${Array.from(STICKMAN_OUTFIT_IDS).join(', ')}`,
    preferredOutfit ? `   - OUTFIT OVERRIDE: Use outfit "${preferredOutfit}" for the main character(s) consistently.` : '',
    `   - setting (match the scene's EXACT physical place — choose home_interior for inside the house, home_exterior for outside the house/yard, mosque_courtyard/church_square/temple_garden for worship landmarks!): ${Array.from(STICKMAN_SETTING_IDS).join(', ')}`,
    preferredSetting ? `   - SETTING PREFERENCE: Favor setting "${preferredSetting}" where natural for the story.` : '',
    `   - cinematicFx (rich atmospheric mood for each scene!): ${Array.from(STICKMAN_CINEMATIC_FX_IDS).join(', ')}`,
    `   - stageObjects[].kind (pick 2-4 concrete story props including buildings like mosque/church/temple/pagoda/villa_modern/mud_house/school_building/hospital and vehicles like car/suv_car/sports_car/taxi/police_car/ambulance/bus/train/truck/motorcycle/camel_caravan/ship/boat_small/airplane when fitting; placed cleanly on left/right edges x=0.08..0.22 or x=0.78..0.92, NEVER blocking the center actor or bottom subtitle!): ${Array.from(STICKMAN_STAGE_OBJ_IDS).join(', ')}`,
    vehicleMode === 'none'
      ? '   - VEHICLES: Do NOT include cars or vehicles in stageObjects.'
      : vehicleMode !== 'auto' && STICKMAN_STAGE_OBJ_IDS.has(vehicleMode)
        ? `   - VEHICLES OVERRIDE: Include "${vehicleMode}" naturally in outdoor/travel scenes.`
        : '   - VEHICLES: Automatically add appropriate vehicles (with anim="drive" or "bob") in outdoor/travel scenes when relevant.',
    '   - stageObjects[].anim: none, sway, float, pulse, bob, spin, drive',
    '   - stageObjects[].layerOrder: back, front',
    '8. AUTHENTIC EMOTIONS & BODY LANGUAGE (CRITICAL — NO RANDOM DANCING OR FORCED SMILES!):',
    '   - Match EVERY actor\'s "mood" and "action" STRICTLY to the exact emotional truth of THAT scene\'s narration! NEVER use "celebrating", "jump", "kicking", or cheerful "wave" in normal, calm, sad, dramatic, or serious dialogue scenes.',
    '   - Examples: grief/loss -> mood="sad" action="sad_slump"; weeping -> mood="crying" action="crying"; prayer/mosque/church/temple -> mood="grateful" action="praying"; fear/danger -> mood="scared" action="scared"; reading/studying -> mood="focused" action="reading"; mystery/clues -> mood="curious" action="inspecting"; calm conversation -> mood="calm" or "neutral" with speaker action="talking_calm" and listener action="listening" or "nodding"; comforting a friend -> mood="loving" action="comforting"; greeting respectfully -> mood="calm" action="greeting_respect"; resolve/courage -> mood="determined" action="determined"; skepticism/anger -> mood="suspicious" or "angry" action="arms_crossed".',
    '   - Provide 1 or 2 actors per scene (max 2). Give the listener a complementary calm reaction (listening, nodding, comforting, thinking, arms_crossed) instead of mirroring the speaker.',
    '9. For EVERY scene, make the setting, cinematicFx, and stageObjects vividly illustrate that EXACT moment of the story (e.g. ocean voyage -> setting="ocean", objects=[ship, lighthouse, bird_flock]; mosque scene -> setting="mosque_courtyard", objects=[mosque, palm_tree, lantern]; church scene -> setting="church_square", objects=[church, tree]; temple scene -> setting="temple_garden", objects=[temple, lantern]; inside house -> setting="home_interior"; outside house -> setting="home_exterior", objects=[villa_modern, tree, car]).',
    '10. SMART SCENARIO PROGRESSION, CAUSAL INTELLIGENCE & ELOQUENT ARABIC CRAFT (CRITICAL):',
    '   - Every scene must cause or reveal the next ("لذلك / لكن / عندها" — NEVER disconnected random slides).',
    '   - Evolve visual variety dynamically: NEVER repeat the exact same "camera" OR the exact same "motionKind" across two consecutive scenes; evolve character position, emotion, and staging organically with each revelation.',
    '   - Open Scene 1 with an irresistible concrete hook (a paradox, surprising number, vivid scene image, or provocative rhetorical question). Build tension steadily toward the climax and close the final scene with a memorable aphorism or clear actionable takeaway.',
    '   - ELOQUENT VOICEOVER RHYTHM: Write narration with musical human cadence — alternate crisp short punchlines with resonant imagery, use balanced contrast (طباق), rhetorical questions (؟), strategic silence ellipses (...) right before turning points, and distinct speaking styles for each character in dialogue mode.',
    '11. GRAPHIC-TO-SPEECH & ICON SYNCHRONIZATION LOCK (CRITICAL):',
    '   - Populate "headline" (sharp 3-5 word punchline, distinct from subtitle), "keyConcept" (2-4 EXACT words quoted from that scene\'s narration representing its visual centerpiece), and "sceneIcons" (2-4 concrete objects, famous people, countries, body organs, places, tools, foods, vehicles, or domain symbols EXPLICITLY named verbatim in that scene\'s narration so icons fire on the exact spoken word!).',
    '   - STRICT MATCH RULE: Every motion graphic MUST directly visualize what is spoken in THAT scene\'s narration:',
    '     * If narration mentions a specific number/percentage/year/multiplier -> use motionKind="stat_counter" or "progress_ring" (or "opus_metric_hero" in Opus) with EXACT motionValue & motionSuffix matching the spoken sentence.',
    '     * If narration contrasts two things (before vs after, risk vs reward, old vs new, بينما / مقابل / في المقابل) -> use "vs_badge" (or "opus_comparison_split") quoting those exact two spoken sides in motionItems.',
    '     * If narration enumerates steps, causes, or pillars -> use "check_list" (or "opus_timeline_steps"/"opus_architecture_flow") with 3 short motionItems taken directly from those spoken points.',
    '     * If narration warns of danger, shock, crisis, or mystery -> use "warning_banner" (or "kinetic_title" with strong tension) highlighting the exact spoken risk.',
    '     * Never display unrelated placeholder numbers, generic buzzwords, or mismatched charts!',
    '12. Output valid JSON strictly matching the schema.',
  ].filter(Boolean).join('\n');

  try {
    const chain = resolveFreeModelChain(req.body?.model);
    let interaction = await createInteractionWithFallback(
      ai,
      {
        model: chain[0],
        input: prompt,
        system_instruction:
          'You are an award-winning motion graphics director, master Arab rhetorician (بلاغة وثائقية رفيعة), literary voiceover scriptwriter, and native regional dialect coach. Return strictly valid JSON with a COMPLETE causal beginning-to-end story arc, deeply eloquent human narration written for the ear (zero robotic stiffness, zero awkward MSA-dialect mixing), purposeful (...) breath pauses before revelations, strategic tashkeel where needed for crisp pronunciation, diverse camera & motion graphics synced verbatim to spoken words, strictly consistent recurring character identities, ONE unified visual style from start to finish, and zero meta-references to graphic styles.',
        generation_config: {
          max_output_tokens: 8192,
        },
        response_format: {
          type: 'text',
          mime_type: 'application/json',
          schema: stickmanSchema,
        },
        store: false,
      },
      {
        modelChain: chain,
        totalBudgetMs: 120_000,
        validateOutput: (text) => Boolean(unwrapStoryContainer(safeParseJsonObject(text), 'scenes')),
      }
    );

    let parsed = unwrapStoryContainer(safeParseJsonObject(interaction.output_text || ''), 'scenes');

    // Schema-free compact JSON recovery pass if strict schema output came back truncated/incomplete
    if (!parsed || !Array.isArray(parsed.scenes) || parsed.scenes.length === 0) {
      const compactVideoPrompt = `Return ONLY raw valid JSON (no markdown) matching:
{
  "title": "...",
  "bgAudioPresetId": "warm_acoustic",
  "primaryBackgroundId": "${preferredBackground || 'pixar_piazza_2d'}",
  "characters": [{"id":"char_1","name":"...","role":"Hero","prop":"tie","outfit":"none","accentColor":"#2563EB"}],
  "scenes": [{"title":"...","keyConcept":"2-4 word visual core","sceneIcons":["spoken entity 1","spoken entity 2"],"durationSec":${avgSceneSec},"backgroundId":"${preferredBackground || 'pixar_piazza_2d'}","camera":"zoom_in","transition":"fade","headline":"...","subtitle":"...","narration":"${minWordsPerScene}-${maxWordsPerScene} spoken words","motionKind":"floating_card","fx":"particles","actors":[${studioMode === 'opus_motion' ? '' : '{"characterId":"char_1","name":"...","action":"talking_calm","mood":"warm","prop":"tie","speaking":true}'}]}]
}
Create EXACTLY ${sceneCount} scenes in ${langLabel} for studio "${studioMode}".
Topic: "${rawTopic || rawPremise || 'Inspiring Story'}".${sourceBlock ? `\n${sourceBlock.slice(0, 6000)}` : ''}`;
      try {
        const retryRes = await createInteractionWithFallback(
          ai,
          {
            model: chain[0],
            input: compactVideoPrompt,
            system_instruction: 'Output ONLY valid raw JSON containing title, characters, and scenes array.',
            generation_config: { max_output_tokens: 8192 },
            store: false,
          },
          {
            modelChain: resolveFreeModelChain('auto'),
            totalBudgetMs: 42_000,
            validateOutput: (text) => Boolean(unwrapStoryContainer(safeParseJsonObject(text), 'scenes')),
          }
        );
        const retryParsed = unwrapStoryContainer(safeParseJsonObject(retryRes.output_text || ''), 'scenes');
        if (retryParsed && Array.isArray(retryParsed.scenes) && retryParsed.scenes.length > 0) {
          parsed = retryParsed;
          interaction = retryRes;
        } else {
          parsed = parseStoryFromAiProseFallback(
            retryRes.output_text || interaction.output_text || '',
            'scenes',
            sceneCount,
            language
          );
        }
      } catch {
        parsed = parseStoryFromAiProseFallback(interaction.output_text || '', 'scenes', sceneCount, language);
      }
    }

    if (!parsed || !Array.isArray(parsed.scenes) || parsed.scenes.length === 0) {
      console.warn(
        `[stories] Incomplete video story from ${interaction.modelUsed} (len=${(interaction.output_text || '').length})`
      );
      res.status(502).json({ error: 'AI returned an incomplete story structure. Please retry.' });
      return;
    }

    const defaultColors = ['#2563EB', '#EA580C', '#10B981', '#8B5CF6', '#EF4444'];
    const wearableProps = new Set(['tie', 'hat', 'cap', 'glasses', 'crown', 'cape', 'backpack']);
    const rawChars = Array.isArray(parsed.characters) ? (parsed.characters as Array<Record<string, unknown>>) : [];
    const characters = (rawChars.length > 0 ? rawChars : [{ name: language === 'ar' ? 'البطل' : 'Hero', prop: 'tie', accentColor: defaultColors[0] }])
      .slice(0, 4)
      .map((c, idx) => {
        const rawScale = Number(c.scale);
        return {
          id: typeof c.id === 'string' && c.id.trim() ? c.id.trim().slice(0, 24) : `char_${idx + 1}`,
          name: cleanNarrativeStyleWords(String(c.name || (language === 'ar' ? `شخصية ${idx + 1}` : `Hero ${idx + 1}`))).slice(0, 32),
          role: cleanNarrativeStyleWords(String(c.role || '')).slice(0, 40),
          prop: STICKMAN_PROP_IDS.has(String(c.prop)) ? String(c.prop) : idx === 0 ? 'tie' : idx === 1 ? 'backpack' : 'glasses',
          outfit: preferredOutfit
            ? preferredOutfit
            : STICKMAN_OUTFIT_IDS.has(String(c.outfit))
              ? String(c.outfit)
              : 'none',
          accentColor:
            typeof c.accentColor === 'string' && /^#[0-9a-fA-F]{6}$/.test(c.accentColor)
              ? c.accentColor
              : defaultColors[idx % defaultColors.length],
          hairStyle: HAIR_STYLE_IDS.has(String(c.hairStyle)) ? String(c.hairStyle) : undefined,
          hairColor:
            typeof c.hairColor === 'string' && /^#[0-9a-fA-F]{6}$/.test(c.hairColor)
              ? c.hairColor
              : undefined,
          skinTone:
            typeof c.skinTone === 'string' && /^#[0-9a-fA-F]{6}$/.test(c.skinTone)
              ? c.skinTone
              : undefined,
          eyeColor:
            typeof c.eyeColor === 'string' && /^#[0-9a-fA-F]{6}$/.test(c.eyeColor)
              ? c.eyeColor
              : undefined,
          scale: Number.isFinite(rawScale) ? Math.min(1.25, Math.max(0.88, rawScale)) : idx === 0 ? 1.08 : 1.0,
        };
      });

    // Lock ONE unified background style across the entire video from Scene 1 to final frame
    const defaultToneBg =
      studioMode === 'pixar_2d'
        ? tone === 'mystery' || tone === 'drama'
          ? 'pixar_harbor_2d'
          : tone === 'educational'
            ? 'pixar_atelier_2d'
            : 'pixar_piazza_2d'
        : studioMode === 'ghibli_2d'
          ? tone === 'mystery' || tone === 'drama'
            ? 'ghibli_lantern_town'
            : tone === 'motivational'
              ? 'ghibli_coastal_wind'
              : 'ghibli_summer_hill'
          : studioMode === 'opus_motion'
            ? tone === 'mystery' || tone === 'drama'
              ? 'opus_terminal'
              : tone === 'educational'
                ? 'opus_math_dark'
                : 'opus_parchment'
            : studioMode === 'stickman_3d'
              ? tone === 'motivational'
                ? 'stick3d_golden_stage'
                : tone === 'educational'
                  ? 'stick3d_crystal_lab'
                  : tone === 'mystery'
                    ? 'stick3d_void_aurora'
                    : 'stick3d_neon_arena'
              : studioMode === 'lego_3d'
                ? tone === 'mystery'
                  ? 'lego_space_station'
                  : tone === 'adventure'
                    ? 'lego_castle_kingdom'
                    : 'lego_sunny_city'
                : studioMode === 'journalist'
                  ? journalistFormat === 'field_report'
                    ? 'news_field_outdoor'
                    : journalistFormat === 'interview'
                      ? 'news_interview_set'
                      : journalistFormat === 'press_conference'
                        ? 'news_press_podium'
                        : journalistFormat === 'breaking_news'
                          ? 'news_breaking_room'
                          : 'news_anchor_desk'
                  : studioMode === 'sonnet_styles'
                    ? sonnetStyleFormat === 'doodle_sketch'
                      ? 'yt_doodle_board'
                      : sonnetStyleFormat === 'motion_comics'
                        ? 'yt_comic_halftone'
                        : sonnetStyleFormat === 'kinetic_typography'
                          ? 'yt_kinetic_stage'
                          : sonnetStyleFormat === 'action_3d_intro'
                            ? 'yt_action_3d_grid'
                            : 'yt_collage_cork'
                    : tone === 'mystery' || tone === 'drama'
                      ? 'spotlight_noir'
                      : tone === 'educational'
                        ? 'stick_b9_whiteboard'
                        : tone === 'motivational'
                          ? 'warm_studio'
                          : 'stick_b1_minimal';

    const studioAllowedBgs =
      studioMode === 'pixar_2d'
        ? new Set<string>(PIXAR_2D_BG_IDS)
        : studioMode === 'ghibli_2d'
          ? new Set<string>(GHIBLI_2D_BG_IDS)
          : studioMode === 'opus_motion'
            ? new Set<string>(OPUS_BG_IDS)
            : studioMode === 'stickman_3d'
              ? new Set<string>(STICKMAN_3D_BG_IDS)
              : studioMode === 'lego_3d'
                ? new Set<string>(LEGO_BG_IDS)
                : studioMode === 'journalist'
                  ? new Set<string>(JOURNALIST_BG_IDS)
                  : studioMode === 'sonnet_styles'
                    ? new Set<string>(SONNET_STYLE_BG_IDS)
                    : STICKMAN_BG_IDS;

    const rawAiPrimary = String(parsed.primaryBackgroundId || '');
    const rawAiScene0Bg = String((parsed.scenes[0] as Record<string, unknown>)?.backgroundId || '');
    const lockedPrimaryBg = preferredBackground
      ? preferredBackground
      : studioAllowedBgs.has(rawAiPrimary)
        ? rawAiPrimary
        : studioAllowedBgs.has(rawAiScene0Bg)
          ? rawAiScene0Bg
          : defaultToneBg;

    const unifiedTransition =
      tone === 'mystery' || tone === 'drama' ? 'fade' : tone === 'comedy' ? 'wipe_ltr' : 'fade';

    const findCanonicalChar = (actorObj: Record<string, unknown>, fallbackIdx: number) => {
      const aid = String(actorObj.characterId || '').trim().toLowerCase();
      const aname = String(actorObj.name || '').trim().toLowerCase();
      if (aid) {
        const byId = characters.find((ch) => ch.id.toLowerCase() === aid);
        if (byId) return byId;
      }
      if (aname) {
        const byName = characters.find((ch) => {
          const cn = ch.name.toLowerCase();
          return cn === aname || cn.includes(aname) || aname.includes(cn);
        });
        if (byName) return byName;
      }
      return characters[fallbackIdx] || characters[0];
    };

    const scenes = (parsed.scenes as Array<Record<string, unknown>>).slice(0, 12).map((sc, idx) => {
      const bgId = lockStyle || preferredBackground
        ? lockedPrimaryBg
        : STICKMAN_BG_IDS.has(String(sc.backgroundId))
          ? String(sc.backgroundId)
          : lockedPrimaryBg;

      const rawActors = Array.isArray(sc.actors) ? (sc.actors as Array<Record<string, unknown>>) : [];
      const seenCharIds = new Set<string>();
      const actorSeeds = rawActors.length > 0 ? rawActors : studioMode === 'opus_motion' ? [] : [{}];
      const actors = actorSeeds.slice(0, 2).map((a, aIdx) => {
        let matchedChar = findCanonicalChar(a, aIdx);
        if (seenCharIds.has(matchedChar.id) && characters.length > 1) {
          const alternate = characters.find((ch) => !seenCharIds.has(ch.id));
          if (alternate) matchedChar = alternate;
        }
        seenCharIds.add(matchedChar.id);

        const reqProp = STICKMAN_PROP_IDS.has(String(a.prop)) ? String(a.prop) : 'none';
        // Always lock wearable signature outfit props from the canonical character profile
        const finalProp = wearableProps.has(matchedChar.prop)
          ? matchedChar.prop
          : reqProp !== 'none'
            ? reqProp
            : matchedChar.prop;

        return {
          characterId: matchedChar.id,
          name: matchedChar.name,
          action: STICKMAN_ACTION_IDS.has(String(a.action)) ? String(a.action) : aIdx === 0 ? 'talking_calm' : 'listening',
          mood: STICKMAN_MOOD_IDS.has(String(a.mood)) ? String(a.mood) : 'neutral',
          prop: finalProp,
          outfit: matchedChar.outfit || 'none',
          speaking: typeof a.speaking === 'boolean' ? a.speaking : aIdx === 0,
          accentColor: matchedChar.accentColor,
          hairStyle: matchedChar.hairStyle,
          hairColor: matchedChar.hairColor,
          skinTone: matchedChar.skinTone,
          eyeColor: matchedChar.eyeColor,
          scale: matchedChar.scale,
        };
      });

      const dur = Number(sc.durationSec);
      const safeDur = Number.isFinite(dur) ? Math.min(24, Math.max(3.5, dur)) : avgSceneSec;

      const narrationText = cleanNarrativeStyleWords(String(sc.narration || sc.subtitle || '')).slice(0, 750);
      const rawSceneIcons = Array.isArray(sc.sceneIcons)
        ? sc.sceneIcons.map((ic) => cleanNarrativeStyleWords(String(ic || '')).slice(0, 48)).filter(Boolean).slice(0, 5)
        : [];
      const fallbackConceptWords = narrationText
        .replace(/[.,،؛:!؟()«»"]/g, ' ')
        .split(/\s+/)
        .filter((w) => w.length >= 4 && !/^(على|إلى|من|في|عن|مع|هذا|هذه|ذلك|تلك|التي|الذي|الذين|كان|كانت|يكون|لكن|عند|حين|بين|قبل|بعد|هناك|هنا|لأن|كما|فقط|كلما|بينما|ولكن|أكثر|أقل|جداً|جدا)$/.test(w));
      const groundedKeyConcept =
        cleanNarrativeStyleWords(String(sc.keyConcept || '')).slice(0, 64) ||
        fallbackConceptWords.slice(0, 3).join(' ') ||
        undefined;
      const groundedIcons =
        rawSceneIcons.length > 0
          ? rawSceneIcons
          : fallbackConceptWords.slice(0, 3).length > 0
            ? fallbackConceptWords.slice(0, 3)
            : undefined;

      const rawScenesList = parsed.scenes as Array<Record<string, unknown>>;
      const cameraPool = ['zoom_in', 'pan_ltr', 'dramatic_push', 'pan_rtl', 'pull_out', 'static'];
      const rawCam = STICKMAN_CAMERA_IDS.has(String(sc.camera)) ? String(sc.camera) : cameraPool[idx % cameraPool.length];
      const prevCam = idx > 0 ? String(rawScenesList[idx - 1]?.camera || '') : '';
      const variedCamera =
        idx > 0 && rawCam === prevCam
          ? cameraPool[(cameraPool.indexOf(rawCam) + 1 + (idx % 2)) % cameraPool.length]
          : rawCam;

      const rawMotionKind = STICKMAN_MOTION_KINDS.has(String(sc.motionKind)) ? String(sc.motionKind) : 'kinetic_title';
      const hasNumericNarration = /(\d+|%|بالمئة|مليون|مليار|أضعاف|ضعف)/.test(narrationText);
      const hasContrastNarration = /(مقابل|بدلاً من|بدلا من|بينما|في المقابل|عكس|vs\b)/i.test(narrationText);
      const hasUrgentNarration = /(تحذير|احذر|خطر|كارثة|صدمة|مفاجأة|انتبه|تهديد|عاجل)/.test(narrationText);
      const hasStepsNarration = /(أولاً|ثانياً|ثالثاً|أخيراً|الخطوة|أسباب|مراحل|عناصر)/.test(narrationText);
      const isSpecialStudio = studioMode === 'opus_motion' || studioMode === 'sonnet_styles' || studioMode === 'journalist';
      const prevRawMotion = idx > 0 ? String(rawScenesList[idx - 1]?.motionKind || '') : '';
      let smartMotionKind = rawMotionKind;
      if (!isSpecialStudio && idx > 0 && smartMotionKind === prevRawMotion) {
        if (hasNumericNarration) smartMotionKind = 'stat_counter';
        else if (hasContrastNarration) smartMotionKind = 'vs_badge';
        else if (hasUrgentNarration) smartMotionKind = 'warning_banner';
        else if (hasStepsNarration) smartMotionKind = 'check_list';
        else {
          const rot = ['floating_card', 'kinetic_title', 'check_list', 'stat_counter', 'vs_badge'];
          smartMotionKind = rot.find((k) => k !== prevRawMotion) || 'floating_card';
        }
      }

      return {
        title: cleanNarrativeStyleWords(String(sc.title || (language === 'ar' ? `المشهد ${idx + 1}` : `Scene ${idx + 1}`))).slice(0, 64),
        durationSec: safeDur,
        backgroundId: bgId,
        camera: variedCamera,
        transition: idx === 0
          ? 'cut'
          : lockStyle
            ? unifiedTransition
            : STICKMAN_TRANSITION_IDS.has(String(sc.transition))
              ? String(sc.transition)
              : 'fade',
        headline: cleanNarrativeStyleWords(String(sc.headline || sc.title || '')).slice(0, 80),
        subtitle: cleanNarrativeStyleWords(String(sc.subtitle || '')).slice(0, 180),
        narration: narrationText,
        speechText: cleanNarrativeStyleWords(String(sc.speechText || '')).slice(0, 90),
        motionKind: smartMotionKind,
        motionTitle: cleanNarrativeStyleWords(String(sc.motionTitle || '')).slice(0, 64),
        motionValue: typeof sc.motionValue === 'number' && Number.isFinite(sc.motionValue) ? sc.motionValue : undefined,
        motionSuffix: typeof sc.motionSuffix === 'string' ? sc.motionSuffix.slice(0, 8) : undefined,
        motionItems: Array.isArray(sc.motionItems)
          ? sc.motionItems.map((it) => cleanNarrativeStyleWords(String(it || '')).slice(0, 64)).filter(Boolean).slice(0, 6)
          : undefined,
        keyConcept: groundedKeyConcept,
        sceneIcons: groundedIcons,
        fx: sc.fx === 'particles' || sc.fx === 'speed_lines' ? sc.fx : 'particles',
        threePreset: ['editorial_depth', 'glass_cards_3d', 'gravity_bounce', 'spring_lattice', 'quantum_orbit', 'stick3d_arena', 'lego_brick_world'].includes(String(sc.threePreset))
          ? String(sc.threePreset)
          : studioMode === 'opus_motion'
            ? (['editorial_depth', 'glass_cards_3d', 'gravity_bounce', 'quantum_orbit'][idx % 4])
            : studioMode === 'stickman_3d'
              ? 'stick3d_arena'
              : studioMode === 'lego_3d'
                ? 'lego_brick_world'
                : studioMode === 'sonnet_styles'
                  ? sonnetStyleFormat === 'action_3d_intro'
                    ? 'lego_brick_world'
                    : sonnetStyleFormat === 'doodle_sketch'
                      ? 'spring_lattice'
                      : sonnetStyleFormat === 'motion_comics'
                        ? 'glass_cards_3d'
                        : 'editorial_depth'
                  : studioMode === 'pixar_2d'
                    ? 'gravity_bounce'
                    : studioMode === 'ghibli_2d'
                      ? 'spring_lattice'
                      : 'quantum_orbit',
        setting: STICKMAN_SETTING_IDS.has(String(sc.setting)) ? String(sc.setting) : undefined,
        cinematicFx: STICKMAN_CINEMATIC_FX_IDS.has(String(sc.cinematicFx)) ? String(sc.cinematicFx) : undefined,
        stageObjects: Array.isArray(sc.stageObjects)
          ? (sc.stageObjects as Array<Record<string, unknown>>)
              .filter((o) => STICKMAN_STAGE_OBJ_IDS.has(String(o?.kind)))
              .slice(0, 5)
              .map((o, oIdx) => {
                const rawX = Number(o.x);
                const rawY = Number(o.y);
                const rawScale = Number(o.scale);
                const validAnims = new Set(['none', 'sway', 'float', 'pulse', 'bob', 'spin', 'drive']);
                return {
                  kind: String(o.kind),
                  x: Number.isFinite(rawX) ? Math.min(0.94, Math.max(0.06, rawX)) : oIdx % 2 === 0 ? 0.13 : 0.87,
                  y: Number.isFinite(rawY) ? Math.min(0.84, Math.max(0.14, rawY)) : 0.78,
                  scale: Number.isFinite(rawScale) ? Math.min(1.8, Math.max(0.55, rawScale)) : 1.0,
                  anim: validAnims.has(String(o.anim)) ? String(o.anim) : 'none',
                  layerOrder: o.layerOrder === 'front' ? 'front' : 'back',
                };
              })
          : undefined,
        turns: Array.isArray(sc.turns)
          ? (sc.turns as Array<Record<string, unknown>>)
              .filter((t) => typeof t?.text === 'string' && String(t.text).trim().length > 0)
              .slice(0, 6)
              .map((t, tIdx) => {
                const r = String(t.speakerRole || 'A').trim().toUpperCase();
                const validRole = ['A', 'B', 'C', 'D'].includes(r) ? r : ['A', 'B', 'C', 'D'][tIdx % (speakerMode === 'multi' ? 3 : speakerMode === 'dual' ? 2 : 1)];
                return {
                  speakerRole: validRole,
                  speakerName: cleanNarrativeStyleWords(String(t.speakerName || characters[tIdx % characters.length]?.name || `Speaker ${validRole}`)).slice(0, 40),
                  emotion: typeof t.emotion === 'string' ? t.emotion.slice(0, 32) : voiceEmotion,
                  text: cleanNarrativeStyleWords(String(t.text)).slice(0, 450),
                };
              })
          : undefined,
        actors,
      };
    });

    const cleanTitle = cleanNarrativeStyleWords(String(parsed.title || rawTopic || (language === 'ar' ? 'قصة جديدة' : 'New Story'))).slice(0, 100);
    const bgAudioPresetId = STICKMAN_MUSIC_IDS.has(String(parsed.bgAudioPresetId))
      ? String(parsed.bgAudioPresetId)
      : studioMode === 'journalist'
        ? 'scifi_synth'
        : tone === 'mystery' || tone === 'drama'
          ? 'mystery_noir'
          : tone === 'comedy' || tone === 'adventure'
            ? 'playful_adventure'
            : 'warm_acoustic';

    const narrationScript = scenes.map((s) => s.narration).filter(Boolean).join(' ... ');
    const rawArc = (parsed.storyArc && typeof parsed.storyArc === 'object' ? parsed.storyArc : {}) as Record<string, unknown>;

    res.json({
      title: cleanTitle,
      studioMode,
      journalistFormat: studioMode === 'journalist' ? journalistFormat : undefined,
      sonnetStyleFormat: studioMode === 'sonnet_styles' ? sonnetStyleFormat : undefined,
      speakerMode,
      bgAudioPresetId,
      primaryBackgroundId: lockedPrimaryBg,
      targetDurationSec,
      styleLocked: lockStyle,
      arabicDialect,
      voiceEmotion,
      rhetoricLevel,
      storyArc: {
        hook: cleanNarrativeStyleWords(String(rawArc.hook || '')).slice(0, 220),
        conflict: cleanNarrativeStyleWords(String(rawArc.conflict || '')).slice(0, 220),
        climax: cleanNarrativeStyleWords(String(rawArc.climax || '')).slice(0, 220),
        resolution: cleanNarrativeStyleWords(String(rawArc.resolution || '')).slice(0, 220),
      },
      characters,
      scenes,
      narrationScript,
      modelUsed: interaction.modelUsed,
    });
  } catch (err) {
    const msg = err instanceof Error ? err.message : 'AI Stickman story generation failed.';
    const status = msg.includes('503') || msg.includes('high demand') ? 503 : msg.includes('429') ? 429 : 500;
    res.status(status).json({ error: msg });
  }
});

function sanitizeSvgInnerMarkup(raw: string): string {
  const cleaned = String(raw || '')
    .replace(/<script[\s\S]*?<\/script>/gi, '')
    .replace(/<foreignObject[\s\S]*?<\/foreignObject>/gi, '')
    .replace(/<iframe[\s\S]*?<\/iframe>/gi, '')
    .replace(/\bon[a-z]+\s*=\s*(['"])[\s\S]*?\1/gi, '')
    .replace(/\bon[a-z]+\s*=\s*[^\s>]+/gi, '')
    .replace(/javascript:/gi, '');

  const allowedTagRe = /<(path|circle|rect|ellipse|polygon|polyline|line|g)\b([^>]*?)(\/?)>/gi;
  const parts: string[] = [];
  let match: RegExpExecArray | null;
  while ((match = allowedTagRe.exec(cleaned)) !== null) {
    const tag = match[1].toLowerCase();
    const attrs = match[2] || '';
    const selfClose = match[3] || '';
    // Keep only safe geometry and styling attributes
    const safeAttrs: string[] = [];
    const attrRe = /\b(d|cx|cy|r|rx|ry|x|y|x1|y1|x2|y2|width|height|points|transform|fill|stroke|stroke-width|stroke-linecap|stroke-linejoin|opacity|fill-opacity|stroke-opacity)\s*=\s*("([^"]*)"|'([^']*)')/gi;
    let aMatch: RegExpExecArray | null;
    while ((aMatch = attrRe.exec(attrs)) !== null) {
      const aName = aMatch[1].toLowerCase();
      const aVal = (aMatch[3] ?? aMatch[4] ?? '').replace(/[<>"']/g, '').trim();
      if (aVal && !/url\(|expression|javascript/i.test(aVal)) {
        safeAttrs.push(`${aName}="${aVal}"`);
      }
    }
    const ending = tag === 'g' && !selfClose ? '>' : '/>';
    parts.push(`<${tag}${safeAttrs.length ? ' ' + safeAttrs.join(' ') : ''}${ending}`);
  }
  // Close any open <g> tags cleanly
  const openG = parts.filter((p) => p.startsWith('<g')).length;
  const closeG = parts.filter((p) => p === '</g>').length;
  for (let i = 0; i < openG - closeG; i++) parts.push('</g>');
  return parts.join('');
}

function buildCustomAiIconDataUrl(params: {
  id: string;
  accentColor: string;
  bgColor: string;
  svgInner: string;
}): string {
  const safeAccent = /^#[0-9a-fA-F]{6}$/.test(params.accentColor) ? params.accentColor : '#38bdf8';
  const safeBg = /^#[0-9a-fA-F]{6}$/.test(params.bgColor) ? params.bgColor : '#0f172a';
  const safeInner = sanitizeSvgInnerMarkup(params.svgInner);
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 96 96" width="96" height="96">
  <rect x="4" y="4" width="88" height="88" rx="22" fill="${safeBg}" stroke="${safeAccent}" stroke-width="2.5"/>
  <g transform="translate(16, 16)">
    ${safeInner || `<circle cx="32" cy="32" r="20" fill="${safeAccent}" fill-opacity="0.25" stroke="${safeAccent}" stroke-width="3"/><path d="M32 18 L36 28 L46 32 L36 36 L32 46 L28 36 L18 32 L28 28 Z" fill="${safeAccent}"/>`}
  </g>
</svg>`;
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
}

// POST /api/stories/generate-smart-icons — AI analyzes video topic/scenes, identifies mentioned figures/things & generates custom vector SVG icons
router.post('/generate-smart-icons', async (req: Request, res: Response) => {
  try {
    const topic = String(req.body?.topic || '').trim().slice(0, 300);
    const language = req.body?.language === 'en' ? 'en' : 'ar';
    const rawScenes = Array.isArray(req.body?.scenes) ? (req.body.scenes as Array<Record<string, unknown>>) : [];

    if (!topic && rawScenes.length === 0) {
      res.status(400).json({ error: 'Provide topic or scenes.' });
      return;
    }

    const ai = getAiClient();
    if (!ai) {
      res.json({
        detectedEntities: [],
        customIcons: [],
        fallback: true,
      });
      return;
    }

    const sceneDigest = rawScenes
      .slice(0, 12)
      .map((s, idx) => {
        const keyConcept = String(s.keyConcept || '').trim().slice(0, 64);
        const requestedIcons = Array.isArray(s.sceneIcons)
          ? (s.sceneIcons as unknown[]).map((v) => String(v || '').trim()).filter(Boolean).slice(0, 5).join(', ')
          : '';
        return `Scene ${idx}: title="${String(s.title || '').slice(0, 80)}"${keyConcept ? ` | keyConcept="${keyConcept}"` : ''}${requestedIcons ? ` | targetIcons=[${requestedIcons}]` : ''} | narration="${String(s.narration || s.subtitle || '').slice(0, 280)}"`;
      })
      .join('\n');

    const iconSchema = {
      type: 'object',
      properties: {
        detectedEntities: {
          type: 'array',
          items: {
            type: 'object',
            properties: {
              sceneIndex: { type: 'number' },
              name: { type: 'string' },
              category: {
                type: 'string',
                enum: ['figure', 'country', 'vegetable', 'fruit', 'food', 'anatomy', 'profession', 'tool', 'place', 'realestate', 'vehicle', 'science', 'concept'],
              },
            },
            required: ['sceneIndex', 'name', 'category'],
          },
        },
        customIcons: {
          type: 'array',
          items: {
            type: 'object',
            properties: {
              sceneIndex: { type: 'number' },
              titleAr: { type: 'string' },
              titleEn: { type: 'string' },
              accentColor: { type: 'string' },
              bgColor: { type: 'string' },
              svgInner: { type: 'string' },
            },
            required: ['sceneIndex', 'titleAr', 'titleEn', 'accentColor', 'bgColor', 'svgInner'],
          },
        },
      },
      required: ['detectedEntities', 'customIcons'],
    };

    const targetIconCount = Math.min(12, Math.max(2, rawScenes.length));
    const prompt = [
      `Analyze the video topic and EVERY scene (${language === 'ar' ? 'Arabic & English' : 'English'}) to:`,
      '1) Extract ALL explicit or strongly implied famous people/scientists, countries/capitals, vegetables, fruits, foods, human body organs, professions, tools, landmarks, real estate buildings, vehicles, or scientific items into detectedEntities (with exact 0-based sceneIndex). Prefer exact verbatim words from narration or targetIcons so icon timing matches the exact spoken syllable!',
      `2) Design up to ${targetIconCount} clean, colorful, minimalist bespoke SVG icons (customIcons) — ideally ONE distinct custom icon tailored to each scene's keyConcept or centerpiece spoken metaphor (never generic stars or duplicate concepts across scenes!).`,
      '   - Keep titleAr / titleEn strictly anchored to the exact concrete noun or metaphor spoken in that scene so the icon pops up right as the narrator says it.',
      '   - Inside svgInner, output ONLY valid crisp SVG child tags (<path>, <circle>, <rect>, <polygon>, <line>, <ellipse>) laid out on a 64x64 coordinate canvas (coordinates strictly between 4 and 60).',
      '   - Use bold vibrant fills/strokes, clear recognizable silhouettes (4-9 geometric primitives per icon), NO <script>, NO text elements, NO external URLs.',
      '   - Choose dark contrasting bgColor hex (like #0f172a or #1e1b4b) and bright accentColor hex (like #38bdf8, #4ade80, #fbbf24, #f472b6) harmonized with the scene emotion.',
      '',
      `Topic: ${topic || '(from scenes)'}`,
      sceneDigest,
    ].join('\n');

    const chain = resolveFreeModelChain(req.body?.model);
    const interaction = await createInteractionWithFallback(
      ai,
      {
        model: chain[0],
        input: prompt,
        system_instruction: 'You are an expert vector iconographer and semantic entity extractor. Return strictly valid JSON with crisp 64x64 SVG vector primitives.',
        generation_config: { max_output_tokens: 4096 },
        response_format: {
          type: 'text',
          mime_type: 'application/json',
          schema: iconSchema,
        },
        store: false,
      },
      {
        modelChain: chain,
        totalBudgetMs: 45_000,
      }
    );

    const parsed = safeParseJsonObject(interaction.output_text || '') as {
      detectedEntities?: Array<{ sceneIndex?: number; name?: string; category?: string }>;
      customIcons?: Array<{
        sceneIndex?: number;
        titleAr?: string;
        titleEn?: string;
        accentColor?: string;
        bgColor?: string;
        svgInner?: string;
      }>;
    } | null;

    const sceneLimit = Math.max(1, rawScenes.length);
    const detectedEntities = Array.isArray(parsed?.detectedEntities)
      ? parsed.detectedEntities
          .filter((e) => typeof e?.name === 'string' && e.name.trim().length > 1)
          .slice(0, 18)
          .map((e) => ({
            sceneIndex: Math.min(sceneLimit - 1, Math.max(0, Math.round(Number(e.sceneIndex) || 0))),
            name: String(e.name).trim().slice(0, 64),
            category: String(e.category || 'concept').slice(0, 24),
          }))
      : [];

    const customIcons = Array.isArray(parsed?.customIcons)
      ? parsed.customIcons
          .filter((ic) => typeof ic?.svgInner === 'string' && ic.svgInner.includes('<'))
          .slice(0, 12)
          .map((ic, idx) => {
            const accentColor = /^#[0-9a-fA-F]{6}$/.test(String(ic.accentColor || '')) ? String(ic.accentColor) : '#38bdf8';
            const bgColor = /^#[0-9a-fA-F]{6}$/.test(String(ic.bgColor || '')) ? String(ic.bgColor) : '#0f172a';
            const safeInner = sanitizeSvgInnerMarkup(String(ic.svgInner || ''));
            return {
              id: `ai_icon_${Date.now()}_${idx}`,
              sceneIndex: Math.min(sceneLimit - 1, Math.max(0, Math.round(Number(ic.sceneIndex) || idx % sceneLimit))),
              titleAr: String(ic.titleAr || 'أيقونة ذكية').slice(0, 36),
              titleEn: String(ic.titleEn || 'Smart Icon').slice(0, 36),
              accentColor,
              bgColor,
              dataUrl: buildCustomAiIconDataUrl({
                id: `ai_${idx}`,
                accentColor,
                bgColor,
                svgInner: safeInner,
              }),
            };
          })
          .filter((ic) => ic.dataUrl.length > 60)
      : [];

    res.json({
      detectedEntities,
      customIcons,
      modelUsed: interaction.modelUsed,
    });
  } catch (err) {
    const msg = err instanceof Error ? err.message : 'Smart icon generation failed.';
    res.json({
      detectedEntities: [],
      customIcons: [],
      warning: msg,
    });
  }
});

// Express JSON body check helper not needed since app.use(express.json()) runs before /api/stories
void express;

export default router;
