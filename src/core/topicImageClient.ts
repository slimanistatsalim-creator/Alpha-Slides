export interface WebImageSearchResult {
  id: string;
  title: string;
  thumbUrl: string;
  fullUrl: string;
  width: number;
  height: number;
  source: 'Wikimedia' | 'Wikipedia' | 'Openverse' | 'NASA' | 'Archive' | 'ArtInstitute';
  attribution: string;
}

export type FreeImageEngineId =
  | 'auto'
  | 'deepseek_janus_pro'
  | 'nvidia_flux_schnell'
  | 'nvidia_flux_dev'
  | 'nvidia_sd35_large'
  | 'qwen_image'
  | 'kwai_kolors'
  | 'hf_flux_dev'
  | 'hf_flux_kontext'
  | 'hf_z_image_turbo'
  | 'hf_flux_schnell'
  | 'hf_flux_merged'
  | 'hf_sdxl_flash'
  | 'hf_sd35_large_turbo'
  | 'hf_sana_sprint'
  | 'hf_lumina_2'
  | 'hf_omnigen'
  | 'hf_sdxl_lightning'
  | 'pollinations_flux'
  | 'pollinations_turbo'
  | 'pollinations_sana'
  | 'vector_unified';

export const FREE_IMAGE_ENGINE_OPTIONS: Array<{
  id: FreeImageEngineId;
  labelAr: string;
  labelEn: string;
}> = [
  { id: 'auto', labelAr: 'تلقائي ذكي (NVIDIA + DeepSeek + Qwen + FLUX + SD3.5)', labelEn: 'Smart Auto (NVIDIA + DeepSeek + Qwen + FLUX + SD3.5)' },
  { id: 'hf_sd35_large_turbo', labelAr: 'Stable Diffusion 3.5 Large Turbo (مجاني فائق السرعة)', labelEn: 'Stable Diffusion 3.5 Large Turbo (Free Fast)' },
  { id: 'hf_sana_sprint', labelAr: 'NVIDIA SanaSprint (مجاني عالي الدقة)', labelEn: 'NVIDIA SanaSprint (Free High-Res)' },
  { id: 'hf_lumina_2', labelAr: 'Lumina-Image 2.0 (مجاني واقعي)', labelEn: 'Lumina-Image 2.0 (Free Photoreal)' },
  { id: 'hf_omnigen', labelAr: 'OmniGen (مجاني شامل للرسم والتعديل)', labelEn: 'OmniGen (Free Unified Gen)' },
  { id: 'hf_sdxl_lightning', labelAr: 'SDXL-Lightning (مجاني 4 خطوات)', labelEn: 'SDXL-Lightning (Free 4-Step)' },
  { id: 'deepseek_janus_pro', labelAr: 'DeepSeek Janus-Pro 7B (ديب سيك مجاني)', labelEn: 'DeepSeek Janus-Pro 7B (Free)' },
  { id: 'nvidia_flux_schnell', labelAr: 'NVIDIA FLUX.1 Schnell (إنفيديا سريع)', labelEn: 'NVIDIA FLUX.1 Schnell (Fast NIM)' },
  { id: 'nvidia_flux_dev', labelAr: 'NVIDIA FLUX.1 Dev (إنفيديا جودة عالية)', labelEn: 'NVIDIA FLUX.1 Dev (High Detail NIM)' },
  { id: 'nvidia_sd35_large', labelAr: 'NVIDIA SD 3.5 Large (إنفيديا ستيبل 3.5)', labelEn: 'NVIDIA SD 3.5 Large (NIM)' },
  { id: 'qwen_image', labelAr: 'Qwen-Image (علي بابا مجاني)', labelEn: 'Qwen-Image (Alibaba Free)' },
  { id: 'kwai_kolors', labelAr: 'Kwai Kolors (كولورز مجاني)', labelEn: 'Kwai Kolors (Free)' },
  { id: 'hf_flux_dev', labelAr: 'FLUX.1 Dev (رسمي مجاني)', labelEn: 'FLUX.1 Dev (Official Free)' },
  { id: 'pollinations_flux', labelAr: 'Pollinations FLUX (تفاصيل عالية)', labelEn: 'Pollinations FLUX (High Detail)' },
  { id: 'pollinations_turbo', labelAr: 'Pollinations SDXL Turbo (فائق السرعة)', labelEn: 'Pollinations SDXL Turbo (Fast)' },
  { id: 'pollinations_sana', labelAr: 'Pollinations SANA (تناسق فني)', labelEn: 'Pollinations SANA (Artistic)' },
  { id: 'hf_z_image_turbo', labelAr: 'Z-Image Turbo (متصفح مجاني)', labelEn: 'Z-Image Turbo (Free Browser)' },
  { id: 'hf_flux_kontext', labelAr: 'FLUX.1 Kontext (تثبيت الشخصية بالصورة)', labelEn: 'FLUX.1 Kontext (Reference Lock)' },
  { id: 'hf_flux_schnell', labelAr: 'FLUX.1 Schnell (مجاني فائق السرعة)', labelEn: 'FLUX.1 Schnell (Fast Free)' },
  { id: 'hf_flux_merged', labelAr: 'FLUX.1 Merged (تفاصيل فنية عالية)', labelEn: 'FLUX.1 Merged (Rich Detail)' },
  { id: 'hf_sdxl_flash', labelAr: 'SDXL Flash (كوميكس وأنمي مجاني)', labelEn: 'SDXL Flash (Comic & Anime)' },
  { id: 'vector_unified', labelAr: 'رسم فيكتور موحّد (SVG فوري)', labelEn: 'Unified Vector Art (Instant SVG)' },
];

