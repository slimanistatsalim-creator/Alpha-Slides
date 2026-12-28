import {
  GenerateContentParameters,
  GenerateContentResponse,
  GoogleGenAI,
  ThinkingLevel,
  Type,
} from '@google/genai';
import { Router, Request, Response } from 'express';
import { analyzeStatisticalSeries, ComputedSlideStatistics } from './stats';

const router = Router();
const PRIMARY_MODEL = 'gemini-3.5-flash-lite';
const HELIUM_4_MODEL = 'gemini-4-helium';
const LITE_31_MODEL = 'gemini-3.1-flash-lite';
const FALLBACK_MODEL = 'gemini-helium';
const FLASH_35_MODEL = 'gemini-3.5-flash';
const FLASH_38_MODEL = 'gemini-3.8-flash';
const DEEP_MODEL = 'gemini-4-hydrogen';
const GEMMA_4_31B_MODEL = 'gemma-4-31b-it';
const GEMMA_4_26B_MODEL = 'gemma-4-26b-a4b-it';
const FREE_MODEL_CHAIN = [
  PRIMARY_MODEL,
  HELIUM_4_MODEL,
  LITE_31_MODEL,
  FALLBACK_MODEL,
  FLASH_35_MODEL,
  FLASH_38_MODEL,
  GEMMA_4_31B_MODEL,
  GEMMA_4_26B_MODEL,
  DEEP_MODEL,
];
export const MAX_AI_SLIDES = 35;

export function clampSlideCount(raw: unknown, fallback: number, min = 1, max = MAX_AI_SLIDES): number {
  const n = Number(raw);
  if (!Number.isFinite(n) || n <= 0) return fallback;
  return Math.min(Math.max(Math.round(n), min), max);
}

export function buildBatchSlices<T>(items: T[], chunkSize = 8): T[][] {
  const safeSize = Math.max(1, chunkSize);
  const slices: T[][] = [];
  for (let i = 0; i < items.length; i += safeSize) {
    slices.push(items.slice(i, i + safeSize));
  }
  return slices;
}

const STUDIO_VISUAL_CATALOG: Record<string, { url: string; label: string }> = {
  architecture_strategy: {
    url: '/src/assets/images/slide_arch_abstract_1796484532663.jpg',
    label: 'Corporate Strategy, Leadership, Governance & Modern Glass Architecture',
  },
  ai_neural: {
    url: '/src/assets/images/slide_ai_neural_1796485865004.jpg',
    label: 'Artificial Intelligence, Software Systems, Neural Networks & Cloud Engineering',
  },
  finance_economy: {
    url: '/src/assets/images/slide_finance_city_1796485865428.jpg',
    label: 'Finance, Markets, Economics, Banking & Venture Capital',
  },
  biotech_health: {
    url: '/src/assets/images/slide_biotech_health_1796485866360.jpg',
    label: 'Healthcare, Clinical Medicine, Biotech & Life Sciences',
  },
  science_optics: {
    url: '/src/assets/images/slide_science_lab_1796484533901.jpg',
    label: 'Physics, Optics, Hardware, Research Lab & Materials',
  },
  geospatial_climate: {
    url: '/src/assets/images/slide_geo_terrain_1796484534673.jpg',
    label: 'GIS, Spatial Data, Topographic Mapping, Climate & Logistics',
  },
  marketing_product: {
    url: '/src/assets/images/slide_market_studio_1796484534440.jpg',
    label: 'Marketing, Brand Launch, Product Design & Consumer Growth',
  },
  education_academic: {
    url: '/src/assets/images/slide_edu_library_1796485867787.jpg',
    label: 'University Lectures, Academic Research, Policy & Education',
  },
  luxury_travertine: {
    url: '/src/assets/images/stock_luxury_minimal_1796496482092.jpg',
    label: 'Luxury Minimalism, Travertine Arches, Interior & Editorial Design',
  },
  fintech_prism: {
    url: '/src/assets/images/stock_fintech_gradient_1796496482380.jpg',
    label: 'SaaS Product UI, Glassmorphic 3D Waves, Fintech & Modern Apps',
  },
  esg_nature: {
    url: '/src/assets/images/stock_sustainable_nature_1796496482430.jpg',
    label: 'ESG, Clean Energy, Coastal Solar & Environmental Sustainability',
  },
  creative_workspace: {
    url: '/src/assets/images/stock_creative_workspace_1796496482619.jpg',
    label: 'Creative Agency Studio, OKRs, Design Thinking & Collaboration',
  },
  medical_dna: {
    url: '/src/assets/images/stock_medical_dna_1796496483029.jpg',
    label: 'Genomics, Molecular DNA Helix, Pharmaceuticals & Clinical Trials',
  },
  arabesque_courtyard: {
    url: '/src/assets/images/stock_arabesque_modern_1796496483771.jpg',
    label: 'Modern Arabesque Sandstone Courtyard, MENA Heritage & Cultural Leadership',
  },
};

function resolveVisualUrl(imageKey?: string, domain?: string): string {
  if (imageKey && STUDIO_VISUAL_CATALOG[imageKey]) {
    return STUDIO_VISUAL_CATALOG[imageKey].url;
  }
  const d = (domain || '').toLowerCase();
  if (d.includes('arab') || d.includes('mena') || d.includes('cultur') || /[\u0600-\u06FF]/.test(d)) {
    return STUDIO_VISUAL_CATALOG.arabesque_courtyard.url;
  }
  if (d.includes('lux') || d.includes('editorial') || d.includes('arch')) {
    return STUDIO_VISUAL_CATALOG.luxury_travertine.url;
  }
  if (d.includes('esg') || d.includes('sustain') || d.includes('green') || d.includes('nature')) {
    return STUDIO_VISUAL_CATALOG.esg_nature.url;
  }
  if (d.includes('fintech') || d.includes('bento') || d.includes('saas')) {
    return STUDIO_VISUAL_CATALOG.fintech_prism.url;
  }
  if (d.includes('ai') || d.includes('tech') || d.includes('eng') || d.includes('soft')) {
    return STUDIO_VISUAL_CATALOG.ai_neural.url;
  }
  if (d.includes('fin') || d.includes('econ') || d.includes('pitch') || d.includes('start')) {
    return STUDIO_VISUAL_CATALOG.finance_economy.url;
  }
  if (d.includes('dna') || d.includes('genom')) {
    return STUDIO_VISUAL_CATALOG.medical_dna.url;
  }
  if (d.includes('health') || d.includes('med') || d.includes('bio')) {
    return STUDIO_VISUAL_CATALOG.biotech_health.url;
  }
  if (d.includes('stat') || d.includes('data') || d.includes('gis')) {
    return STUDIO_VISUAL_CATALOG.geospatial_climate.url;
  }
  if (d.includes('acad') || d.includes('edu')) {
    return STUDIO_VISUAL_CATALOG.education_academic.url;
  }
  if (d.includes('sci')) {
    return STUDIO_VISUAL_CATALOG.science_optics.url;
  }
  if (d.includes('creative') || d.includes('studio')) {
    return STUDIO_VISUAL_CATALOG.creative_workspace.url;
  }
  if (d.includes('mark')) {
    return STUDIO_VISUAL_CATALOG.marketing_product.url;
  }
  return STUDIO_VISUAL_CATALOG.architecture_strategy.url;
}

function getAiClient(): GoogleGenAI | null {
  const apiKey = process.env.GEMINI_API_KEY?.trim();
  if (!apiKey || apiKey === 'MY_GEMINI_API_KEY') {
    return null;
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      timeout: 42_000,
      retryOptions: { attempts: 1 },
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });
}

