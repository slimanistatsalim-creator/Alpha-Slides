import { spawn } from 'node:child_process';
import crypto from 'node:crypto';
import fs from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import express, { Request, Response, Router } from 'express';

const router = Router();
const MAX_VIDEO_BYTES = 150 * 1024 * 1024;
const MAX_AUDIO_BYTES = 40 * 1024 * 1024;
const CONVERT_TIMEOUT_MS = 180_000;
const AUDIO_TTL_MS = 10 * 60 * 1000;

const uploadedAudioRegistry = new Map<string, { filePath: string; expiresAt: number }>();

function pruneExpiredAudioUploads() {
  const now = Date.now();
  for (const [id, entry] of uploadedAudioRegistry.entries()) {
    if (entry.expiresAt <= now) {
      uploadedAudioRegistry.delete(id);
      fs.unlink(entry.filePath).catch(() => {});
    }
  }
}

let ffmpegCheckCache: boolean | null = null;

export function buildFfmpegMp4Args(
  inputPath: string,
  outputPath: string,
  audioPath?: string
): string[] {
  const args = [
    '-y',
    '-hide_banner',
    '-loglevel',
    'error',
    // Regenerate timestamps for streaming MediaRecorder WebM blobs missing duration/PTS metadata
    '-fflags',
    '+genpts',
    '-i',
    inputPath,
  ];

  if (audioPath) {
    args.push(
      '-i',
      audioPath,
      '-map',
      '0:v:0',
      '-map',
      '1:a:0'
    );
  }

  args.push(
    '-vf',
    'scale=trunc(iw/2)*2:trunc(ih/2)*2',
    // Cap variable/1k-tbr WebM inputs to 30fps CFR so FFmpeg never duplicates frames to 1000fps
    '-vsync',
    'cfr',
    '-r',
    '30',
    '-c:v',
    'libx264',
    '-preset',
    'superfast',
    '-crf',
    '24',
    '-pix_fmt',
    'yuv420p',
    '-threads',
    '0'
  );

  if (audioPath) {
    args.push('-af', 'apad', '-ar', '44100', '-ac', '2');
  }

  args.push(
    '-c:a',
    'aac',
    '-b:a',
    '128k',
    '-max_muxing_queue_size',
    '1024',
    '-avoid_negative_ts',
    'make_zero'
  );

  if (audioPath) {
    args.push('-shortest');
  }

  args.push('-movflags', '+faststart', outputPath);
  return args;
}

export function isMp4Buffer(buf: Buffer): boolean {
  if (!buf || buf.length < 12) return false;
  return buf.toString('ascii', 4, 8) === 'ftyp';
}

export async function isFfmpegAvailable(): Promise<boolean> {
  if (ffmpegCheckCache !== null) return ffmpegCheckCache;
  ffmpegCheckCache = await new Promise<boolean>((resolve) => {
    const proc = spawn('ffmpeg', ['-version'], { stdio: 'ignore' });
    const timer = setTimeout(() => {
      proc.kill('SIGKILL');
      resolve(false);
    }, 4_000);
    proc.on('error', () => {
      clearTimeout(timer);
      resolve(false);
    });
    proc.on('close', (code) => {
      clearTimeout(timer);
      resolve(code === 0);
    });
  });
  return ffmpegCheckCache;
}