export interface GeneratedTopicImageResult {
  dataUrl: string;
  mimeType: string;
  byteLength?: number;
  promptUsed: string;
  provider: string;
  attribution?: string;
  seedUsed?: number;
}

function roundDim16(val: number, min = 512, max = 1024): number {
  const clamped = Math.max(min, Math.min(max, Math.round(val)));
  return Math.max(min, Math.round(clamped / 16) * 16);
}

function dimsForAspect(aspectRatio?: string): { width: number; height: number } {
  if (aspectRatio === '9:16') return { width: 768, height: 1152 };
  if (aspectRatio === '1:1') return { width: 1024, height: 1024 };
  if (aspectRatio === '4:3') return { width: 1024, height: 768 };
  return { width: 1024, height: 640 };
}

async function blobToDataUrl(blob: Blob): Promise<string> {
  return await new Promise<string>((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result || ''));
    reader.onerror = () => reject(new Error('Failed to read image blob'));
    reader.readAsDataURL(blob);
  });
}

function extractGradioUrlFromSse(sseText: string): string | null {
  const findUrl = (node: unknown): string | null => {
    if (!node || typeof node !== 'object') return null;
    if (Array.isArray(node)) {
      for (const el of node) {
        const hit = findUrl(el);
        if (hit) return hit;
      }
      return null;
    }
    const obj = node as Record<string, unknown>;
    if (typeof obj.url === 'string' && /^https?:\/\//i.test(obj.url)) {
      return obj.url;
    }
    if (obj.image && typeof obj.image === 'object') {
      const nested = findUrl(obj.image);
      if (nested) return nested;
    }
    return null;
  };
  const lines = sseText.split(/\r?\n/);
  let currentEvent = '';
  for (const line of lines) {
    if (line.startsWith('event:')) {
      currentEvent = line.slice(6).trim();
    } else if (line.startsWith('data:') && currentEvent === 'complete') {
      try {
        const parsed = JSON.parse(line.slice(5).trim()) as unknown;
        const url = findUrl(parsed);
        if (url) return url;
      } catch {
        // skip
      }
    }
  }
  return null;
}