function getBetaAiClient(): GoogleGenAI | null {
  const apiKey = process.env.GEMINI_API_KEY?.trim();
  if (!apiKey || apiKey === 'MY_GEMINI_API_KEY') {
    return null;
  }
  return new GoogleGenAI({
    apiKey,
    apiVersion: 'v1beta',
    httpOptions: {
      timeout: 42_000,
      retryOptions: { attempts: 1 },
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });
}

function isTransientError(err: unknown): boolean {
  const raw = err instanceof Error ? err.message : String(err ?? '');
  const lower = raw.toLowerCase();
  return (
    lower.includes('503') ||
    lower.includes('504') ||
    lower.includes('unavailable') ||
    lower.includes('high demand') ||
    lower.includes('overloaded') ||
    lower.includes('429') ||
    lower.includes('404') ||
    lower.includes('not found') ||
    lower.includes('resource_exhausted') ||
    lower.includes('deadline_exceeded') ||
    lower.includes('timeout') ||
    lower.includes('timed out') ||
    lower.includes('aborted') ||
    lower.includes('econnreset') ||
    lower.includes('etimedout') ||
    lower.includes('fetch failed')
  );
}

export function extractFriendlyError(err: unknown): { status: number; message: string } {
  const raw = err instanceof Error ? err.message : 'Unexpected AI service error';
  let extracted = raw;
  let code = 500;

  try {
    const jsonMatch = raw.match(/\{[\s\S]*\}/);
    if (jsonMatch) {
      const parsed = JSON.parse(jsonMatch[0]) as {
        error?: { code?: number; message?: string; status?: string };
      };
      if (parsed?.error?.message) {
        extracted = parsed.error.message;
      }
      if (typeof parsed?.error?.code === 'number') {
        code = parsed.error.code;
      }
    }
  } catch {
    // keep raw message
  }

  const lower = `${raw} ${extracted}`.toLowerCase();
  if (lower.includes('permission_denied') || lower.includes('403')) {
    return {
      status: 403,
      message: 'Permission denied (403). Please verify your GEMINI_API_KEY in Settings > Secrets.',
    };
  }
  if (lower.includes('api_key_invalid') || lower.includes('api key not valid') || code === 400) {
    return {
      status: 400,
      message: 'Invalid GEMINI_API_KEY (400). Please check your key in Settings > Secrets.',
    };
  }
  if (lower.includes('429') || lower.includes('resource_exhausted') || code === 429) {
    return {
      status: 429,
      message: 'Rate limit reached (429). Please wait a moment and try again.',
    };
  }
  if (lower.includes('503') || lower.includes('unavailable') || lower.includes('high demand') || code === 503) {
    return {
      status: 503,
      message:
        'AI service is temporarily experiencing high demand (503) after automatic retries. Please click Retry in a moment.',
    };
  }
  return { status: code >= 400 && code < 600 ? code : 500, message: extracted };
}

function handleAiError(res: Response, err: unknown) {
  const { status, message } = extractFriendlyError(err);
  res.status(status).json({ error: message });
}

function sleep(ms: number) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

const PRIMARY_COOLDOWN_MS = 120_000;
const aiModelCooldowns = new Map<string, number>();

function withAiTimeout<T>(promise: Promise<T>, timeoutMs: number, label: string): Promise<T> {
  if (timeoutMs <= 0) {
    return Promise.reject(new Error(`${label} deadline exceeded (504 timeout).`));
  }
  return new Promise<T>((resolve, reject) => {
    const timer = setTimeout(() => {
      reject(new Error(`${label} timed out after ${Math.round(timeoutMs / 1000)}s (504 timeout).`));
    }, timeoutMs);
    promise.then(
      (value) => {
        clearTimeout(timer);
        resolve(value);
      },
      (err) => {
        clearTimeout(timer);
        reject(err);
      }
    );
  });
}

async function generateContentResilient(
  ai: GoogleGenAI,
  request: Omit<GenerateContentParameters, 'model'>,
  options?: { allowFallback?: boolean }
): Promise<{ response: GenerateContentResponse; modelUsed: string }> {
  const deadline = Date.now() + 85_000;
  let lastErr: unknown;

  const baseChain = options?.allowFallback === false ? [PRIMARY_MODEL] : FREE_MODEL_CHAIN;
  const now = Date.now();
  const healthy = baseChain.filter((m) => now >= (aiModelCooldowns.get(m) ?? 0));
  const candidates =
    healthy.length > 0 ? [...healthy, ...baseChain.filter((m) => now < (aiModelCooldowns.get(m) ?? 0))] : baseChain;

  for (let i = 0; i < candidates.length; i++) {
    const modelId = candidates[i];
    const remaining = deadline - Date.now();
    if (i > 0 && remaining < 6_000) break;

    const isGemma = modelId === GEMMA_4_31B_MODEL || modelId === GEMMA_4_26B_MODEL;
    const isLast = i === candidates.length - 1;
    const minSlice = isGemma ? 18_000 : 12_000;
    const attemptTimeout = isLast
      ? Math.max(remaining, 14_000)
      : Math.min(isGemma ? 24_000 : 18_000, Math.max(remaining - 4_000, minSlice));

    const cfg = request.config ? { ...request.config } : {};
    if (isGemma) {
      delete cfg.thinkingConfig;
    } else {
      cfg.thinkingConfig = {
        ...(cfg.thinkingConfig ?? {}),
        thinkingLevel: modelId === DEEP_MODEL ? ThinkingLevel.LOW : ThinkingLevel.MINIMAL,
      };
    }
    cfg.abortSignal = cfg.abortSignal ?? AbortSignal.timeout(attemptTimeout);

    const clientToUse = isGemma ? getBetaAiClient() ?? ai : ai;

    try {
      const response = await withAiTimeout(
        clientToUse.models.generateContent({
          ...request,
          config: cfg,
          model: modelId,
        }),
        attemptTimeout,
        modelId
      );
      return { response, modelUsed: modelId };
    } catch (err) {
      lastErr = err;
      if (!isTransientError(err)) {
        throw err;
      }
      aiModelCooldowns.set(modelId, Date.now() + PRIMARY_COOLDOWN_MS);
      if (!isLast) {
        await sleep(200);
      }
    }
  }

  throw lastErr;
}

async function runBoundedConcurrency<T, R>(
  items: T[],
  limit: number,
  worker: (item: T, idx: number) => Promise<R>
): Promise<R[]> {
  const results = new Array<R>(items.length);
  let nextIdx = 0;
  const runWorker = async () => {
    while (nextIdx < items.length) {
      const idx = nextIdx++;
      results[idx] = await worker(items[idx], idx);
    }
  };
  const workers = Array.from({ length: Math.min(limit, items.length) }, () => runWorker());
  await Promise.all(workers);
  return results;
}

function isSafeHttpUrl(raw: unknown): raw is string {
  if (typeof raw !== 'string') return false;
  try {
    const parsed = new URL(raw);
    return parsed.protocol === 'https:' || parsed.protocol === 'http:';
  } catch {
    return false;
  }
}

router.post('/generate-deck', async (req: Request, res: Response) => {
  const ai = getAiClient();
  if (!ai) {
    res.status(503).json({
      error: 'AI assistant requires GEMINI_API_KEY configured in Settings > Secrets.',
    });
    return;
  }

  const topic = typeof req.body?.topic === 'string' ? req.body.topic.trim() : '';
  const audience = typeof req.body?.audience === 'string' ? req.body.audience.trim() : 'General Executive';
  const slideCount = clampSlideCount(req.body?.slideCount, 5, 2, MAX_AI_SLIDES);

  if (!topic) {
    res.status(400).json({ error: 'Please provide a presentation topic.' });
    return;
  }

  try {
    const indices = Array.from({ length: slideCount }, (_, i) => i + 1);
    const slices = buildBatchSlices(indices, 9);
    let deckTitle = topic;
    let subtitle = '';
    const collectedSlides: unknown[] = [];

    for (let sIdx = 0; sIdx < slices.length; sIdx++) {
      const slice = slices[sIdx];
      const { response } = await generateContentResilient(ai, {
        contents: `Create slides ${slice[0]} through ${slice[slice.length - 1]} of a cohesive ${slideCount}-slide presentation deck about "${topic}" tailored for a "${audience}" audience. Include detailed bullet points with concrete facts, speaker notes, and include quantitative chart datasets on analytical slides.`,
        config: {
          thinkingConfig: { thinkingLevel: slideCount > 12 ? ThinkingLevel.LOW : ThinkingLevel.MEDIUM },
          systemInstruction:
            'You are an executive presentation architect. Produce crisp, factual, information-rich slide decks with non-repetitive progression.',
          responseMimeType: 'application/json',
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              title: { type: Type.STRING },
              subtitle: { type: Type.STRING },
              slides: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    title: { type: Type.STRING },
                    subtitle: { type: Type.STRING },
                    layout: { type: Type.STRING },
                    bullets: {
                      type: Type.ARRAY,
                      items: { type: Type.STRING },
                    },
                    speakerNotes: { type: Type.STRING },
                    chart: {
                      type: Type.OBJECT,
                      properties: {
                        chartType: { type: Type.STRING },
                        title: { type: Type.STRING },
                        labels: {
                          type: Type.ARRAY,
                          items: { type: Type.STRING },
                        },
                        values: {
                          type: Type.ARRAY,
                          items: { type: Type.NUMBER },
                        },
                      },
                    },
                  },
                  required: ['title', 'layout', 'bullets', 'speakerNotes'],
                },
              },
            },
            required: ['title', 'slides'],
          },
        },
      });
      const parsed = JSON.parse((response.text ?? '{}').trim()) as {
        title?: string;
        subtitle?: string;
        slides?: unknown[];
      };
      if (sIdx === 0) {
        if (parsed.title) deckTitle = parsed.title;
        if (parsed.subtitle) subtitle = parsed.subtitle;
      }
      if (Array.isArray(parsed.slides)) {
        collectedSlides.push(...parsed.slides);
      }
    }

    res.json({ title: deckTitle, subtitle, slides: collectedSlides.slice(0, slideCount) });
  } catch (err) {
    handleAiError(res, err);
  }
});

router.post('/summarize-document', async (req: Request, res: Response) => {
  const ai = getAiClient();
  if (!ai) {
    res.status(503).json({
      error: 'AI assistant requires GEMINI_API_KEY configured in Settings > Secrets.',
    });
    return;
  }

  const text = typeof req.body?.text === 'string' ? req.body.text.trim() : '';
  const maxSlides = clampSlideCount(req.body?.maxSlides, 6, 1, MAX_AI_SLIDES);
  const startSlide = Number.isFinite(Number(req.body?.startSlide)) ? Math.max(1, Number(req.body.startSlide)) : null;
  const endSlide = Number.isFinite(Number(req.body?.endSlide)) ? Math.max(1, Number(req.body.endSlide)) : null;
  const totalSlides = Number.isFinite(Number(req.body?.totalSlides)) ? clampSlideCount(req.body.totalSlides, maxSlides, 1, MAX_AI_SLIDES) : maxSlides;

  if (!text) {
    res.status(400).json({ error: 'Please paste document text to summarize into slides.' });
    return;
  }

  try {
    const truncatedDoc = text.slice(0, 24000);
    const slices: number[][] =
      startSlide !== null && endSlide !== null && endSlide >= startSlide
        ? [Array.from({ length: endSlide - startSlide + 1 }, (_, i) => startSlide + i)]
        : buildBatchSlices(
            Array.from({ length: maxSlides }, (_, i) => i + 1),
            8
          );
    const collectedSlides: unknown[] = [];

    for (const slice of slices) {
      const { response } = await generateContentResilient(ai, {
        contents: `Distill the following source material into slides ${slice[0]} through ${slice[slice.length - 1]} (out of ${totalSlides} total slides) with analytical titles, 4 detailed information-rich bullets per slide preserving quantitative figures, and presenter notes. Cover ONLY the section corresponding to slides ${slice[0]}..${slice[slice.length - 1]} so there is zero repetition.\n\n${truncatedDoc}`,
        config: {
          thinkingConfig: { thinkingLevel: totalSlides > 10 ? ThinkingLevel.LOW : ThinkingLevel.MEDIUM },
          responseMimeType: 'application/json',
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              slides: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    title: { type: Type.STRING },
                    bullets: { type: Type.ARRAY, items: { type: Type.STRING } },
                    speakerNotes: { type: Type.STRING },
                  },
                  required: ['title', 'bullets', 'speakerNotes'],
                },
              },
            },
            required: ['slides'],
          },
        },
      });
      const parsed = JSON.parse((response.text ?? '{"slides":[]}').trim()) as { slides?: unknown[] };
      if (Array.isArray(parsed.slides)) {
        collectedSlides.push(...parsed.slides);
      }
    }

    res.json({ slides: collectedSlides.slice(0, maxSlides) });
  } catch (err) {
    handleAiError(res, err);
  }
});