export async function convertVideoBufferToMp4(
  inputBuffer: Buffer,
  inputExt = '.webm',
  signal?: AbortSignal,
  audioPath?: string
): Promise<Buffer> {
  if (!inputBuffer || inputBuffer.length === 0) {
    throw new Error('Empty video payload.');
  }
  if (inputBuffer.length > MAX_VIDEO_BYTES) {
    throw new Error('Video payload exceeds the 150 MB conversion limit.');
  }

  const safeExt = /^\.(webm|mp4|mkv|mov)$/i.test(inputExt) ? inputExt.toLowerCase() : '.webm';
  const id = crypto.randomUUID();
  const tmpDir = os.tmpdir();
  const inputPath = path.join(tmpDir, `alpha_in_${id}${safeExt}`);
  const outputPath = path.join(tmpDir, `alpha_out_${id}.mp4`);

  await fs.writeFile(inputPath, inputBuffer);
  try {
    await new Promise<void>((resolve, reject) => {
      if (signal?.aborted) {
        reject(new Error('MP4 conversion cancelled.'));
        return;
      }

      const args = buildFfmpegMp4Args(inputPath, outputPath, audioPath);
      const proc = spawn('ffmpeg', args, { stdio: ['ignore', 'ignore', 'pipe'] });
      let stderrText = '';
      let settled = false;

      const finish = (fn: () => void) => {
        if (settled) return;
        settled = true;
        clearTimeout(timer);
        signal?.removeEventListener('abort', onAbort);
        fn();
      };

      const onAbort = () => {
        proc.kill('SIGKILL');
        finish(() => reject(new Error('MP4 conversion cancelled.')));
      };

      signal?.addEventListener('abort', onAbort, { once: true });

      const timer = setTimeout(() => {
        proc.kill('SIGKILL');
        finish(() => reject(new Error('MP4 conversion timed out.')));
      }, CONVERT_TIMEOUT_MS);

      proc.stderr.on('data', (chunk: Buffer) => {
        if (stderrText.length < 4000) {
          stderrText += chunk.toString('utf8');
        }
      });

      proc.on('error', (err) => {
        finish(() => reject(new Error(`FFmpeg unavailable: ${err.message}`)));
      });

      proc.on('close', (code) => {
        finish(() => {
          if (code === 0) {
            resolve();
          } else {
            reject(
              new Error(
                stderrText.trim()
                  ? `FFmpeg exited with code ${code}: ${stderrText.trim().slice(0, 300)}`
                  : `FFmpeg exited with code ${code}.`
              )
            );
          }
        });
      });
    });

    const outBuf = await fs.readFile(outputPath);
    if (outBuf.length === 0) {
      throw new Error('Converted MP4 file is empty.');
    }
    return outBuf;
  } finally {
    await Promise.allSettled([
      fs.unlink(inputPath).catch(() => {}),
      fs.unlink(outputPath).catch(() => {}),
    ]);
  }
}

export function detectInputVideoExt(mimeHeader?: string): '.mp4' | '.mov' | '.mkv' | '.webm' {
  const lower = String(mimeHeader || '').toLowerCase();
  if (lower.includes('mp4')) return '.mp4';
  if (lower.includes('quicktime') || lower.includes('.mov')) return '.mov';
  if (lower.includes('matroska') || lower.includes('.mkv')) return '.mkv';
  return '.webm';
}

export function detectInputAudioExt(mimeHeader?: string): '.wav' | '.mp3' | '.ogg' | '.m4a' {
  const lower = String(mimeHeader || '').toLowerCase();
  if (lower.includes('mpeg') || lower.includes('mp3')) return '.mp3';
  if (lower.includes('ogg')) return '.ogg';
  if (lower.includes('mp4') || lower.includes('m4a') || lower.includes('aac')) return '.m4a';
  return '.wav';
}

router.get('/capabilities', async (_req: Request, res: Response) => {
  const mp4Available = await isFfmpegAvailable();
  res.json({ mp4Available, encoder: mp4Available ? 'libx264+aac' : null, supportsAudioMux: mp4Available });
});

router.post(
  '/upload-audio',
  express.raw({
    type: () => true,
    limit: '40mb',
  }),
  async (req: Request, res: Response) => {
    pruneExpiredAudioUploads();
    const rawBody = req.body;
    if (!Buffer.isBuffer(rawBody) || rawBody.length === 0) {
      res.status(400).json({ error: 'Please send a non-empty audio track body.' });
      return;
    }
    if (rawBody.length > MAX_AUDIO_BYTES) {
      res.status(413).json({ error: 'Audio track exceeds the 40 MB upload limit.' });
      return;
    }

    const mimeHint = String(req.headers['x-audio-mime'] || req.headers['content-type'] || '');
    const audioExt = detectInputAudioExt(mimeHint);
    const audioId = crypto.randomUUID();
    const filePath = path.join(os.tmpdir(), `alpha_mux_audio_${audioId}${audioExt}`);
    try {
      await fs.writeFile(filePath, rawBody);
      uploadedAudioRegistry.set(audioId, {
        filePath,
        expiresAt: Date.now() + AUDIO_TTL_MS,
      });
      res.json({ audioId, bytes: rawBody.length });
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Failed to store temporary audio track.';
      res.status(500).json({ error: msg });
    }
  }
);