async function runBrowserGradioSpace(
  baseUrl: string,
  endpoint: string,
  dataPayload: unknown[]
): Promise<{ dataUrl: string; mimeType: string; byteLength: number }> {
  const callResp = await fetch(`${baseUrl}/gradio_api/call${endpoint}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ data: dataPayload }),
    signal: AbortSignal.timeout(7_000),
  });
  if (!callResp.ok) throw new Error(`Space call HTTP ${callResp.status}`);
  const callJson = (await callResp.json()) as { event_id?: string };
  if (!callJson?.event_id) throw new Error('Missing event_id');
  const sseResp = await fetch(`${baseUrl}/gradio_api/call${endpoint}/${encodeURIComponent(callJson.event_id)}`, {
    signal: AbortSignal.timeout(12_000),
  });
  if (!sseResp.ok) throw new Error(`SSE HTTP ${sseResp.status}`);
  const sseText = await sseResp.text();
  if (sseText.includes('event: error')) throw new Error('Space worker error');
  const imgUrl = extractGradioUrlFromSse(sseText);
  if (!imgUrl) throw new Error('No output image URL');
  const imgResp = await fetch(imgUrl, { signal: AbortSignal.timeout(12_000) });
  if (!imgResp.ok) throw new Error(`Image fetch HTTP ${imgResp.status}`);
  const blob = await imgResp.blob();
  if (!blob.type.startsWith('image/') || blob.size < 128) {
    throw new Error('Invalid image response');
  }
  const dataUrl = await blobToDataUrl(blob);
  return { dataUrl, mimeType: blob.type, byteLength: blob.size };
}

/**
 * Compacts structured story panel prompts for free diffusion engines (FLUX/Turbo/SANA)
 * using scene-first ordering: exact scene action & setting FIRST, active character
 * visual looks SECOND, concise locked art style THIRD, and ZERO raw hex clutter.
 */
export function compactPollinationsPrompt(raw: string, maxLen = 440): string {
  const input = String(raw || '').replace(/\s+/g, ' ').trim();
  if (!input) return '';

  const styleMatch = input.match(/SINGLE (?:UNIFIED|LOCKED) ART STYLE(?:\s*\(([^)]+)\))?:\s*([^.]*)/i);
  const sceneMatch = input.match(/SCENE & COMPOSITION\s*\(([^)]+)\):\s*(.*?)(?=\.\s*(?:CHARACTERS IN THIS SCENE|Locked palette:|Color palette:|Zero text|No text)|$)/i);
  const charMatch = input.match(/CHARACTERS IN THIS SCENE(?:\s*\([^)]+\))?:\s*(.*?)(?=\.\s*(?:Locked palette:|Color palette:|Zero text|No text)|$)/i);

  if (sceneMatch) {
    const comp = sceneMatch[1].replace(/,\s*mood\s+/i, ', ').trim();
    const sceneText = sceneMatch[2].replace(/#[0-9a-f]{3,8}/gi, '').replace(/\s+/g, ' ').trim();
    const charRaw = charMatch
      ? charMatch[1]
          .split(';')
          .map((seg) => seg.trim().replace(/^[^\x00-\x7F][^:]{0,48}:\s*/g, ''))
          .filter(Boolean)
          .join('; ')
          .replace(/\s+/g, ' ')
          .trim()
      : '';
    const styleLabel = styleMatch?.[1]?.trim() || '';
    const styleCueRaw = styleMatch?.[2]?.replace(/\bno\s+text\b/gi, '').replace(/\s+/g, ' ').trim() || '';
    const styleCore = [styleLabel, styleCueRaw.split(',').slice(0, 3).join(',')].filter(Boolean).join(' ').slice(0, 96);
    const tail = 'no text, no speech bubbles';

    // Allocate strict character budget so scene action and character outfits NEVER get cut off!
    const fixedLen = (styleCore ? styleCore.length + 2 : 0) + tail.length + 2;
    const avail = Math.max(120, maxLen - fixedLen);
    const charBudget = charRaw ? Math.min(charRaw.length, Math.max(95, Math.floor(avail * 0.4))) : 0;
    const sceneBudget = Math.max(90, avail - charBudget - (charRaw ? 2 : 0));

    const scenePiece = `${comp ? `${comp}: ` : ''}${sceneText}`.slice(0, sceneBudget).replace(/[,\s;]+$/, '');
    const charPiece = charRaw ? charRaw.slice(0, charBudget).replace(/[,\s;]+$/, '') : '';

    return [scenePiece, charPiece, styleCore, tail]
      .filter(Boolean)
      .join('. ')
      .replace(/\s+/g, ' ')
      .trim()
      .slice(0, maxLen);
  }

  return input
    .replace(/Locked palette:[^.]*\.?/gi, '')
    .replace(/Color palette:[^.]*\.?/gi, '')
    .replace(/#[0-9a-f]{3,8}\b/gi, '')
    .replace(/SINGLE (?:UNIFIED|LOCKED) ART STYLE(?:\s*\([^)]+\))?:\s*/gi, '')
    .replace(/CHARACTERS IN THIS SCENE\s*\([^)]+\):\s*/gi, '')
    .replace(/Zero text, zero speech bubbles, coherent single-artist visual style\./gi, 'no text, no bubbles')
    .replace(/\s*,\s*,+/g, ', ')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, maxLen);
}

async function tryBrowserDirectRasterEngines(params: {
  promptUsed: string;
  seed: number;
  aspectRatio?: string;
  quality?: 'balanced' | 'high';
  imageEngine?: FreeImageEngineId;
  referenceImageDataUrl?: string;
}): Promise<{ result: GeneratedTopicImageResult | null; retryAfterSec: number }> {
  if (typeof window === 'undefined') return { result: null, retryAfterSec: 0 };
  const { width, height } = dimsForAspect(params.aspectRatio);
  const w = roundDim16(Math.min(width, 896), 512, 896);
  const h = roundDim16(Math.round((w * height) / Math.max(1, width)), 448, 896);
  const engine = params.imageEngine || 'auto';

  type DirectCandidate =
    | 'hf_flux_kontext'
    | 'deepseek_janus_pro'
    | 'qwen_image'
    | 'kwai_kolors'
    | 'hf_flux_dev'
    | 'pollinations_flux'
    | 'pollinations_turbo'
    | 'pollinations_sana'
    | 'hf_z_image_turbo'
    | 'hf_flux_schnell'
    | 'hf_flux_merged'
    | 'hf_sd35_large_turbo'
    | 'hf_sana_sprint'
    | 'hf_lumina_2'
    | 'hf_omnigen'
    | 'hf_sdxl_lightning';

  const order: DirectCandidate[] = [];
  const push = (id: DirectCandidate) => {
    if (!order.includes(id)) order.push(id);
  };
  if (engine === 'hf_flux_kontext' && params.referenceImageDataUrl) push('hf_flux_kontext');
  if (engine === 'hf_sd35_large_turbo') push('hf_sd35_large_turbo');
  if (engine === 'hf_sana_sprint') push('hf_sana_sprint');
  if (engine === 'hf_lumina_2') push('hf_lumina_2');
  if (engine === 'hf_omnigen') push('hf_omnigen');
  if (engine === 'hf_sdxl_lightning') push('hf_sdxl_lightning');
  if (engine === 'deepseek_janus_pro') push('deepseek_janus_pro');
  if (engine === 'qwen_image' || engine === 'nvidia_sd35_large') push('qwen_image');
  if (engine === 'kwai_kolors') push('kwai_kolors');
  if (engine === 'hf_flux_dev' || engine === 'nvidia_flux_dev') push('hf_flux_dev');
  if (engine === 'nvidia_flux_schnell') push('hf_flux_schnell');
  if (engine === 'pollinations_turbo') push('pollinations_turbo');
  if (engine === 'pollinations_sana') push('pollinations_sana');
  if (engine === 'hf_z_image_turbo') push('hf_z_image_turbo');
  if (engine === 'hf_flux_schnell') push('hf_flux_schnell');
  if (engine === 'hf_flux_merged') push('hf_flux_merged');
  push('hf_sd35_large_turbo');
  push('hf_sana_sprint');
  push('pollinations_flux');
  push('deepseek_janus_pro');
  push('qwen_image');
  push('hf_flux_schnell');
  push('hf_lumina_2');
  push('hf_sdxl_lightning');
  push('hf_z_image_turbo');

  let parsedRetrySec = 0;

  for (const cand of order) {
    try {
      if (cand === 'hf_flux_kontext' && params.referenceImageDataUrl) {
        const refBlob = await (await fetch(params.referenceImageDataUrl)).blob();
        const form = new FormData();
        form.append('files', refBlob, 'ref.png');
        const up = await fetch('https://black-forest-labs-flux-1-kontext-dev.hf.space/gradio_api/upload', {
          method: 'POST',
          body: form,
          signal: AbortSignal.timeout(8_000),
        });
        if (up.ok) {
          const paths = (await up.json()) as unknown;
          if (Array.isArray(paths) && typeof paths[0] === 'string') {
            const prompt = `Preserve ONLY the exact art style, linework, and color grading from the reference image (and keep the same face/clothes only for matching named character), while freely drawing the new scene, camera angle, background, and distinct characters described here. ${params.promptUsed}`.slice(0, 740);
            const img = await runBrowserGradioSpace(
              'https://black-forest-labs-flux-1-kontext-dev.hf.space',
              '/infer',
              [
                { path: paths[0], meta: { _type: 'gradio.FileData' } },
                prompt,
                params.seed,
                false,
                2.5,
                params.quality === 'high' ? 14 : 10,
              ]
            );
            return {
              result: { ...img, promptUsed: prompt, seedUsed: params.seed, provider: 'browser:hf-flux-kontext' },
              retryAfterSec: 0,
            };
          }
        }
      }
      if (cand === 'pollinations_flux' || cand === 'pollinations_turbo' || cand === 'pollinations_sana') {
        const pollModel =
          cand === 'pollinations_turbo' ? 'turbo' : cand === 'pollinations_sana' ? 'sana' : 'flux';
        const pollPrompt = compactPollinationsPrompt(params.promptUsed, 440);
        const pollUrl = `https://image.pollinations.ai/prompt/${encodeURIComponent(pollPrompt)}?width=${w}&height=${h}&model=${pollModel}&nologo=true&enhance=false&seed=${params.seed}`;
        const pResp = await fetch(pollUrl, { signal: AbortSignal.timeout(16_000) });
        if (pResp.ok) {
          const blob = await pResp.blob();
          if (blob.type.startsWith('image/') && blob.size > 512) {
            const dataUrl = await blobToDataUrl(blob);
            return {
              result: {
                dataUrl,
                mimeType: blob.type,
                byteLength: blob.size,
                promptUsed: params.promptUsed,
                seedUsed: params.seed,
                provider: `browser:pollinations-${pollModel}`,
              },
              retryAfterSec: 0,
            };
          }
        } else {
          const errSnippet = await pResp.text().catch(() => '');
          const retryHeader = Number(pResp.headers.get('retry-after') || 0);
          const match = errSnippet.slice(0, 300).match(/Retry after\s+(\d+)\s*s/i);
          if (match) {
            parsedRetrySec = Math.min(60, Math.max(3, Number(match[1]) + 1));
          } else if (retryHeader > 0) {
            parsedRetrySec = Math.min(60, Math.max(3, Math.ceil(retryHeader)));
          } else if (pResp.status === 402 || pResp.status === 429 || pResp.status === 503) {
            parsedRetrySec = 45;
          }
        }
      }
      if (cand === 'hf_z_image_turbo') {
        const zRes =
          params.aspectRatio === '9:16'
            ? '720x1280 ( 9:16 )'
            : params.aspectRatio === '1:1'
              ? '1024x1024 ( 1:1 )'
              : '1280x720 ( 16:9 )';
        const img = await runBrowserGradioSpace('https://tongyi-mai-z-image-turbo.hf.space', '/generate', [
          params.promptUsed,
          zRes,
          params.seed,
          8,
          3,
          false,
          [],
        ]);
        return {
          result: { ...img, promptUsed: params.promptUsed, seedUsed: params.seed, provider: 'browser:hf-z-image-turbo' },
          retryAfterSec: 0,
        };
      }
      if (cand === 'deepseek_janus_pro') {
        const janusPrompt = compactPollinationsPrompt(params.promptUsed, 440);
        const img = await runBrowserGradioSpace('https://deepseek-ai-janus-pro-7b.hf.space', '/generate_image', [
          janusPrompt,
          params.seed,
          5.0,
          1.0,
        ]);
        return {
          result: { ...img, promptUsed: janusPrompt, seedUsed: params.seed, provider: 'browser:deepseek-janus-pro-7b' },
          retryAfterSec: 0,
        };
      }
      if (cand === 'qwen_image') {
        const qRatio = ['1:1', '16:9', '9:16', '4:3'].includes(params.aspectRatio || '') ? params.aspectRatio! : '16:9';
        const img = await runBrowserGradioSpace('https://qwen-qwen-image.hf.space', '/infer', [
          params.promptUsed,
          params.seed,
          false,
          qRatio,
          4.0,
          params.quality === 'high' ? 24 : 18,
          false,
        ]);
        return {
          result: { ...img, promptUsed: params.promptUsed, seedUsed: params.seed, provider: 'browser:qwen-image' },
          retryAfterSec: 0,
        };
      }
      if (cand === 'kwai_kolors') {
        const img = await runBrowserGradioSpace('https://kwai-kolors-kolors.hf.space', '/infer', [
          params.promptUsed,
          null,
          0.5,
          'deformed, bad anatomy, text, speech bubbles, watermark, blurry',
          params.seed,
          false,
          w,
          h,
          5.0,
          params.quality === 'high' ? 22 : 16,
        ]);
        return {
          result: { ...img, promptUsed: params.promptUsed, seedUsed: params.seed, provider: 'browser:kwai-kolors' },
          retryAfterSec: 0,
        };
      }
      if (cand === 'hf_flux_dev') {
        const img = await runBrowserGradioSpace('https://black-forest-labs-flux-1-dev.hf.space', '/infer', [
          params.promptUsed,
          params.seed,
          false,
          w,
          h,
          3.5,
          params.quality === 'high' ? 22 : 16,
        ]);
        return {
          result: { ...img, promptUsed: params.promptUsed, seedUsed: params.seed, provider: 'browser:hf-flux-dev' },
          retryAfterSec: 0,
        };
      }
      if (cand === 'hf_flux_schnell') {
        let img: { dataUrl: string; mimeType: string; byteLength: number };
        try {
          img = await runBrowserGradioSpace('https://black-forest-labs-flux-1-schnell.hf.space', '/infer', [
            params.promptUsed,
            params.seed,
            false,
            w,
            h,
            4,
          ]);
        } catch {
          img = await runBrowserGradioSpace('https://evalstate-flux1-schnell.hf.space', '/infer', [
            params.promptUsed,
            params.seed,
            false,
            w,
            h,
            4,
          ]);
        }
        return {
          result: { ...img, promptUsed: params.promptUsed, seedUsed: params.seed, provider: 'browser:hf-flux-schnell' },
          retryAfterSec: 0,
        };
      }
      if (cand === 'hf_flux_merged') {
        const img = await runBrowserGradioSpace('https://multimodalart-flux-1-merged.hf.space', '/infer', [
          params.promptUsed,
          params.seed,
          false,
          w,
          h,
          3.5,
          params.quality === 'high' ? 8 : 6,
        ]);
        return {
          result: { ...img, promptUsed: params.promptUsed, seedUsed: params.seed, provider: 'browser:hf-flux-merged' },
          retryAfterSec: 0,
        };
      }
      if (cand === 'hf_sd35_large_turbo') {
        const img = await runBrowserGradioSpace(
          'https://stabilityai-stable-diffusion-3-5-large-turbo.hf.space',
          '/infer',
          [
            params.promptUsed,
            'deformed, bad anatomy, text, speech bubbles, watermark, blurry',
            params.seed,
            false,
            w,
            h,
            0,
            params.quality === 'high' ? 6 : 4,
          ]
        );
        return {
          result: { ...img, promptUsed: params.promptUsed, seedUsed: params.seed, provider: 'browser:hf-sd35-large-turbo' },
          retryAfterSec: 0,
        };
      }
      if (cand === 'hf_sana_sprint') {
        const img = await runBrowserGradioSpace('https://efficient-large-model-sanasprint.hf.space', '/infer', [
          params.promptUsed,
          '1.0',
          params.quality === 'high' ? 4 : 2,
          4.5,
          params.seed,
          false,
          w,
          h,
        ]);
        return {
          result: { ...img, promptUsed: params.promptUsed, seedUsed: params.seed, provider: 'browser:hf-sana-sprint' },
          retryAfterSec: 0,
        };
      }
      if (cand === 'hf_lumina_2') {
        const lumRes =
          params.aspectRatio === '9:16'
            ? '768x1344 (9:16)'
            : params.aspectRatio === '1:1'
              ? '1024x1024 (1:1)'
              : '1344x768 (16:9)';
        const img = await runBrowserGradioSpace('https://multimodalart-lumina-image-2-0.hf.space', '/generate_image', [
          params.promptUsed,
          'deformed, bad anatomy, text, watermark, blurry',
          lumRes,
          params.quality === 'high' ? 28 : 20,
          4.0,
          params.seed,
          false,
        ]);
        return {
          result: { ...img, promptUsed: params.promptUsed, seedUsed: params.seed, provider: 'browser:hf-lumina-2' },
          retryAfterSec: 0,
        };
      }
      if (cand === 'hf_omnigen') {
        const img = await runBrowserGradioSpace('https://shitao-omnigen.hf.space', '/generate_image', [
          params.promptUsed,
          null,
          null,
          null,
          h,
          w,
          2.5,
          1.6,
          params.quality === 'high' ? 32 : 24,
          params.seed,
          false,
          true,
          1024,
          false,
        ]);
        return {
          result: { ...img, promptUsed: params.promptUsed, seedUsed: params.seed, provider: 'browser:hf-omnigen' },
          retryAfterSec: 0,
        };
      }
      if (cand === 'hf_sdxl_lightning') {
        const img = await runBrowserGradioSpace('https://bytedance-sdxl-lightning.hf.space', '/generate_image', [
          params.promptUsed,
          '4-Step',
        ]);
        return {
          result: { ...img, promptUsed: params.promptUsed, seedUsed: params.seed, provider: 'browser:hf-sdxl-lightning' },
          retryAfterSec: 0,
        };
      }
    } catch {
      // try next direct browser raster generator
    }
  }
  return { result: null, retryAfterSec: parsedRetrySec || 45 };
}