router.post('/transform-slide', async (req: Request, res: Response) => {
  const ai = getAiClient();
  if (!ai) {
    res.status(503).json({
      error: 'AI assistant requires GEMINI_API_KEY configured in Settings > Secrets.',
    });
    return;
  }

  const mode = typeof req.body?.mode === 'string' ? req.body.mode : 'improve';
  const slideText = typeof req.body?.slideText === 'string' ? req.body.slideText.trim() : '';
  const targetLang = typeof req.body?.targetLanguage === 'string' ? req.body.targetLanguage.trim() : 'French';

  if (!slideText) {
    res.status(400).json({ error: 'Current slide has no text to analyze.' });
    return;
  }

  const instructionMap: Record<string, string> = {
    improve:
      'Rewrite and enrich the slide text with sharper evidence, executive clarity, and crisp quantitative framing while preserving meaning.',
    notes:
      'Write natural, well-paced speaker notes (110-160 words) for a presenter delivering this slide, including transitions and key talking points.',
    translate: `Translate the slide text accurately into ${targetLang}, maintaining professional presentation tone.`,
    layout: 'Suggest 3 concrete layout, data visualization, and visual hierarchy improvements for this slide content.',
    outline: 'Generate a structured 6-section presentation outline based on this slide topic.',
  };

  try {
    const { response } = await generateContentResilient(ai, {
      contents: `${instructionMap[mode] ?? instructionMap.improve}\n\nSlide content:\n${slideText.slice(0, 4000)}`,
      config: {
        thinkingConfig: { thinkingLevel: ThinkingLevel.LOW },
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            resultText: { type: Type.STRING },
            suggestions: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
            },
          },
          required: ['resultText'],
        },
      },
    });

    res.json(JSON.parse((response.text ?? '{}').trim()));
  } catch (err) {
    handleAiError(res, err);
  }
});

router.post('/chart-from-text', async (req: Request, res: Response) => {
  const ai = getAiClient();
  if (!ai) {
    res.status(503).json({
      error: 'AI assistant requires GEMINI_API_KEY configured in Settings > Secrets.',
    });
    return;
  }

  const prompt = typeof req.body?.prompt === 'string' ? req.body.prompt.trim() : '';
  if (!prompt) {
    res.status(400).json({ error: 'Provide data or a chart description.' });
    return;
  }

  try {
    const { response } = await generateContentResilient(ai, {
      contents: `Convert this request or raw data into a clean statistical chart specification. Choose the best chartType from: bar, line, pie, scatter, histogram, area, boxplot, heatmap.\n${prompt.slice(0, 4000)}`,
      config: {
        thinkingConfig: { thinkingLevel: ThinkingLevel.MEDIUM },
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            title: { type: Type.STRING },
            chartType: { type: Type.STRING },
            labels: { type: Type.ARRAY, items: { type: Type.STRING } },
            series: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  name: { type: Type.STRING },
                  values: { type: Type.ARRAY, items: { type: Type.NUMBER } },
                },
                required: ['name', 'values'],
              },
            },
          },
          required: ['title', 'chartType', 'labels', 'series'],
        },
      },
    });

    const parsed = JSON.parse((response.text ?? '{}').trim()) as {
      title: string;
      chartType: string;
      labels: string[];
      series: { name: string; values: number[] }[];
    };
    const isRtl = /[\u0600-\u06FF]/.test(prompt);
    const computedStats = Array.isArray(parsed.series)
      ? analyzeStatisticalSeries(parsed.series, isRtl)
      : undefined;

    res.json({ ...parsed, computedStats });
  } catch (err) {
    handleAiError(res, err);
  }
});

interface RawAgentSlide {
  title: string;
  subtitle?: string;
  layout: string;
  imageKey?: string;
  imageUrl?: string;
  frameShape?: string;
  badgeText?: string;
  bullets?: string[];
  speakerNotes: string;
  kpis?: { value: string; label: string; detail?: string }[];
  tableHeaders?: string[];
  tableRows?: string[][];
  roadmapSteps?: { phase: string; title: string; detail?: string }[];
  equation?: string;
  statUnit?: string;
  chart?: {
    chartType?: string;
    title?: string;
    labels?: string[];
    values?: number[];
    series?: { name: string; values: number[] }[];
  };
  computedStats?: ComputedSlideStatistics;
}

interface MasterPlanSlide {
  slideNumber: number;
  chapter: string;
  title: string;
  layout: string;
  focus: string;
}

const AGENT_SLIDE_ITEM_SCHEMA = {
  type: Type.OBJECT,
  properties: {
    title: { type: Type.STRING },
    subtitle: { type: Type.STRING },
    layout: { type: Type.STRING },
    imageKey: { type: Type.STRING },
    frameShape: { type: Type.STRING },
    badgeText: { type: Type.STRING },
    bullets: { type: Type.ARRAY, items: { type: Type.STRING } },
    speakerNotes: { type: Type.STRING },
    statUnit: { type: Type.STRING },
    kpis: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          value: { type: Type.STRING },
          label: { type: Type.STRING },
          detail: { type: Type.STRING },
        },
        required: ['value', 'label'],
      },
    },
    tableHeaders: { type: Type.ARRAY, items: { type: Type.STRING } },
    tableRows: {
      type: Type.ARRAY,
      items: { type: Type.ARRAY, items: { type: Type.STRING } },
    },
    roadmapSteps: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          phase: { type: Type.STRING },
          title: { type: Type.STRING },
          detail: { type: Type.STRING },
        },
        required: ['phase', 'title'],
      },
    },
    equation: { type: Type.STRING },
    chart: {
      type: Type.OBJECT,
      properties: {
        chartType: { type: Type.STRING },
        title: { type: Type.STRING },
        labels: { type: Type.ARRAY, items: { type: Type.STRING } },
        values: { type: Type.ARRAY, items: { type: Type.NUMBER } },
        series: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              name: { type: Type.STRING },
              values: { type: Type.ARRAY, items: { type: Type.NUMBER } },
            },
            required: ['name', 'values'],
          },
        },
      },
    },
  },
  required: ['title', 'layout', 'speakerNotes'],
};

function enrichAgentSlides(
  rawSlides: RawAgentSlide[],
  isRtl: boolean,
  domain: string,
  brief: string
): RawAgentSlide[] {
  return rawSlides.map((slide, idx) => {
    const normalizedSeries =
      slide.chart?.series && slide.chart.series.length > 0
        ? slide.chart.series
        : slide.chart?.values && slide.chart.values.length > 0
          ? [{ name: isRtl ? 'القيمة' : 'Observed', values: slide.chart.values }]
          : [];

    let computedStats: ComputedSlideStatistics | undefined;
    if (
      (slide.layout === 'stat_analysis' || normalizedSeries.some((s) => s.values.length >= 4)) &&
      normalizedSeries.length > 0
    ) {
      computedStats = analyzeStatisticalSeries(normalizedSeries, isRtl, slide.statUnit || '');
    }

    const needsImage =
      slide.layout === 'hero_visual' ||
      slide.layout === 'hero' ||
      slide.layout === 'executive_visual' ||
      slide.layout === 'conclusion_visual' ||
      slide.layout === 'bento_grid' ||
      Boolean(slide.imageKey);

    const imageUrl = needsImage
      ? resolveVisualUrl(slide.imageKey, `${domain} ${brief} ${idx}`)
      : undefined;

    return {
      ...slide,
      imageUrl,
      chart: slide.chart
        ? {
            ...slide.chart,
            series: normalizedSeries,
          }
        : undefined,
      computedStats,
    };
  });
}