router.post(
  '/convert-mp4',
  express.raw({
    type: () => true,
    limit: '150mb',
  }),
  async (req: Request, res: Response) => {
    pruneExpiredAudioUploads();
    const rawBody = req.body;
    if (!Buffer.isBuffer(rawBody) || rawBody.length === 0) {
      res.status(400).json({ error: 'Please send a non-empty video file body.' });
      return;
    }

    const available = await isFfmpegAvailable();
    if (!available) {
      res.status(503).json({ error: 'MP4 encoder (FFmpeg) is unavailable on the server.' });
      return;
    }

    const mimeHint = String(req.headers['x-video-mime'] || req.headers['content-type'] || '');
    const inputExt = detectInputVideoExt(mimeHint);

    const rawAudioId = String(req.headers['x-audio-id'] || '').trim();
    let audioEntry: { filePath: string; expiresAt: number } | undefined;
    if (rawAudioId) {
      if (!/^[0-9a-f-]{36}$/i.test(rawAudioId)) {
        res.status(400).json({ error: 'Invalid X-Audio-Id header.' });
        return;
      }
      audioEntry = uploadedAudioRegistry.get(rawAudioId);
      if (audioEntry) {
        uploadedAudioRegistry.delete(rawAudioId);
      }
    }

    const abortController = new AbortController();
    const onResClose = () => {
      if (!res.writableEnded) {
        abortController.abort();
      }
    };
    res.on('close', onResClose);

    try {
      const mp4Buffer = await convertVideoBufferToMp4(
        rawBody,
        inputExt,
        abortController.signal,
        audioEntry?.filePath
      );
      if (res.writableEnded || res.destroyed) return;
      res.setHeader('Content-Type', 'video/mp4');
      res.setHeader('Content-Length', String(mp4Buffer.length));
      res.setHeader('Content-Disposition', 'attachment; filename="video.mp4"');
      res.send(mp4Buffer);
    } catch (err) {
      if (res.writableEnded || res.destroyed) return;
      const msg = err instanceof Error ? err.message : 'MP4 conversion failed.';
      res.status(500).json({ error: msg });
    } finally {
      res.off('close', onResClose);
      if (audioEntry?.filePath) {
        fs.unlink(audioEntry.filePath).catch(() => {});
      }
    }
  }
);

export type FreeVideoModelId =
  | 'auto'
  | 'ltx_video_distilled'
  | 'wan21_t2v'
  | 'wan22_openking'
  | 'cogvideox_5b'
  | 'zeroscope_v2'
  | 'zeroscope_ff';

export const FREE_VIDEO_SPACE_ORDER: Array<Exclude<FreeVideoModelId, 'auto'>> = [
  'ltx_video_distilled',
  'wan21_t2v',
  'wan22_openking',
  'cogvideox_5b',
  'zeroscope_v2',
  'zeroscope_ff',
];

const FREE_VIDEO_MODEL_METADATA: Array<{
  id: Exclude<FreeVideoModelId, 'auto'>;
  label: string;
  maxDurationSec: number;
}> = [
  { id: 'ltx_video_distilled', label: 'LTX-Video Distilled (Free)', maxDurationSec: 5 },
  { id: 'wan21_t2v', label: 'Wan 2.1 T2V (Free)', maxDurationSec: 5 },
  { id: 'wan22_openking', label: 'Wan 2.2 HD (Free)', maxDurationSec: 5 },
  { id: 'cogvideox_5b', label: 'CogVideoX-5B (Free)', maxDurationSec: 5 },
  { id: 'zeroscope_v2', label: 'Zeroscope v2 (Free)', maxDurationSec: 4 },
  { id: 'zeroscope_ff', label: 'Zeroscope XL (Free)', maxDurationSec: 4 },
];

const MAX_FREE_VIDEO_BYTES = 25 * 1024 * 1024;
const ALLOWED_VIDEO_HOST_SUFFIXES = ['.hf.space', '.huggingface.co', '.hf.co'];

export function isAllowedHfVideoUrl(rawUrl: string): boolean {
  try {
    const parsed = new URL(rawUrl);
    if (parsed.protocol !== 'https:') return false;
    const host = parsed.hostname.toLowerCase();
    if (!host || host === 'localhost' || host.endsWith('.local')) return false;
    if (/^\d{1,3}(\.\d{1,3}){3}$/.test(host) || host.includes(':')) return false;
    return ALLOWED_VIDEO_HOST_SUFFIXES.some((suffix) => host.endsWith(suffix));
  } catch {
    return false;
  }
}

