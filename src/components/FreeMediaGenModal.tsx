import React, { useMemo, useState } from 'react';
import {
  Download,
  Film,
  Image as ImageIcon,
  Loader2,
  Sparkles,
  X,
} from 'lucide-react';
import {
  FREE_VIDEO_MODEL_OPTIONS,
  generateFreeAiVideoClip,
  type FreeVideoModelId,
  type GeneratedFreeVideoClip,
} from '../core/freeVideoClient';
import {
  FREE_IMAGE_ENGINE_OPTIONS,
  generateTopicImageDataUrl,
  type FreeImageEngineId,
  type GeneratedTopicImageResult,
} from '../core/topicImageClient';

interface FreeMediaGenModalProps {
  isRtl: boolean;
  defaultPrompt?: string;
  defaultAspectRatio?: '16:9' | '9:16' | '1:1';
  defaultTab?: 'video' | 'image';
  onApplyImageToScene?: (dataUrl: string, provider: string) => void;
  onClose: () => void;
}

function formatBytes(bytes?: number): string {
  if (!bytes || bytes <= 0) return '';
  if (bytes >= 1024 * 1024) return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
  return `${Math.max(1, Math.round(bytes / 1024))} KB`;
}

export const FreeMediaGenModal: React.FC<FreeMediaGenModalProps> = ({
  isRtl,
  defaultPrompt = '',
  defaultAspectRatio = '16:9',
  defaultTab = 'video',
  onApplyImageToScene,
  onClose,
}) => {
  const t = (ar: string, en: string) => (isRtl ? ar : en);

  const [tab, setTab] = useState<'video' | 'image'>(defaultTab);
  const [prompt, setPrompt] = useState(defaultPrompt.slice(0, 480));
  const [aspectRatio, setAspectRatio] = useState<'16:9' | '9:16' | '1:1'>(defaultAspectRatio);

  // Free Video state
  const [videoModel, setVideoModel] = useState<FreeVideoModelId>('auto');
  const [durationSec, setDurationSec] = useState(3);
  const [generatingVideo, setGeneratingVideo] = useState(false);
  const [videoError, setVideoError] = useState('');
  const [videoResult, setVideoResult] = useState<GeneratedFreeVideoClip | null>(null);

  // Free Image state
  const [imageModel, setImageModel] = useState<FreeImageEngineId>('auto');
  const [imageQuality, setImageQuality] = useState<'balanced' | 'high'>('balanced');
  const [generatingImage, setGeneratingImage] = useState(false);
  const [imageError, setImageError] = useState('');
  const [imageResult, setImageResult] = useState<GeneratedTopicImageResult | null>(null);

  const selectedVideoMeta = useMemo(
    () => FREE_VIDEO_MODEL_OPTIONS.find((m) => m.id === videoModel) || FREE_VIDEO_MODEL_OPTIONS[0],
    [videoModel]
  );

  const handleGenerateVideo = async () => {
    const cleanPrompt = prompt.trim();
    if (!cleanPrompt) {
      setVideoError(t('اكتب وصف الفيديو أولاً.', 'Enter a video prompt first.'));
      return;
    }
    setGeneratingVideo(true);
    setVideoError('');
    try {
      const clip = await generateFreeAiVideoClip({
        prompt: cleanPrompt,
        model: videoModel,
        aspectRatio,
        durationSec,
      });
      setVideoResult(clip);
    } catch (err) {
      const rawMsg = err instanceof Error ? err.message : '';
      setVideoError(
        isRtl
          ? `تعذّر توليد الفيديو حالياً لأن المساحات المجانية (ZeroGPU) مزدحمة مؤقتاً. جرّب نموذجاً آخر أو أعد المحاولة بعد دقيقة.${rawMsg ? ` (${rawMsg})` : ''}`
          : rawMsg || 'Free video Spaces are currently busy. Try another free model or retry shortly.'
      );
    } finally {
      setGeneratingVideo(false);
    }
  };

  const handleGenerateImage = async () => {
    const cleanPrompt = prompt.trim();
    if (!cleanPrompt) {
      setImageError(t('اكتب وصف الصورة أولاً.', 'Enter an image prompt first.'));
      return;
    }
    setGeneratingImage(true);
    setImageError('');
    try {
      const img = await generateTopicImageDataUrl({
        topic: cleanPrompt,
        aspectRatio,
        quality: imageQuality,
        imageEngine: imageModel,
        requireRaster: imageModel !== 'vector_unified',
      });
      setImageResult(img);
    } catch (err) {
      const rawMsg = err instanceof Error ? err.message : '';
      setImageError(
        isRtl
          ? `تعذّر توليد الصورة حالياً عبر النموذج المحدد. جرّب نموذجاً مجانياً آخر أو الرسم الفيكتوري الفوري.${rawMsg ? ` (${rawMsg})` : ''}`
          : rawMsg || 'Free image model is temporarily busy. Try another free engine or Unified Vector Art.'
      );
    } finally {
      setGeneratingImage(false);
    }
  };

  const handleDownloadDataUrl = (dataUrl: string, filename: string) => {
    const a = document.createElement('a');
    a.href = dataUrl;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
  };

  return (
    <div
      dir={isRtl ? 'rtl' : 'ltr'}
      className="fixed inset-0 z-[150] bg-slate-950/70 backdrop-blur-sm flex items-center justify-center p-4"
      onClick={(e) => {
        if (e.target === e.currentTarget && !generatingVideo && !generatingImage) onClose();
      }}
    >
      <div className="w-full max-w-3xl max-h-[90vh] flex flex-col rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 shadow-2xl overflow-hidden text-slate-900 dark:text-slate-100">
        {/* Header */}
        <div className="px-5 py-3.5 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-emerald-500 to-teal-600 text-white flex items-center justify-center shrink-0">
              <Sparkles className="w-4 h-4" />
            </div>
            <div className="min-w-0">
              <h2 className="text-sm font-bold truncate">
                {t('نماذج مجانية لتوليد الفيديو والصور', 'Free AI Video & Image Models')}
              </h2>
              <p className="text-[11px] text-slate-500 dark:text-slate-400 truncate">
                {t(
                  'نماذج مفتوحة المصدر مجانية بدون مفاتيح مدفوعة (LTX-Video · Wan 2.1/2.2 · CogVideoX · SD 3.5 · SanaSprint · FLUX · DeepSeek · Qwen)',
                  'Free open-source models via public Spaces (LTX-Video · Wan 2.1/2.2 · CogVideoX · SD 3.5 · SanaSprint · FLUX · DeepSeek · Qwen)'
                )}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={t('إغلاق', 'Close')}
            className="p-1.5 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-500 shrink-0"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Mode Tabs */}
        <div className="px-5 pt-3 flex items-center gap-2">
          <button
            type="button"
            onClick={() => setTab('video')}
            className={`flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold border transition-colors ${
              tab === 'video'
                ? 'bg-emerald-600 text-white border-emerald-600'
                : 'border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800'
            }`}
          >
            <Film className="w-3.5 h-3.5" />
            {t(`توليد فيديو AI (${FREE_VIDEO_MODEL_OPTIONS.length})`, `AI Video (${FREE_VIDEO_MODEL_OPTIONS.length})`)}
          </button>
          <button
            type="button"
            onClick={() => setTab('image')}
            className={`flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold border transition-colors ${
              tab === 'image'
                ? 'bg-blue-600 text-white border-blue-600'
                : 'border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800'
            }`}
          >
            <ImageIcon className="w-3.5 h-3.5" />
            {t(`توليد صور AI (${FREE_IMAGE_ENGINE_OPTIONS.length})`, `AI Images (${FREE_IMAGE_ENGINE_OPTIONS.length})`)}
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 min-h-0 overflow-y-auto px-5 py-4 space-y-4">
          {/* Prompt */}
          <label className="block space-y-1.5">
            <span className="text-xs font-bold text-slate-700 dark:text-slate-200">
              {tab === 'video'
                ? t('وصف مشهد الفيديو (يفضّل بالإنجليزية لدقة أعلى)', 'Video scene prompt (English gives best results)')
                : t('وصف الصورة المطلوبة', 'Image prompt')}
            </span>
            <textarea
              rows={3}
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              placeholder={
                tab === 'video'
                  ? t(
                      'مثال: Cinematic aerial drone shot flying over a glowing desert city at sunset, smooth camera motion, high detail',
                      'Example: Cinematic aerial drone shot flying over a glowing desert city at sunset, smooth camera motion, high detail'
                    )
                  : t(
                      'مثال: Modern futuristic library bathed in golden sunlight, rich architectural detail, clean illustration',
                      'Example: Modern futuristic library bathed in golden sunlight, rich architectural detail, clean illustration'
                    )
              }
              className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs leading-relaxed outline-none focus:ring-2 focus:ring-emerald-500/40"
            />
          </label>

          {tab === 'video' ? (
            <>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
                <label className="sm:col-span-2 space-y-1">
                  <span className="font-semibold text-slate-600 dark:text-slate-300">
                    {t('نموذج الفيديو المجاني', 'Free Video Model')}
                  </span>
                  <select
                    value={videoModel}
                    onChange={(e) => setVideoModel(e.target.value as FreeVideoModelId)}
                    className="w-full px-2.5 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800"
                  >
                    {FREE_VIDEO_MODEL_OPTIONS.map((m) => (
                      <option key={m.id} value={m.id}>
                        {t(m.labelAr, m.labelEn)}
                      </option>
                    ))}
                  </select>
                </label>

                <label className="space-y-1">
                  <span className="font-semibold text-slate-600 dark:text-slate-300">
                    {t('الأبعاد', 'Aspect Ratio')}
                  </span>
                  <select
                    value={aspectRatio}
                    onChange={(e) => setAspectRatio(e.target.value as '16:9' | '9:16' | '1:1')}
                    className="w-full px-2.5 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800"
                  >
                    <option value="16:9">16:9 {t('(عرضي)', '(Wide)')}</option>
                    <option value="9:16">9:16 {t('(عمودي)', '(Vertical)')}</option>
                    <option value="1:1">1:1 {t('(مربع)', '(Square)')}</option>
                  </select>
                </label>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 p-3 rounded-xl border border-emerald-200/80 dark:border-emerald-900/60 bg-emerald-50/50 dark:bg-emerald-950/20 text-[11px]">
                <span className="text-slate-700 dark:text-slate-300">
                  {t(selectedVideoMeta.descriptionAr, selectedVideoMeta.descriptionEn)}
                </span>
                <label className="flex items-center gap-2 font-semibold shrink-0">
                  <span>{t('المدة:', 'Duration:')}</span>
                  <select
                    value={durationSec}
                    onChange={(e) => setDurationSec(Number(e.target.value))}
                    className="px-2 py-1 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900"
                  >
                    {[2, 3, 4, 5]
                      .filter((s) => s <= selectedVideoMeta.maxDurationSec)
                      .map((s) => (
                        <option key={s} value={s}>
                          {s} {t('ثوانٍ', 'sec')}
                        </option>
                      ))}
                  </select>
                </label>
              </div>

              <button
                type="button"
                disabled={generatingVideo}
                onClick={handleGenerateVideo}
                className="w-full py-2.5 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-700 disabled:opacity-60 text-white text-xs font-bold flex items-center justify-center gap-2 transition-colors"
              >
                {generatingVideo ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    {t('جارٍ توليد مقطع الفيديو عبر نموذج مجاني (قد يستغرق 25-60 ثانية)…', 'Generating clip via free model (25–60s)…')}
                  </>
                ) : (
                  <>
                    <Film className="w-4 h-4" />
                    {t('توليد مقطع فيديو مجاني', 'Generate Free Video Clip')}
                  </>
                )}
              </button>

              {videoError && (
                <div className="p-3 rounded-xl border border-amber-200 dark:border-amber-800 bg-amber-50 dark:bg-amber-950/30 text-amber-800 dark:text-amber-200 text-xs leading-relaxed">
                  {videoError}
                </div>
              )}

              {videoResult && (
                <div className="space-y-2.5 p-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/40">
                  <video
                    src={videoResult.dataUrl}
                    controls
                    autoPlay
                    loop
                    playsInline
                    className="w-full max-h-80 rounded-lg bg-black object-contain"
                  />
                  <div className="flex flex-wrap items-center justify-between gap-2 text-[11px]">
                    <span className="text-slate-600 dark:text-slate-300 font-semibold">
                      {videoResult.provider} · {videoResult.aspectRatio} · {formatBytes(videoResult.byteLength)}
                    </span>
                    <button
                      type="button"
                      onClick={() =>
                        handleDownloadDataUrl(
                          videoResult.dataUrl,
                          `free-ai-video.${videoResult.mimeType.includes('webm') ? 'webm' : 'mp4'}`
                        )
                      }
                      className="px-3 py-1.5 rounded-lg bg-slate-900 dark:bg-white text-white dark:text-slate-900 font-bold flex items-center gap-1.5"
                    >
                      <Download className="w-3.5 h-3.5" />
                      {t('تحميل الفيديو', 'Download Video')}
                    </button>
                  </div>
                </div>
              )}
            </>
          ) : (
            <>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
                <label className="sm:col-span-2 space-y-1">
                  <span className="font-semibold text-slate-600 dark:text-slate-300">
                    {t('نموذج توليد الصور المجاني', 'Free Image Model')}
                  </span>
                  <select
                    value={imageModel}
                    onChange={(e) => setImageModel(e.target.value as FreeImageEngineId)}
                    className="w-full px-2.5 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800"
                  >
                    {FREE_IMAGE_ENGINE_OPTIONS.map((eng) => (
                      <option key={eng.id} value={eng.id}>
                        {t(eng.labelAr, eng.labelEn)}
                      </option>
                    ))}
                  </select>
                </label>

                <div className="grid grid-cols-2 gap-2">
                  <label className="space-y-1">
                    <span className="font-semibold text-slate-600 dark:text-slate-300">
                      {t('الأبعاد', 'Ratio')}
                    </span>
                    <select
                      value={aspectRatio}
                      onChange={(e) => setAspectRatio(e.target.value as '16:9' | '9:16' | '1:1')}
                      className="w-full px-2 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800"
                    >
                      <option value="16:9">16:9</option>
                      <option value="9:16">9:16</option>
                      <option value="1:1">1:1</option>
                    </select>
                  </label>
                  <label className="space-y-1">
                    <span className="font-semibold text-slate-600 dark:text-slate-300">
                      {t('الجودة', 'Quality')}
                    </span>
                    <select
                      value={imageQuality}
                      onChange={(e) => setImageQuality(e.target.value as 'balanced' | 'high')}
                      className="w-full px-2 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800"
                    >
                      <option value="balanced">{t('سريع', 'Fast')}</option>
                      <option value="high">{t('عالية', 'High')}</option>
                    </select>
                  </label>
                </div>
              </div>

              <button
                type="button"
                disabled={generatingImage}
                onClick={handleGenerateImage}
                className="w-full py-2.5 px-4 rounded-xl bg-blue-600 hover:bg-blue-700 disabled:opacity-60 text-white text-xs font-bold flex items-center justify-center gap-2 transition-colors"
              >
                {generatingImage ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    {t('جارٍ توليد الصورة عبر النموذج المجاني…', 'Generating image via free model…')}
                  </>
                ) : (
                  <>
                    <ImageIcon className="w-4 h-4" />
                    {t('توليد صورة مجانية', 'Generate Free Image')}
                  </>
                )}
              </button>

              {imageError && (
                <div className="p-3 rounded-xl border border-amber-200 dark:border-amber-800 bg-amber-50 dark:bg-amber-950/30 text-amber-800 dark:text-amber-200 text-xs leading-relaxed">
                  {imageError}
                </div>
              )}

              {imageResult && (
                <div className="space-y-2.5 p-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/40">
                  <img
                    src={imageResult.dataUrl}
                    alt={prompt}
                    className="w-full max-h-80 rounded-lg object-contain bg-slate-950/5 dark:bg-slate-950/40"
                  />
                  <div className="flex flex-wrap items-center justify-between gap-2 text-[11px]">
                    <span className="text-slate-600 dark:text-slate-300 font-semibold">
                      {imageResult.provider} {imageResult.byteLength ? `· ${formatBytes(imageResult.byteLength)}` : ''}
                    </span>
                    <div className="flex items-center gap-2">
                      {onApplyImageToScene && (
                        <button
                          type="button"
                          onClick={() => {
                            onApplyImageToScene(imageResult.dataUrl, imageResult.provider);
                            onClose();
                          }}
                          className="px-3 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white font-bold"
                        >
                          {t('استخدام كخلفية للمشهد', 'Apply as Scene Backdrop')}
                        </button>
                      )}
                      <button
                        type="button"
                        onClick={() =>
                          handleDownloadDataUrl(
                            imageResult.dataUrl,
                            `free-ai-image.${imageResult.mimeType.includes('svg') ? 'svg' : imageResult.mimeType.includes('png') ? 'png' : 'jpg'}`
                          )
                        }
                        className="px-3 py-1.5 rounded-lg bg-slate-900 dark:bg-white text-white dark:text-slate-900 font-bold flex items-center gap-1.5"
                      >
                        <Download className="w-3.5 h-3.5" />
                        {t('تحميل الصورة', 'Download Image')}
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
};