router.post('/agent-deck', async (req: Request, res: Response) => {
  const ai = getAiClient();
  if (!ai) {
    res.status(503).json({
      error: 'AI Agent requires GEMINI_API_KEY configured in Settings > Secrets.',
    });
    return;
  }

  const brief = typeof req.body?.brief === 'string' ? req.body.brief.trim() : '';
  const tone = typeof req.body?.tone === 'string' ? req.body.tone.trim() : 'Executive';
  const domain = typeof req.body?.domain === 'string' ? req.body.domain.trim() : 'Auto';
  const language = typeof req.body?.language === 'string' ? req.body.language.trim() : 'Auto';
  const depth = typeof req.body?.depth === 'string' ? req.body.depth.trim() : 'deep';
  const visualStyle = typeof req.body?.visualStyle === 'string' ? req.body.visualStyle.trim() : 'canva_bento';
  const includeWebResearch = req.body?.includeWebResearch !== false;
  const slideCount = clampSlideCount(req.body?.slideCount, 7, 4, MAX_AI_SLIDES);
  const currentTitle = typeof req.body?.currentTitle === 'string' ? req.body.currentTitle.trim() : '';

  if (!brief) {
    res.status(400).json({ error: 'Please describe the presentation you want the AI Agent to build.' });
    return;
  }

  const langRule =
    language === 'Auto'
      ? 'Detect the exact language of the user prompt. If the prompt is in Arabic, write ALL titles, subtitles, bullets, KPI labels, table headers/cells, chart titles/series/labels, roadmap phases, and speaker notes in rich, eloquent Modern Standard Arabic.'
      : `Write ALL slide content, chart labels, table headers, and speaker notes in ${language}.`;

  let researchDossier = '';
  const sources: { title: string; uri: string }[] = [];

  try {
    const researchPrompt = `Topic brief: "${brief}"
Domain specialization: ${domain}
Target tone: ${tone}
Target slide count: ${slideCount}
${currentTitle ? `Deck context: "${currentTitle}"` : ''}

Prepare a rich, high-precision research and statistical brief to power an executive/scientific slide deck:
1. Key real-world facts, benchmarks, mechanisms, case metrics, and policy/strategic findings (with exact numbers/units).
2. Three distinct multi-point quantitative datasets (each with 6 to 10 realistic observations across 2 comparative series or time-series cohorts so real descriptive statistics, 95% confidence intervals, linear trend R², and Welch t-test comparisons can be computed).
3. Domain-relevant quantitative equations or formal models (in LaTeX) and empirical interpretations.
4. Comparative dimensions across options/periods/regions.`;

    if (includeWebResearch) {
      try {
        const grounded = await ai.models.generateContent({
          model: PRIMARY_MODEL,
          contents: researchPrompt,
          config: {
            thinkingConfig: { thinkingLevel: ThinkingLevel.MEDIUM },
            tools: [{ googleSearch: {} }],
            systemInstruction: `You are a Principal Research & Quantitative Analyst. ${langRule} Provide factual benchmarks, realistic multi-point empirical datasets, and exact mathematical formulations.`,
          },
        });
        researchDossier = (grounded.text ?? '').trim();
        const chunks = grounded.candidates?.[0]?.groundingMetadata?.groundingChunks;
        if (Array.isArray(chunks)) {
          for (const chunk of chunks) {
            const web = (chunk as { web?: { uri?: string; title?: string } }).web;
            if (web && isSafeHttpUrl(web.uri)) {
              sources.push({
                title: (web.title || web.uri).slice(0, 80),
                uri: web.uri,
              });
            }
          }
        }
      } catch {
        // Optional Stage 1 search grounding skipped on transient error
      }
    }

    if (!researchDossier && depth === 'deep') {
      try {
        const { response: deepResearch } = await generateContentResilient(
          ai,
          {
            contents: researchPrompt,
            config: {
              thinkingConfig: { thinkingLevel: ThinkingLevel.MEDIUM },
              systemInstruction: `You are a Principal Research & Quantitative Analyst. ${langRule} Synthesize rigorous domain benchmarks, multi-point quantitative datasets, and analytical insights.`,
            },
          },
          { allowFallback: true }
        );
        researchDossier = (deepResearch.text ?? '').trim();
      } catch (stage1Err) {
        if (!isTransientError(stage1Err)) throw stage1Err;
      }
    }

    const catalogDescription = Object.entries(STUDIO_VISUAL_CATALOG)
      .map(([key, val]) => `- "${key}": ${val.label}`)
      .join('\n');

    const availableThemes =
      '"slate-executive", "obsidian-lab", "oxford-ivory", "nordic-emerald", "cartography-steel", "gemini-sky-studio", "royal-arabesque", "botanical-esg", "editorial-terracotta"';

    const styleInstruction =
      visualStyle === 'canva_bento'
        ? 'Prefer modern Canva-style visual variety including "bento_grid" (3 KPI cards + framed visual), "hero_visual", "executive_visual", "stat_analysis", "bullets_chart", "comparison_table", "roadmap", "equation_insight", and "conclusion_visual". Populate frameShape from ("rounded", "squircle", "arch", "circle", "hexagon") and concise pill badgeText on visual slides.'
        : 'Use structured executive layouts ("hero_visual", "executive_visual", "stat_analysis", "bullets_chart", "kpi_grid", "comparison_table", "roadmap", "equation_insight", "conclusion_visual").';

    const uniqueSources = Array.from(new Map(sources.map((s) => [s.uri, s])).values()).slice(0, 8);

    // For <= 10 slides, single coherent call. For 11..35 slides, Master Blueprint + Batch Architect calls!
    if (slideCount <= 10) {
      const architectPrompt = `User brief: "${brief}"
Domain specialization: ${domain}
Target tone: ${tone}
Depth level: ${depth}
Desired slides: ${slideCount}

${
  researchDossier
    ? `Research & Quantitative Dossier:\n${researchDossier.slice(0, 12000)}`
    : `Perform deep quantitative reasoning directly on the topic brief and generate realistic domain benchmarks, equations, and multi-point numerical datasets.`
}

Design a deeply informative, visually impressive ${slideCount}-slide presentation deck.
CRITICAL QUALITY RULES:
1. NEVER write thin generic bullets. Every bullet point must carry real substance (12–24 words), specific metrics, causal reasoning, or concrete operational evidence. Provide 4 substantive bullets on analytical slides.
2. VISUAL RICHNESS (IMAGES):
   Select matching "imageKey" values from this curated studio asset catalog:
${catalogDescription}
   - Slide 1 MUST use layout "hero_visual" with a strong "imageKey", compelling headline, rich subtitle, and badgeText.
   - Include at least one "executive_visual" or "bento_grid" slide.
   - End with a "conclusion_visual" slide featuring a complementary "imageKey", strategic recommendations, and key takeaways.
3. REAL STATISTICAL ANALYSIS:
   - Include at least ONE "stat_analysis" slide with a rich "chart" object ("boxplot", "scatter", "histogram", "line", or "bar"), 6–10 "labels", and 2 quantitative "series" (each with 6–10 realistic numeric values), plus "statUnit".
   - Include at least ONE "bullets_chart" slide with a multi-series chart and 4 analytical bullets.
4. STRUCTURAL VARIETY:
   ${styleInstruction}
5. SPEAKER NOTES: Every slide MUST have detailed presenter notes (50–100 words).`;

      const { response, modelUsed } = await generateContentResilient(ai, {
        contents: architectPrompt,
        config: {
          thinkingConfig: { thinkingLevel: ThinkingLevel.HIGH },
          systemInstruction: `You are an elite Specialized Presentation Architect & Canva Visual Designer for Alpha Slides. ${langRule} Pick the optimal themeId from: ${availableThemes}. Set isRtl true if output language is Arabic or Hebrew.`,
          responseMimeType: 'application/json',
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              deckTitle: { type: Type.STRING },
              themeId: { type: Type.STRING },
              isRtl: { type: Type.BOOLEAN },
              agentSummary: { type: Type.STRING },
              slides: {
                type: Type.ARRAY,
                items: AGENT_SLIDE_ITEM_SCHEMA,
              },
            },
            required: ['deckTitle', 'themeId', 'isRtl', 'agentSummary', 'slides'],
          },
        },
      });

      const parsed = JSON.parse((response.text ?? '{}').trim()) as {
        deckTitle: string;
        themeId: string;
        isRtl: boolean;
        agentSummary: string;
        slides: RawAgentSlide[];
      };

      const isRtl = Boolean(parsed.isRtl);
      const enrichedSlides = enrichAgentSlides(parsed.slides || [], isRtl, domain, brief);

      res.json({
        ...parsed,
        slides: enrichedSlides,
        sources: uniqueSources,
        modelUsed: `${modelUsed} (Specialized Analyst + Stats Engine)`,
      });
      return;
    }

    // 11..35 Slides Architecture: Stage 2A Master Blueprint -> Stage 2B Batched Chapter Generation
    const blueprintPrompt = `Create a cohesive, non-repetitive ${slideCount}-slide master presentation blueprint for:
Brief: "${brief}"
Domain: ${domain} | Tone: ${tone}
${researchDossier ? `\nResearch Summary:\n${researchDossier.slice(0, 8000)}` : ''}

Plan EXACTLY ${slideCount} sequential slides organized into clear chapters:
- Slide 1 must be layout "hero_visual"
- Mix varied layouts evenly across chapters: "executive_visual", "bento_grid", "stat_analysis", "bullets_chart", "kpi_grid", "comparison_table", "roadmap", "equation_insight"
- Slide ${slideCount} must be layout "conclusion_visual"
Ensure every slide has a distinct analytical focus so no two slides repeat the same content.`;

    const { response: blueprintResp, modelUsed: planModel } = await generateContentResilient(ai, {
      contents: blueprintPrompt,
      config: {
        thinkingConfig: { thinkingLevel: ThinkingLevel.MEDIUM },
        systemInstruction: `You are an elite Presentation Architect. ${langRule} Choose themeId from: ${availableThemes}. Set isRtl true for Arabic/Hebrew.`,
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            deckTitle: { type: Type.STRING },
            themeId: { type: Type.STRING },
            isRtl: { type: Type.BOOLEAN },
            agentSummary: { type: Type.STRING },
            outline: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  slideNumber: { type: Type.INTEGER },
                  chapter: { type: Type.STRING },
                  title: { type: Type.STRING },
                  layout: { type: Type.STRING },
                  focus: { type: Type.STRING },
                },
                required: ['slideNumber', 'chapter', 'title', 'layout', 'focus'],
              },
            },
          },
          required: ['deckTitle', 'themeId', 'isRtl', 'agentSummary', 'outline'],
        },
      },
    });

    const plan = JSON.parse((blueprintResp.text ?? '{}').trim()) as {
      deckTitle: string;
      themeId: string;
      isRtl: boolean;
      agentSummary: string;
      outline: MasterPlanSlide[];
    };

    const fullOutline = Array.isArray(plan.outline) ? plan.outline.slice(0, slideCount) : [];
    while (fullOutline.length < slideCount) {
      const n = fullOutline.length + 1;
      fullOutline.push({
        slideNumber: n,
        chapter: 'Analysis',
        title: n === slideCount ? 'Strategic Conclusions & Next Steps' : `Deep-Dive Section ${n}`,
        layout: n === slideCount ? 'conclusion_visual' : n % 3 === 0 ? 'stat_analysis' : 'executive_visual',
        focus: `Detailed empirical evidence and benchmarks for segment ${n} of "${brief}".`,
      });
    }

    const batches = buildBatchSlices(fullOutline, 8);
    let lastModelUsed = planModel;

    const batchResults = await runBoundedConcurrency(batches, 2, async (batch, bIdx) => {
      const batchSpecText = batch
        .map(
          (item) =>
            `Slide ${item.slideNumber} [${item.chapter}] — Layout: ${item.layout} | Title: "${item.title}" | Focus: ${item.focus}`
        )
        .join('\n');

      const batchPrompt = `Deck Title: "${plan.deckTitle}"
Brief: "${brief}"
Batch ${bIdx + 1}/${batches.length} — Generate FULL, information-rich slide payloads ONLY for these ${batch.length} slides in exact order:
${batchSpecText}

${researchDossier ? `Quantitative Research Context:\n${researchDossier.slice(0, 7500)}` : ''}

Curated imageKey catalog:
${catalogDescription}

CRITICAL RULES:
- Match each slide's planned layout and produce rich, distinct quantitative content (12–22 words per bullet, 3–4 bullets where appropriate).
- ${styleInstruction}
- On every "stat_analysis" or "bullets_chart" slide, include valid chart labels (5–8 items) and 2 quantitative numeric "series" arrays so backend statistics compute cleanly.
- On "kpi_grid" or "bento_grid" slides, include 3 quantitative kpis.
- On "comparison_table" slides, include 4 tableHeaders and 4 tableRows.
- Include speakerNotes (45–80 words) on every slide.`;

      const { response: batchResp, modelUsed } = await generateContentResilient(ai, {
        contents: batchPrompt,
        config: {
          thinkingConfig: { thinkingLevel: ThinkingLevel.LOW },
          systemInstruction: `You are an elite Specialized Presentation Architect & Statistical Storyteller. ${langRule} Preserve global deck cohesion across batches.`,
          responseMimeType: 'application/json',
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              slides: {
                type: Type.ARRAY,
                items: AGENT_SLIDE_ITEM_SCHEMA,
              },
            },
            required: ['slides'],
          },
        },
      });
      lastModelUsed = modelUsed;
      const parsedBatch = JSON.parse((batchResp.text ?? '{"slides":[]}').trim()) as {
        slides?: RawAgentSlide[];
      };
      return Array.isArray(parsedBatch.slides) ? parsedBatch.slides : [];
    });

    const mergedSlides = batchResults.flat().slice(0, slideCount);
    const isRtl = Boolean(plan.isRtl);
    const enrichedSlides = enrichAgentSlides(mergedSlides, isRtl, domain, brief);

    res.json({
      deckTitle: plan.deckTitle,
      themeId: plan.themeId,
      isRtl,
      agentSummary: plan.agentSummary,
      slides: enrichedSlides,
      sources: uniqueSources,
      modelUsed: `${lastModelUsed} (Multi-Chapter ${enrichedSlides.length}-Slide Engine)`,
    });
  } catch (err) {
    handleAiError(res, err);
  }
});