/**
 * Extracts the first video URL from Gradio SSE completion payloads, handling
 * direct FileData objects ({ url }), wrapped video outputs ({ video: { url } }),
 * and nested arrays. Strictly ignores error events and malformed payloads.
 */
export function extractGradioVideoUrlFromSse(sseText: string): string | null {
  const findUrl = (node: unknown, preferVideoKey: boolean): string | null => {
    if (!node || typeof node !== 'object') return null;
    if (Array.isArray(node)) {
      for (const el of node) {
        const hit = findUrl(el, preferVideoKey);
        if (hit) return hit;
      }
      return null;
    }
    const obj = node as Record<string, unknown>;
    if (obj.video && typeof obj.video === 'object') {
      const nested = findUrl(obj.video, true);
      if (nested) return nested;
    }
    if (typeof obj.url === 'string' && /^https:\/\//i.test(obj.url)) {
      const lowerUrl = obj.url.toLowerCase();
      const mime = typeof obj.mime_type === 'string' ? obj.mime_type.toLowerCase() : '';
      const looksVideo =
        preferVideoKey ||
        mime.startsWith('video/') ||
        /\.(?:mp4|webm|mov|mkv)(?:\?|$)/i.test(lowerUrl) ||
        lowerUrl.includes('/file=');
      if (looksVideo && isAllowedHfVideoUrl(obj.url)) {
        return obj.url;
      }
    }
    return null;
  };

  const lines = String(sseText || '').split(/\r?\n/);
  let currentEvent = '';
  for (const line of lines) {
    if (line.startsWith('event:')) {
      currentEvent = line.slice(6).trim();
    } else if (line.startsWith('data:') && currentEvent === 'complete') {
      try {
        const parsed = JSON.parse(line.slice(5).trim()) as unknown;
        const url = findUrl(parsed, false);
        if (url) return url;
      } catch {
        // ignore malformed SSE JSON chunk
      }
    }
  }
  return null;
}

function detectVideoMimeFromBuffer(buf: Buffer, headerMime?: string): 'video/mp4' | 'video/webm' | null {
  if (isMp4Buffer(buf)) return 'video/mp4';
  if (
    buf.length >= 4 &&
    buf[0] === 0x1a &&
    buf[1] === 0x45 &&
    buf[2] === 0xdf &&
    buf[3] === 0xa3
  ) {
    return 'video/webm';
  }
  const lower = String(headerMime || '').toLowerCase();
  if (lower.includes('video/mp4') && buf.length > 512) return 'video/mp4';
  if (lower.includes('video/webm') && buf.length > 512) return 'video/webm';
  return null;
}

function buildHfHeaders(extra: Record<string, string> = {}): Record<string, string> {
  const token = String(process.env.HF_TOKEN || '').trim();
  return token ? { ...extra, Authorization: `Bearer ${token}` } : extra;
}

async function fetchSafeHfVideoAsDataUrl(
  initialUrl: string,
  timeoutMs = 30_000
): Promise<{ dataUrl: string; mimeType: 'video/mp4' | 'video/webm'; byteLength: number }> {
  let currentUrl = initialUrl;
  let resp: globalThis.Response | null = null;

  for (let hop = 0; hop < 4; hop += 1) {
    if (!isAllowedHfVideoUrl(currentUrl)) {
      throw new Error('Blocked disallowed video output host.');
    }
    resp = await fetch(currentUrl, {
      redirect: 'manual',
      headers: buildHfHeaders(),
      signal: AbortSignal.timeout(timeoutMs),
    });
    if (resp.status >= 300 && resp.status < 400) {
      const loc = resp.headers.get('location');
      if (!loc) throw new Error('Invalid redirect response from video Space.');
      currentUrl = new URL(loc, currentUrl).toString();
      continue;
    }
    break;
  }

  if (!resp || !resp.ok) {
    throw new Error(`Video download failed (HTTP ${resp?.status ?? 0}).`);
  }
  const contentLength = Number(resp.headers.get('content-length') || 0);
  if (contentLength > MAX_FREE_VIDEO_BYTES) {
    throw new Error('Generated video clip exceeded 25 MB limit.');
  }

  const arrayBuf = await resp.arrayBuffer();
  const buf = Buffer.from(arrayBuf);
  if (buf.byteLength < 1024 || buf.byteLength > MAX_FREE_VIDEO_BYTES) {
    throw new Error('Generated video clip size is out of bounds.');
  }

  const mimeType = detectVideoMimeFromBuffer(buf, resp.headers.get('content-type') || '');
  if (!mimeType) {
    throw new Error('Output file is not a valid MP4 or WebM video.');
  }

  return {
    dataUrl: `data:${mimeType};base64,${buf.toString('base64')}`,
    mimeType,
    byteLength: buf.byteLength,
  };
}