let browserPollinationsCooldownUntil = 0;

export class RasterCooldownError extends Error {
  retryAfterSec: number;
  constructor(message: string, retryAfterSec = 45) {
    super(message);
    this.name = 'RasterCooldownError';
    this.retryAfterSec = retryAfterSec;
  }
}

export async function generateTopicImageDataUrl(params: {
  topic: string;
  subtitle?: string;
  styleNote?: string;
  negativeCue?: string;
  quality?: 'balanced' | 'high';
  aspectRatio?: '16:9' | '9:16' | '1:1' | '4:3';
  seed?: number;
  strictPrompt?: boolean;
  palette?: string[];
  characterSheet?: string;
  imageEngine?: FreeImageEngineId;
  referenceImageDataUrl?: string;
  requireRaster?: boolean;
  storyContext?: {
    storyTitle?: string;
    storyLogline?: string;
    genre?: string;
    panelTitle?: string;
    panelCaption?: string;
    panelDialogue?: string;
    cameraAngle?: string;
    mood?: string;
  };
}): Promise<GeneratedTopicImageResult> {
  const resp = await fetch('/api/courses/generate-topic-image', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(params),
  });
  const data = await resp.json().catch(() => ({}));
  if (resp.ok && data.dataUrl) {
    return data as GeneratedTopicImageResult;
  }

  let browserRetrySec = 0;
  // Fallback directly from user's own browser IP (CORS) when server IP quota is temporarily busy
  if (
    params.imageEngine !== 'vector_unified' &&
    typeof window !== 'undefined' &&
    Date.now() >= browserPollinationsCooldownUntil
  ) {
    const promptForClient =
      typeof data.promptUsed === 'string' && data.promptUsed
        ? data.promptUsed
        : [
            params.styleNote ? `SINGLE LOCKED ART STYLE: ${params.styleNote}` : '',
            params.characterSheet ? `IDENTICAL FIXED CHARACTERS: ${params.characterSheet}` : '',
            params.topic,
            'No text, no speech bubbles, no watermarks.',
          ]
            .filter(Boolean)
            .join('. ')
            .slice(0, 700);
    const directAttempt = await tryBrowserDirectRasterEngines({
      promptUsed: promptForClient,
      seed: Number(data.seedUsed) || params.seed || 424812,
      aspectRatio: params.aspectRatio,
      quality: params.quality,
      imageEngine: params.imageEngine,
      referenceImageDataUrl: params.referenceImageDataUrl,
    });
    if (directAttempt.result) return directAttempt.result;
    browserRetrySec = directAttempt.retryAfterSec || 45;
    browserPollinationsCooldownUntil = Date.now() + browserRetrySec * 1000;
  } else if (Date.now() < browserPollinationsCooldownUntil) {
    browserRetrySec = Math.ceil((browserPollinationsCooldownUntil - Date.now()) / 1000);
  }

  const serverRetrySec = Number(data.retryAfterSec) || 0;
  const waitSec =
    serverRetrySec > 0 && browserRetrySec > 0
      ? Math.max(serverRetrySec, browserRetrySec)
      : serverRetrySec || browserRetrySec || 45;

  if (resp.status === 429 || serverRetrySec > 0) {
    throw new RasterCooldownError(
      data.error || `Free raster image quota reached (retry after ${waitSec}s).`,
      waitSec
    );
  }

  throw new Error(
    data.error ||
      `Free raster image quota reached (${resp.status}). Wait ~${waitSec}s or switch to Unified Vector Art.`
  );
}