// ==================== CANVA AI MAGIC DESIGN & REMIX ENGINE ====================

interface CanvaMagicSlideSpec {
  title: string;
  subtitle?: string;
  badgeText?: string;
  layout:
    | 'canva_hero_cover'
    | 'canva_bento_cards'
    | 'canva_split_editorial'
    | 'canva_data_story'
    | 'canva_timeline_flow'
    | 'canva_quote_feature'
    | 'canva_comparison_matrix';
  imageKey?: string;
  imageUrl?: string;
  frameShape?: 'rounded' | 'squircle' | 'circle' | 'arch' | 'hexagon' | 'pill' | 'diamond';
  textEffect?: 'none' | 'lift' | 'shadow';
  quote?: string;
  quoteAuthor?: string;
  bullets?: string[];
  kpis?: { value: string; label: string; detail?: string }[];
  steps?: { stepNumber: string; title: string; detail?: string }[];
  tableHeaders?: string[];
  tableRows?: string[][];
  statUnit?: string;
  chart?: {
    chartType?: string;
    title?: string;
    labels?: string[];
    values?: number[];
    series?: { name: string; values: number[] }[];
  };
  computedStats?: ComputedSlideStatistics;
  speakerNotes: string;
}

const CANVA_SLIDE_ITEM_SCHEMA = {
  type: Type.OBJECT,
  properties: {
    title: { type: Type.STRING },
    subtitle: { type: Type.STRING },
    badgeText: { type: Type.STRING },
    layout: { type: Type.STRING },
    imageKey: { type: Type.STRING },
    frameShape: { type: Type.STRING },
    textEffect: { type: Type.STRING },
    quote: { type: Type.STRING },
    quoteAuthor: { type: Type.STRING },
    bullets: { type: Type.ARRAY, items: { type: Type.STRING } },
    statUnit: { type: Type.STRING },
    kpis: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          value: { type: Type.STRING },
          label: { type: Type.STRING },
          detail: { type: Type.STRING },
        },
        required: ['value', 'label'],
      },
    },
    steps: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          stepNumber: { type: Type.STRING },
          title: { type: Type.STRING },
          detail: { type: Type.STRING },
        },
        required: ['stepNumber', 'title'],
      },
    },
    tableHeaders: { type: Type.ARRAY, items: { type: Type.STRING } },
    tableRows: {
      type: Type.ARRAY,
      items: { type: Type.ARRAY, items: { type: Type.STRING } },
    },
    chart: {
      type: Type.OBJECT,
      properties: {
        chartType: { type: Type.STRING },
        title: { type: Type.STRING },
        labels: { type: Type.ARRAY, items: { type: Type.STRING } },
        values: { type: Type.ARRAY, items: { type: Type.NUMBER } },
        series: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              name: { type: Type.STRING },
              values: { type: Type.ARRAY, items: { type: Type.NUMBER } },
            },
            required: ['name', 'values'],
          },
        },
      },
    },
    speakerNotes: { type: Type.STRING },
  },
  required: ['title', 'layout', 'speakerNotes'],
};

const CANVA_STYLE_PRESETS: Record<
  string,
  {
    label: string;
    background: string;
    surface: string;
    primaryText: string;
    secondaryText: string;
    accent: string;
    chartPalette: string[];
    headingFont: string;
    bodyFont: string;
  }
> = {
  gemini_modern: {
    label: 'Gemini Sky Clean',
    background: '#FAF9F9',
    surface: '#FFFFFF',
    primaryText: '#1F1F1F',
    secondaryText: '#444746',
    accent: '#0B57D0',
    chartPalette: ['#0B57D0', '#5FA8FF', '#0D9488', '#444746'],
    headingFont: 'Google Sans Flex',
    bodyFont: 'DM Sans',
  },
  bento_tech: {
    label: 'Neon Midnight Bento',
    background: '#090D16',
    surface: '#111827',
    primaryText: '#F8FAFC',
    secondaryText: '#94A3B8',
    accent: '#38BDF8',
    chartPalette: ['#38BDF8', '#A855F7', '#2DD4BF', '#F59E0B'],
    headingFont: 'Space Grotesk',
    bodyFont: 'Inter',
  },
  editorial_luxury: {
    label: 'Travertine Editorial Luxury',
    background: '#FFFBF7',
    surface: '#F6EDE4',
    primaryText: '#1C1917',
    secondaryText: '#57534E',
    accent: '#C2410C',
    chartPalette: ['#C2410C', '#B45309', '#0F766E', '#78716C'],
    headingFont: 'Playfair Display',
    bodyFont: 'Lora',
  },
  arabic_royal: {
    label: 'Royal Sandstone (RTL Arabic)',
    background: '#FBF8F3',
    surface: '#F3ECE1',
    primaryText: '#1C1917',
    secondaryText: '#57534E',
    accent: '#B45309',
    chartPalette: ['#B45309', '#0F766E', '#1E3A8A', '#78716C'],
    headingFont: 'Cairo',
    bodyFont: 'Tajawal',
  },
  botanical_esg: {
    label: 'Botanical Sage & Emerald',
    background: '#F5FAF7',
    surface: '#FFFFFF',
    primaryText: '#0F291E',
    secondaryText: '#3B5E4F',
    accent: '#0D9488',
    chartPalette: ['#0D9488', '#16A34A', '#0284C7', '#D97706'],
    headingFont: 'Outfit',
    bodyFont: 'Inter',
  },
  bold_pitch: {
    label: 'Electric Indigo Pitch',
    background: '#F5F7FF',
    surface: '#FFFFFF',
    primaryText: '#1E1B4B',
    secondaryText: '#4338CA',
    accent: '#4F46E5',
    chartPalette: ['#4F46E5', '#EC4899', '#06B6D4', '#8B5CF6'],
    headingFont: 'Poppins',
    bodyFont: 'Plus Jakarta Sans',
  },
};

function enrichCanvaSlides(
  rawSlides: CanvaMagicSlideSpec[],
  isRtl: boolean,
  stylePreset: string,
  prompt: string
): CanvaMagicSlideSpec[] {
  const validLayouts = new Set([
    'canva_hero_cover',
    'canva_bento_cards',
    'canva_split_editorial',
    'canva_data_story',
    'canva_timeline_flow',
    'canva_quote_feature',
    'canva_comparison_matrix',
  ]);

  return rawSlides.map((slide, idx) => {
    const layout = validLayouts.has(slide.layout)
      ? slide.layout
      : idx === 0
        ? 'canva_hero_cover'
        : 'canva_split_editorial';

    const normalizedSeries =
      slide.chart?.series && slide.chart.series.length > 0
        ? slide.chart.series
        : slide.chart?.values && slide.chart.values.length > 0
          ? [{ name: isRtl ? 'القيمة' : 'Metric', values: slide.chart.values }]
          : [];

    const computedStats =
      normalizedSeries.length > 0 && normalizedSeries.some((s) => s.values.length >= 4)
        ? analyzeStatisticalSeries(normalizedSeries, isRtl, slide.statUnit || '')
        : undefined;

    const needsImage =
      layout === 'canva_hero_cover' ||
      layout === 'canva_split_editorial' ||
      layout === 'canva_quote_feature' ||
      Boolean(slide.imageKey);

    const imageUrl = needsImage
      ? resolveVisualUrl(slide.imageKey, `${stylePreset} ${prompt} ${slide.title} ${idx}`)
      : undefined;

    return {
      ...slide,
      layout,
      imageUrl,
      chart: slide.chart
        ? {
            ...slide.chart,
            series: normalizedSeries,
          }
        : undefined,
      computedStats,
    };
  });
}