async function runGradioVideoSpace(
  baseUrl: string,
  endpoints: string[],
  dataPayload: unknown[],
  timeoutMs = 75_000
): Promise<{ dataUrl: string; mimeType: 'video/mp4' | 'video/webm'; byteLength: number }> {
  let lastErr: Error | null = null;
  for (const endpoint of endpoints) {
    try {
      const callResp = await fetch(`${baseUrl}/gradio_api/call${endpoint}`, {
        method: 'POST',
        headers: buildHfHeaders({ 'Content-Type': 'application/json' }),
        body: JSON.stringify({ data: dataPayload }),
        signal: AbortSignal.timeout(12_000),
      });
      if (!callResp.ok) {
        lastErr = new Error(`Gradio video call failed (${callResp.status})`);
        continue;
      }
      const callJson = (await callResp.json()) as { event_id?: string };
      if (!callJson?.event_id) {
        lastErr = new Error('Gradio video Space returned no event_id.');
        continue;
      }
      const sseResp = await fetch(
        `${baseUrl}/gradio_api/call${endpoint}/${encodeURIComponent(callJson.event_id)}`,
        {
          headers: buildHfHeaders(),
          signal: AbortSignal.timeout(timeoutMs),
        }
      );
      if (!sseResp.ok) {
        lastErr = new Error(`Gradio video stream failed (${sseResp.status})`);
        continue;
      }
      const sseText = await sseResp.text();
      if (sseText.includes('event: error')) {
        lastErr = new Error('ZeroGPU quota busy or worker error.');
        continue;
      }
      const videoUrl = extractGradioVideoUrlFromSse(sseText);
      if (!videoUrl) {
        lastErr = new Error('Gradio video Space completed without video output.');
        continue;
      }
      return await fetchSafeHfVideoAsDataUrl(videoUrl, 30_000);
    } catch (err) {
      lastErr = err instanceof Error ? err : new Error('Gradio video call failed.');
    }
  }
  throw lastErr || new Error('Gradio video Space unavailable.');
}

function dimsForVideoAspect(aspectRatio: string): { width: number; height: number } {
  if (aspectRatio === '9:16') return { width: 480, height: 832 };
  if (aspectRatio === '1:1') return { width: 512, height: 512 };
  return { width: 704, height: 480 };
}

router.get('/free-models', (_req: Request, res: Response) => {
  res.json({ models: FREE_VIDEO_MODEL_METADATA });
});