async function searchWikipediaClientDirect(
  query: string,
  lang: 'ar' | 'en'
): Promise<WebImageSearchResult[]> {
  try {
    const clean = query
      .replace(/[«»""''`~!@#$%^&*()+=[\]{};:|\\<>?/،؟]+/g, ' ')
      .replace(/\s+/g, ' ')
      .trim()
      .split(' ')
      .slice(0, 5)
      .join(' ');
    if (!clean) return [];
    const url = `https://${lang}.wikipedia.org/w/api.php?action=query&generator=search&gsrsearch=${encodeURIComponent(clean)}&gsrlimit=8&prop=pageimages&piprop=thumbnail|original&pithumbsize=900&format=json&origin=*`;
    const resp = await fetch(url);
    if (!resp.ok) return [];
    const json = (await resp.json()) as { query?: { pages?: Record<string, unknown> } };
    const pages = json?.query?.pages;
    if (!pages) return [];
    const out: WebImageSearchResult[] = [];
    for (const raw of Object.values(pages)) {
      const p = raw as {
        pageid?: number;
        title?: string;
        thumbnail?: { source?: string; width?: number; height?: number };
        original?: { source?: string; width?: number; height?: number };
      };
      const thumbUrl = p?.thumbnail?.source;
      const origUrl = p?.original?.source;
      if (!thumbUrl || /\.svg(?:\?|$)/i.test(thumbUrl)) continue;
      const fullUrl = origUrl && !/\.svg(?:\?|$)/i.test(origUrl) ? origUrl : thumbUrl;
      out.push({
        id: `wp_cli_${lang}_${p?.pageid ?? out.length}`,
        title: String(p?.title || 'Wikipedia Photo').slice(0, 80),
        thumbUrl,
        fullUrl,
        width: Number(p?.original?.width || p?.thumbnail?.width) || 0,
        height: Number(p?.original?.height || p?.thumbnail?.height) || 0,
        source: 'Wikipedia',
        attribution: `Wikipedia (${lang.toUpperCase()})`,
      });
    }
    return out;
  } catch {
    return [];
  }
}

async function searchWikimediaClientDirect(query: string): Promise<WebImageSearchResult[]> {
  try {
    const clean = query
      .replace(/[«»""''`~!@#$%^&*()+=[\]{};:|\\<>?/،؟]+/g, ' ')
      .replace(/\s+/g, ' ')
      .trim()
      .split(' ')
      .slice(0, 5)
      .join(' ');
    if (!clean) return [];
    const url = `https://commons.wikimedia.org/w/api.php?action=query&generator=search&gsrnamespace=6&gsrsearch=${encodeURIComponent(clean)}&gsrlimit=10&prop=imageinfo&iiprop=url|size|mime&iiurlwidth=900&format=json&origin=*`;
    const resp = await fetch(url);
    if (!resp.ok) return [];
    const json = (await resp.json()) as { query?: { pages?: Record<string, unknown> } };
    const pages = json?.query?.pages;
    if (!pages) return [];
    const out: WebImageSearchResult[] = [];
    for (const raw of Object.values(pages)) {
      const p = raw as {
        pageid?: number;
        title?: string;
        imageinfo?: Array<{ url?: string; thumburl?: string; width?: number; height?: number; mime?: string }>;
      };
      const info = p?.imageinfo?.[0];
      const thumbUrl = info?.thumburl || info?.url;
      const fullUrl = info?.url || info?.thumburl;
      if (!thumbUrl || !fullUrl || !/\.(?:jpe?g|png|webp|gif)(?:\?|$)/i.test(thumbUrl)) continue;
      const isRaster = ['image/jpeg', 'image/png', 'image/webp', 'image/gif'].includes(
        String(info?.mime || '').toLowerCase()
      );
      out.push({
        id: `wm_cli_${p?.pageid ?? out.length}`,
        title: String(p?.title || 'Wikimedia Photo').replace(/^File:/i, '').replace(/_/g, ' ').slice(0, 80),
        thumbUrl,
        fullUrl: isRaster ? fullUrl : thumbUrl,
        width: Number(info?.width) || 0,
        height: Number(info?.height) || 0,
        source: 'Wikimedia',
        attribution: 'Wikimedia Commons',
      });
    }
    return out;
  } catch {
    return [];
  }
}

export async function searchWebImages(params: {
  query: string;
  language?: string;
  limit?: number;
}): Promise<WebImageSearchResult[]> {
  const limit = params.limit ?? 12;
  let serverResults: WebImageSearchResult[] = [];
  let serverErr: Error | null = null;

  try {
    const resp = await fetch('/api/courses/search-web-images', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(params),
    });
    const data = await resp.json().catch(() => ({}));
    if (resp.ok && Array.isArray(data.results)) {
      serverResults = data.results as WebImageSearchResult[];
    } else if (!resp.ok) {
      serverErr = new Error(data.error || `HTTP ${resp.status}`);
    }
  } catch (err) {
    serverErr = err instanceof Error ? err : new Error('Search request failed');
  }

  // Supplement from user's own browser IP (via CORS origin=*) when server IP is throttled
  if (serverResults.length < Math.min(6, limit) && typeof window !== 'undefined') {
    const hasArabic = /[\u0600-\u06FF]/.test(params.query) || params.language === 'ar';
    const [wpAr, wpEn, wm] = await Promise.all([
      hasArabic ? searchWikipediaClientDirect(params.query, 'ar') : Promise.resolve([]),
      searchWikipediaClientDirect(params.query, 'en'),
      searchWikimediaClientDirect(params.query),
    ]);
    const seen = new Set(serverResults.map((r) => r.fullUrl));
    for (const item of [...wpAr, ...wpEn, ...wm]) {
      if (!seen.has(item.fullUrl)) {
        serverResults.push(item);
        seen.add(item.fullUrl);
      }
      if (serverResults.length >= limit) break;
    }
  }

  if (serverResults.length === 0 && serverErr) {
    throw serverErr;
  }
  return serverResults.slice(0, limit);
}

export async function fetchImageUrlAsDataUrl(url: string): Promise<{
  dataUrl: string;
  mimeType: string;
  byteLength: number;
  sourceUrl: string;
}> {
  const resp = await fetch('/api/courses/fetch-image-url', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ url }),
  });
  const data = await resp.json().catch(() => ({}));
  if (resp.ok && data.dataUrl) {
    return data as {
      dataUrl: string;
      mimeType: string;
      byteLength: number;
      sourceUrl: string;
    };
  }

  // Client-side CORS-enabled fallback (Wikimedia, NASA, Art Institute allow Access-Control-Allow-Origin: *)
  try {
    const directResp = await fetch(url);
    if (directResp.ok) {
      const blob = await directResp.blob();
      if (blob.type.startsWith('image/') && blob.size > 0 && blob.size <= 6 * 1024 * 1024) {
        const dataUrl = await new Promise<string>((resolve, reject) => {
          const reader = new FileReader();
          reader.onload = () => resolve(String(reader.result || ''));
          reader.onerror = () => reject(new Error('Failed to encode browser image'));
          reader.readAsDataURL(blob);
        });
        if (dataUrl.startsWith('data:image/')) {
          return {
            dataUrl,
            mimeType: blob.type,
            byteLength: blob.size,
            sourceUrl: url,
          };
        }
      }
    }
  } catch {
    // ignore browser fallback error and throw original server error
  }

  throw new Error(data.error || `HTTP ${resp.status}`);
}