router.post('/canva-magic-design', async (req: Request, res: Response) => {
  const ai = getAiClient();
  if (!ai) {
    res.status(503).json({
      error: 'Canva AI requires GEMINI_API_KEY configured in Settings > Secrets.',
    });
    return;
  }

  const prompt = typeof req.body?.prompt === 'string' ? req.body.prompt.trim() : '';
  const stylePreset = typeof req.body?.stylePreset === 'string' ? req.body.stylePreset : 'gemini_modern';
  const language = typeof req.body?.language === 'string' ? req.body.language : 'Auto';
  const slideCount = clampSlideCount(req.body?.slideCount, 3, 1, MAX_AI_SLIDES);
  const customBrandKit = req.body?.brandKit as
    | { colors?: string[]; headingFont?: string; bodyFont?: string; brandName?: string }
    | undefined;

  if (!prompt) {
    res.status(400).json({ error: 'Please describe the Canva design or presentation you want to create.' });
    return;
  }

  const presetTheme = CANVA_STYLE_PRESETS[stylePreset] ?? CANVA_STYLE_PRESETS.gemini_modern;
  const resolvedPalette =
    customBrandKit && Array.isArray(customBrandKit.colors) && customBrandKit.colors.length >= 2
      ? {
          ...presetTheme,
          accent: customBrandKit.colors[1] || presetTheme.accent,
          chartPalette: customBrandKit.colors,
          headingFont: customBrandKit.headingFont || presetTheme.headingFont,
          bodyFont: customBrandKit.bodyFont || presetTheme.bodyFont,
        }
      : presetTheme;

  const langRule =
    language === 'Auto'
      ? 'Detect the exact language of the user brief. If Arabic, output ALL titles, subtitles, badges, quotes, KPI labels, chart labels, table headers/rows, and speaker notes in eloquent Arabic (and set isRtl = true).'
      : `Write ALL copy, badges, quotes, charts, tables, and notes in ${language}. Set isRtl = ${language.toLowerCase().includes('arabic')}.`;

  const catalogDescription = Object.entries(STUDIO_VISUAL_CATALOG)
    .map(([key, val]) => `- "${key}": ${val.label}`)
    .join('\n');

  try {
    if (slideCount <= 9) {
      const { response, modelUsed } = await generateContentResilient(ai, {
        contents: `Design ${slideCount} visually striking Canva-style slide(s) for:
Brief: "${prompt}"
Visual Direction: ${presetTheme.label}

Curated high-res photo keys:
${catalogDescription}

Choose diverse Canva layouts across slides:
- "canva_hero_cover": Full-bleed background photo + pill badge + bold display title + subtitle
- "canva_bento_cards": 3 high-impact KPI cards + short bullets + badge
- "canva_split_editorial": Framed image ("arch", "squircle", "circle", "hexagon") + crisp headline + 3-4 informative bullets
- "canva_data_story": Multi-series statistical chart (6-8 labels, 2 numeric series) + statUnit + analytical insights
- "canva_timeline_flow": 3-4 numbered pill workflow steps (stepNumber, title, detail)
- "canva_quote_feature": Editorial quote spotlight + quoteAuthor + framed photo
- "canva_comparison_matrix": Structured 3-4 column comparison table + summary takeaway

Every slide MUST have rich concrete details (no filler), matching imageKey, frameShape, pill badgeText, and speakerNotes.`,
        config: {
          thinkingConfig: { thinkingLevel: ThinkingLevel.MEDIUM },
          systemInstruction: `You are a Principal Canva Graphic & Presentation Designer. ${langRule} Output crisp, publication-grade visual layouts with real metrics.`,
          responseMimeType: 'application/json',
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              designTitle: { type: Type.STRING },
              designMood: { type: Type.STRING },
              isRtl: { type: Type.BOOLEAN },
              slides: {
                type: Type.ARRAY,
                items: CANVA_SLIDE_ITEM_SCHEMA,
              },
            },
            required: ['designTitle', 'designMood', 'isRtl', 'slides'],
          },
        },
      });

      const parsed = JSON.parse((response.text ?? '{}').trim()) as {
        designTitle: string;
        designMood: string;
        isRtl: boolean;
        slides: CanvaMagicSlideSpec[];
      };

      const isRtl = Boolean(parsed.isRtl);
      const enriched = enrichCanvaSlides(parsed.slides || [], isRtl, stylePreset, prompt);

      res.json({
        designTitle: parsed.designTitle || prompt.slice(0, 48),
        designMood: parsed.designMood || presetTheme.label,
        isRtl,
        palette: resolvedPalette,
        slides: enriched,
        modelUsed,
      });
      return;
    }

    // 10..35 Slides Canva AI Master Architecture -> Batched Generation
    const { response: planResp, modelUsed: planModel } = await generateContentResilient(ai, {
      contents: `Plan a cohesive, chapter-organized ${slideCount}-slide Canva visual deck for: "${prompt}".
Style Direction: ${presetTheme.label}.
Assign each slide (1..${slideCount}) a distinct title, chapter, focus, and varied Canva layout from:
"canva_hero_cover", "canva_bento_cards", "canva_split_editorial", "canva_data_story", "canva_timeline_flow", "canva_quote_feature", "canva_comparison_matrix".
Slide 1 MUST be "canva_hero_cover".`,
      config: {
        thinkingConfig: { thinkingLevel: ThinkingLevel.MEDIUM },
        systemInstruction: `You are a Master Canva Presentation Architect. ${langRule}`,
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            designTitle: { type: Type.STRING },
            designMood: { type: Type.STRING },
            isRtl: { type: Type.BOOLEAN },
            outline: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  slideNumber: { type: Type.INTEGER },
                  chapter: { type: Type.STRING },
                  title: { type: Type.STRING },
                  layout: { type: Type.STRING },
                  focus: { type: Type.STRING },
                },
                required: ['slideNumber', 'chapter', 'title', 'layout', 'focus'],
              },
            },
          },
          required: ['designTitle', 'designMood', 'isRtl', 'outline'],
        },
      },
    });

    const plan = JSON.parse((planResp.text ?? '{}').trim()) as {
      designTitle: string;
      designMood: string;
      isRtl: boolean;
      outline: MasterPlanSlide[];
    };

    const fullOutline = Array.isArray(plan.outline) ? plan.outline.slice(0, slideCount) : [];
    const fallbackLayouts = [
      'canva_split_editorial',
      'canva_bento_cards',
      'canva_data_story',
      'canva_timeline_flow',
      'canva_comparison_matrix',
      'canva_quote_feature',
    ];
    while (fullOutline.length < slideCount) {
      const n = fullOutline.length + 1;
      fullOutline.push({
        slideNumber: n,
        chapter: 'Visual Narrative',
        title: `Slide ${n}`,
        layout: fallbackLayouts[n % fallbackLayouts.length],
        focus: `Develop chapter insight #${n} for "${prompt}".`,
      });
    }

    const batches = buildBatchSlices(fullOutline, 8);
    let lastModelUsed = planModel;

    const batchSlides = await runBoundedConcurrency(batches, 2, async (batch, bIdx) => {
      const specLines = batch
        .map(
          (item) =>
            `Slide ${item.slideNumber} [${item.chapter}] — Layout: ${item.layout} | Title: "${item.title}" | Focus: ${item.focus}`
        )
        .join('\n');

      const { response: batchResp, modelUsed } = await generateContentResilient(ai, {
        contents: `Deck Title: "${plan.designTitle}"
Brief: "${prompt}"
Batch ${bIdx + 1}/${batches.length} — Generate FULL Canva visual slide payloads for ONLY these ${batch.length} slides:
${specLines}

Available imageKey catalog:
${catalogDescription}

Include concrete facts, kpis for bento cards, numeric chart series (5-7 data points, 2 series) for data_story slides, steps for timeline_flow, tableHeaders+tableRows for comparison_matrix, and speakerNotes on every slide.`,
        config: {
          thinkingConfig: { thinkingLevel: ThinkingLevel.LOW },
          systemInstruction: `You are a Canva Visual Presentation Designer. ${langRule}`,
          responseMimeType: 'application/json',
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              slides: {
                type: Type.ARRAY,
                items: CANVA_SLIDE_ITEM_SCHEMA,
              },
            },
            required: ['slides'],
          },
        },
      });
      lastModelUsed = modelUsed;
      const parsedBatch = JSON.parse((batchResp.text ?? '{"slides":[]}').trim()) as {
        slides?: CanvaMagicSlideSpec[];
      };
      return Array.isArray(parsedBatch.slides) ? parsedBatch.slides : [];
    });

    const isRtl = Boolean(plan.isRtl);
    const enriched = enrichCanvaSlides(batchSlides.flat().slice(0, slideCount), isRtl, stylePreset, prompt);

    res.json({
      designTitle: plan.designTitle || prompt.slice(0, 48),
      designMood: plan.designMood || presetTheme.label,
      isRtl,
      palette: resolvedPalette,
      slides: enriched,
      modelUsed: `${lastModelUsed} (Canva AI ${enriched.length}-Slide Engine)`,
    });
  } catch (err) {
    handleAiError(res, err);
  }
});