router.post('/generate-free-clip', async (req: Request, res: Response) => {
  const prompt = typeof req.body?.prompt === 'string' ? req.body.prompt.trim().slice(0, 600) : '';
  if (!prompt) {
    res.status(400).json({ error: 'A prompt is required to generate a video clip.' });
    return;
  }

  const rawModel = typeof req.body?.model === 'string' ? req.body.model.trim() : 'auto';
  const model: FreeVideoModelId = (
    ['auto', ...FREE_VIDEO_SPACE_ORDER] as const
  ).includes(rawModel as FreeVideoModelId)
    ? (rawModel as FreeVideoModelId)
    : 'auto';

  const rawAspect = typeof req.body?.aspectRatio === 'string' ? req.body.aspectRatio.trim() : '16:9';
  const aspectRatio: '16:9' | '9:16' | '1:1' =
    rawAspect === '9:16' || rawAspect === '1:1' ? rawAspect : '16:9';
  const durationSec = Math.max(2, Math.min(5, Math.round(Number(req.body?.durationSec) || 3)));
  const rawSeed = Number(req.body?.seed);
  const seed =
    Number.isFinite(rawSeed) && rawSeed > 0
      ? Math.floor(rawSeed) % 999_999 || 1
      : Math.floor(Math.random() * 999_999) + 1;
  const { width, height } = dimsForVideoAspect(aspectRatio);
  const negPrompt = 'blurry, low quality, distorted, watermark, text, logo, static freeze frame';

  const order: Array<Exclude<FreeVideoModelId, 'auto'>> = [];
  const pushUnique = (id: Exclude<FreeVideoModelId, 'auto'>) => {
    if (!order.includes(id)) order.push(id);
  };
  if (model !== 'auto') pushUnique(model);
  for (const id of FREE_VIDEO_SPACE_ORDER) pushUnique(id);

  const attemptedProviders: string[] = [];
  for (const candidate of order) {
    attemptedProviders.push(candidate);
    try {
      if (candidate === 'ltx_video_distilled') {
        let clip: { dataUrl: string; mimeType: 'video/mp4' | 'video/webm'; byteLength: number };
        try {
          clip = await runGradioVideoSpace(
            'https://lightricks-ltx-video-distilled.hf.space',
            ['/text_to_video', '/generate_video', '/infer', '/predict'],
            [prompt, negPrompt, null, null, height, width, durationSec, false, seed, false, 1],
            75_000
          );
        } catch {
          clip = await runGradioVideoSpace(
            'https://linoyts-ltx-video-distilled.hf.space',
            ['/text_to_video', '/generate_video', '/infer', '/predict'],
            [prompt, negPrompt, null, null, height, width, durationSec, false, seed, false, 1],
            75_000
          );
        }
        res.json({
          ...clip,
          provider: 'ltx-video-distilled',
          promptUsed: prompt,
          seedUsed: seed,
          durationSec,
          aspectRatio,
        });
        return;
      }

      if (candidate === 'wan21_t2v') {
        const wanRes = aspectRatio === '9:16' ? '480*832' : aspectRatio === '1:1' ? '640*640' : '832*480';
        const clip = await runGradioVideoSpace(
          'https://wan-ai-wan2-1.hf.space',
          ['/t2v_generation_async', '/t2v_generation', '/generate', '/predict'],
          [prompt, wanRes, false, seed],
          90_000
        );
        res.json({
          ...clip,
          provider: 'wan-2.1-t2v',
          promptUsed: prompt,
          seedUsed: seed,
          durationSec,
          aspectRatio,
        });
        return;
      }

      if (candidate === 'wan22_openking') {
        const clip = await runGradioVideoSpace(
          'https://openking-wan2-video-generation.hf.space',
          ['/generate', '/generate_video', '/infer', '/predict'],
          [prompt, durationSec, aspectRatio, seed],
          90_000
        );
        res.json({
          ...clip,
          provider: 'wan-2.2-openking',
          promptUsed: prompt,
          seedUsed: seed,
          durationSec,
          aspectRatio,
        });
        return;
      }

      if (candidate === 'cogvideox_5b') {
        const clip = await runGradioVideoSpace(
          'https://zai-org-cogvideox-5b-space.hf.space',
          ['/generate', '/predict'],
          [prompt, null, null, durationSec, 0.8, 1, seed, false],
          90_000
        );
        res.json({
          ...clip,
          provider: 'cogvideox-5b',
          promptUsed: prompt,
          seedUsed: seed,
          durationSec,
          aspectRatio,
        });
        return;
      }

      if (candidate === 'zeroscope_v2') {
        const numFrames = Math.max(16, Math.min(24, durationSec * 8));
        const clip = await runGradioVideoSpace(
          'https://hysts-zeroscope-v2.hf.space',
          ['/run', '/predict'],
          [prompt, seed, numFrames, 25],
          75_000
        );
        res.json({
          ...clip,
          provider: 'zeroscope-v2',
          promptUsed: prompt,
          seedUsed: seed,
          durationSec,
          aspectRatio,
        });
        return;
      }

      if (candidate === 'zeroscope_ff') {
        const clip = await runGradioVideoSpace(
          'https://fffiloni-zeroscope.hf.space',
          ['/infer', '/predict'],
          [prompt, seed, 24, 25],
          75_000
        );
        res.json({
          ...clip,
          provider: 'zeroscope-xl',
          promptUsed: prompt,
          seedUsed: seed,
          durationSec,
          aspectRatio,
        });
        return;
      }
    } catch {
      // try next free open-source video Space
    }
  }

  res.status(503).json({
    error:
      'All public free video Spaces are currently busy or reached anonymous ZeroGPU quota. Please retry in a minute or select another free model.',
    code: 'FREE_VIDEO_QUOTA_BUSY',
    attemptedProviders,
  });
});

export default router;
