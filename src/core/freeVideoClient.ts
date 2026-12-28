export type FreeVideoModelId =
  | 'auto'
  | 'ltx_video_distilled'
  | 'wan21_t2v'
  | 'wan22_openking'
  | 'cogvideox_5b'
  | 'zeroscope_v2'
  | 'zeroscope_ff';

export interface FreeVideoModelOption {
  id: FreeVideoModelId;
  labelAr: string;
  labelEn: string;
  descriptionAr: string;
  descriptionEn: string;
  maxDurationSec: number;
  speedTagAr: string;
  speedTagEn: string;
}

export const FREE_VIDEO_MODEL_OPTIONS: FreeVideoModelOption[] = [
  {
    id: 'auto',
    labelAr: 'تلقائي ذكي (LTX-Video + Wan 2.1/2.2 + CogVideoX + Zeroscope)',
    labelEn: 'Smart Auto (LTX-Video + Wan 2.1/2.2 + CogVideoX + Zeroscope)',
    descriptionAr: 'يجرّب أفضل نموذج فيديو مفتوح المصدر متاح حالياً بشكل مجاني.',
    descriptionEn: 'Tries the fastest available free open-source video Space automatically.',
    maxDurationSec: 5,
    speedTagAr: 'ذكي',
    speedTagEn: 'Smart',
  },
  {
    id: 'ltx_video_distilled',
    labelAr: 'LTX-Video Distilled (مجاني سريع جداً)',
    labelEn: 'LTX-Video Distilled (Free Ultra-Fast)',
    descriptionAr: 'نموذج Lightricks الخفيف لتوليد لقطات فيديو حقيقية بسرعة عالية.',
    descriptionEn: 'Lightricks distilled model for rapid text-to-video clip synthesis.',
    maxDurationSec: 5,
    speedTagAr: 'الأسرع',
    speedTagEn: 'Fastest',
  },
  {
    id: 'wan21_t2v',
    labelAr: 'Wan 2.1 T2V (علي بابا مجاني)',
    labelEn: 'Wan 2.1 T2V (Alibaba Free)',
    descriptionAr: 'حركة سينمائية طبيعية وتفاصيل عالية من نموذج Wan-AI الرسمي.',
    descriptionEn: 'Smooth cinematic motion and sharp detail from official Wan-AI Space.',
    maxDurationSec: 5,
    speedTagAr: 'سينمائي',
    speedTagEn: 'Cinematic',
  },
  {
    id: 'wan22_openking',
    labelAr: 'Wan 2.2 HD (مجاني 720p)',
    labelEn: 'Wan 2.2 HD (Free 720p)',
    descriptionAr: 'مقاطع عالية الدقة من الجيل الأحدث لـ Wan عبر مساحة مجتمعية مجانية.',
    descriptionEn: 'High-definition clips via community Wan 2.2 generation Space.',
    maxDurationSec: 5,
    speedTagAr: 'HD',
    speedTagEn: 'HD',
  },
  {
    id: 'cogvideox_5b',
    labelAr: 'CogVideoX-5B (مجاني متماسك)',
    labelEn: 'CogVideoX-5B (Free Coherent)',
    descriptionAr: 'نموذج CogVideoX-5B المفتوح لتوليد مشاهد قصيرة متناسقة الحركة.',
    descriptionEn: 'Open-source CogVideoX-5B for coherent short video clips.',
    maxDurationSec: 5,
    speedTagAr: 'جودة عالية',
    speedTagEn: 'High Quality',
  },
  {
    id: 'zeroscope_v2',
    labelAr: 'Zeroscope v2 (مجاني خفيف)',
    labelEn: 'Zeroscope v2 (Free Lightweight)',
    descriptionAr: 'مناسب للقطات القصيرة الخالية من العلامات المائية.',
    descriptionEn: 'Lightweight watermark-free short text-to-video generation.',
    maxDurationSec: 4,
    speedTagAr: 'خفيف',
    speedTagEn: 'Light',
  },
  {
    id: 'zeroscope_ff',
    labelAr: 'Zeroscope XL (مجاني بديل)',
    labelEn: 'Zeroscope XL (Free Alt)',
    descriptionAr: 'مساحة بديلة سريعة لتوليد لقطات قصيرة عند ازدحام المساحات الأخرى.',
    descriptionEn: 'Backup Zeroscope Space when primary ZeroGPU queues are busy.',
    maxDurationSec: 4,
    speedTagAr: 'بديل',
    speedTagEn: 'Backup',
  },
];

export interface GeneratedFreeVideoClip {
  dataUrl: string;
  mimeType: string;
  byteLength: number;
  provider: string;
  promptUsed: string;
  seedUsed: number;
  durationSec: number;
  aspectRatio: '16:9' | '9:16' | '1:1';
}

export class FreeVideoQuotaError extends Error {
  status: number;
  attemptedProviders: string[];
  constructor(message: string, status = 503, attemptedProviders: string[] = []) {
    super(message);
    this.name = 'FreeVideoQuotaError';
    this.status = status;
    this.attemptedProviders = attemptedProviders;
  }
}

export async function generateFreeAiVideoClip(params: {
  prompt: string;
  model?: FreeVideoModelId;
  aspectRatio?: '16:9' | '9:16' | '1:1';
  durationSec?: number;
  seed?: number;
  signal?: AbortSignal;
}): Promise<GeneratedFreeVideoClip> {
  const prompt = params.prompt.trim();
  if (!prompt) {
    throw new Error('Prompt is required for free AI video generation.');
  }

  const resp = await fetch('/api/video/generate-free-clip', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      prompt,
      model: params.model || 'auto',
      aspectRatio: params.aspectRatio || '16:9',
      durationSec: Math.max(2, Math.min(5, Math.round(params.durationSec || 3))),
      seed: params.seed,
    }),
    signal: params.signal,
  });

  const data = (await resp.json().catch(() => ({}))) as Partial<GeneratedFreeVideoClip> & {
    error?: string;
    attemptedProviders?: string[];
  };

  if (!resp.ok || !data.dataUrl) {
    const errMsg =
      data.error ||
      `Free video generation unavailable (HTTP ${resp.status}). Please retry or choose another free model.`;
    throw new FreeVideoQuotaError(
      errMsg,
      resp.status,
      Array.isArray(data.attemptedProviders) ? data.attemptedProviders : []
    );
  }

  return {
    dataUrl: data.dataUrl,
    mimeType: data.mimeType || 'video/mp4',
    byteLength: Number(data.byteLength) || 0,
    provider: data.provider || 'free-video-space',
    promptUsed: data.promptUsed || prompt,
    seedUsed: Number(data.seedUsed) || 0,
    durationSec: Number(data.durationSec) || Number(params.durationSec) || 3,
    aspectRatio: data.aspectRatio || params.aspectRatio || '16:9',
  };
}