router.post('/canva-remix-slide', async (req: Request, res: Response) => {
  const ai = getAiClient();
  if (!ai) {
    res.status(503).json({
      error: 'Canva AI requires GEMINI_API_KEY configured in Settings > Secrets.',
    });
    return;
  }

  const title = typeof req.body?.title === 'string' ? req.body.title.trim() : '';
  const slideText = typeof req.body?.slideText === 'string' ? req.body.slideText.trim() : '';
  const stylePreset = typeof req.body?.stylePreset === 'string' ? req.body.stylePreset : 'gemini_modern';
  const targetLayout = typeof req.body?.targetLayout === 'string' ? req.body.targetLayout : 'Auto';

  if (!title && !slideText) {
    res.status(400).json({ error: 'Active slide has no title or text to remix.' });
    return;
  }

  const presetTheme = CANVA_STYLE_PRESETS[stylePreset] ?? CANVA_STYLE_PRESETS.gemini_modern;
  const catalogDescription = Object.entries(STUDIO_VISUAL_CATALOG)
    .map(([key, val]) => `- "${key}": ${val.label}`)
    .join('\n');

  try {
    const { response, modelUsed } = await generateContentResilient(ai, {
      contents: `Remix and elevate this existing slide into a fresh Canva visual composition without losing factual accuracy:
Current Title: "${title}"
Current Content:
${slideText.slice(0, 3500)}

Target Layout: ${targetLayout === 'Auto' ? 'Pick the best visual layout from canva_bento_cards, canva_split_editorial, canva_data_story, canva_timeline_flow, canva_quote_feature, canva_comparison_matrix, canva_hero_cover' : targetLayout}
Visual Style: ${presetTheme.label}

Curated photo keys:
${catalogDescription}

Preserve the source language (Arabic stays rich Arabic RTL, English stays English).`,
      config: {
        thinkingConfig: { thinkingLevel: ThinkingLevel.MEDIUM },
        systemInstruction:
          'You are a Canva Magic Layout Designer. Upgrade plain slide content into crisp Bento cards, framed editorial visuals, charts, timelines, or comparison tables. Set isRtl true if text is Arabic.',
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            isRtl: { type: Type.BOOLEAN },
            slide: CANVA_SLIDE_ITEM_SCHEMA,
          },
          required: ['isRtl', 'slide'],
        },
      },
    });

    const parsed = JSON.parse((response.text ?? '{}').trim()) as {
      isRtl: boolean;
      slide: CanvaMagicSlideSpec;
    };
    const isRtl = Boolean(parsed.isRtl) || /[\u0600-\u06FF]/.test(`${title} ${slideText}`);
    const [remixed] = enrichCanvaSlides([parsed.slide], isRtl, stylePreset, `${title} ${slideText}`);

    res.json({
      isRtl,
      palette: presetTheme,
      slide: remixed,
      modelUsed,
    });
  } catch (err) {
    handleAiError(res, err);
  }
});

// ==================== FAST CHUNKED PLAN + BATCH ROUTES (ANTI-TIMEOUT FOR UP TO 35 SLIDES) ====================

router.post('/agent-plan', async (req: Request, res: Response) => {
  const ai = getAiClient();
  if (!ai) {
    res.status(503).json({
      error: 'AI Agent requires GEMINI_API_KEY configured in Settings > Secrets.',
    });
    return;
  }

  const brief = typeof req.body?.brief === 'string' ? req.body.brief.trim() : '';
  const tone = typeof req.body?.tone === 'string' ? req.body.tone.trim() : 'Executive';
  const domain = typeof req.body?.domain === 'string' ? req.body.domain.trim() : 'Auto';
  const language = typeof req.body?.language === 'string' ? req.body.language.trim() : 'Auto';
  const depth = typeof req.body?.depth === 'string' ? req.body.depth.trim() : 'deep';
  const includeWebResearch = req.body?.includeWebResearch !== false;
  const slideCount = clampSlideCount(req.body?.slideCount, 10, 4, MAX_AI_SLIDES);
  const currentTitle = typeof req.body?.currentTitle === 'string' ? req.body.currentTitle.trim() : '';

  if (!brief) {
    res.status(400).json({ error: 'Please describe the presentation you want the AI Agent to build.' });
    return;
  }

  const langRule =
    language === 'Auto'
      ? 'Detect the exact language of the user prompt. If Arabic, write ALL titles, chapters, focus lines, and summary in eloquent Modern Standard Arabic.'
      : `Write ALL outline titles, chapters, and summary in ${language}.`;

  const availableThemes =
    '"slate-executive", "obsidian-lab", "oxford-ivory", "nordic-emerald", "cartography-steel", "gemini-sky-studio", "royal-arabesque", "botanical-esg", "editorial-terracotta"';

  let researchDossier = '';
  const sources: { title: string; uri: string }[] = [];

  try {
    if (includeWebResearch) {
      try {
        const grounded = await ai.models.generateContent({
          model: PRIMARY_MODEL,
          contents: `Research brief for ${slideCount}-slide deck: "${brief}" (Domain: ${domain}, Tone: ${tone}). Summarize key real-world metrics, comparative datasets, and authoritative facts.`,
          config: {
            thinkingConfig: { thinkingLevel: ThinkingLevel.LOW },
            tools: [{ googleSearch: {} }],
            systemInstruction: `You are a Principal Research Analyst. ${langRule}`,
          },
        });
        researchDossier = (grounded.text ?? '').trim();
        const chunks = grounded.candidates?.[0]?.groundingMetadata?.groundingChunks;
        if (Array.isArray(chunks)) {
          for (const chunk of chunks) {
            const web = (chunk as { web?: { uri?: string; title?: string } }).web;
            if (web && isSafeHttpUrl(web.uri)) {
              sources.push({
                title: (web.title || web.uri).slice(0, 80),
                uri: web.uri,
              });
            }
          }
        }
      } catch {
        // Optional grounded search skipped
      }
    }

    const blueprintPrompt = `Create a cohesive, non-repetitive ${slideCount}-slide master presentation blueprint for:
Brief: "${brief}"
Domain: ${domain} | Tone: ${tone} | Depth: ${depth}
${currentTitle ? `Deck context: "${currentTitle}"` : ''}
${researchDossier ? `\nResearch Highlights:\n${researchDossier.slice(0, 5000)}` : ''}

Plan EXACTLY ${slideCount} sequential slides across logical chapters:
- Slide 1 must be layout "hero_visual"
- Mix varied layouts evenly: "executive_visual", "bento_grid", "stat_analysis", "bullets_chart", "kpi_grid", "comparison_table", "roadmap", "equation_insight"
- Slide ${slideCount} must be layout "conclusion_visual"`;

    const { response: blueprintResp, modelUsed } = await generateContentResilient(ai, {
      contents: blueprintPrompt,
      config: {
        thinkingConfig: { thinkingLevel: ThinkingLevel.LOW },
        systemInstruction: `You are an elite Presentation Architect. ${langRule} Choose themeId from: ${availableThemes}. Set isRtl true for Arabic/Hebrew.`,
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            deckTitle: { type: Type.STRING },
            themeId: { type: Type.STRING },
            isRtl: { type: Type.BOOLEAN },
            agentSummary: { type: Type.STRING },
            outline: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  slideNumber: { type: Type.INTEGER },
                  chapter: { type: Type.STRING },
                  title: { type: Type.STRING },
                  layout: { type: Type.STRING },
                  focus: { type: Type.STRING },
                },
                required: ['slideNumber', 'chapter', 'title', 'layout', 'focus'],
              },
            },
          },
          required: ['deckTitle', 'themeId', 'isRtl', 'agentSummary', 'outline'],
        },
      },
    });

    const plan = JSON.parse((blueprintResp.text ?? '{}').trim()) as {
      deckTitle: string;
      themeId: string;
      isRtl: boolean;
      agentSummary: string;
      outline: MasterPlanSlide[];
    };

    const fullOutline = Array.isArray(plan.outline) ? plan.outline.slice(0, slideCount) : [];
    while (fullOutline.length < slideCount) {
      const n = fullOutline.length + 1;
      fullOutline.push({
        slideNumber: n,
        chapter: 'Analysis',
        title: n === slideCount ? 'Strategic Conclusions & Next Steps' : `Deep-Dive Section ${n}`,
        layout: n === slideCount ? 'conclusion_visual' : n % 3 === 0 ? 'stat_analysis' : 'executive_visual',
        focus: `Detailed empirical evidence and benchmarks for segment ${n} of "${brief}".`,
      });
    }

    const uniqueSources = Array.from(new Map(sources.map((s) => [s.uri, s])).values()).slice(0, 8);
    res.json({
      deckTitle: plan.deckTitle || brief.slice(0, 48),
      themeId: plan.themeId || 'gemini-sky-studio',
      isRtl: Boolean(plan.isRtl),
      agentSummary: plan.agentSummary || `Planned ${slideCount} slides.`,
      researchDossier: researchDossier.slice(0, 6000),
      sources: uniqueSources,
      outline: fullOutline,
      modelUsed,
    });
  } catch (err) {
    handleAiError(res, err);
  }
});

router.post('/agent-batch', async (req: Request, res: Response) => {
  const ai = getAiClient();
  if (!ai) {
    res.status(503).json({
      error: 'AI Agent requires GEMINI_API_KEY configured in Settings > Secrets.',
    });
    return;
  }

  const deckTitle = typeof req.body?.deckTitle === 'string' ? req.body.deckTitle.trim() : 'Presentation';
  const brief = typeof req.body?.brief === 'string' ? req.body.brief.trim() : '';
  const domain = typeof req.body?.domain === 'string' ? req.body.domain.trim() : 'Auto';
  const language = typeof req.body?.language === 'string' ? req.body.language.trim() : 'Auto';
  const visualStyle = typeof req.body?.visualStyle === 'string' ? req.body.visualStyle.trim() : 'canva_bento';
  const isRtl = Boolean(req.body?.isRtl);
  const researchDossier = typeof req.body?.researchDossier === 'string' ? req.body.researchDossier : '';
  const outlineSlice = Array.isArray(req.body?.outlineSlice)
    ? (req.body.outlineSlice as MasterPlanSlide[]).slice(0, 10)
    : [];

  if (!brief || outlineSlice.length === 0) {
    res.status(400).json({ error: 'Missing brief or slide outline batch.' });
    return;
  }

  const langRule =
    language === 'Auto'
      ? isRtl
        ? 'Write ALL titles, subtitles, bullets, KPI labels, table headers/cells, chart titles/series/labels, roadmap phases, and speaker notes in eloquent Modern Standard Arabic.'
        : 'Match the exact language of the brief across all fields.'
      : `Write ALL slide content, chart labels, table headers, and speaker notes in ${language}.`;

  const catalogDescription = Object.entries(STUDIO_VISUAL_CATALOG)
    .map(([key, val]) => `- "${key}": ${val.label}`)
    .join('\n');

  const styleInstruction =
    visualStyle === 'canva_bento'
      ? 'Prefer Canva-style visual variety ("bento_grid", "hero_visual", "executive_visual", "stat_analysis", "bullets_chart", "comparison_table", "roadmap", "equation_insight", "conclusion_visual") with frameShape ("rounded", "squircle", "arch", "circle", "hexagon") and concise pill badgeText.'
      : 'Use crisp executive layouts with factual depth and statistics.';

  try {
    const batchSpecText = outlineSlice
      .map(
        (item) =>
          `Slide ${item.slideNumber} [${item.chapter}] — Layout: ${item.layout} | Title: "${item.title}" | Focus: ${item.focus}`
      )
      .join('\n');

    const { response: batchResp, modelUsed } = await generateContentResilient(ai, {
      contents: `Deck Title: "${deckTitle}"
Brief: "${brief}"
Generate FULL, information-rich slide payloads ONLY for these ${outlineSlice.length} slides in exact order:
${batchSpecText}

${researchDossier ? `Quantitative Research Context:\n${researchDossier.slice(0, 5500)}` : ''}

Curated imageKey catalog:
${catalogDescription}

CRITICAL RULES:
- Produce concrete quantitative content (12–22 words per bullet, 3–4 bullets where appropriate).
- ${styleInstruction}
- On every "stat_analysis" or "bullets_chart" slide, include 5–8 chart labels and 2 quantitative numeric series arrays.
- On "kpi_grid" or "bento_grid" slides, include 3 quantitative kpis.
- On "comparison_table" slides, include 4 tableHeaders and 4 tableRows.
- Include speakerNotes (45–75 words) on every slide.`,
      config: {
        thinkingConfig: { thinkingLevel: ThinkingLevel.LOW },
        systemInstruction: `You are an elite Specialized Presentation Architect & Statistical Storyteller. ${langRule}`,
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            slides: {
              type: Type.ARRAY,
              items: AGENT_SLIDE_ITEM_SCHEMA,
            },
          },
          required: ['slides'],
        },
      },
    });

    const parsed = JSON.parse((batchResp.text ?? '{"slides":[]}').trim()) as {
      slides?: RawAgentSlide[];
    };
    const enriched = enrichAgentSlides(
      Array.isArray(parsed.slides) ? parsed.slides : [],
      isRtl,
      domain,
      brief
    );

    res.json({ slides: enriched, modelUsed });
  } catch (err) {
    handleAiError(res, err);
  }
});

router.post('/canva-magic-plan', async (req: Request, res: Response) => {
  const ai = getAiClient();
  if (!ai) {
    res.status(503).json({
      error: 'Canva AI requires GEMINI_API_KEY configured in Settings > Secrets.',
    });
    return;
  }

  const prompt = typeof req.body?.prompt === 'string' ? req.body.prompt.trim() : '';
  const stylePreset = typeof req.body?.stylePreset === 'string' ? req.body.stylePreset : 'gemini_modern';
  const language = typeof req.body?.language === 'string' ? req.body.language : 'Auto';
  const slideCount = clampSlideCount(req.body?.slideCount, 10, 1, MAX_AI_SLIDES);
  const customBrandKit = req.body?.brandKit as
    | { colors?: string[]; headingFont?: string; bodyFont?: string }
    | undefined;

  if (!prompt) {
    res.status(400).json({ error: 'Please describe the Canva design or presentation you want to create.' });
    return;
  }

  const presetTheme = CANVA_STYLE_PRESETS[stylePreset] ?? CANVA_STYLE_PRESETS.gemini_modern;
  const resolvedPalette =
    customBrandKit && Array.isArray(customBrandKit.colors) && customBrandKit.colors.length >= 2
      ? {
          ...presetTheme,
          accent: customBrandKit.colors[1] || presetTheme.accent,
          chartPalette: customBrandKit.colors,
          headingFont: customBrandKit.headingFont || presetTheme.headingFont,
          bodyFont: customBrandKit.bodyFont || presetTheme.bodyFont,
        }
      : presetTheme;

  const langRule =
    language === 'Auto'
      ? 'Detect the exact language of the user brief. If Arabic, output titles/chapters/focus in eloquent Arabic and set isRtl = true.'
      : `Write ALL outline fields in ${language}. Set isRtl = ${language.toLowerCase().includes('arabic')}.`;

  try {
    const { response: planResp, modelUsed } = await generateContentResilient(ai, {
      contents: `Plan a cohesive, chapter-organized ${slideCount}-slide Canva visual deck for: "${prompt}".
Style Direction: ${presetTheme.label}.
Assign each slide (1..${slideCount}) a distinct title, chapter, focus, and varied Canva layout from:
"canva_hero_cover", "canva_bento_cards", "canva_split_editorial", "canva_data_story", "canva_timeline_flow", "canva_quote_feature", "canva_comparison_matrix".
Slide 1 MUST be "canva_hero_cover".`,
      config: {
        thinkingConfig: { thinkingLevel: ThinkingLevel.LOW },
        systemInstruction: `You are a Master Canva Presentation Architect. ${langRule}`,
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            designTitle: { type: Type.STRING },
            designMood: { type: Type.STRING },
            isRtl: { type: Type.BOOLEAN },
            outline: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  slideNumber: { type: Type.INTEGER },
                  chapter: { type: Type.STRING },
                  title: { type: Type.STRING },
                  layout: { type: Type.STRING },
                  focus: { type: Type.STRING },
                },
                required: ['slideNumber', 'chapter', 'title', 'layout', 'focus'],
              },
            },
          },
          required: ['designTitle', 'designMood', 'isRtl', 'outline'],
        },
      },
    });

    const plan = JSON.parse((planResp.text ?? '{}').trim()) as {
      designTitle: string;
      designMood: string;
      isRtl: boolean;
      outline: MasterPlanSlide[];
    };

    const fullOutline = Array.isArray(plan.outline) ? plan.outline.slice(0, slideCount) : [];
    const fallbackLayouts = [
      'canva_split_editorial',
      'canva_bento_cards',
      'canva_data_story',
      'canva_timeline_flow',
      'canva_comparison_matrix',
      'canva_quote_feature',
    ];
    while (fullOutline.length < slideCount) {
      const n = fullOutline.length + 1;
      fullOutline.push({
        slideNumber: n,
        chapter: 'Visual Narrative',
        title: `Slide ${n}`,
        layout: fallbackLayouts[n % fallbackLayouts.length],
        focus: `Develop chapter insight #${n} for "${prompt}".`,
      });
    }

    res.json({
      designTitle: plan.designTitle || prompt.slice(0, 48),
      designMood: plan.designMood || presetTheme.label,
      isRtl: Boolean(plan.isRtl) || /[\u0600-\u06FF]/.test(prompt),
      palette: resolvedPalette,
      outline: fullOutline,
      modelUsed,
    });
  } catch (err) {
    handleAiError(res, err);
  }
});

router.post('/canva-magic-batch', async (req: Request, res: Response) => {
  const ai = getAiClient();
  if (!ai) {
    res.status(503).json({
      error: 'Canva AI requires GEMINI_API_KEY configured in Settings > Secrets.',
    });
    return;
  }

  const designTitle = typeof req.body?.designTitle === 'string' ? req.body.designTitle : 'Canva Deck';
  const prompt = typeof req.body?.prompt === 'string' ? req.body.prompt.trim() : '';
  const stylePreset = typeof req.body?.stylePreset === 'string' ? req.body.stylePreset : 'gemini_modern';
  const language = typeof req.body?.language === 'string' ? req.body.language : 'Auto';
  const isRtl = Boolean(req.body?.isRtl);
  const outlineSlice = Array.isArray(req.body?.outlineSlice)
    ? (req.body.outlineSlice as MasterPlanSlide[]).slice(0, 10)
    : [];

  if (!prompt || outlineSlice.length === 0) {
    res.status(400).json({ error: 'Missing prompt or outline slice for Canva batch.' });
    return;
  }

  const langRule =
    language === 'Auto'
      ? isRtl
        ? 'Output ALL titles, subtitles, badges, quotes, KPI labels, chart labels, table headers/rows, and speaker notes in eloquent Arabic.'
        : 'Match the language of the brief across all text fields.'
      : `Write ALL slide text in ${language}.`;

  const catalogDescription = Object.entries(STUDIO_VISUAL_CATALOG)
    .map(([key, val]) => `- "${key}": ${val.label}`)
    .join('\n');

  try {
    const specLines = outlineSlice
      .map(
        (item) =>
          `Slide ${item.slideNumber} [${item.chapter}] — Layout: ${item.layout} | Title: "${item.title}" | Focus: ${item.focus}`
      )
      .join('\n');

    const { response: batchResp, modelUsed } = await generateContentResilient(ai, {
      contents: `Deck Title: "${designTitle}"
Brief: "${prompt}"
Generate FULL Canva visual slide payloads ONLY for these ${outlineSlice.length} slides:
${specLines}

Available imageKey catalog:
${catalogDescription}

Include concrete facts, kpis for bento cards, numeric chart series (5-7 data points, 2 series) for data_story slides, steps for timeline_flow, tableHeaders+tableRows for comparison_matrix, matching imageKey + frameShape, and speakerNotes on every slide.`,
      config: {
        thinkingConfig: { thinkingLevel: ThinkingLevel.LOW },
        systemInstruction: `You are a Canva Visual Presentation Designer. ${langRule}`,
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            slides: {
              type: Type.ARRAY,
              items: CANVA_SLIDE_ITEM_SCHEMA,
            },
          },
          required: ['slides'],
        },
      },
    });

    const parsed = JSON.parse((batchResp.text ?? '{"slides":[]}').trim()) as {
      slides?: CanvaMagicSlideSpec[];
    };
    const enriched = enrichCanvaSlides(
      Array.isArray(parsed.slides) ? parsed.slides : [],
      isRtl,
      stylePreset,
      prompt
    );

    res.json({ slides: enriched, modelUsed });
  } catch (err) {
    handleAiError(res, err);
  }
});

export default router;
