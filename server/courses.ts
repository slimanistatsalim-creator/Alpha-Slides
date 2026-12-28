import { GoogleGenAI } from '@google/genai';
import { spawn } from 'node:child_process';
import crypto from 'node:crypto';
import dns from 'node:dns/promises';
import fs from 'node:fs/promises';
import net from 'node:net';
import os from 'node:os';
import path from 'node:path';
import { Request, Response, Router } from 'express';
import {
  computeArabicDiacriticRatio,
  computePhraseProsody,
  describeSceneSituation,
  enhanceArabicEloquenceForTts,
  enrichHumanBreathPauses,
  getArabicDialectMeta,
  getBroadcastVoicePreset,
  getEdgeProsodyForEmotion,
  getEdgeVoiceVibrancyBoost,
  getRhetoricLevelMeta,
  getVoiceEmotionMeta,
  hasSameArabicWordSkeleton,
  inferEmotionFromText,
  mapMoodAndActionToVoiceEmotion,
  prepareSpokenTextForTts,
  resolveGeminiTtsLanguage,
  splitTextIntoEloquentPhrases,
  VALID_VOICE_EMOTION_IDS,
  type VoiceEmotionId,
} from '../src/core/arabicDialects.ts';

const router = Router();
const COURSE_MODEL = 'gemini-4-hydrogen';
const FAST_MODEL = 'gemini-helium';
const HELIUM_4_MODEL = 'gemini-4-helium';
const LITE_MODEL = 'gemini-3.5-flash-lite';
const LITE_31_MODEL = 'gemini-3.1-flash-lite';
const FLASH_35_MODEL = 'gemini-3.5-flash';
const FLASH_38_MODEL = 'gemini-3.8-flash';
const GEMMA_4_31B_MODEL = 'gemma-4-31b-it';
const GEMMA_4_26B_MODEL = 'gemma-4-26b-a4b-it';
const POLLINATIONS_MODEL = 'pollinations-openai';
const NVIDIA_DEEPSEEK_QWEN_AUTO = 'nvidia-deepseek-qwen-auto';
const NVIDIA_DEEPSEEK_NIM = 'nvidia-deepseek-nim';
const NVIDIA_QWEN_NIM = 'nvidia-qwen-nim';
const TRANSCRIBE_MODEL = 'gemini-3.5-transcribe';
const PODCAST_TTS_MODEL = 'gemini-3.8-flash-tts';
const NARRATION_TTS_MODEL = 'gemini-3.8-flash-lite-tts';
const EDGE_NEURAL_TTS_MODEL = 'edge-tts-neural';

export interface FreeModelSpec {
  id: string;
  labelEn: string;
  labelAr: string;
  speed: 'fastest' | 'balanced' | 'deep';
  thinkingLevel: 'minimal' | 'low';
  provider: 'gemini' | 'gemma' | 'pollinations';
}

export const FREE_COURSE_MODELS: FreeModelSpec[] = [
  {
    id: LITE_MODEL,
    labelEn: 'Gemini 3.5 Flash-Lite (Ultra-Fast · Recommended)',
    labelAr: 'Gemini 3.5 Flash-Lite (فائق السرعة · موصى به)',
    speed: 'fastest',
    thinkingLevel: 'minimal',
    provider: 'gemini',
  },
  {
    id: HELIUM_4_MODEL,
    labelEn: 'Gemini 4 Helium (Next-Gen Ultra-Responsive)',
    labelAr: 'Gemini 4 Helium (الجيل الرابع فائق الاستجابة)',
    speed: 'fastest',
    thinkingLevel: 'minimal',
    provider: 'gemini',
  },
  {
    id: LITE_31_MODEL,
    labelEn: 'Gemini 3.1 Flash-Lite (High-Availability Lite)',
    labelAr: 'Gemini 3.1 Flash-Lite (خفيف وعالي الثبات)',
    speed: 'fastest',
    thinkingLevel: 'minimal',
    provider: 'gemini',
  },
  {
    id: FAST_MODEL,
    labelEn: 'Gemini Helium (Fast & Balanced)',
    labelAr: 'Gemini Helium (سريع ومتوازن)',
    speed: 'balanced',
    thinkingLevel: 'minimal',
    provider: 'gemini',
  },
  {
    id: FLASH_35_MODEL,
    labelEn: 'Gemini 3.5 Flash (Rich Structured Writing)',
    labelAr: 'Gemini 3.5 Flash (صياغة غنية وهيكلة ذكية)',
    speed: 'balanced',
    thinkingLevel: 'minimal',
    provider: 'gemini',
  },
  {
    id: FLASH_38_MODEL,
    labelEn: 'Gemini 3.8 Flash (Multilingual & Arabic Reasoning)',
    labelAr: 'Gemini 3.8 Flash (ممتاز للعربية والمنطق)',
    speed: 'balanced',
    thinkingLevel: 'minimal',
    provider: 'gemini',
  },
  {
    id: GEMMA_4_31B_MODEL,
    labelEn: 'Gemma 4 31B (Free Open-Weight · Arabic & STEM)',
    labelAr: 'Gemma 4 31B (مجاني مفتوح · ممتاز للعربية والعلوم)',
    speed: 'balanced',
    thinkingLevel: 'minimal',
    provider: 'gemma',
  },
  {
    id: GEMMA_4_26B_MODEL,
    labelEn: 'Gemma 4 26B MoE (Free Open-Weight · Fast & Light)',
    labelAr: 'Gemma 4 26B MoE (مجاني مفتوح · سريع وخفيف)',
    speed: 'fastest',
    thinkingLevel: 'minimal',
    provider: 'gemma',
  },
  {
    id: COURSE_MODEL,
    labelEn: 'Gemini 4 Hydrogen (Deep Reasoning)',
    labelAr: 'Gemini 4 Hydrogen (تفكير أعمق)',
    speed: 'deep',
    thinkingLevel: 'low',
    provider: 'gemini',
  },
  {
    id: POLLINATIONS_MODEL,
    labelEn: 'Pollinations Free AI (No Key Required · Backup)',
    labelAr: 'Pollinations AI المجاني (بدون مفتاح · احتياطي)',
    speed: 'balanced',
    thinkingLevel: 'minimal',
    provider: 'pollinations',
  },
];

export const FREE_SPEECH_MODELS = [
  { id: NARRATION_TTS_MODEL, role: 'Single-Speaker Narration TTS (v1beta)' },
  { id: PODCAST_TTS_MODEL, role: 'Dual-Speaker Podcast TTS (v1beta)' },
  { id: 'gemini-3.1-flash-tts-preview', role: 'Backup Gemini 3.1 TTS (v1beta)' },
  { id: 'gemini-2.5-flash-preview-tts', role: 'Backup Gemini 2.5 TTS (v1beta)' },
  { id: EDGE_NEURAL_TTS_MODEL, role: 'Free Unlimited Edge Neural TTS (AR/EN/FR)' },
  { id: TRANSCRIBE_MODEL, role: 'Audio Transcription (v1beta)' },
] as const;

const MODEL_THINKING_LEVEL: Record<string, 'minimal' | 'low'> = {
  [LITE_MODEL]: 'minimal',
  [HELIUM_4_MODEL]: 'minimal',
  [LITE_31_MODEL]: 'minimal',
  [FAST_MODEL]: 'minimal',
  [FLASH_35_MODEL]: 'minimal',
  [FLASH_38_MODEL]: 'minimal',
  [COURSE_MODEL]: 'low',
};

const AUTO_GOOGLE_FREE_CHAIN = [
  LITE_MODEL,
  HELIUM_4_MODEL,
  LITE_31_MODEL,
  FAST_MODEL,
  FLASH_35_MODEL,
  GEMMA_4_31B_MODEL,
  GEMMA_4_26B_MODEL,
  FLASH_38_MODEL,
  COURSE_MODEL,
  POLLINATIONS_MODEL,
];

const LEGACY_FREE_MODEL_MAP: Record<string, string> = {
  'gemma-3-27b-it': GEMMA_4_31B_MODEL,
  'gemma-3-12b-it': GEMMA_4_26B_MODEL,
};

export function resolveFreeModelChain(requested?: unknown): string[] {
  const validIds = new Set(FREE_COURSE_MODELS.map((m) => m.id));
  const raw = typeof requested === 'string' ? requested.trim() : '';
  const id = LEGACY_FREE_MODEL_MAP[raw] ?? raw;
  if (id === NVIDIA_DEEPSEEK_QWEN_AUTO) {
    const hasNvidiaKey = Boolean(String(process.env.NVIDIA_API_KEY || '').trim());
    return hasNvidiaKey
      ? [NVIDIA_DEEPSEEK_NIM, NVIDIA_QWEN_NIM, LITE_MODEL, HELIUM_4_MODEL, GEMMA_4_31B_MODEL, POLLINATIONS_MODEL]
      : [LITE_MODEL, HELIUM_4_MODEL, GEMMA_4_31B_MODEL, POLLINATIONS_MODEL, LITE_31_MODEL, FAST_MODEL];
  }
  if (id === POLLINATIONS_MODEL) {
    return [POLLINATIONS_MODEL, LITE_MODEL, HELIUM_4_MODEL, LITE_31_MODEL, FAST_MODEL];
  }
  if (id === COURSE_MODEL) {
    return [COURSE_MODEL, LITE_MODEL, HELIUM_4_MODEL, LITE_31_MODEL, GEMMA_4_31B_MODEL, POLLINATIONS_MODEL];
  }
  if (validIds.has(id)) {
    return [id, ...AUTO_GOOGLE_FREE_CHAIN.filter((m) => m !== id)];
  }
  // Default 'auto' chain across distinct Google Gemini / Gemma 4 quotas + Pollinations zero-key backup
  return [...AUTO_GOOGLE_FREE_CHAIN];
}

export function getAiClient(): GoogleGenAI | null {
  const apiKey = process.env.GEMINI_API_KEY?.trim();
  if (!apiKey || apiKey === 'MY_GEMINI_API_KEY') {
    return null;
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      timeout: 60_000,
      retryOptions: { attempts: 1 },
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });
}

// Dedicated v1beta client for Gemini 3.8 TTS models (required on @google/genai >= 3.0.0)
let cachedAudioAi: GoogleGenAI | null = null;
let cachedAudioKey = '';
function getAudioAiClient(): GoogleGenAI | null {
  const apiKey = process.env.GEMINI_API_KEY?.trim();
  if (!apiKey || apiKey === 'MY_GEMINI_API_KEY') {
    return null;
  }
  if (!cachedAudioAi || cachedAudioKey !== apiKey) {
    cachedAudioKey = apiKey;
    cachedAudioAi = new GoogleGenAI({
      apiKey,
      apiVersion: 'v1beta',
      httpOptions: {
        timeout: 75_000,
        retryOptions: { attempts: 1 },
        headers: {
          'User-Agent': 'aistudio-build',
        },
      },
    });
  }
  return cachedAudioAi;
}

// Separate v1beta client for open-weight Gemma models (which are not exposed on v1)
function getBetaAiClient(): GoogleGenAI | null {
  const apiKey = process.env.GEMINI_API_KEY?.trim();
  if (!apiKey || apiKey === 'MY_GEMINI_API_KEY') {
    return null;
  }
  return new GoogleGenAI({
    apiKey,
    apiVersion: 'v1beta',
    httpOptions: {
      timeout: 60_000,
      retryOptions: { attempts: 1 },
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });
}

export function splitTextForTtsChunks(text: string, maxChars = 1450): string[] {
  const clean = String(text || '').replace(/\s+/g, ' ').trim();
  if (!clean) return [];
  if (clean.length <= maxChars) return [clean];

  const sentences = clean.split(/(?<=[.!؟?\n])\s+/).filter(Boolean);
  const chunks: string[] = [];
  let current = '';

  const pushOversized = (part: string) => {
    const words = part.split(/\s+/).filter(Boolean);
    let buf = '';
    for (const w of words) {
      if (!buf) {
        if (w.length > maxChars) {
          for (let i = 0; i < w.length; i += maxChars) {
            chunks.push(w.slice(i, i + maxChars));
          }
        } else {
          buf = w;
        }
      } else if (buf.length + 1 + w.length <= maxChars) {
        buf = `${buf} ${w}`;
      } else {
        chunks.push(buf);
        buf = w;
      }
    }
    if (buf) current = buf;
  };

  for (const s of sentences) {
    if (s.length > maxChars) {
      if (current) {
        chunks.push(current);
        current = '';
      }
      pushOversized(s);
      continue;
    }
    if (!current) {
      current = s;
    } else if (current.length + 1 + s.length <= maxChars) {
      current = `${current} ${s}`;
    } else {
      chunks.push(current);
      current = s;
    }
  }
  if (current) chunks.push(current);
  return chunks;
}

function extractWavPcmInfo(buf: Buffer): {
  audioFormat: number;
  numChannels: number;
  sampleRate: number;
  bitsPerSample: number;
  data: Buffer;
} {
  if (buf.length < 44 || buf.toString('ascii', 0, 4) !== 'RIFF') {
    return {
      audioFormat: 1,
      numChannels: 1,
      sampleRate: 24000,
      bitsPerSample: 16,
      data: buf,
    };
  }
  let audioFormat = 1;
  let numChannels = 1;
  let sampleRate = 24000;
  let bitsPerSample = 16;
  let data: Buffer = buf.subarray(44);
  let offset = 12;
  while (offset + 8 <= buf.length) {
    const id = buf.toString('ascii', offset, offset + 4);
    const size = buf.readUInt32LE(offset + 4);
    const payloadStart = offset + 8;
    const payloadEnd = Math.min(buf.length, payloadStart + size);
    if (id === 'fmt ' && size >= 16 && payloadStart + 16 <= buf.length) {
      audioFormat = buf.readUInt16LE(payloadStart);
      numChannels = buf.readUInt16LE(payloadStart + 2);
      sampleRate = buf.readUInt32LE(payloadStart + 4);
      bitsPerSample = buf.readUInt16LE(payloadStart + 14);
    } else if (id === 'data') {
      data = buf.subarray(payloadStart, payloadEnd);
      break;
    }
    offset = payloadStart + size + (size % 2);
  }
  return { audioFormat, numChannels, sampleRate, bitsPerSample, data };
}

/**
 * Wraps headerless L16 PCM audio buffers (e.g. returned by Gemini 2.5/3.1 TTS) into a standard 44-byte RIFF WAV header.
 */
export function ensureWavBuffer(rawBuf: Buffer, mimeType?: string): Buffer {
  if (!rawBuf || rawBuf.length === 0) return rawBuf;
  if (rawBuf.length >= 12 && rawBuf.toString('ascii', 0, 4) === 'RIFF' && rawBuf.toString('ascii', 8, 12) === 'WAVE') {
    return rawBuf;
  }
  const lower = String(mimeType || '').toLowerCase();
  const rateMatch = lower.match(/rate=(\d+)/);
  const chanMatch = lower.match(/channels=(\d+)/);
  const sampleRate = rateMatch ? Math.max(8000, Math.min(48000, Number(rateMatch[1]))) : 24000;
  const numChannels = chanMatch ? Math.max(1, Math.min(2, Number(chanMatch[1]))) : 1;
  const bitsPerSample = 16;
  const blockAlign = numChannels * (bitsPerSample / 8);
  const byteRate = sampleRate * blockAlign;

  const header = Buffer.alloc(44);
  header.write('RIFF', 0, 'ascii');
  header.writeUInt32LE(36 + rawBuf.length, 4);
  header.write('WAVE', 8, 'ascii');
  header.write('fmt ', 12, 'ascii');
  header.writeUInt32LE(16, 16);
  header.writeUInt16LE(1, 20);
  header.writeUInt16LE(numChannels, 22);
  header.writeUInt32LE(sampleRate, 24);
  header.writeUInt32LE(byteRate, 28);
  header.writeUInt16LE(blockAlign, 32);
  header.writeUInt16LE(bitsPerSample, 34);
  header.write('data', 36, 'ascii');
  header.writeUInt32LE(rawBuf.length, 40);
  return Buffer.concat([header, rawBuf]);
}

async function convertAudioBufferToWav(inputBuffer: Buffer, ext = '.mp3', warmMaster = true): Promise<Buffer> {
  const id = crypto.randomUUID();
  const tmpDir = os.tmpdir();
  const inPath = path.join(tmpDir, `tts_in_${id}${ext}`);
  const outPath = path.join(tmpDir, `tts_out_${id}.wav`);
  await fs.writeFile(inPath, inputBuffer);

  const runFfmpeg = (useFilter: boolean) =>
    new Promise<void>((resolve, reject) => {
      const args = ['-y', '-hide_banner', '-loglevel', 'error', '-i', inPath];
      if (useFilter) {
        // Gentle transparent vocal warmth for Edge fallback (avoid harsh boosting/vocoder distortion)
        args.push(
          '-af',
          'highpass=f=60,equalizer=f=180:width_type=o:width=1.4:g=1.4,equalizer=f=3500:width_type=o:width=1.6:g=-1.2,lowpass=f=12500,alimiter=limit=0.95'
        );
      }
      args.push('-ar', '24000', '-ac', '1', '-f', 'wav', outPath);
      const proc = spawn('ffmpeg', args, { stdio: ['ignore', 'ignore', 'pipe'] });
      let errText = '';
      const timer = setTimeout(() => {
        proc.kill('SIGKILL');
        reject(new Error('Audio WAV decode timed out'));
      }, 15_000);
      proc.stderr.on('data', (c: Buffer) => {
        if (errText.length < 400) errText += c.toString('utf8');
      });
      proc.on('error', (err) => {
        clearTimeout(timer);
        reject(err);
      });
      proc.on('close', (code) => {
        clearTimeout(timer);
        if (code === 0) resolve();
        else reject(new Error(errText || `ffmpeg exited ${code}`));
      });
    });

  try {
    try {
      await runFfmpeg(warmMaster);
    } catch {
      await runFfmpeg(false);
    }
    return await fs.readFile(outPath);
  } finally {
    await Promise.allSettled([fs.unlink(inPath).catch(() => {}), fs.unlink(outPath).catch(() => {})]);
  }
}

function softRampPcmEdges(pcmData: Buffer, sampleRate: number, numChannels: number, bitsPerSample: number): Buffer {
  if (bitsPerSample !== 16 || pcmData.length < 16) return pcmData;
  const bytesPerSample = 2;
  const blockAlign = Math.max(1, numChannels) * bytesPerSample;
  const totalFrames = Math.floor(pcmData.length / blockAlign);
  const rampFrames = Math.min(Math.floor(totalFrames / 4), Math.round(sampleRate * 0.008));

  const out = Buffer.from(pcmData);

  // Gentle vocal RMS leveling + soft limiter so stitched narration scenes sound uniform & warm
  const sampleCount = Math.floor(out.length / 2);
  let sumSq = 0;
  let peakAbs = 0;
  for (let i = 0; i < sampleCount; i++) {
    const s = out.readInt16LE(i * 2) / 32768;
    sumSq += s * s;
    const abs = Math.abs(s);
    if (abs > peakAbs) peakAbs = abs;
  }
  const rms = sampleCount > 0 ? Math.sqrt(sumSq / sampleCount) : 0;
  if (rms > 0.015 && peakAbs > 0.02) {
    const targetRms = 0.165;
    const rawGain = Math.min(2.1, Math.max(0.75, targetRms / rms));
    const safeGain = Math.min(rawGain, 0.92 / peakAbs);
    if (Math.abs(safeGain - 1) > 0.05) {
      for (let i = 0; i < sampleCount; i++) {
        const scaled = Math.round(out.readInt16LE(i * 2) * safeGain);
        out.writeInt16LE(Math.max(-32767, Math.min(32767, scaled)), i * 2);
      }
    }
  }

  if (rampFrames < 2) return out;
  for (let f = 0; f < rampFrames; f++) {
    const gain = f / rampFrames;
    const endIdx = totalFrames - 1 - f;
    for (let ch = 0; ch < numChannels; ch++) {
      const startOff = (f * numChannels + ch) * 2;
      if (startOff + 2 <= out.length) {
        out.writeInt16LE(Math.round(out.readInt16LE(startOff) * gain), startOff);
      }
      const endOff = (endIdx * numChannels + ch) * 2;
      if (endOff + 2 <= out.length) {
        out.writeInt16LE(Math.round(out.readInt16LE(endOff) * gain), endOff);
      }
    }
  }
  return out;
}

function normalizePcm16Format(
  pcmData: Buffer,
  srcRate: number,
  srcChannels: number,
  srcBits: number,
  dstRate: number,
  dstChannels: number,
  dstBits: number
): Buffer {
  if (srcBits !== 16 || dstBits !== 16 || pcmData.length < 4) return pcmData;
  const safeSrcCh = Math.max(1, srcChannels);
  const safeDstCh = Math.max(1, dstChannels);
  const safeSrcRate = Math.max(8000, srcRate);
  const safeDstRate = Math.max(8000, dstRate);

  if (safeSrcCh === safeDstCh && safeSrcRate === safeDstRate) {
    return pcmData;
  }

  const srcFrames = Math.floor(pcmData.length / (safeSrcCh * 2));
  if (srcFrames === 0) return Buffer.alloc(0);

  // First convert source frames to mono or stereo at srcRate
  const readSample = (frameIdx: number, ch: number): number => {
    const clampedFrame = Math.max(0, Math.min(srcFrames - 1, frameIdx));
    const useCh = ch < safeSrcCh ? ch : 0;
    const off = (clampedFrame * safeSrcCh + useCh) * 2;
    return off + 2 <= pcmData.length ? pcmData.readInt16LE(off) : 0;
  };

  const ratio = safeSrcRate / safeDstRate;
  const dstFrames = Math.max(1, Math.round(srcFrames / ratio));
  const out = Buffer.alloc(dstFrames * safeDstCh * 2);

  for (let f = 0; f < dstFrames; f++) {
    const srcPos = f * ratio;
    const i0 = Math.floor(srcPos);
    const i1 = Math.min(srcFrames - 1, i0 + 1);
    const frac = srcPos - i0;

    if (safeDstCh === 1 && safeSrcCh === 2) {
      const m0 = (readSample(i0, 0) + readSample(i0, 1)) * 0.5;
      const m1 = (readSample(i1, 0) + readSample(i1, 1)) * 0.5;
      const v = Math.round(m0 + (m1 - m0) * frac);
      out.writeInt16LE(Math.max(-32767, Math.min(32767, v)), f * 2);
    } else {
      for (let ch = 0; ch < safeDstCh; ch++) {
        const s0 = readSample(i0, ch);
        const s1 = readSample(i1, ch);
        const v = Math.round(s0 + (s1 - s0) * frac);
        out.writeInt16LE(Math.max(-32767, Math.min(32767, v)), (f * safeDstCh + ch) * 2);
      }
    }
  }
  return out;
}

export function concatWavBuffers(wavBuffers: Buffer[], gapMs = 200): Buffer {
  const valid = wavBuffers.filter((b) => Buffer.isBuffer(b) && b.length > 0);
  if (valid.length === 0) return Buffer.alloc(0);
  if (valid.length === 1) return valid[0];

  const parsed = valid.map(extractWavPcmInfo);
  const { audioFormat, numChannels, sampleRate, bitsPerSample } = parsed[0];
  const bytesPerSample = Math.max(1, Math.floor(bitsPerSample / 8));
  const blockAlign = Math.max(1, numChannels * bytesPerSample);
  const byteRate = sampleRate * blockAlign;
  const gapFrames = Math.max(0, Math.round((sampleRate * gapMs) / 1000));
  const gapBuf = gapFrames > 0 ? Buffer.alloc(gapFrames * blockAlign) : null;

  const parts: Buffer[] = [];
  let totalDataBytes = 0;
  parsed.forEach((seg, idx) => {
    if (idx > 0 && gapBuf && gapBuf.length > 0) {
      parts.push(gapBuf);
      totalDataBytes += gapBuf.length;
    }
    const segRate = seg.sampleRate || sampleRate;
    const segCh = seg.numChannels || numChannels;
    const segBits = seg.bitsPerSample || bitsPerSample;
    const normalizedPcm = normalizePcm16Format(seg.data, segRate, segCh, segBits, sampleRate, numChannels, bitsPerSample);
    const cleanPcm = softRampPcmEdges(normalizedPcm, sampleRate, numChannels, bitsPerSample);
    parts.push(cleanPcm);
    totalDataBytes += cleanPcm.length;
  });

  const header = Buffer.alloc(44);
  header.write('RIFF', 0, 'ascii');
  header.writeUInt32LE(36 + totalDataBytes, 4);
  header.write('WAVE', 8, 'ascii');
  header.write('fmt ', 12, 'ascii');
  header.writeUInt32LE(16, 16);
  header.writeUInt16LE(audioFormat, 20);
  header.writeUInt16LE(numChannels, 22);
  header.writeUInt32LE(sampleRate, 24);
  header.writeUInt32LE(byteRate, 28);
  header.writeUInt16LE(blockAlign, 32);
  header.writeUInt16LE(bitsPerSample, 34);
  header.write('data', 36, 'ascii');
  header.writeUInt32LE(totalDataBytes, 40);

  return Buffer.concat([header, ...parts]);
}

export function getWavDurationSec(wavBuf: Buffer): number {
  if (!wavBuf || wavBuf.length < 16) return 0;
  const info = extractWavPcmInfo(wavBuf);
  const bytesPerSample = Math.max(1, Math.floor(info.bitsPerSample / 8));
  const byteRate = Math.max(1, info.sampleRate * Math.max(1, info.numChannels) * bytesPerSample);
  return Math.max(0.1, info.data.length / byteRate);
}

function createSilenceWavBuffer(durationSec: number, sampleRate = 24000, numChannels = 1): Buffer {
  const safeSec = Math.max(0.2, Math.min(8, durationSec));
  const frames = Math.round(sampleRate * safeSec);
  const blockAlign = numChannels * 2;
  const byteRate = sampleRate * blockAlign;
  const dataBytes = frames * blockAlign;
  const buf = Buffer.alloc(44 + dataBytes);
  buf.write('RIFF', 0, 'ascii');
  buf.writeUInt32LE(36 + dataBytes, 4);
  buf.write('WAVE', 8, 'ascii');
  buf.write('fmt ', 12, 'ascii');
  buf.writeUInt32LE(16, 16);
  buf.writeUInt16LE(1, 20);
  buf.writeUInt16LE(numChannels, 22);
  buf.writeUInt32LE(sampleRate, 24);
  buf.writeUInt32LE(byteRate, 28);
  buf.writeUInt16LE(blockAlign, 32);
  buf.writeUInt16LE(16, 34);
  buf.write('data', 36, 'ascii');
  buf.writeUInt32LE(dataBytes, 40);
  return buf;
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

function isSafeDisplayHttpUrl(raw: unknown): raw is string {
  if (typeof raw !== 'string') return false;
  try {
    const u = new URL(raw);
    return u.protocol === 'https:' || u.protocol === 'http:';
  } catch {
    return false;
  }
}

export interface CourseSourcePayload {
  title?: string;
  kind?: string;
  location?: string;
  content?: string;
}

/**
 * Formats uploaded/provided user sources into a clearly indexed digest ([S1], [S2], ...)
 * so every AI stage (lessons, figures, podcast, narration) grounds strictly in them.
 */
export function buildSourcesDigest(
  sources: CourseSourcePayload[],
  opts?: { maxSources?: number; maxCharsPerSource?: number; maxTotalChars?: number }
): { digest: string; usableSources: { ref: string; title: string; kind: string; location: string; content: string }[] } {
  const maxSources = opts?.maxSources ?? 20;
  const maxPer = opts?.maxCharsPerSource ?? 8000;
  const maxTotal = opts?.maxTotalChars ?? 48000;

  const usableSources: { ref: string; title: string; kind: string; location: string; content: string }[] = [];
  const blocks: string[] = [];
  let totalChars = 0;

  for (const raw of (Array.isArray(sources) ? sources : []).slice(0, maxSources)) {
    const content = String(raw?.content ?? '').trim();
    const title = String(raw?.title ?? '').trim() || 'Untitled Source';
    const kind = String(raw?.kind ?? 'source').trim() || 'source';
    const location = String(raw?.location ?? '').trim();
    if (!content && !title) continue;
    if (!content) continue;

    const ref = `S${usableSources.length + 1}`;
    const remaining = maxTotal - totalChars;
    if (remaining <= 120) break;

    const clipped = content.slice(0, Math.min(maxPer, remaining));
    totalChars += clipped.length;
    usableSources.push({ ref, title, kind, location, content: clipped });
    blocks.push(
      `[${ref}] (${kind.toUpperCase()}) "${title}"${location ? ` — ${location}` : ''}\n${clipped}`
    );
  }

  return {
    digest: blocks.join('\n\n====================\n\n'),
    usableSources,
  };
}

/**
 * Safely extracts a caption track XML URL from YouTube watch page HTML (only allows YouTube timedtext HTTPS URLs).
 */
export function extractYouTubeCaptionUrl(html: string, preferredLangs: string[] = ['ar', 'en', 'fr']): string | null {
  try {
    const match = html.match(/"captionTracks"\s*:\s*(\[[\s\S]*?\])\s*,\s*"/);
    if (!match) return null;
    const tracks = JSON.parse(match[1]) as { baseUrl?: string; languageCode?: string; kind?: string }[];
    if (!Array.isArray(tracks) || tracks.length === 0) return null;

    let chosen: { baseUrl?: string } | undefined;
    for (const lang of preferredLangs) {
      chosen = tracks.find((t) => t.languageCode?.toLowerCase().startsWith(lang) && t.kind !== 'asr' && t.baseUrl);
      if (chosen) break;
      chosen = tracks.find((t) => t.languageCode?.toLowerCase().startsWith(lang) && t.baseUrl);
      if (chosen) break;
    }
    if (!chosen) chosen = tracks.find((t) => Boolean(t.baseUrl));
    if (!chosen?.baseUrl) return null;

    const parsed = new URL(chosen.baseUrl);
    if (
      parsed.protocol !== 'https:' ||
      !parsed.hostname.endsWith('youtube.com') ||
      !parsed.pathname.startsWith('/api/timedtext')
    ) {
      return null;
    }
    return parsed.href;
  } catch {
    return null;
  }
}

function parseCaptionXmlToText(xml: string): string {
  const parts: string[] = [];
  const regex = /<text[^>]*>([\s\S]*?)<\/text>/gi;
  let m: RegExpExecArray | null;
  while ((m = regex.exec(xml)) !== null) {
    const cleaned = decodeHtmlEntities(m[1]).replace(/\s+/g, ' ').trim();
    if (cleaned) parts.push(cleaned);
  }
  return parts.join(' ').replace(/\s+/g, ' ').trim().slice(0, 14000);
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

function sleep(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

const MODEL_COOLDOWN_MS = 120_000;
const modelCooldownUntil = new Map<string, number>();

export function isCourseModelInCooldown(now = Date.now(), modelId: string = COURSE_MODEL): boolean {
  return now < (modelCooldownUntil.get(modelId) ?? 0);
}

export function recordCourseModelOverload(now = Date.now(), modelId: string = COURSE_MODEL): void {
  modelCooldownUntil.set(modelId, now + MODEL_COOLDOWN_MS);
}

export function resetCourseModelCooldown(): void {
  modelCooldownUntil.clear();
}

function withTimeout<T>(promise: Promise<T>, timeoutMs: number, label: string): Promise<T> {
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

export function isTransientModelOverload(err: unknown): boolean {
  const raw = err instanceof Error ? err.message : String(err ?? '');
  const lower = raw.toLowerCase();
  return (
    lower.includes('503') ||
    lower.includes('504') ||
    lower.includes('429') ||
    lower.includes('unavailable') ||
    lower.includes('high demand') ||
    lower.includes('overloaded') ||
    lower.includes('resource_exhausted') ||
    lower.includes('deadline_exceeded') ||
    lower.includes('timeout') ||
    lower.includes('timed out') ||
    lower.includes('aborted') ||
    lower.includes('etimedout') ||
    lower.includes('econnreset')
  );
}

export function isModelFallbackError(err: unknown): boolean {
  if (isTransientModelOverload(err)) return true;
  const raw = err instanceof Error ? err.message : String(err ?? '');
  const lower = raw.toLowerCase();
  if (
    lower.includes('403') ||
    lower.includes('permission_denied') ||
    lower.includes('api_key_invalid') ||
    lower.includes('api key not valid')
  ) {
    return false;
  }
  if (
    (lower.includes('400') || lower.includes('invalid_argument')) &&
    (lower.includes('schema') ||
      lower.includes('response_format') ||
      lower.includes('generation_config') ||
      lower.includes('thinking_level'))
  ) {
    return true;
  }
  return (
    lower.includes('404') ||
    lower.includes('not found') ||
    lower.includes('not_found') ||
    lower.includes('not supported') ||
    lower.includes('unsupported') ||
    lower.includes('listmodels')
  );
}

interface NonStreamInteractionResult {
  output_text?: string;
  output_audio?: { data?: string; mime_type?: string };
  outputs?: Array<{
    type?: string;
    text?: string;
    data?: string;
    mime_type?: string;
    content?: Array<{ type?: string; text?: string; data?: string; mime_type?: string }>;
  }>;
}

function extractInteractionOutputAudio(
  res: NonStreamInteractionResult | null | undefined
): { data: string; mime_type?: string } | null {
  if (!res) return null;
  if (res.output_audio?.data) {
    return { data: res.output_audio.data, mime_type: res.output_audio.mime_type };
  }
  if (Array.isArray(res.outputs)) {
    for (const out of res.outputs) {
      if (!out) continue;
      if (out.type === 'audio' && typeof out.data === 'string' && out.data.length > 0) {
        return { data: out.data, mime_type: out.mime_type };
      }
      if (Array.isArray(out.content)) {
        for (const c of out.content) {
          if (c?.type === 'audio' && typeof c.data === 'string' && c.data.length > 0) {
            return { data: c.data, mime_type: c.mime_type };
          }
        }
      }
    }
  }
  return null;
}

function extractInteractionOutputText(res: NonStreamInteractionResult | null | undefined): string {
  if (!res) return '';
  if (typeof res.output_text === 'string' && res.output_text.trim().length > 0) {
    return res.output_text;
  }
  if (Array.isArray(res.outputs)) {
    const parts: string[] = [];
    for (const out of res.outputs) {
      if (!out) continue;
      if (typeof out.text === 'string' && out.text.trim()) {
        parts.push(out.text);
      } else if (Array.isArray(out.content)) {
        for (const c of out.content) {
          if (c && typeof c.text === 'string' && c.text.trim()) {
            parts.push(c.text);
          }
        }
      }
    }
    if (parts.length > 0) {
      return parts.join('\n');
    }
  }
  return typeof res.output_text === 'string' ? res.output_text : '';
}

interface FallbackOptions {
  modelChain?: string[];
  fallbackModel?: string;
  preserveGenerationConfig?: boolean;
  totalBudgetMs?: number;
  primaryTimeoutMs?: number;
  isTts?: boolean;
  /** Optional structural check; if it returns false, the orchestrator keeps racing / tries the next model. */
  validateOutput?: (outputText: string) => boolean;
}

export function ttsSupportsSpeechAnnotations(modelId: string): boolean {
  return modelId === NARRATION_TTS_MODEL || modelId === PODCAST_TTS_MODEL;
}

export function sanitizeTtsInputForModel(rawInput: unknown, modelId: string): unknown {
  if (ttsSupportsSpeechAnnotations(modelId)) {
    return rawInput;
  }
  if (!Array.isArray(rawInput)) {
    return typeof rawInput === 'string'
      ? prepareSpokenTextForTts(rawInput, { allowVocalTags: false })
      : rawInput;
  }
  // Models like gemini-2.5-flash-preview-tts & gemini-3.1-flash-tts-preview reject `speech_metadata` annotations (400)
  const textLines = rawInput
    .map((block) => {
      if (block && typeof block === 'object' && 'text' in block && typeof (block as { text?: unknown }).text === 'string') {
        return prepareSpokenTextForTts((block as { text: string }).text, { allowVocalTags: false });
      }
      return '';
    })
    .filter(Boolean);
  return textLines.join('\n');
}

function applyModelThinkingConfig(params: Record<string, unknown>, modelId: string, preserveGenerationConfig: boolean): Record<string, unknown> {
  if (preserveGenerationConfig) {
    return {
      ...params,
      model: modelId,
      input: sanitizeTtsInputForModel(params.input, modelId),
    };
  }
  const thinkingLevel = MODEL_THINKING_LEVEL[modelId] ?? 'minimal';
  const existingCfg =
    params.generation_config && typeof params.generation_config === 'object'
      ? (params.generation_config as Record<string, unknown>)
      : {};
  return {
    ...params,
    model: modelId,
    generation_config: {
      ...(wantsJsonResponse(params) && existingCfg.max_output_tokens === undefined ? { max_output_tokens: 8192 } : {}),
      ...existingCfg,
      thinking_level: thinkingLevel,
    },
  };
}

export function extractCleanJsonText(raw: string): string {
  const trimmed = String(raw || '').trim();
  if (!trimmed) return '';
  // Strip outer markdown code fence safely without cutting on inner ``` inside code values (e.g. opus_terminal_code)
  let candidate = trimmed;
  if (/^```(?:json)?\s*/i.test(candidate)) {
    candidate = candidate.replace(/^```(?:json)?\s*/i, '').replace(/\s*```\s*$/, '').trim();
  } else {
    const lineFence = candidate.match(/^[\s\S]*?\n```(?:json)?\s*\n([\s\S]*)\n```\s*(?:[\r\n]*[^`{}]*)?$/i);
    if (lineFence && lineFence[1]) {
      candidate = lineFence[1].trim();
    }
  }
  if ((candidate.startsWith('{') && candidate.endsWith('}')) || (candidate.startsWith('[') && candidate.endsWith(']'))) {
    return candidate;
  }

  const firstObj = candidate.indexOf('{');
  const firstArr = candidate.indexOf('[');
  const start =
    firstArr >= 0 && (firstObj < 0 || firstArr < firstObj) ? firstArr : firstObj;
  if (start >= 0) {
    const openCh = candidate[start];
    const closeCh = openCh === '{' ? '}' : ']';
    let depth = 0;
    let inStr = false;
    let escaped = false;
    let balancedEnd = -1;
    for (let i = start; i < candidate.length; i++) {
      const ch = candidate[i];
      if (inStr) {
        if (escaped) escaped = false;
        else if (ch === '\\') escaped = true;
        else if (ch === '"') inStr = false;
        continue;
      }
      if (ch === '"') {
        inStr = true;
      } else if (ch === openCh) {
        depth++;
      } else if (ch === closeCh) {
        depth--;
        if (depth === 0) {
          balancedEnd = i;
          break;
        }
      }
    }
    if (balancedEnd > start) {
      return candidate.slice(start, balancedEnd + 1);
    }
    // Response truncated mid-JSON: return full tail from start so repairTruncatedJson recovers scenes/pages intact!
    return candidate.slice(start);
  }
  return candidate;
}

function buildJsonPromptSuffix(params: Record<string, unknown>): string {
  const rf = params.response_format as
    | { type?: string; mime_type?: string; schema?: unknown }
    | undefined;
  if (rf?.mime_type !== 'application/json') return '';
  const schemaText = rf.schema ? JSON.stringify(rf.schema) : '';
  return `\n\nIMPORTANT: Return ONLY raw valid JSON (no markdown fences, no commentary) matching this schema:\n${schemaText}`;
}

function wantsJsonResponse(params: Record<string, unknown>): boolean {
  const rf = params.response_format as { mime_type?: string } | undefined;
  return rf?.mime_type === 'application/json';
}

async function invokeSingleModel(
  ai: GoogleGenAI,
  params: Record<string, unknown>,
  modelId: string,
  maxMs: number,
  preserveGenerationConfig: boolean
): Promise<NonStreamInteractionResult> {
  if (modelId === GEMMA_4_31B_MODEL || modelId === GEMMA_4_26B_MODEL) {
    const betaAi = getBetaAiClient() ?? ai;
    const rawInput = typeof params.input === 'string' ? params.input : JSON.stringify(params.input ?? '');
    const sysInst = typeof params.system_instruction === 'string' ? params.system_instruction : '';
    const prompt = `${sysInst ? `${sysInst}\n\n` : ''}${rawInput}${buildJsonPromptSuffix(params)}`;
    const resp = await withTimeout(
      betaAi.models.generateContent({
        model: modelId,
        contents: prompt,
        config: {
          maxOutputTokens: 8192,
          abortSignal: AbortSignal.timeout(maxMs),
        },
      }),
      maxMs,
      modelId
    );
    const rawText = resp.text ?? '';
    return {
      output_text: wantsJsonResponse(params) ? extractCleanJsonText(rawText) : rawText,
    };
  }

  if (modelId === NVIDIA_DEEPSEEK_NIM || modelId === NVIDIA_QWEN_NIM) {
    const apiKey = String(process.env.NVIDIA_API_KEY || '').trim();
    if (!apiKey) {
      throw new Error('NVIDIA_API_KEY not configured (503 unavailable)');
    }
    const rawInput = typeof params.input === 'string' ? params.input : JSON.stringify(params.input ?? '');
    const sysInst = typeof params.system_instruction === 'string' ? params.system_instruction : 'You are a helpful storyteller and architect.';
    const userMsg = `${rawInput}${buildJsonPromptSuffix(params)}`.slice(0, 24_000);
    const wantJson = wantsJsonResponse(params);
    const nimModel =
      modelId === NVIDIA_DEEPSEEK_NIM ? 'deepseek-ai/deepseek-r1' : 'qwen/qwen2.5-72b-instruct';
    const fetchResp = await withTimeout(
      fetch('https://integrate.api.nvidia.com/v1/chat/completions', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${apiKey}`,
        },
        body: JSON.stringify({
          model: nimModel,
          messages: [
            { role: 'system', content: sysInst },
            { role: 'user', content: userMsg },
          ],
          temperature: 0.7,
          max_tokens: 4096,
        }),
        signal: AbortSignal.timeout(Math.max(12_000, maxMs)),
      }),
      maxMs,
      modelId
    );
    if (!fetchResp.ok) {
      throw new Error(`NVIDIA NIM HTTP ${fetchResp.status} (503 unavailable)`);
    }
    const json = (await fetchResp.json()) as {
      choices?: Array<{ message?: { content?: string } }>;
    };
    const rawText = (json.choices?.[0]?.message?.content ?? '').replace(/<think>[\s\S]*?<\/think>/gi, '').trim();
    if (!rawText) {
      throw new Error('NVIDIA NIM returned empty text (503 unavailable)');
    }
    return {
      output_text: wantJson ? extractCleanJsonText(rawText) : rawText,
    };
  }

  if (modelId === POLLINATIONS_MODEL) {
    const rawInput = typeof params.input === 'string' ? params.input : JSON.stringify(params.input ?? '');
    const sysInst = typeof params.system_instruction === 'string' ? params.system_instruction : 'You are a helpful academic course architect.';
    const userMsg = `${rawInput}${buildJsonPromptSuffix(params)}`.slice(0, 22_000);
    const wantJson = wantsJsonResponse(params);
    let lastPollErr = 'Pollinations unavailable (503)';

    for (const pollAlias of ['openai', 'openai-fast']) {
      try {
        const fetchResp = await withTimeout(
          fetch('https://text.pollinations.ai/openai', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              model: pollAlias,
              messages: [
                { role: 'system', content: sysInst },
                { role: 'user', content: userMsg },
              ],
              ...(wantJson && pollAlias === 'openai' ? { response_format: { type: 'json_object' } } : {}),
            }),
            signal: AbortSignal.timeout(Math.max(9_000, maxMs)),
          }),
          maxMs,
          `${modelId}:${pollAlias}`
        );
        if (!fetchResp.ok) {
          lastPollErr = `Pollinations HTTP ${fetchResp.status} (503 unavailable)`;
          continue;
        }
        const json = (await fetchResp.json()) as {
          choices?: Array<{ message?: { content?: string } }>;
        };
        const rawText = json.choices?.[0]?.message?.content ?? '';
        if (!rawText.trim()) {
          lastPollErr = 'Pollinations returned empty text (503 unavailable)';
          continue;
        }
        return {
          output_text: wantJson ? extractCleanJsonText(rawText) : rawText,
        };
      } catch (err) {
        lastPollErr = err instanceof Error ? `${err.message} (503 unavailable)` : 'Pollinations failed (503 unavailable)';
      }
    }
    throw new Error(lastPollErr);
  }

  const payload = applyModelThinkingConfig(params, modelId, preserveGenerationConfig);
  const res = await withTimeout(
    ai.interactions.create(
      payload as unknown as Parameters<GoogleGenAI['interactions']['create']>[0]
    ) as Promise<NonStreamInteractionResult>,
    maxMs,
    modelId
  );
  const rawText = extractInteractionOutputText(res);
  if (wantsJsonResponse(params)) {
    return { ...res, output_text: rawText ? extractCleanJsonText(rawText) : '' };
  }
  return rawText && !res.output_text ? { ...res, output_text: rawText } : res;
}

export async function createInteractionWithFallback(
  ai: GoogleGenAI,
  params: Record<string, unknown>,
  fallbackModelOrOpts: string | FallbackOptions = {},
  preserveGenerationConfigArg = false
): Promise<NonStreamInteractionResult & { modelUsed: string }> {
  const opts: FallbackOptions =
    typeof fallbackModelOrOpts === 'string'
      ? {
          fallbackModel: fallbackModelOrOpts,
          preserveGenerationConfig: preserveGenerationConfigArg,
        }
      : fallbackModelOrOpts;

  const preserveGenerationConfig = opts.preserveGenerationConfig ?? false;
  const totalBudgetMs = opts.totalBudgetMs ?? 105_000;
  const deadline = Date.now() + totalBudgetMs;

  // Build ordered model list (deduplicated)
  let rawChain: string[];
  if (Array.isArray(opts.modelChain) && opts.modelChain.length > 0) {
    rawChain = Array.from(new Set(opts.modelChain));
  } else if (opts.isTts || preserveGenerationConfig) {
    const m = typeof params.model === 'string' ? params.model : opts.fallbackModel || FAST_MODEL;
    rawChain = [m];
  } else {
    rawChain = resolveFreeModelChain(typeof params.model === 'string' ? params.model : 'auto');
  }

  // Prefer models NOT currently in cooldown; if all are in cooldown, try rawChain anyway
  const now = Date.now();
  const healthy = rawChain.filter((m) => !isCourseModelInCooldown(now, m));
  const candidates =
    healthy.length > 0
      ? [...healthy, ...rawChain.filter((m) => isCourseModelInCooldown(now, m))]
      : rawChain;

  let lastErr: unknown;
  let lastInvalidResult: (NonStreamInteractionResult & { modelUsed: string }) | null = null;
  const validateOutput = opts.validateOutput;

  const isOutputAcceptable = (res: NonStreamInteractionResult): boolean => {
    if (!validateOutput) return true;
    try {
      return validateOutput(extractInteractionOutputText(res));
    } catch {
      return false;
    }
  };

  // Smart Hedged Racing for non-TTS multi-model chains:
  // Start candidate #0 immediately; if it hasn't replied in 8s (or 6.5s without validator), race candidate #1 in parallel!
  if (!preserveGenerationConfig && !opts.isTts && candidates.length >= 2) {
    const first = candidates[0];
    const second = candidates[1];
    const isFirstGemma = first === GEMMA_4_26B_MODEL || first === GEMMA_4_31B_MODEL;
    const hedgeBudget = Math.min(34_000, Math.max(isFirstGemma ? 26_000 : 20_000, deadline - Date.now() - 24_000));
    try {
      const hedged = await new Promise<NonStreamInteractionResult & { modelUsed: string }>(
        (resolve, reject) => {
          let settled = false;
          let failedCount = 0;
          let secondLaunched = false;
          let secondTimer: ReturnType<typeof setTimeout> | null = null;
          const finish = (val: NonStreamInteractionResult & { modelUsed: string }) => {
            if (settled) return;
            settled = true;
            if (secondTimer) clearTimeout(secondTimer);
            resolve(val);
          };
          const failOne = (err: unknown, modelId: string, recordOverload = true) => {
            if (recordOverload && isModelFallbackError(err)) {
              recordCourseModelOverload(Date.now(), modelId);
            }
            failedCount++;
            if (failedCount >= 2 && !settled) {
              settled = true;
              if (secondTimer) clearTimeout(secondTimer);
              reject(err);
            }
          };

          const launchSecond = () => {
            if (settled || secondLaunched) return;
            secondLaunched = true;
            if (secondTimer) {
              clearTimeout(secondTimer);
              secondTimer = null;
            }
            invokeSingleModel(ai, params, second, Math.max(18_000, hedgeBudget - 2_000), false)
              .then((res) => {
                const wrapped = { ...res, modelUsed: second };
                if (!isOutputAcceptable(wrapped)) {
                  lastInvalidResult = wrapped;
                  console.warn(`[ai] Hedged model ${second} returned incomplete/invalid output; waiting for peer or falling back.`);
                  failOne(new Error(`Incomplete structured output from ${second} (502)`), second, false);
                  return;
                }
                finish(wrapped);
              })
              .catch((err) => failOne(err, second));
          };

          secondTimer = setTimeout(launchSecond, validateOutput ? 8_500 : 6_500);

          invokeSingleModel(ai, params, first, hedgeBudget, false)
            .then((res) => {
              const wrapped = { ...res, modelUsed: first };
              if (!isOutputAcceptable(wrapped)) {
                lastInvalidResult = wrapped;
                console.warn(`[ai] Primary model ${first} returned incomplete/invalid output; falling back to next model.`);
                failOne(new Error(`Incomplete structured output from ${first} (502)`), first, false);
                launchSecond();
                return;
              }
              finish(wrapped);
            })
            .catch((err) => {
              if (!isModelFallbackError(err)) {
                settled = true;
                if (secondTimer) clearTimeout(secondTimer);
                reject(err);
                return;
              }
              failOne(err, first);
              launchSecond();
            });
        }
      );
      return hedged;
    } catch (err) {
      lastErr = err;
      const errMsg = err instanceof Error ? err.message : String(err || '');
      if (!isModelFallbackError(err) && !errMsg.includes('Incomplete structured output')) {
        throw err;
      }
      // Fall through to remaining candidates (index >= 2)
    }
  }

  const startIdx = !preserveGenerationConfig && !opts.isTts && candidates.length >= 2 ? 2 : 0;
  for (let i = startIdx; i < candidates.length; i++) {
    const modelId = candidates[i];
    const remaining = deadline - Date.now();
    const isLast = i === candidates.length - 1;
    const isGemma = modelId === GEMMA_4_26B_MODEL || modelId === GEMMA_4_31B_MODEL;

    // Never starve Gemma with an 8s deadline if Pollinations/lite backup still remains after it
    if (remaining < 14_000 && isGemma && !isLast) {
      continue;
    }
    if (remaining < 4_000 && i > startIdx && modelId !== POLLINATIONS_MODEL) {
      if (candidates.slice(i + 1).includes(POLLINATIONS_MODEL)) {
        continue;
      }
      break;
    }

    const defaultSlice =
      modelId === LITE_MODEL || modelId === HELIUM_4_MODEL || modelId === LITE_31_MODEL
        ? 22_000
        : isGemma
          ? 26_000
          : modelId === COURSE_MODEL
            ? 28_000
            : modelId === POLLINATIONS_MODEL
              ? 20_000
              : opts.primaryTimeoutMs ?? 24_000;
    const minSlice = isGemma ? 18_000 : 12_000;
    const attemptTimeout = isLast
      ? Math.max(remaining, modelId === POLLINATIONS_MODEL ? 12_000 : minSlice)
      : Math.min(defaultSlice, Math.max(remaining - 4_000, minSlice));

    try {
      const result = await invokeSingleModel(
        ai,
        params,
        modelId,
        attemptTimeout,
        preserveGenerationConfig
      );
      const wrapped = { ...result, modelUsed: modelId };
      if (!isOutputAcceptable(wrapped)) {
        lastInvalidResult = wrapped;
        console.warn(`[ai] Model ${modelId} returned incomplete/invalid output; trying next fallback model.`);
        if (i < candidates.length - 1) {
          await sleep(120);
          continue;
        }
        return wrapped;
      }
      return wrapped;
    } catch (err) {
      lastErr = err;
      if (!isModelFallbackError(err)) {
        throw err;
      }
      if (!preserveGenerationConfig || candidates.length > 1) {
        recordCourseModelOverload(Date.now(), modelId);
      }
      if (i < candidates.length - 1) {
        await sleep(150);
      }
    }
  }
  if (lastInvalidResult) {
    return lastInvalidResult;
  }

  // If TTS single-model call hit a transient error and time remains, retry once
  if (preserveGenerationConfig && candidates.length === 1 && deadline - Date.now() >= 12_000) {
    await sleep(400);
    const modelId = candidates[0];
    const result = await invokeSingleModel(
      ai,
      params,
      modelId,
      Math.max(deadline - Date.now(), 6_000),
      true
    );
    return { ...result, modelUsed: modelId };
  }

  throw lastErr ?? new Error('All free AI models are currently busy. Please retry shortly.');
}

// GET /api/courses/models — List available free-tier Course Studio AI & speech models and cooldown status
router.get('/models', (_req: Request, res: Response) => {
  const now = Date.now();
  res.json({
    models: FREE_COURSE_MODELS.map((m) => ({
      ...m,
      available: !isCourseModelInCooldown(now, m.id),
    })),
    speechModels: FREE_SPEECH_MODELS,
    defaultChain: resolveFreeModelChain('auto'),
  });
});

function sendFriendlyAiError(res: Response, err: unknown) {
  const raw = err instanceof Error ? err.message : 'Unexpected server error.';
  let msg = raw;
  try {
    const jsonMatch = raw.match(/\{[\s\S]*\}/);
    if (jsonMatch) {
      const parsed = JSON.parse(jsonMatch[0]) as { error?: { message?: string } };
      if (parsed?.error?.message) {
        msg = parsed.error.message;
      }
    }
  } catch {
    // keep raw message
  }
  const lower = `${raw} ${msg}`.toLowerCase();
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
  if (
    lower.includes('504') ||
    lower.includes('deadline_exceeded') ||
    lower.includes('timed out') ||
    lower.includes('timeout')
  ) {
    res.status(504).json({
      error:
        'AI models are busy right now (504). Try selecting "Gemini 3.5/3.1 Flash-Lite", "Gemini 4 Helium", "Gemma 4 31B/26B", or "Pollinations Free AI" — or reduce the module count — then click Retry.',
    });
    return;
  }
  if (
    lower.includes('503') ||
    lower.includes('unavailable') ||
    lower.includes('high demand') ||
    lower.includes('overloaded')
  ) {
    res.status(503).json({
      error:
        'All free AI models are temporarily experiencing high demand (503). Try another free model (Flash-Lite 3.1/3.5, Gemini 4 Helium, Gemma 4, or Pollinations) and retry.',
    });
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
      let transcriptText = '';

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
        // ignore oEmbed failure
      }

      try {
        const pageRes = await fetch(watchUrl, {
          signal: AbortSignal.timeout(9000),
          headers: { 'User-Agent': 'Mozilla/5.0 (compatible; AlphaSlidesCourseStudio/1.0)' },
        });
        if (pageRes.ok) {
          const html = await readBoundedText(pageRes, 1_200_000);
          const extracted = stripHtmlToText(html);
          description = extracted.description;
          if (!title || title.startsWith('YouTube Video (')) {
            title = extracted.title || title;
          }

          const captionUrl = extractYouTubeCaptionUrl(html, ['ar', 'en', 'fr']);
          if (captionUrl) {
            try {
              await assertPublicHttpUrl(captionUrl);
              const capRes = await fetch(captionUrl, {
                signal: AbortSignal.timeout(8000),
                headers: { 'User-Agent': 'AlphaSlidesCourseStudio/1.0' },
              });
              if (capRes.ok) {
                const capXml = await readBoundedText(capRes, 600_000);
                transcriptText = parseCaptionXmlToText(capXml);
              }
            } catch {
              // Ignore caption fetch error; keep metadata + description
            }
          }
        }
      } catch {
        // fallback to oEmbed only
      }

      const contentParts = [
        `Video Title: ${title}`,
        author ? `Channel / Instructor: ${author}` : '',
        `Source URL: ${watchUrl}`,
        description ? `Summary / Description:\n${description}` : '',
        transcriptText
          ? `Full Video Transcript (Captions):\n${transcriptText}`
          : 'Note: No automatic captions were available for this video. You can paste the video transcript or upload the video file directly for full word-for-word course grounding.',
      ].filter(Boolean);

      res.json({
        kind: 'youtube',
        title,
        location: watchUrl,
        embedUrl: `https://www.youtube.com/embed/${ytId}`,
        transcriptFound: transcriptText.length > 0,
        content: contentParts.join('\n\n'),
      });
      return;
    }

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
    // Dedicated free audio transcription via gemini-3.5-transcribe (v1beta) when uploading audio files
    if (blockType === 'audio') {
      const audioAi = getAudioAiClient();
      if (audioAi) {
        try {
          const tx = await withTimeout(
            audioAi.interactions.create({
              model: TRANSCRIBE_MODEL,
              input: [
                {
                  type: 'audio',
                  mime_type: mimeType,
                  data: dataBase64,
                },
                {
                  type: 'text',
                  text: `Transcribe this lecture/audio source accurately in ${langLabel}.`,
                },
              ],
              store: false,
            }) as Promise<NonStreamInteractionResult>,
            28_000,
            TRANSCRIBE_MODEL
          );
          const transcript = (tx.output_text ?? '').trim();
          if (transcript) {
            res.json({
              title: fileName,
              kind: 'audio',
              content: transcript.slice(0, 14000),
              modelUsed: TRANSCRIBE_MODEL,
            });
            return;
          }
        } catch {
          // Fall through cleanly to the 3-model multimodal fallback chain
        }
      }
    }

    const interaction = await createInteractionWithFallback(
      ai,
      {
        model: FAST_MODEL,
        input: [
          {
            type: blockType,
            mime_type: mimeType,
            data: dataBase64,
          },
          {
            type: 'text',
            text: `Extract a rigorous, structured academic summary from this ${blockType} file ("${fileName}") suitable for building a complete school/university course. Include: main topic, methodology, key sections, empirical facts, formal definitions, formulas/equations (if any), and cited references mentioned in the source. Write in ${langLabel}.`,
          },
        ],
        store: false,
      },
      { modelChain: resolveFreeModelChain(req.body?.model) }
    );

    const content = (interaction.output_text ?? '').trim();
    if (!content) {
      res.status(422).json({ error: 'No readable educational content was extracted from this file.' });
      return;
    }

    res.json({
      title: fileName,
      kind: blockType === 'video' ? 'video' : blockType === 'audio' ? 'audio' : 'file',
      content: content.slice(0, 14000),
      modelUsed: interaction.modelUsed,
    });
  } catch (err) {
    sendFriendlyAiError(res, err);
  }
});

// POST /api/courses/generate — Grounded scientific research + rigorous CourseBlueprint + figures + study guide + podcast script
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
  const methodologyStyle = typeof req.body?.methodologyStyle === 'string' ? req.body.methodologyStyle.trim() : 'constructive_alignment';
  const moduleCount = Math.min(Math.max(Number(req.body?.moduleCount) || 4, 2), 8);
  const lessonsPerModule = Math.min(Math.max(Number(req.body?.lessonsPerModule) || 2, 1), 3);
  const includeEquations = req.body?.includeEquations !== false;
  const includeQuizzes = req.body?.includeQuizzes !== false;
  const includeActivities = req.body?.includeActivities !== false;

  const sourcesInput = Array.isArray(req.body?.sources)
    ? (req.body.sources as CourseSourcePayload[])
    : [];
  const { digest: sourcesDigest, usableSources } = buildSourcesDigest(sourcesInput, {
    maxSources: 16,
    maxCharsPerSource: 4500,
    maxTotalChars: 28000,
  });

  if (usableSources.length === 0) {
    res.status(400).json({
      error:
        'Course generation works ONLY from provided or uploaded sources. Please attach at least one readable source (document, PDF, image, audio, video, YouTube, website, or notes).',
    });
    return;
  }

  const levelInstructions: Record<string, string> = {
    elementary: 'Elementary school (Grades 1–6, ages 6–12): scientifically accurate yet warm, clear, everyday analogies, discovery-based activities, short quizzes.',
    middle: 'Middle school (Grades 7–9, ages 12–15): structured conceptual reasoning, guided scientific inquiry, step-by-step worked examples.',
    high: 'High school (Grades 10–12, ages 15–18): rigorous exam-ready mastery, formal definitions, quantitative laws/formulas, worked problems.',
    university: 'University / Postgraduate level: peer-reviewed academic rigor, theoretical frameworks, formal mathematical/statistical models, empirical case studies, APA 7th citations.',
  };

  const methodLabels: Record<string, string> = {
    constructive_alignment: 'Constructive Alignment (Biggs) + Revised Bloom’s Taxonomy',
    inquiry_based: 'Inquiry-Based Scientific Method (Observation → Hypothesis → Evidence → Synthesis)',
    problem_based: 'Problem-Based Learning (PBL) anchored on real-world case studies',
    evidence_based: 'Evidence-Based Academic Research Seminar & Critical Appraisal',
  };

  const langInstruction =
    language === 'ar'
      ? 'Write ALL course content (title, subtitle, description, methodology, objectives, modules, case studies, lessons, examples, citations, activities, quizzes, glossary terms, study guide FAQs, visual figures, podcast dialogue, grading, references) in eloquent, precise Modern Standard Arabic. Keep standard author/journal names and LaTeX formulas accurate.'
      : language === 'fr'
        ? 'Write ALL course text in rigorous, academic French.'
        : 'Write ALL course text in rigorous, authoritative academic English.';

  // Sources-only mode: no external web search is performed.

  const courseSchema = {
    type: 'object',
    properties: {
      code: { type: 'string' },
      title: { type: 'string' },
      subtitle: { type: 'string' },
      description: { type: 'string' },
      durationWeeks: { type: 'integer' },
      objectives: { type: 'array', items: { type: 'string' } },
      methodology: {
        type: 'object',
        properties: {
          framework: { type: 'string' },
          researchMethod: { type: 'string' },
          assessmentStrategy: { type: 'string' },
          bloomProgression: { type: 'array', items: { type: 'string' } },
          prerequisites: { type: 'array', items: { type: 'string' } },
        },
        required: ['framework', 'researchMethod', 'assessmentStrategy', 'bloomProgression', 'prerequisites'],
      },
      keyTerms: {
        type: 'array',
        items: {
          type: 'object',
          properties: {
            term: { type: 'string' },
            definition: { type: 'string' },
          },
          required: ['term', 'definition'],
        },
      },
      studyGuide: {
        type: 'object',
        properties: {
          executiveSummary: { type: 'string' },
          faqs: {
            type: 'array',
            items: {
              type: 'object',
              properties: {
                question: { type: 'string' },
                answer: { type: 'string' },
              },
              required: ['question', 'answer'],
            },
          },
          examTips: { type: 'array', items: { type: 'string' } },
        },
        required: ['executiveSummary', 'faqs', 'examTips'],
      },
      podcastScript: {
        type: 'array',
        items: {
          type: 'object',
          properties: {
            speaker: { type: 'string' },
            name: { type: 'string' },
            text: { type: 'string' },
            style: { type: 'string' },
          },
          required: ['speaker', 'name', 'text'],
        },
      },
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
            methodologyNote: { type: 'string' },
            caseStudy: { type: 'string' },
            objectives: { type: 'array', items: { type: 'string' } },
            keyConcepts: { type: 'array', items: { type: 'string' } },
            activity: { type: 'string' },
            visualFigure: {
              type: 'object',
              properties: {
                kind: { type: 'string' },
                title: { type: 'string' },
                caption: { type: 'string' },
                nodes: {
                  type: 'array',
                  items: {
                    type: 'object',
                    properties: {
                      label: { type: 'string' },
                      detail: { type: 'string' },
                    },
                    required: ['label'],
                  },
                },
              },
              required: ['kind', 'title', 'nodes'],
            },
            lessons: {
              type: 'array',
              items: {
                type: 'object',
                properties: {
                  title: { type: 'string' },
                  bullets: { type: 'array', items: { type: 'string' } },
                  example: { type: 'string' },
                  equation: { type: 'string' },
                  keyCitation: { type: 'string' },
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
          required: ['weekLabel', 'title', 'summary', 'objectives', 'keyConcepts', 'lessons', 'activity', 'quiz', 'visualFigure'],
        },
      },
    },
    required: [
      'code',
      'title',
      'subtitle',
      'description',
      'durationWeeks',
      'objectives',
      'methodology',
      'keyTerms',
      'studyGuide',
      'podcastScript',
      'grading',
      'references',
      'modules',
    ],
  };

  try {
    const strictSourceRule = `MANDATORY SOURCES-ONLY GROUNDING (ZERO EXTERNAL CONTENT):
- You MUST build EVERY single element of this course — title, modules, lessons, bullet points, worked examples, case studies, glossary terms, study guide FAQs, visual figures, quiz questions, and podcast dialogue — EXCLUSIVELY from the provided/uploaded sources ([S1], [S2], ...) below.
- Do NOT introduce outside topics, invented statistics, or external books/papers not present in those sources (unless a source itself explicitly cites them).
- Tag every lesson's "keyCitation" with the exact source reference(s) it draws from, e.g. "[S1: Title]" or "[S2: Title]".
- Populate "references" ONLY from the uploaded/provided sources (including any citations explicitly inside them).`;

    const promptText = `Design a HIGH-RIGOR, scientifically structured educational course synthesized EXCLUSIVELY from the user's provided/uploaded sources:
Optional Title Hint: "${topic || 'Derive exact course title strictly from the attached sources'}"
Academic Field: ${field}
Academic Level: ${level} — ${levelInstructions[level] || levelInstructions.university}
Preferred Pedagogical Methodology: ${methodLabels[methodologyStyle] || methodLabels.constructive_alignment}
Structure: EXACTLY ${moduleCount} modules, with ${lessonsPerModule} deep, evidence-rich lessons per module.

CRITICAL SCIENTIFIC STANDARDS:
1. METHODOLOGY: Fill "methodology" with a clear pedagogical framework, scientific/research method, assessment alignment strategy, 4–6 Bloom progression levels, and prerequisites derived from the sources.
2. ${strictSourceRule}
3. VISUAL FIGURE PER MODULE: Fill "visualFigure" with a crisp schematic derived strictly from the module's source content using kind from: "process_pipeline", "cycle_loop", "layered_arch", "hierarchy_tree", "concept_map", or "comparison_grid", with 3–5 concise nodes (label + short detail) and a caption citing the source ref (e.g., [S1]).
4. GLOSSARY & STUDY GUIDE: Include 5–7 precise academic terms in "keyTerms", and a NotebookLM-style "studyGuide" with executiveSummary, 3 core FAQs, and 3 exam/mastery tips — ALL grounded strictly in the sources.
5. PODCAST SCRIPT (NOTEBOOKLM AUDIO OVERVIEW): Write a lively, intellectually sharp 6–8 turn dialogue between speaker "A" (curious host) and speaker "B" (domain specialist) directly discussing and citing the exact concepts, examples, and findings from the provided sources!
6. ${includeEquations ? 'Include valid LaTeX equations in "equation" ONLY where mathematically/scientifically present in the sources.' : 'Leave "equation" empty.'}
7. ${includeActivities ? 'Include concrete lab/research/classroom "activity" and brief "caseStudy" tied directly to each module’s source material.' : 'Keep "activity" concise.'}
8. ${includeQuizzes ? 'Include 1–2 conceptual multiple-choice quiz questions (4 options each, correctIndex 0..3) strictly answerable from the provided sources with analytical explanations.' : 'Return empty quiz array.'}
9. Grading weights must sum to exactly 100.
10. RESPONSE DENSITY: Keep every bullet crisp (10–18 words), speakerNotes concise (25–45 words), figure nodes compact (3–4 nodes), FAQ answers 1–2 crisp sentences, and podcast turns 1–2 natural sentences so generation stays fast and high-signal.
${instructor ? `Instructor / Department: ${instructor}` : ''}

PROVIDED / UPLOADED USER SOURCES (ONLY ALLOWED KNOWLEDGE BASE):
${sourcesDigest}`;

    const requestedChain = resolveFreeModelChain(req.body?.model);
    const interaction = await createInteractionWithFallback(
      ai,
      {
        model: requestedChain[0],
        input: promptText,
        system_instruction: `You are a NotebookLM-style Strict Sources-Only Academic Curriculum Architect. ${langInstruction} Base ALL facts, lessons, figures, quizzes, glossary items, FAQs, references, and podcast dialogue strictly on the provided user sources ([S1], [S2], ...). Never add external facts or ungrounded references.`,
        response_format: {
          type: 'text',
          mime_type: 'application/json',
          schema: courseSchema,
        },
        store: false,
      },
      {
        modelChain: requestedChain,
        totalBudgetMs: 72_000,
      }
    );

    const rawJson = (interaction.output_text ?? '').trim();
    if (!rawJson) {
      res.status(502).json({ error: 'AI returned an empty course blueprint. Please retry.' });
      return;
    }

    const parsed = JSON.parse(rawJson) as Record<string, unknown>;
    res.json({
      course: parsed,
      modelUsed: interaction.modelUsed,
      strictSourcesOnly: true,
      sourceCountUsed: usableSources.length,
      sourcesUsed: usableSources.map((s) => ({ ref: s.ref, title: s.title, kind: s.kind })),
      groundedSources: usableSources
        .filter((s) => isSafeDisplayHttpUrl(s.location))
        .map((s) => ({ title: `[${s.ref}] ${s.title}`, url: s.location })),
    });
  } catch (err) {
    sendFriendlyAiError(res, err);
  }
});

// POST /api/courses/generate-visual — Generate a crisp publication-grade scientific figure JSON spec grounded in user sources
router.post('/generate-visual', async (req: Request, res: Response) => {
  const ai = getAiClient();
  if (!ai) {
    res.status(503).json({
      error: 'Visual figure generator requires GEMINI_API_KEY configured in Settings > Secrets.',
    });
    return;
  }

  const title = typeof req.body?.title === 'string' ? req.body.title.trim() : '';
  const summary = typeof req.body?.summary === 'string' ? req.body.summary.trim() : '';
  const lessonContext = typeof req.body?.lessonContext === 'string' ? req.body.lessonContext.trim() : '';
  const preferredKind = typeof req.body?.kind === 'string' ? req.body.kind : 'concept_map';
  const language = typeof req.body?.language === 'string' ? req.body.language : 'ar';
  const sourcesInput = Array.isArray(req.body?.sources)
    ? (req.body.sources as CourseSourcePayload[])
    : [];
  const { digest: sourcesDigest, usableSources } = buildSourcesDigest(sourcesInput, {
    maxSources: 12,
    maxCharsPerSource: 4000,
    maxTotalChars: 24000,
  });

  if (!title) {
    res.status(400).json({ error: 'Module or concept title is required.' });
    return;
  }
  if (usableSources.length === 0) {
    res.status(400).json({ error: 'Visual figure generation requires at least one uploaded or provided readable source.' });
    return;
  }

  const langRule =
    language === 'ar'
      ? 'Write title, caption, labels, and details in crisp Modern Standard Arabic.'
      : language === 'fr'
        ? 'Write title, caption, labels, and details in clear French.'
        : 'Write title, caption, labels, and details in clear English.';

  try {
    const visualChain = resolveFreeModelChain(req.body?.model);
    const interaction = await createInteractionWithFallback(
      ai,
      {
        model: visualChain[0],
        input: `Design a crisp scientific visual diagram specification for:
Concept / Module: "${title}"
Module Summary: "${summary.slice(0, 1400)}"
${lessonContext ? `Module Lesson Content:\n${lessonContext.slice(0, 3000)}` : ''}

PROVIDED / UPLOADED SOURCES (ONLY ALLOWED KNOWLEDGE BASE):
${sourcesDigest}
Diagram style: "${preferredKind}" (choose best fit from: process_pipeline, cycle_loop, layered_arch, hierarchy_tree, concept_map, comparison_grid).
Produce 4 to 6 tightly phrased nodes (label max 4–5 words, detail max 10 words) and a caption referencing the source (e.g., [S1]). Use ONLY facts, concepts, and steps explicitly supported by the provided sources.`,
        system_instruction: `You are a Scientific Illustrator & Information Designer. ${langRule} Ground every node strictly in the provided user sources; do not invent outside concepts.`,
        response_format: {
          type: 'text',
          mime_type: 'application/json',
          schema: {
            type: 'object',
            properties: {
              kind: { type: 'string' },
              title: { type: 'string' },
              caption: { type: 'string' },
              nodes: {
                type: 'array',
                items: {
                  type: 'object',
                  properties: {
                    label: { type: 'string' },
                    detail: { type: 'string' },
                  },
                  required: ['label', 'detail'],
                },
              },
            },
            required: ['kind', 'title', 'caption', 'nodes'],
          },
        },
        store: false,
      },
      { modelChain: visualChain }
    );

    const parsed = JSON.parse((interaction.output_text ?? '{}').trim()) as Record<string, unknown>;
    res.json({ figure: parsed, sourceCountUsed: usableSources.length, modelUsed: interaction.modelUsed });
  } catch (err) {
    sendFriendlyAiError(res, err);
  }
});

// POST /api/courses/generate-podcast-script — Source-grounded or Topic Audio Overview up to 5 minutes (300s)
router.post('/generate-podcast-script', async (req: Request, res: Response) => {
  const ai = getAiClient();
  if (!ai) {
    res.status(503).json({
      error: 'Audio script generator requires GEMINI_API_KEY configured in Settings > Secrets.',
    });
    return;
  }

  const courseTitle = typeof req.body?.title === 'string' ? req.body.title.trim() : '';
  const summary = typeof req.body?.summary === 'string' ? req.body.summary.trim() : '';
  const language = typeof req.body?.language === 'string' ? req.body.language : 'ar';
  const mode = req.body?.mode === 'narration' ? 'narration' : 'podcast';
  const targetDurationSec = Math.min(
    Math.max(Number(req.body?.targetDurationSec) || 90, 30),
    300
  );
  const sourcesInput = Array.isArray(req.body?.sources)
    ? (req.body.sources as CourseSourcePayload[])
    : [];
  const { digest: sourcesDigest, usableSources } = buildSourcesDigest(sourcesInput, {
    maxSources: 16,
    maxCharsPerSource: 5000,
    maxTotalChars: 32000,
  });

  if (usableSources.length === 0 && !courseTitle && !summary) {
    res.status(400).json({ error: 'Audio script generation requires at least one source or course topic.' });
    return;
  }

  const isAr = language === 'ar';
  const hostA = isAr ? 'طارق' : language === 'fr' ? 'Lucas' : 'Alex';
  const hostB = isAr ? 'سلمى' : language === 'fr' ? 'Camille' : 'Maya';
  const targetWords = Math.min(820, Math.max(85, Math.round((targetDurationSec / 60) * 150)));
  const targetTurns = Math.min(34, Math.max(8, Math.round(targetDurationSec / 8.5)));
  const groundingBlock =
    usableSources.length > 0
      ? `PROVIDED / UPLOADED USER SOURCES (ONLY ALLOWED KNOWLEDGE BASE):\n${sourcesDigest}\nSTRICT RULE: Discuss ONLY facts, concepts, and examples present in the provided sources above. Mention source titles naturally.`
      : `TOPIC & COURSE OUTLINE BRIEF:\n${summary.slice(0, 6000) || courseTitle}\nWrite an authoritative academic overview on this exact topic.`;

  try {
    const scriptChain = resolveFreeModelChain(req.body?.model);
    if (mode === 'narration') {
      const interaction = await createInteractionWithFallback(
        ai,
        {
          model: scriptChain[0],
          input: `Write a crisp, scholarly, spoken single-speaker audio lecture (~${targetDurationSec} seconds when read aloud, approximately ${targetWords} spoken words, plain prose without markdown symbols or emojis) based on:
Title: "${courseTitle}"
Course Outline & Key Lessons:\n${summary.slice(0, 6000)}

${groundingBlock}`,
          system_instruction: isAr
            ? 'اكتب نص إلقاء صوتي علمي سلس وواضح باللغة العربية الفصحى بالمدة المطلوبة بدقة، دون رموز ماركداون أو إيموجي.'
            : language === 'fr'
              ? 'Rédigez un script de narration académique clair en français de la durée demandée, sans markdown.'
              : 'Write a crisp, engaging spoken academic narration of the requested length without markdown.',
          store: false,
        },
        { modelChain: scriptChain, totalBudgetMs: 95_000 }
      );

      const narration = (interaction.output_text ?? '').trim();
      res.json({
        narration,
        targetDurationSec,
        sourceCountUsed: usableSources.length,
        modelUsed: interaction.modelUsed,
      });
      return;
    }

    const wordsPerTurn = targetDurationSec >= 180 ? '35–55' : '22–38';
    const interaction = await createInteractionWithFallback(
      ai,
      {
        model: scriptChain[0],
        input: `Create an engaging, deeply informative NotebookLM-style Audio Overview dialogue (EXACTLY ${targetTurns} natural turns, ~${targetDurationSec} seconds total when spoken, roughly ${wordsPerTurn} words per turn) exploring:
Title: "${courseTitle}"
Course Outline & Key Lessons:\n${summary.slice(0, 6000)}

${groundingBlock}

Hosts:
- Speaker "A" (${hostA}): Curious, energetic podcast host asking sharp questions.
- Speaker "B" (${hostB}): Articulate professor/researcher explaining concepts, examples, and findings with warmth and clarity.
Include natural pacing, structured chapters, and smooth transitions (avoid markdown symbols or emojis).`,
        system_instruction: isAr
          ? 'اكتب حوار بودكاست علمي مشوق وطبيعي جداً باللغة العربية الفصحى السلسة يشبه ملخصات NotebookLM الصوتية، وبالطول والمدة المطلوبة.'
          : language === 'fr'
            ? 'Rédigez un dialogue de podcast scientifique naturel et captivant en français, style NotebookLM, de la durée demandée.'
            : 'Write an engaging, crisp, deeply accurate NotebookLM-style dual-host audio overview dialogue matching the requested duration.',
        response_format: {
          type: 'text',
          mime_type: 'application/json',
          schema: {
            type: 'object',
            properties: {
              script: {
                type: 'array',
                items: {
                  type: 'object',
                  properties: {
                    speaker: { type: 'string' },
                    name: { type: 'string' },
                    text: { type: 'string' },
                    style: { type: 'string' },
                  },
                  required: ['speaker', 'name', 'text'],
                },
              },
            },
            required: ['script'],
          },
        },
        store: false,
      },
      { modelChain: scriptChain, totalBudgetMs: 95_000 }
    );

    const parsed = JSON.parse((interaction.output_text ?? '{"script":[]}').trim()) as {
      script?: unknown[];
    };
    res.json({
      script: Array.isArray(parsed.script) ? parsed.script : [],
      targetDurationSec,
      sourceCountUsed: usableSources.length,
      modelUsed: interaction.modelUsed,
    });
  } catch (err) {
    sendFriendlyAiError(res, err);
  }
});

type TtsSpeakerRole = 'A' | 'B' | 'C' | 'D';

function normalizeSpeakerRole(role?: string | null): TtsSpeakerRole {
  const up = String(role || 'A').trim().toUpperCase();
  if (up === 'B' || up === '2') return 'B';
  if (up === 'C' || up === '3') return 'C';
  if (up === 'D' || up === '4') return 'D';
  return 'A';
}

function mapAnyVoiceToGeminiVoice(voiceHint: string, role: TtsSpeakerRole = 'A'): string {
  const raw = String(voiceHint || '').trim();
  const preset = getBroadcastVoicePreset(raw);
  if (preset) return preset.geminiVoice;
  const knownGemini = new Set(['Charon', 'Kore', 'Aoede', 'Puck', 'Fenrir', 'Zephyr', 'Orus', 'Leda', 'Enceladus', 'Algieba', 'Sulafat']);
  if (knownGemini.has(raw)) return raw;
  if (raw.includes('Neural')) {
    const low = raw.toLowerCase();
    const isFemale = low.includes('(female)') || low.includes('sana') || low.includes('layla') || low.includes('amal') || low.includes('zariyah') || low.includes('salma') || low.includes('fatima') || low.includes('amany') || low.includes('amina') || low.includes('mouna') || low.includes('reem') || low.includes('iman');
    if (isFemale) {
      if (low.includes('zariyah') || low.includes('fatima')) return 'Kore';
      if (low.includes('sana') || low.includes('layla')) return 'Zephyr';
      return 'Aoede';
    }
    if (low.includes('taim') || low.includes('rami') || low.includes('laith') || low.includes('hamdan')) return 'Puck';
    if (low.includes('shakir')) return 'Fenrir';
    return 'Charon';
  }
  return defaultGeminiVoiceForRole(role, raw || 'Charon');
}

function defaultGeminiVoiceForRole(role: TtsSpeakerRole, primaryVoice = 'Kore'): string {
  const preset = getBroadcastVoicePreset(primaryVoice);
  const resolvedPrimary = preset ? preset.geminiVoice : primaryVoice;
  if (role === 'A') return primaryVoice || 'Puck';
  if (role === 'B') return resolvedPrimary === 'Kore' ? 'Puck' : 'Kore';
  if (role === 'C') return resolvedPrimary === 'Charon' ? 'Fenrir' : 'Charon';
  return resolvedPrimary === 'Aoede' ? 'Zephyr' : 'Aoede';
}

function pickEdgeVoiceId(
  language: string,
  voiceHint: string,
  speakerRole?: TtsSpeakerRole,
  arabicDialect?: string
): string {
  const preset = getBroadcastVoicePreset(voiceHint);
  if (preset) {
    if (language === 'fr') return preset.edgeFr;
    if (language === 'en') return preset.edgeEn;
    return preset.edgeAr;
  }
  if (voiceHint && voiceHint.includes('Neural')) return voiceHint;
  const hint = (voiceHint || '').toLowerCase();
  const role = speakerRole || 'A';
  const isHintFemale = hint === 'kore' || hint === 'aoede' || hint === 'zephyr';
  const isFemale = role === 'B' ? !isHintFemale || hint === 'kore' : role === 'D' ? true : role === 'C' ? false : isHintFemale;

  if (language === 'ar') {
    const dialectMeta = getArabicDialectMeta(arabicDialect);
    if (arabicDialect && arabicDialect !== 'msa' && arabicDialect !== 'msa_classical') {
      if (role === 'C') return 'ar-AE-HamdanNeural - ar-AE (Male)';
      if (role === 'D') return 'ar-JO-SanaNeural - ar-JO (Female)';
      return isFemale ? dialectMeta.edgeFemale : dialectMeta.edgeMale;
    }
    if (role === 'B') {
      if (hint === 'aoede') return 'ar-LB-LaylaNeural - ar-LB (Female)';
      return isHintFemale ? 'ar-SA-HamedNeural - ar-SA (Male)' : 'ar-SA-ZariyahNeural - ar-SA (Female)';
    }
    if (role === 'C') return 'ar-EG-ShakirNeural - ar-EG (Male)';
    if (role === 'D') return 'ar-AE-FatimaNeural - ar-AE (Female)';
    if (hint === 'kore') return 'ar-SA-ZariyahNeural - ar-SA (Female)';
    if (hint === 'aoede') return 'ar-EG-SalmaNeural - ar-EG (Female)';
    if (hint === 'zephyr') return 'ar-LB-LaylaNeural - ar-LB (Female)';
    if (hint === 'charon') return 'ar-EG-ShakirNeural - ar-EG (Male)';
    if (hint === 'fenrir') return 'ar-AE-HamdanNeural - ar-AE (Male)';
    return 'ar-SA-HamedNeural - ar-SA (Male)';
  }
  if (language === 'fr') {
    if (role === 'B') return isHintFemale ? 'fr-FR-HenriNeural - fr-FR (Male)' : 'fr-FR-DeniseNeural - fr-FR (Female)';
    if (role === 'C') return 'fr-FR-AlainNeural - fr-FR (Male)';
    if (role === 'D') return 'fr-FR-YvetteNeural - fr-FR (Female)';
    if (hint === 'kore') return 'fr-FR-DeniseNeural - fr-FR (Female)';
    if (hint === 'aoede') return 'fr-FR-YvetteNeural - fr-FR (Female)';
    if (hint === 'charon') return 'fr-FR-HenriNeural - fr-FR (Male)';
    if (hint === 'fenrir') return 'fr-FR-AlainNeural - fr-FR (Male)';
    return 'fr-FR-YvesNeural - fr-FR (Male)';
  }
  if (role === 'B') return isHintFemale ? 'en-US-AndrewMultilingualNeural - en-US (Male)' : 'en-US-EmmaNeural - en-US (Female)';
  if (role === 'C') return 'en-US-DavisNeural - en-US (Male)';
  if (role === 'D') return 'en-US-AriaNeural - en-US (Female)';
  if (hint === 'kore') return 'en-US-EmmaNeural - en-US (Female)';
  if (hint === 'aoede') return 'en-US-AriaNeural - en-US (Female)';
  if (hint === 'charon') return 'en-US-DavisNeural - en-US (Male)';
  if (hint === 'fenrir') return 'en-US-GuyNeural - en-US (Male)';
  return 'en-US-AndrewMultilingualNeural - en-US (Male)';
}

function resolveNarrationStyleInstruction(
  styleHint: string,
  language: string,
  opts?: {
    arabicDialect?: string;
    voiceEmotion?: string;
    rhetoricLevel?: string;
    mood?: string;
    action?: string;
    setting?: string;
    situation?: string;
    voicePresetId?: string;
  }
): string {
  const lower = styleHint.toLowerCase();
  const dialectMeta = language === 'ar' ? getArabicDialectMeta(opts?.arabicDialect) : null;
  const rhetoricMeta = getRhetoricLevelMeta(opts?.rhetoricLevel);
  const voicePreset = getBroadcastVoicePreset(opts?.voicePresetId);
  const langClause =
    language === 'ar' && dialectMeta
      ? `speaking as ${dialectMeta.ttsDirective}`
      : language === 'fr'
        ? 'speaking as a real native French storyteller with velvety articulation, subtle liaisons, natural breathing, and warm human cadence'
        : 'speaking as a real native English storyteller with expressive natural cadence, organic breathing, and warm human timbre';

  // Resolve specific expressive emotion: explicit user choice > per-scene mood/action > story tone fallback
  let emotionId: VoiceEmotionId | null = null;
  if (opts?.voiceEmotion && opts.voiceEmotion !== 'auto' && VALID_VOICE_EMOTION_IDS.has(opts.voiceEmotion as VoiceEmotionId)) {
    emotionId = opts.voiceEmotion as VoiceEmotionId;
  } else if (opts?.mood || opts?.action) {
    emotionId = mapMoodAndActionToVoiceEmotion(opts.mood, opts.action);
  }

  let coreActing = '';
  if (emotionId && emotionId !== 'auto') {
    coreActing = getVoiceEmotionMeta(emotionId).actingDirective;
  } else if (lower.includes('drama') || lower.includes('mystery')) {
    coreActing = 'Captivating cinematic storyteller with suspenseful, emotionally rich human delivery, soft breath control, and poignant dramatic pauses';
  } else if (lower.includes('comedy') || lower.includes('playful') || lower.includes('adventure')) {
    coreActing = 'Lively, genuinely smiling storyteller with warm human energy, playful vocal variation, and crisp organic timing';
  } else if (lower.includes('motivational')) {
    coreActing = 'Inspiring, deeply sincere human narrator with uplifting emotional crescendo and grounded pauses';
  } else if (lower.includes('educational') || lower.includes('story')) {
    coreActing = 'Warm, captivating master storyteller with living human emotion, nuanced pitch contour, gentle breath pauses, and natural pacing';
  } else {
    coreActing = 'Clear, poised human lecturer with measured warmth and organic phrasing';
  }

  const autoSituation = describeSceneSituation({
    setting: opts?.setting,
    action: opts?.action,
    mood: opts?.mood,
    tone: styleHint,
  });
  const situationText = (opts?.situation?.trim() || autoSituation).slice(0, 140);
  const situationClause = situationText ? `, performing as if ${situationText}` : '';

  const arabicIrabLead =
    language === 'ar' && (!opts?.arabicDialect || opts.arabicDialect === 'msa' || opts.arabicDialect === 'msa_classical')
      ? 'CRITICAL ARABIC I\'RAB RULE: Pronounce EVERY written short vowel and word-final grammatical i\'rab ending (ضمة، فتحة، كسرة، تنوين، شدة) with 100% classical accuracy inside connected speech. Pause with sukoon ONLY at punctuation (، . ؟ ! ...). '
      : '';
  const arabicAntiRobot =
    language === 'ar'
      ? 'Sound 100% like a living, breathing, deeply emotional human narrator — NEVER robotic, NEVER monotone, NEVER flat IVR. Use natural chest resonance, authentic breath pauses, dynamic pitch swings for questions/reveals/contrasts, and heartfelt human warmth.'
      : 'Sound 100% like a living, breathing, deeply emotional human narrator — NEVER robotic or flat, with natural breath pauses, dynamic emphasis on key words, and genuine warmth.';

  const presetClause = voicePreset ? ` Channel signature style: ${voicePreset.actingStyle}.` : '';
  return `${arabicIrabLead}${coreActing}${situationClause}.${presetClause} ${rhetoricMeta.ttsDirective}; ${langClause}. ${arabicAntiRobot}`;
}

const ttsModelCooldownUntil = new Map<string, number>();

function isTtsModelInCooldown(modelId: string, now = Date.now()): boolean {
  const until = ttsModelCooldownUntil.get(modelId);
  return typeof until === 'number' && now < until;
}

function classifyTtsFailure(errMsg: string): {
  isQuotaOrUnavailable: boolean;
  isTimeout: boolean;
  isSchemaReject: boolean;
  cooldownMs: number;
} {
  const lower = errMsg.toLowerCase();
  const isQuota =
    lower.includes('429') ||
    lower.includes('rate limit') ||
    lower.includes('resource_exhausted') ||
    lower.includes('quota') ||
    lower.includes('limit:') ||
    lower.includes('per day');
  const isUnavailable = lower.includes('404') || lower.includes('not_found') || lower.includes('not found');
  const isTimeout = lower.includes('timed out') || lower.includes('timeout') || lower.includes('abort');
  const isSchemaReject =
    lower.includes('invalid_argument') ||
    lower.includes('speech_config') ||
    lower.includes('speech metadata') ||
    lower.includes('annotations') ||
    lower.includes('bad request') ||
    lower.includes('400');

  return {
    isQuotaOrUnavailable: isQuota || isUnavailable,
    isTimeout,
    isSchemaReject,
    cooldownMs: isQuota || isUnavailable ? 15 * 60_000 : isTimeout ? 5 * 60_000 : 0,
  };
}

async function synthesizeGoogleTranslateTtsWav(text: string, language: string): Promise<Buffer> {
  const langTag = language === 'ar' ? 'ar' : language === 'fr' ? 'fr' : 'en';
  const cleanText = prepareSpokenTextForTts(text, { allowVocalTags: false, maxLen: 1800 });
  if (!cleanText) return createSilenceWavBuffer(1.5);
  const chunks = splitTextForTtsChunks(cleanText, 175).slice(0, 12);
  const mp3Buffers: Buffer[] = [];
  for (const chunk of chunks) {
    const url = `https://translate.google.com/translate_tts?ie=UTF-8&tl=${encodeURIComponent(langTag)}&client=tw-ob&q=${encodeURIComponent(chunk)}`;
    const resp = await fetch(url, {
      headers: {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36',
        Referer: 'https://translate.google.com/',
      },
      signal: AbortSignal.timeout(8_000),
    });
    if (!resp.ok) {
      throw new Error(`Google TTS fallback failed (${resp.status})`);
    }
    const buf = Buffer.from(await resp.arrayBuffer());
    if (buf.length > 64) {
      mp3Buffers.push(buf);
    }
  }
  if (mp3Buffers.length === 0) {
    throw new Error('Google TTS returned empty audio');
  }
  const wavClips: Buffer[] = [];
  for (const mp3 of mp3Buffers) {
    wavClips.push(await convertAudioBufferToWav(mp3, '.mp3'));
  }
  return wavClips.length === 1 ? wavClips[0] : concatWavBuffers(wavClips, 90);
}

async function synthesizeSingleEdgeChunkWav(
  chunkText: string,
  edgeVoice: string,
  ratePct: number,
  pitchHz: number
): Promise<Buffer> {
  const callResp = await fetch('https://innoai-edge-tts-text-to-speech.hf.space/gradio_api/call/tts_interface', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ data: [chunkText, edgeVoice, ratePct, pitchHz] }),
    signal: AbortSignal.timeout(9_000),
  });
  if (!callResp.ok) {
    throw new Error(`Edge Neural TTS call failed (${callResp.status})`);
  }
  const callJson = (await callResp.json()) as { event_id?: string };
  if (!callJson?.event_id) {
    throw new Error('Edge Neural TTS missing event_id');
  }
  const sseResp = await fetch(
    `https://innoai-edge-tts-text-to-speech.hf.space/gradio_api/call/tts_interface/${encodeURIComponent(callJson.event_id)}`,
    { signal: AbortSignal.timeout(18_000) }
  );
  if (!sseResp.ok) {
    throw new Error(`Edge Neural TTS SSE failed (${sseResp.status})`);
  }
  const sseText = await sseResp.text();
  if (sseText.includes('event: error')) {
    throw new Error('Edge Neural TTS worker error');
  }
  const urlMatch = sseText.match(/https:\/\/[^\s"']+\.(?:mp3|wav)(?:\?[^\s"']*)?/i);
  if (!urlMatch?.[0]) {
    throw new Error('Edge Neural TTS returned no audio URL');
  }
  const audioResp = await fetch(urlMatch[0], { signal: AbortSignal.timeout(15_000) });
  if (!audioResp.ok) {
    throw new Error(`Edge Neural TTS download failed (${audioResp.status})`);
  }
  const audioBuf = Buffer.from(await audioResp.arrayBuffer());
  const ext = /\.wav(?:\?|$)/i.test(urlMatch[0]) ? '.wav' : '.mp3';
  return await convertAudioBufferToWav(audioBuf, ext, true);
}

const irabVocalizationCache = new Map<string, string>();
const irabModelCooldownUntil = new Map<string, number>();

const IRAB_MODEL_CHAIN = [
  LITE_31_MODEL,
  FLASH_38_MODEL,
  FLASH_35_MODEL,
  LITE_MODEL,
  GEMMA_4_31B_MODEL,
  GEMMA_4_26B_MODEL,
];

/**
 * Adds accurate grammatical Arabic i'rab (تشكيل إعرابي كامل لأواخر الكلمات والشدّات والتنوين)
 * when MSA/Classical Arabic text lacks diacritics, strictly preserving every base letter & word.
 * Uses a fast live fallback chain starting with gemini-3.5-flash-lite (avoiding exhausted quotas).
 */
async function autoVocalizeArabicWithIrab(
  text: string,
  language: string,
  arabicDialect?: string
): Promise<string> {
  const clean = String(text || '').trim();
  if (language !== 'ar' || !clean) return clean;
  if (arabicDialect && arabicDialect !== 'msa' && arabicDialect !== 'msa_classical') return clean;
  if (!/[\u0621-\u064A]/.test(clean)) return clean;
  // Already vocalized with rich i'rab
  if (computeArabicDiacriticRatio(clean) >= 0.25) return clean;

  const cacheKey = clean.slice(0, 700);
  const cached = irabVocalizationCache.get(cacheKey);
  if (cached) return cached;

  const betaAi = getBetaAiClient();
  const baseAi = getAiClient();
  if (!betaAi && !baseAi) return clean;

  const now = Date.now();
  const prompt = `أضف التشكيل الإعرابي الكامل والدقيق (الضمة، الفتحة، الكسرة، التنوين، الشدّة، والسكون عند الوقف) للنص العربي التالي مع مراعاة قواعد النحو والصرف والإعراب بدقة تامة (رفع الفاعل والمبتدأ والخبر، نصب المفعول به واسم إنّ وخبر كان، جرّ الاسم المجرور والمضاف إليه، جزم الفعل المضارع، وإعراب الأفعال بدقة). لا تغيّر ولا تحذف ولا تضف أي حرف أو كلمة أو علامة ترقيم. أرجع النص المشكول فقط دون أي شرح أو علامات اقتباس:\n${clean}`;
  const sysInstr =
    'You are a master Arabic grammarian (خبير نحو وصرف وإعراب). Output ONLY the exact input Arabic text annotated with complete, accurate grammatical i\'rab diacritics (تشكيل إعرابي كامل ودقيق). Keep every single word, letter, and punctuation mark unchanged.';

  for (const modelId of IRAB_MODEL_CHAIN) {
    const cooldown = irabModelCooldownUntil.get(modelId) || 0;
    if (now < cooldown) continue;
    const isGemma = modelId.startsWith('gemma-');
    const client = isGemma ? betaAi || baseAi : baseAi || betaAi;
    if (!client) continue;

    try {
      const res = await withTimeout(
        client.interactions.create({
          model: modelId,
          input: prompt,
          system_instruction: sysInstr,
          generation_config: { max_output_tokens: Math.min(2048, clean.length * 4 + 160) },
          store: false,
        } as unknown as Parameters<GoogleGenAI['interactions']['create']>[0]) as Promise<NonStreamInteractionResult>,
        6_500,
        `irab:${modelId}`
      );
      const candidate = (extractInteractionOutputText(res) || '')
        .replace(/^["«“]+|["»”]+$/g, '')
        .trim();
      if (
        candidate &&
        computeArabicDiacriticRatio(candidate) >= 0.22 &&
        hasSameArabicWordSkeleton(clean, candidate)
      ) {
        if (irabVocalizationCache.size > 160) {
          const firstKey = irabVocalizationCache.keys().next().value;
          if (firstKey) irabVocalizationCache.delete(firstKey);
        }
        irabVocalizationCache.set(cacheKey, candidate);
        return candidate;
      }
    } catch (err) {
      const msg = err instanceof Error ? err.message : String(err ?? '');
      const cls = classifyTtsFailure(msg);
      irabModelCooldownUntil.set(
        modelId,
        Date.now() + (cls.cooldownMs > 0 ? cls.cooldownMs : 60_000)
      );
    }
  }
  return clean;
}

interface EdgeSynthesisMeta {
  irabApplied: boolean;
  phrasesCount: number;
  effectiveEmotion: string;
}

async function synthesizeEdgeNeuralTtsWav(
  text: string,
  language: string,
  voiceHint: string,
  speakerRole?: TtsSpeakerRole,
  arabicDialect?: string,
  voiceEmotion?: string,
  rhetoricLevel?: string,
  metaOut?: EdgeSynthesisMeta
): Promise<Buffer> {
  const preset = getBroadcastVoicePreset(voiceHint);
  const edgeVoice = pickEdgeVoiceId(language, voiceHint, speakerRole, arabicDialect);
  const preparedText = prepareSpokenTextForTts(text, { allowVocalTags: false, maxLen: 1800 });
  const effectiveDialect =
    preset?.preserveIrab &&
    language === 'ar' &&
    (!arabicDialect || arabicDialect === 'msa' || arabicDialect === 'msa_classical')
      ? arabicDialect || 'msa'
      : arabicDialect;
  const vocalizedText =
    language === 'ar'
      ? await autoVocalizeArabicWithIrab(preparedText, language, effectiveDialect)
      : preparedText;
  const irabApplied = language === 'ar' && computeArabicDiacriticRatio(vocalizedText) >= 0.22;
  const cleanText =
    language === 'ar'
      ? enhanceArabicEloquenceForTts(vocalizedText, preset ? 'eloquent_literary' : rhetoricLevel)
      : vocalizedText;
  if (!cleanText) return createSilenceWavBuffer(1.5);

  // Choose explicit emotion > preset broadcast style > automatically inferred emotion from text
  const inferredEmotion = inferEmotionFromText(cleanText);
  const effectiveEmotion =
    voiceEmotion && voiceEmotion !== 'auto'
      ? voiceEmotion
      : preset?.defaultEmotion || inferredEmotion;
  const baseProsody = getEdgeProsodyForEmotion(effectiveEmotion, rhetoricLevel);
  const vibrancy = preset ? { rateDelta: 0, pitchDelta: 0 } : getEdgeVoiceVibrancyBoost(edgeVoice);
  const baseRatePct =
    preset && (!voiceEmotion || voiceEmotion === 'auto')
      ? preset.rateOverride
      : Math.max(-12, Math.min(8, baseProsody.ratePct + vibrancy.rateDelta));
  const basePitchHz =
    preset && (!voiceEmotion || voiceEmotion === 'auto')
      ? preset.pitchOverride
      : Math.max(-2, Math.min(2, baseProsody.pitchHz + vibrancy.pitchDelta));

  try {
    // Split multi-sentence passages & dramatic ellipsis beats into individual phrases so each
    // sentence receives its OWN dynamic emotional pitch, pace, and breathing pause instead of flat monotone.
    const hasMultipleBeats =
      cleanText.length > 65 ||
      cleanText.includes('...') ||
      /[.!؟؛]\s+\S/.test(cleanText);

    if (hasMultipleBeats) {
      const phrases = splitTextIntoEloquentPhrases(cleanText, 145, rhetoricLevel);
      if (phrases.length > 1) {
        const prosodies = phrases.map((ph, idx) =>
          computePhraseProsody(
            ph.text,
            baseRatePct,
            basePitchHz,
            idx,
            phrases.length,
            effectiveEmotion,
            ph.gapAfterMs
          )
        );
        const chunkWavs = await Promise.all(
          phrases.map((ph, idx) =>
            synthesizeSingleEdgeChunkWav(
              ph.text,
              edgeVoice,
              prosodies[idx].ratePct,
              prosodies[idx].pitchHz
            )
          )
        );
        let stitched = chunkWavs[0];
        for (let i = 1; i < chunkWavs.length; i++) {
          stitched = concatWavBuffers([stitched, chunkWavs[i]], prosodies[i - 1].gapAfterMs);
        }
        if (metaOut) {
          metaOut.irabApplied = irabApplied;
          metaOut.phrasesCount = phrases.length;
          metaOut.effectiveEmotion = effectiveEmotion;
        }
        return stitched;
      }
    }

    const singleProsody = computePhraseProsody(cleanText, baseRatePct, basePitchHz, 0, 1, effectiveEmotion);
    if (metaOut) {
      metaOut.irabApplied = irabApplied;
      metaOut.phrasesCount = 1;
      metaOut.effectiveEmotion = effectiveEmotion;
    }
    return await synthesizeSingleEdgeChunkWav(
      cleanText,
      edgeVoice,
      singleProsody.ratePct,
      singleProsody.pitchHz
    );
  } catch (edgeErr) {
    console.warn(
      '[Edge Neural TTS] Falling back to Google TTS backup:',
      edgeErr instanceof Error ? edgeErr.message : edgeErr
    );
    if (metaOut) {
      metaOut.irabApplied = irabApplied;
      metaOut.phrasesCount = 1;
      metaOut.effectiveEmotion = effectiveEmotion;
    }
    return await synthesizeGoogleTranslateTtsWav(cleanText, language);
  }
}

async function runWithConcurrency<T>(tasks: Array<() => Promise<T>>, concurrency = 3): Promise<T[]> {
  const results: T[] = new Array(tasks.length);
  let cursor = 0;
  const worker = async () => {
    while (cursor < tasks.length) {
      const idx = cursor++;
      results[idx] = await tasks[idx]();
    }
  };
  const workerCount = Math.min(Math.max(1, concurrency), Math.max(1, tasks.length));
  await Promise.all(Array.from({ length: workerCount }, () => worker()));
  return results;
}

async function synthesizeGeminiHumanTtsClip(
  audioAi: GoogleGenAI,
  opts: {
    rawText: string;
    voice: string;
    geminiLangCode?: string;
    arabicDialect?: string;
    styleInstruction: string;
    modelChain: string[];
    timeoutPerAttemptMs?: number;
    totalBudgetMs?: number;
  }
): Promise<{ wavBuffer: Buffer; modelUsed: string; irabApplied: boolean }> {
  const {
    rawText,
    voice,
    geminiLangCode,
    arabicDialect,
    styleInstruction,
    modelChain,
    timeoutPerAttemptMs = 7_500,
    totalBudgetMs = 12_000,
  } = opts;
  const resolvedVoice = mapAnyVoiceToGeminiVoice(voice);
  const deadline = Date.now() + totalBudgetMs;
  const errors: string[] = [];
  const activeModels = modelChain.filter((m) => !isTtsModelInCooldown(m));
  if (activeModels.length === 0) {
    throw new Error('All Gemini TTS models are in quota/timeout cooldown');
  }

  // Vocalize ONCE before trying the model chain (cached!) so Gemini reads exact Arabic i'rab.
  // Detect Arabic directly from script because resolveGeminiTtsLanguage('ar') intentionally returns undefined.
  const baseForIrab = prepareSpokenTextForTts(rawText, { allowVocalTags: false, maxLen: 1450 });
  const isArabic = /[\u0621-\u064A]/.test(baseForIrab) || Boolean(geminiLangCode && geminiLangCode.startsWith('ar'));
  const vocalizedOnce = isArabic
    ? await autoVocalizeArabicWithIrab(baseForIrab, 'ar', arabicDialect)
    : baseForIrab;
  const irabApplied = isArabic && computeArabicDiacriticRatio(vocalizedOnce) >= 0.22;

  for (const modelId of activeModels) {
    if (Date.now() >= deadline) {
      errors.push('Gemini TTS time budget reached');
      break;
    }
    if (isTtsModelInCooldown(modelId)) {
      errors.push(`${modelId}: cooldown`);
      continue;
    }

    const isFlashTts = modelId === PODCAST_TTS_MODEL;
    const isLiteTts = modelId === NARRATION_TTS_MODEL;
    const supportsAnnotations = ttsSupportsSpeechAnnotations(modelId);
    const baseSpoken = isFlashTts
      ? enrichHumanBreathPauses(vocalizedOnce)
      : vocalizedOnce;
    const spokenText = enhanceArabicEloquenceForTts(baseSpoken, 'eloquent_literary');
    if (!spokenText) {
      return { wavBuffer: createSilenceWavBuffer(2.0), modelUsed: modelId, irabApplied };
    }

    // Prioritize exact native schema per Gemini TTS model so Voice Design succeeds cleanly on 1st try
    const speechEntries: Array<Record<string, unknown>> = isFlashTts
      ? [
          {
            speech_config: {
              speakers: [{ speaker: 'Narrator', voice: resolvedVoice }],
            },
          },
          { speech_config: [geminiLangCode ? { language: geminiLangCode, voice: resolvedVoice } : { voice: resolvedVoice }] },
          ...(geminiLangCode ? [{ speech_config: [{ voice: resolvedVoice }] }] : []),
        ]
      : [
          { speech_config: [geminiLangCode ? { language: geminiLangCode, voice: resolvedVoice } : { voice: resolvedVoice }] },
          ...(isLiteTts && geminiLangCode ? [{ speech_config: [{ voice: resolvedVoice }] }] : []),
        ];

    for (const speechCfg of speechEntries) {
      const useSpeakerTag = Boolean((speechCfg.speech_config as { speakers?: unknown })?.speakers);
      const inputPayload = supportsAnnotations
        ? [
            {
              type: 'text',
              text: useSpeakerTag ? `Narrator: ${spokenText}` : spokenText,
              annotations: [
                {
                  type: 'speech_metadata',
                  ...(useSpeakerTag ? { speaker: 'Narrator' } : {}),
                  style: styleInstruction,
                },
              ],
            },
          ]
        : isArabic
          ? `Read with warm human emotion and exact Arabic i'rab vowel endings:\n${spokenText}`
          : `${spokenText}`;

      try {
        const res = await withTimeout(
          audioAi.interactions.create({
            model: modelId,
            input: inputPayload,
            response_format: { type: 'audio' },
            generation_config: speechCfg,
            store: false,
          } as unknown as Parameters<GoogleGenAI['interactions']['create']>[0]) as Promise<NonStreamInteractionResult>,
          timeoutPerAttemptMs,
          `tts:${modelId}`
        );
        const audio = extractInteractionOutputAudio(res);
        if (audio?.data) {
          return {
            wavBuffer: ensureWavBuffer(Buffer.from(audio.data, 'base64'), audio.mime_type),
            modelUsed: modelId,
            irabApplied,
          };
        }
        errors.push(`${modelId}: empty output_audio`);
        break;
      } catch (err) {
        const msg = err instanceof Error ? err.message : String(err ?? 'Unknown TTS error');
        errors.push(`${modelId}: ${msg.slice(0, 140)}`);
        const lower = msg.toLowerCase();
        if (lower.includes('api_key_invalid') || lower.includes('api key not valid') || lower.includes('permission_denied')) {
          throw new Error(msg);
        }
        const cls = classifyTtsFailure(msg);
        if (cls.cooldownMs > 0) {
          ttsModelCooldownUntil.set(modelId, Date.now() + cls.cooldownMs);
        }
        // Only retry alternate speech_config variants when the model rejected schema/args;
        // never hang for another 16-38s on the same model after a quota 429 or timeout!
        if (!cls.isSchemaReject) {
          break;
        }
      }
    }
  }

  throw new Error(errors.join(' | ') || 'All Gemini TTS models unavailable');
}

// POST /api/courses/generate-audio — Expressive Human WAV speech synthesis via Gemini 3.8 TTS + Edge Neural TTS backup
router.post('/generate-audio', async (req: Request, res: Response) => {
  const audioAi = getAudioAiClient();
  const mode = req.body?.mode === 'scenes' ? 'scenes' : req.body?.mode === 'narration' ? 'narration' : 'podcast';
  const language = typeof req.body?.language === 'string' ? req.body.language : 'ar';
  const styleHint = typeof req.body?.styleHint === 'string' ? req.body.styleHint.trim() : '';
  const arabicDialect = typeof req.body?.arabicDialect === 'string' ? req.body.arabicDialect.trim() : 'msa';
  const voiceEmotion = typeof req.body?.voiceEmotion === 'string' ? req.body.voiceEmotion.trim() : 'auto';
  const rhetoricLevel = typeof req.body?.rhetoricLevel === 'string' ? req.body.rhetoricLevel.trim() : 'natural_human';
  const dialectMeta = language === 'ar' ? getArabicDialectMeta(arabicDialect) : null;
  const geminiLangCode = resolveGeminiTtsLanguage(language);
  const requestedVoiceModel = typeof req.body?.voiceModel === 'string' ? req.body.voiceModel.trim() : 'auto';
  // Always prefer expressive Gemini 3.8 Flash TTS (real human acting + exact Arabic i'rab)
  // unless the user explicitly requested Edge-only mode or Gemini API key is unavailable.
  const forceEdgeOnly = requestedVoiceModel === EDGE_NEURAL_TTS_MODEL || !audioAi;

  try {
    if (mode === 'scenes') {
      type SceneTurnPayload = {
        speakerRole?: string;
        speakerName?: string;
        voice?: string;
        emotion?: string;
        text?: string;
      };
      const rawScenes = Array.isArray(req.body?.scenes)
        ? (req.body.scenes as Array<{
            id?: string;
            text?: string;
            mood?: string;
            action?: string;
            setting?: string;
            emotion?: string;
            situation?: string;
            turns?: SceneTurnPayload[];
          }>).slice(0, 16)
        : [];
      if (rawScenes.length === 0) {
        res.status(400).json({ error: 'Provide scene narration entries to synthesize.' });
        return;
      }

      const voice = typeof req.body?.voice === 'string' ? req.body.voice : 'Kore';
      const speakerMode =
        req.body?.speakerMode === 'multi'
          ? 'multi'
          : req.body?.speakerMode === 'dual'
            ? 'dual'
            : 'single';
      const reqSpeakers = Array.isArray(req.body?.speakers)
        ? (req.body.speakers as Array<{ role?: string; name?: string; voice?: string }>)
        : [];
      const speakerVoiceMap = new Map<TtsSpeakerRole, { name: string; voice: string }>();
      (['A', 'B', 'C', 'D'] as TtsSpeakerRole[]).forEach((roleKey) => {
        const found = reqSpeakers.find((s) => normalizeSpeakerRole(s?.role) === roleKey);
        speakerVoiceMap.set(roleKey, {
          name: found?.name?.trim() || (roleKey === 'A' ? 'Speaker A' : roleKey === 'B' ? 'Speaker B' : roleKey === 'C' ? 'Speaker C' : 'Speaker D'),
          voice: found?.voice?.trim() || defaultGeminiVoiceForRole(roleKey, voice),
        });
      });

      const pauseMs = Math.max(120, Math.min(900, Math.round(Number(req.body?.pauseMs) || 350)));
      const pauseSec = pauseMs / 1000;

      const normalizeSceneTurns = (sc: (typeof rawScenes)[number]) => {
        const validTurns = Array.isArray(sc?.turns)
          ? sc.turns
              .map((t) => ({
                role: normalizeSpeakerRole(t?.speakerRole),
                speakerName: t?.speakerName?.trim() || '',
                voice: t?.voice?.trim() || '',
                emotion: t?.emotion?.trim() || '',
                text: prepareSpokenTextForTts(String(t?.text || ''), { allowVocalTags: true, maxLen: 900 }),
              }))
              .filter((t) => t.text.length > 0)
          : [];
        return validTurns;
      };

      const hasSceneSpeech = (sc: (typeof rawScenes)[number]) => {
        if (normalizeSceneTurns(sc).length > 0) return true;
        return String(sc?.text || '').trim().length > 0;
      };

      const buildSceneNarrationChain = () => {
        // Prioritize gemini-3.8-flash-tts (Voice Design + multi-speaker) & gemini-3.8-flash-lite-tts
        const base = [PODCAST_TTS_MODEL, NARRATION_TTS_MODEL, 'gemini-3.1-flash-tts-preview', 'gemini-2.5-flash-preview-tts'];
        if (requestedVoiceModel && requestedVoiceModel !== 'auto' && base.includes(requestedVoiceModel)) {
          return [requestedVoiceModel, ...base.filter((m) => m !== requestedVoiceModel)];
        }
        return base;
      };

      const wavBuffers: Array<Buffer | undefined> = new Array(rawScenes.length).fill(undefined);
      let chosenModel: string = forceEdgeOnly ? EDGE_NEURAL_TTS_MODEL : PODCAST_TTS_MODEL;
      let fallbackReason = '';
      let geminiSuccessCount = 0;
      let geminiScenesIrab = false;
      const scenesEdgeMeta: EdgeSynthesisMeta = { irabApplied: false, phrasesCount: 0, effectiveEmotion: '' };

      if (!forceEdgeOnly && audioAi) {
        let lockedChain = buildSceneNarrationChain();

        const synthesizeSceneIdx = async (idx: number, chain: string[]) => {
          const sc = rawScenes[idx];
          const turns = normalizeSceneTurns(sc);
          const sceneSpeechStyle = resolveNarrationStyleInstruction(styleHint || 'story', language, {
            arabicDialect,
            voiceEmotion: sc?.emotion || voiceEmotion,
            rhetoricLevel,
            mood: sc?.mood,
            action: sc?.action,
            setting: sc?.setting,
            situation: sc?.situation,
          });

          // Multi-speaker turns path when turns exist (dialogue/interview/press conference)
          const distinctRoles = new Set(turns.map((t) => t.role));
          if (turns.length >= 2 && (distinctRoles.size >= 2 || speakerMode !== 'single')) {
            const flashModels = chain.filter((m) => m === PODCAST_TTS_MODEL || m === 'gemini-3.1-flash-tts-preview' || m === 'gemini-2.5-flash-preview-tts').filter((m) => !isTtsModelInCooldown(m));
            if (flashModels.length > 0) {
              const speakerConfigs: Array<{ speaker: string; voice: string }> = [];
              const seenNames = new Set<string>();
              const inputBlocks = turns.map((t) => {
                const castEntry = speakerVoiceMap.get(t.role);
                const spName = t.speakerName || castEntry?.name || `Speaker_${t.role}`;
                const rawSpVoice = t.voice || castEntry?.voice || defaultGeminiVoiceForRole(t.role, voice);
                const spVoice = mapAnyVoiceToGeminiVoice(rawSpVoice, t.role);
                if (!seenNames.has(spName)) {
                  seenNames.add(spName);
                  speakerConfigs.push({ speaker: spName, voice: spVoice });
                }
                const turnEmotion = t.emotion && t.emotion !== 'auto'
                  ? resolveNarrationStyleInstruction(styleHint || 'story', language, { arabicDialect, voiceEmotion: t.emotion, rhetoricLevel })
                  : sceneSpeechStyle;
                return {
                  type: 'text' as const,
                  text: `${spName}: ${enrichHumanBreathPauses(t.text)}`,
                  annotations: [{ type: 'speech_metadata' as const, speaker: spName, style: turnEmotion }],
                };
              });

              const interaction = await createInteractionWithFallback(
                audioAi,
                {
                  model: flashModels[0],
                  input: inputBlocks,
                  response_format: { type: 'audio' },
                  generation_config: { speech_config: { speakers: speakerConfigs } },
                  store: false,
                },
                { modelChain: flashModels, preserveGenerationConfig: true, isTts: true, primaryTimeoutMs: 8_500, totalBudgetMs: 13_500 }
              );
              const audio = extractInteractionOutputAudio(interaction);
              if (audio?.data) {
                return {
                  wavBuffer: ensureWavBuffer(Buffer.from(audio.data, 'base64'), audio.mime_type),
                  modelUsed: interaction.modelUsed || flashModels[0],
                };
              }
            }
          }

          const singleTurn = turns.length === 1 ? turns[0] : null;
          const clean = singleTurn
            ? singleTurn.text
            : prepareSpokenTextForTts(String(sc?.text || ''), { allowVocalTags: true, maxLen: 1400 });
          if (!clean) {
            return { wavBuffer: createSilenceWavBuffer(2.5), modelUsed: chain[0] };
          }
          const singleCast = singleTurn ? speakerVoiceMap.get(singleTurn.role) : undefined;
          const singleVoiceRaw = singleTurn?.voice || singleCast?.voice || voice;
          return await synthesizeGeminiHumanTtsClip(audioAi, {
            rawText: clean,
            voice: mapAnyVoiceToGeminiVoice(singleVoiceRaw),
            geminiLangCode,
            arabicDialect,
            styleInstruction: sceneSpeechStyle,
            modelChain: chain,
          });
        };

        // Lock winning Gemini human model on first non-empty scene so speaker timbre stays 100% consistent
        const firstNonEmptyIdx = rawScenes.findIndex((s) => hasSceneSpeech(s));
        let firstSceneFailed = false;
        if (firstNonEmptyIdx >= 0) {
          try {
            const firstRes = await synthesizeSceneIdx(firstNonEmptyIdx, lockedChain);
            wavBuffers[firstNonEmptyIdx] = firstRes.wavBuffer;
            chosenModel = firstRes.modelUsed;
            if ('irabApplied' in firstRes && firstRes.irabApplied) geminiScenesIrab = true;
            geminiSuccessCount++;
            lockedChain = [firstRes.modelUsed, ...lockedChain.filter((m) => m !== firstRes.modelUsed)];
          } catch (firstErr) {
            firstSceneFailed = true;
            fallbackReason = firstErr instanceof Error ? firstErr.message : String(firstErr ?? 'Gemini TTS scene 0 failed');
          }
        }

        // Bail out immediately to Edge Neural TTS when scene 0 fails (timeout/429) so multi-scene
        // requests never hang retrying untried Gemini models across every remaining scene.
        if (!firstSceneFailed) {
          const remainingIndices = rawScenes.map((_, i) => i).filter((i) => i !== firstNonEmptyIdx);
          const CONCURRENCY = 2;
          for (let start = 0; start < remainingIndices.length; start += CONCURRENCY) {
            if (!lockedChain.some((m) => !isTtsModelInCooldown(m))) break;
            const batch = remainingIndices.slice(start, start + CONCURRENCY);
            const settled = await Promise.allSettled(
              batch.map((idx) => synthesizeSceneIdx(idx, lockedChain))
            );
            settled.forEach((outcome, j) => {
              const sceneIdx = batch[j];
              if (outcome.status === 'fulfilled') {
                wavBuffers[sceneIdx] = outcome.value.wavBuffer;
                if (!chosenModel || chosenModel === EDGE_NEURAL_TTS_MODEL) {
                  chosenModel = outcome.value.modelUsed;
                }
                if (hasSceneSpeech(rawScenes[sceneIdx])) {
                  geminiSuccessCount++;
                }
              } else if (!fallbackReason) {
                fallbackReason =
                  outcome.reason instanceof Error ? outcome.reason.message : String(outcome.reason ?? 'Scene TTS failed');
              }
            });
          }

          // Second-chance Gemini retry ONLY if healthy non-cooled-down models remain
          const retryChain = [NARRATION_TTS_MODEL, PODCAST_TTS_MODEL, 'gemini-3.1-flash-tts-preview', 'gemini-2.5-flash-preview-tts'];
          for (let idx = 0; idx < rawScenes.length; idx++) {
            if (Buffer.isBuffer(wavBuffers[idx]) && wavBuffers[idx]!.length > 0) continue;
            if (!hasSceneSpeech(rawScenes[idx])) {
              wavBuffers[idx] = createSilenceWavBuffer(2.5);
              continue;
            }
            if (!retryChain.some((m) => !isTtsModelInCooldown(m))) break;
            try {
              const retryRes = await synthesizeSceneIdx(idx, retryChain);
              wavBuffers[idx] = retryRes.wavBuffer;
              geminiSuccessCount++;
              if (chosenModel === EDGE_NEURAL_TTS_MODEL) chosenModel = retryRes.modelUsed;
            } catch (retryErr) {
              if (!fallbackReason) {
                fallbackReason = retryErr instanceof Error ? retryErr.message : String(retryErr ?? 'Gemini retry failed');
              }
            }
          }
        }
      } else if (!audioAi) {
        fallbackReason = 'GEMINI_API_KEY missing or default placeholder';
      }

      // Fast parallel Edge Neural TTS fallback for any scenes still missing after Gemini (supports 1, 2, or 3+ speakers!)
      let edgeFallbackCount = 0;
      const missingSceneIndices: number[] = [];
      for (let idx = 0; idx < rawScenes.length; idx++) {
        if (Buffer.isBuffer(wavBuffers[idx]) && wavBuffers[idx]!.length > 0) continue;
        if (!hasSceneSpeech(rawScenes[idx])) {
          wavBuffers[idx] = createSilenceWavBuffer(2.5);
        } else {
          missingSceneIndices.push(idx);
        }
      }
      if (missingSceneIndices.length > 0) {
        await runWithConcurrency(
          missingSceneIndices.map((idx) => async () => {
            const sc = rawScenes[idx];
            const turns = normalizeSceneTurns(sc);
            const sceneEmotion =
              sc?.emotion && sc.emotion !== 'auto'
                ? sc.emotion
                : voiceEmotion !== 'auto'
                  ? voiceEmotion
                  : sc?.mood || sc?.action
                    ? mapMoodAndActionToVoiceEmotion(sc?.mood, sc?.action)
                    : inferEmotionFromText(sc?.text || turns.map((t) => t.text).join(' '));

            if (turns.length >= 2 || (turns.length === 1 && turns[0].role !== 'A')) {
              const turnWavs = await runWithConcurrency(
                turns.map((turn) => async () => {
                  const castEntry = speakerVoiceMap.get(turn.role);
                  const turnVoice = turn.voice || castEntry?.voice || defaultGeminiVoiceForRole(turn.role, voice);
                  const turnEmo = turn.emotion && turn.emotion !== 'auto' ? turn.emotion : sceneEmotion;
                  return await synthesizeEdgeNeuralTtsWav(turn.text, language, turnVoice, turn.role, arabicDialect, turnEmo, rhetoricLevel, scenesEdgeMeta);
                }),
                3
              );
              wavBuffers[idx] = turnWavs.length === 1 ? turnWavs[0] : concatWavBuffers(turnWavs, 195);
            } else {
              const singleTurn = turns[0];
              const roleA = singleTurn?.role || (speakerMode === 'dual' && idx % 2 === 1 ? 'B' : 'A');
              const sceneText =
                singleTurn?.text ||
                prepareSpokenTextForTts(String(sc?.text || ''), { allowVocalTags: false, maxLen: 1400 });
              const castEntry = speakerVoiceMap.get(roleA);
              const useVoice = singleTurn?.voice || castEntry?.voice || voice;
              wavBuffers[idx] = await synthesizeEdgeNeuralTtsWav(sceneText, language, useVoice, roleA, arabicDialect, sceneEmotion, rhetoricLevel, scenesEdgeMeta);
            }
            edgeFallbackCount++;
          }),
          3
        );
      }

      if (geminiSuccessCount === 0 && edgeFallbackCount > 0) {
        chosenModel = EDGE_NEURAL_TTS_MODEL;
        console.warn(`[generate-audio scenes] Gemini TTS fallback to Edge Neural TTS: ${fallbackReason}`);
      }
      const finalizedBuffers = wavBuffers.map((b) => b || createSilenceWavBuffer(2.0));

      // Compute exact sample-accurate timings for every scene
      let cursorSec = 0;
      const sceneTimings = rawScenes.map((sc, idx) => {
        const audioDurationSec = Number(getWavDurationSec(finalizedBuffers[idx]).toFixed(3));
        const trailingPause = idx < rawScenes.length - 1 ? pauseSec : 0.45;
        const sceneDurationSec = Number(Math.max(1.8, audioDurationSec + trailingPause).toFixed(3));
        const startSec = Number(cursorSec.toFixed(3));
        cursorSec += audioDurationSec + (idx < rawScenes.length - 1 ? pauseSec : 0);
        return {
          id: String(sc?.id || `sc_${idx}`),
          startSec,
          audioDurationSec,
          sceneDurationSec,
        };
      });

      const stitched = concatWavBuffers(finalizedBuffers, pauseMs);
      const totalDurationSec = Number(getWavDurationSec(stitched).toFixed(3));

      res.json({
        audioBase64: stitched.toString('base64'),
        mimeType: 'audio/wav',
        modelUsed: chosenModel,
        usedFallbackVoice: geminiSuccessCount === 0 && chosenModel === EDGE_NEURAL_TTS_MODEL,
        fallbackReason: geminiSuccessCount === 0 && chosenModel === EDGE_NEURAL_TTS_MODEL ? fallbackReason || undefined : undefined,
        pauseSec,
        totalDurationSec,
        irabApplied: geminiScenesIrab || scenesEdgeMeta.irabApplied,
        phrasesCount: scenesEdgeMeta.phrasesCount || rawScenes.length,
        sceneTimings,
      });
      return;
    }

    if (mode === 'podcast') {
      const rawLines = Array.isArray(req.body?.script)
        ? (req.body.script as { speaker?: string; name?: string; text?: string; style?: string }[]).slice(0, 40)
        : [];
      const validLines = rawLines.filter((l) => typeof l?.text === 'string' && l.text.trim().length > 0);
      if (validLines.length === 0) {
        res.status(400).json({ error: 'Provide at least one dialogue line to synthesize the Audio Overview.' });
        return;
      }

      const speakerAName = validLines.find((l) => l.speaker === 'A')?.name?.trim() || (language === 'ar' ? 'Tariq' : 'Alex');
      const speakerBName = validLines.find((l) => l.speaker === 'B')?.name?.trim() || (language === 'ar' ? 'Salma' : 'Maya');

      const buildPodcastChain = () => {
        const base = [PODCAST_TTS_MODEL, 'gemini-3.1-flash-tts-preview', 'gemini-2.5-flash-preview-tts'];
        if (requestedVoiceModel && requestedVoiceModel !== 'auto' && base.includes(requestedVoiceModel)) {
          return [requestedVoiceModel, ...base.filter((m) => m !== requestedVoiceModel)];
        }
        return base;
      };

      const LINES_PER_BATCH = 9;
      const batches: typeof validLines[] = [];
      for (let i = 0; i < validLines.length; i += LINES_PER_BATCH) {
        batches.push(validLines.slice(i, i + LINES_PER_BATCH));
      }

      const wavBuffers: Buffer[] = [];
      let podcastModelUsed: string = forceEdgeOnly ? EDGE_NEURAL_TTS_MODEL : PODCAST_TTS_MODEL;

      const activePodcastModels = buildPodcastChain().filter((m) => !isTtsModelInCooldown(m));
      if (!forceEdgeOnly && audioAi && activePodcastModels.length > 0) {
        try {
          for (const batch of batches) {
            const inputBlocks = batch.map((line) => {
              const isA = line.speaker !== 'B';
              const speakerName = isA ? speakerAName : speakerBName;
              const baseStyle = line.style?.trim() || (isA ? 'Curious, warm podcast host' : 'Knowledgeable, engaging professor');
              const styleWithDialect =
                language === 'ar' && dialectMeta
                  ? `${baseStyle}, speaking in ${dialectMeta.ttsDirective}`
                  : baseStyle;
              return {
                type: 'text' as const,
                text: `${speakerName}: ${line.text!.trim().slice(0, 750)}`,
                annotations: [
                  {
                    type: 'speech_metadata' as const,
                    speaker: speakerName,
                    style: styleWithDialect,
                  },
                ],
              };
            });

            const interaction = await createInteractionWithFallback(
              audioAi,
              {
                model: activePodcastModels[0],
                input: inputBlocks,
                response_format: { type: 'audio' },
                generation_config: {
                  speech_config: {
                    speakers: [
                      { speaker: speakerAName, voice: 'Puck' },
                      { speaker: speakerBName, voice: 'Kore' },
                    ],
                  },
                },
                store: false,
              },
              {
                modelChain: activePodcastModels,
                preserveGenerationConfig: true,
                isTts: true,
                primaryTimeoutMs: 8_500,
                totalBudgetMs: 13_500,
              }
            );

            podcastModelUsed = interaction.modelUsed || podcastModelUsed;
            const podcastAudio = extractInteractionOutputAudio(interaction);
            if (!podcastAudio?.data) {
              throw new Error('Audio Overview returned no audio bytes');
            }
            wavBuffers.push(ensureWavBuffer(Buffer.from(podcastAudio.data, 'base64'), podcastAudio.mime_type));
          }
        } catch (err) {
          const msg = err instanceof Error ? err.message : String(err ?? '');
          console.warn('[generate-audio podcast] Gemini TTS fallback:', msg);
          const cls = classifyTtsFailure(msg);
          if (cls.cooldownMs > 0) {
            activePodcastModels.forEach((m) => ttsModelCooldownUntil.set(m, Date.now() + cls.cooldownMs));
          }
          wavBuffers.length = 0;
        }
      }

      if (wavBuffers.length === 0) {
        podcastModelUsed = EDGE_NEURAL_TTS_MODEL;
        const linesSlice = validLines.slice(0, 24);
        const edgeResults = await runWithConcurrency(
          linesSlice.map((line) => async () => {
            const role = line.speaker === 'B' ? 'B' : 'A';
            return await synthesizeEdgeNeuralTtsWav(
              line.text!.trim().slice(0, 650),
              language,
              role === 'B' ? 'Kore' : 'Puck',
              role,
              arabicDialect,
              voiceEmotion,
              rhetoricLevel
            );
          }),
          3
        );
        wavBuffers.push(...edgeResults);
      }

      const finalBase64 =
        wavBuffers.length === 1
          ? wavBuffers[0].toString('base64')
          : concatWavBuffers(wavBuffers, 180).toString('base64');

      res.json({
        audioBase64: finalBase64,
        mimeType: 'audio/wav',
        modelUsed: podcastModelUsed,
        usedFallbackVoice: podcastModelUsed === EDGE_NEURAL_TTS_MODEL,
        chunksCount: wavBuffers.length,
      });
      return;
    }

    // Single-speaker human narration — chunked & stitched WAV (Gemini 3.8 TTS -> Free Edge Neural TTS backup)
    const text = typeof req.body?.text === 'string' ? req.body.text.trim().slice(0, 16000) : '';
    if (!text) {
      res.status(400).json({ error: 'Provide narration text to synthesize.' });
      return;
    }
    const voice = typeof req.body?.voice === 'string' ? req.body.voice : 'Kore';
    const situation = typeof req.body?.situation === 'string' ? req.body.situation.trim() : '';
    const chunks = splitTextForTtsChunks(text, 1450).slice(0, 12);

    const buildNarrationChain = () => {
      const base = [PODCAST_TTS_MODEL, NARRATION_TTS_MODEL, 'gemini-3.1-flash-tts-preview', 'gemini-2.5-flash-preview-tts'];
      if (requestedVoiceModel && requestedVoiceModel !== 'auto' && base.includes(requestedVoiceModel)) {
        return [requestedVoiceModel, ...base.filter((m) => m !== requestedVoiceModel)];
      }
      return base;
    };

    const wavBuffers: Array<Buffer | undefined> = new Array(chunks.length).fill(undefined);
    let chosenNarrationModel: string = forceEdgeOnly ? EDGE_NEURAL_TTS_MODEL : PODCAST_TTS_MODEL;
    let narrationFallbackReason = '';
    let narrationGeminiCount = 0;
    const narrationPreset = getBroadcastVoicePreset(voice);
    const geminiNarrationVoice = mapAnyVoiceToGeminiVoice(voice);
    const narrationStyle = resolveNarrationStyleInstruction(styleHint || 'story', language, {
      arabicDialect,
      voiceEmotion: voiceEmotion && voiceEmotion !== 'auto' ? voiceEmotion : narrationPreset?.defaultEmotion || inferEmotionFromText(text),
      rhetoricLevel,
      situation,
      voicePresetId: narrationPreset?.id,
    });
    let geminiIrabApplied = false;
    const edgeMeta: EdgeSynthesisMeta = { irabApplied: false, phrasesCount: 0, effectiveEmotion: '' };

    if (!forceEdgeOnly && audioAi && chunks.length > 0) {
      let lockedChain = buildNarrationChain();
      let chunk0Failed = false;
      try {
        const firstRes = await synthesizeGeminiHumanTtsClip(audioAi, {
          rawText: chunks[0],
          voice: geminiNarrationVoice,
          geminiLangCode,
          arabicDialect,
          styleInstruction: narrationStyle,
          modelChain: lockedChain,
        });
        wavBuffers[0] = firstRes.wavBuffer;
        chosenNarrationModel = firstRes.modelUsed;
        geminiIrabApplied = firstRes.irabApplied;
        narrationGeminiCount++;
        lockedChain = [firstRes.modelUsed, ...lockedChain.filter((m) => m !== firstRes.modelUsed)];
      } catch (err) {
        chunk0Failed = true;
        narrationFallbackReason = err instanceof Error ? err.message : String(err ?? 'Gemini TTS chunk 0 failed');
      }

      // Bail out immediately to Edge Neural TTS when chunk 0 fails so narration never hangs
      // waiting on untried fallback Gemini models across remaining chunks.
      if (!chunk0Failed) {
        for (let start = 1; start < chunks.length; start += 2) {
          if (!lockedChain.some((m) => !isTtsModelInCooldown(m))) break;
          const indices = [start, start + 1].filter((idx) => idx < chunks.length);
          const batchSettled = await Promise.allSettled(
            indices.map((idx) =>
              synthesizeGeminiHumanTtsClip(audioAi, {
                rawText: chunks[idx],
                voice: geminiNarrationVoice,
                geminiLangCode,
                arabicDialect,
                styleInstruction: narrationStyle,
                modelChain: lockedChain,
              })
            )
          );
          indices.forEach((chunkIdx, j) => {
            const outcome = batchSettled[j];
            if (outcome.status === 'fulfilled') {
              wavBuffers[chunkIdx] = outcome.value.wavBuffer;
              if (outcome.value.irabApplied) geminiIrabApplied = true;
              narrationGeminiCount++;
              if (chosenNarrationModel === EDGE_NEURAL_TTS_MODEL) chosenNarrationModel = outcome.value.modelUsed;
            } else if (!narrationFallbackReason) {
              narrationFallbackReason =
                outcome.reason instanceof Error ? outcome.reason.message : String(outcome.reason ?? 'Gemini chunk failed');
            }
          });
        }

        const retryChain = [NARRATION_TTS_MODEL, PODCAST_TTS_MODEL, 'gemini-3.1-flash-tts-preview', 'gemini-2.5-flash-preview-tts'];
        for (let idx = 0; idx < chunks.length; idx++) {
          if (Buffer.isBuffer(wavBuffers[idx]) && wavBuffers[idx]!.length > 0) continue;
          if (!retryChain.some((m) => !isTtsModelInCooldown(m))) break;
          try {
            const retryRes = await synthesizeGeminiHumanTtsClip(audioAi, {
              rawText: chunks[idx],
              voice: geminiNarrationVoice,
              geminiLangCode,
              arabicDialect,
              styleInstruction: narrationStyle,
              modelChain: retryChain,
            });
            wavBuffers[idx] = retryRes.wavBuffer;
            if (retryRes.irabApplied) geminiIrabApplied = true;
            narrationGeminiCount++;
            if (chosenNarrationModel === EDGE_NEURAL_TTS_MODEL) chosenNarrationModel = retryRes.modelUsed;
          } catch (retryErr) {
            if (!narrationFallbackReason) {
              narrationFallbackReason =
                retryErr instanceof Error ? retryErr.message : String(retryErr ?? 'Gemini retry failed');
            }
          }
        }
      }
    } else if (!audioAi) {
      narrationFallbackReason = 'GEMINI_API_KEY missing or default placeholder';
    }

    let edgeChunkCount = 0;
    const missingNarrationIndices: number[] = [];
    for (let idx = 0; idx < chunks.length; idx++) {
      if (!Buffer.isBuffer(wavBuffers[idx]) || wavBuffers[idx]!.length === 0) {
        missingNarrationIndices.push(idx);
      }
    }
    if (missingNarrationIndices.length > 0) {
      await runWithConcurrency(
        missingNarrationIndices.map((idx) => async () => {
          wavBuffers[idx] = await synthesizeEdgeNeuralTtsWav(
            chunks[idx],
            language,
            voice,
            undefined,
            arabicDialect,
            voiceEmotion,
            rhetoricLevel,
            edgeMeta
          );
          edgeChunkCount++;
        }),
        3
      );
    }
    if (narrationGeminiCount === 0 && edgeChunkCount > 0) {
      chosenNarrationModel = EDGE_NEURAL_TTS_MODEL;
      console.warn(`[generate-audio narration] Gemini TTS fallback: ${narrationFallbackReason}`);
    }

    const finalizedNarration = wavBuffers.map((b) => b || createSilenceWavBuffer(1.2));
    const finalBase64 =
      finalizedNarration.length === 1
        ? finalizedNarration[0].toString('base64')
        : concatWavBuffers(finalizedNarration, 220).toString('base64');

    res.json({
      audioBase64: finalBase64,
      mimeType: 'audio/wav',
      modelUsed: chosenNarrationModel,
      usedFallbackVoice: narrationGeminiCount === 0 && chosenNarrationModel === EDGE_NEURAL_TTS_MODEL,
      fallbackReason:
        narrationGeminiCount === 0 && chosenNarrationModel === EDGE_NEURAL_TTS_MODEL
          ? narrationFallbackReason || undefined
          : undefined,
      chunksCount: finalizedNarration.length,
      irabApplied: narrationGeminiCount > 0 ? geminiIrabApplied : edgeMeta.irabApplied,
      phrasesCount: edgeMeta.phrasesCount || finalizedNarration.length,
      effectiveEmotion: edgeMeta.effectiveEmotion || voiceEmotion,
    });
  } catch (err) {
    sendFriendlyAiError(res, err);
  }
});

// POST /api/courses/polish-narration — Elevate script rhetoric, dialect authenticity, and pronunciation (tashkeel + human pacing)
router.post('/polish-narration', async (req: Request, res: Response) => {
  const ai = getAiClient();
  if (!ai) {
    res.status(503).json({
      error: 'Narration polishing requires GEMINI_API_KEY configured in Settings > Secrets.',
    });
    return;
  }

  const language = typeof req.body?.language === 'string' ? req.body.language : 'ar';
  const arabicDialect = typeof req.body?.arabicDialect === 'string' ? req.body.arabicDialect.trim() : 'msa';
  const rhetoricLevel = typeof req.body?.rhetoricLevel === 'string' ? req.body.rhetoricLevel.trim() : 'natural_human';
  const rawScenes = Array.isArray(req.body?.scenes)
    ? (req.body.scenes as Array<{ id?: string; text?: string; mood?: string; action?: string }>).slice(0, 16)
    : [];

  const cleanScenes = rawScenes
    .map((s, idx) => ({
      id: String(s?.id || `sc_${idx}`),
      text: String(s?.text || '').trim().slice(0, 1400),
      mood: String(s?.mood || ''),
      action: String(s?.action || ''),
    }))
    .filter((s) => s.text.length > 0);

  if (cleanScenes.length === 0) {
    res.status(400).json({ error: 'Provide scene narration lines to polish.' });
    return;
  }

  const dialectMeta = language === 'ar' ? getArabicDialectMeta(arabicDialect) : null;
  const rhetoricMeta = getRhetoricLevelMeta(rhetoricLevel);
  const isDialect = Boolean(dialectMeta && dialectMeta.id !== 'msa' && dialectMeta.id !== 'msa_classical');

  const prompt = [
    language === 'ar' && dialectMeta
      ? `Polish the following narration lines in ${dialectMeta.labelEn} (${dialectMeta.labelAr}) so they sound 100% like an extraordinary LIVING HUMAN storyteller — NOT a robot or stiff translator.`
      : `Polish the following narration lines in ${language === 'fr' ? 'French' : 'English'} so they sound 100% like a living human storyteller — natural, warm, moving, and effortless to speak aloud.`,
    dialectMeta ? `DIALECT & PRONUNCIATION GUIDE: ${dialectMeta.writerDirective}` : '',
    `RHETORIC & ELOQUENCE LEVEL: ${rhetoricMeta.writerDirective}`,
    language === 'ar'
      ? isDialect
        ? 'RULES FOR PURE DIALECT: Strip out any stiff textbook MSA grammar or awkward hybrid sentences. Keep the EXACT same meaning and story events for each scene, using authentic spoken vocabulary, natural ellipses (...) for human breaths, and light tashkeel ONLY on ambiguous dialect words so TTS pronounces them accurately.'
        : 'RULES FOR ELOQUENT ARABIC WITH FULL I\'RAB: Elevate each line with authentic lively Arabic rhetoric (بلاغة رفيعة وحيوية، تشبيه حي، إيجاز، توازن موسيقي، انتقال عاطفي صادق). Add FULL ACCURATE GRAMMATICAL I\'RAB (تشكيل إعرابي كامل ودقيق لأواخر الكلمات: رفع الفاعل والمبتدأ والخبر، نصب المفعول واسم إنّ، جرّ المجرور والمضاف إليه، والشدّات والتنوين والسكون عند الوقف) so TTS reads every word with spotless Arabic grammar and lively human warmth. Place commas (،) and ellipses (...) for natural breathing pauses.'
      : 'Keep the exact meaning of every scene while improving vocal rhythm, word choice, warmth, and natural breathing pauses (...).',
    'Preserve the EXACT same scene count and IDs. Do NOT add meta comments, stage directions, markdown, or emojis.',
    'INPUT SCENES JSON:',
    JSON.stringify(cleanScenes),
  ].filter(Boolean).join('\n\n');

  const schema = {
    type: 'object',
    properties: {
      scenes: {
        type: 'array',
        items: {
          type: 'object',
          properties: {
            id: { type: 'string' },
            polishedText: { type: 'string' },
          },
          required: ['id', 'polishedText'],
        },
      },
    },
    required: ['scenes'],
  };

  try {
    const chain = resolveFreeModelChain(req.body?.model);
    const interaction = await createInteractionWithFallback(
      ai,
      {
        model: chain[0],
        input: prompt,
        system_instruction:
          'You are an Arab master voiceover scriptwriter, rhetorician, and regional dialect coach. Rewrite spoken narration so it sounds deeply human, eloquent, emotionally truthful, and phonetically effortless to voice aloud. Return strictly valid JSON.',
        response_format: {
          type: 'text',
          mime_type: 'application/json',
          schema,
        },
        store: false,
      },
      { modelChain: chain, totalBudgetMs: 45_000 }
    );

    const parsed = JSON.parse(extractCleanJsonText(interaction.output_text || '{}')) as {
      scenes?: Array<{ id?: string; polishedText?: string }>;
    };
    const out = Array.isArray(parsed?.scenes) ? parsed.scenes : [];
    if (out.length === 0) {
      res.status(502).json({ error: 'Could not polish narration lines. Please retry.' });
      return;
    }

    res.json({
      scenes: out.map((item, idx) => ({
        id: String(item.id || cleanScenes[idx]?.id || `sc_${idx}`),
        polishedText: prepareSpokenTextForTts(String(item.polishedText || ''), { allowVocalTags: false }),
      })),
      modelUsed: interaction.modelUsed,
    });
  } catch (err) {
    sendFriendlyAiError(res, err);
  }
});

// POST /api/courses/generate-ai-sources — Synthesize structured, editable AI-generated academic source packets strictly from user selections
router.post('/generate-ai-sources', async (req: Request, res: Response) => {
  const ai = getAiClient();
  if (!ai) {
    res.status(503).json({
      error: 'AI source generator requires GEMINI_API_KEY configured in Settings > Secrets.',
    });
    return;
  }

  const topic = typeof req.body?.topic === 'string' ? req.body.topic.trim() : '';
  const level = typeof req.body?.level === 'string' ? req.body.level : 'university';
  const field = typeof req.body?.field === 'string' ? req.body.field.trim() : '';
  const language = typeof req.body?.language === 'string' ? req.body.language : 'ar';
  const methodologyStyle =
    typeof req.body?.methodologyStyle === 'string' ? req.body.methodologyStyle.trim() : 'constructive_alignment';
  const packetCount = Math.min(Math.max(Number(req.body?.packetCount) || 4, 2), 6);

  if (!topic && !field) {
    res.status(400).json({ error: 'Please enter a course topic or select an academic field first.' });
    return;
  }

  const langInstruction =
    language === 'ar'
      ? 'Write ALL generated source titles and content in eloquent, authoritative Modern Standard Arabic. Keep canonical author/journal names and LaTeX equations accurate.'
      : language === 'fr'
        ? 'Write ALL generated source titles and content in rigorous academic French.'
        : 'Write ALL generated source titles and content in rigorous academic English.';

  try {
    const aiSourcesChain = resolveFreeModelChain(req.body?.model);
    const interaction = await createInteractionWithFallback(
      ai,
      {
        model: aiSourcesChain[0],
        input: `Generate EXACTLY ${packetCount} rich, scientifically accurate, ready-to-edit academic source documents for building a complete ${level}-level course.
Course Topic: "${topic || field}"
Academic Field / Discipline: "${field || topic}"
Pedagogical Methodology: "${methodologyStyle}"

Structure the ${packetCount} source packets to cover:
1. Core Theoretical Foundations & Formal Definitions (with canonical references)
2. Research Methodology, Analytical Frameworks & Standard Models/Equations
3. Applied Case Studies, Worked Examples & Empirical Evidence
4. Key Terminology Glossary, Misconceptions, Assessment Criteria & APA 7th References (add extra domain chapters if packetCount > 4)

Each source packet must be substantial yet crisp (180–300 words of clear, structured academic prose with headings/bullet points) so the user can review, edit, delete, or combine it with external files/videos before building their course, figures, audio, and video.`,
        system_instruction: `You are a Principal Academic Researcher & Textbook Author. ${langInstruction} Stay strictly focused on the exact topic and field specified by the user — never substitute a different subject.`,
        response_format: {
          type: 'text',
          mime_type: 'application/json',
          schema: {
            type: 'object',
            properties: {
              sources: {
                type: 'array',
                items: {
                  type: 'object',
                  properties: {
                    title: { type: 'string' },
                    category: { type: 'string' },
                    content: { type: 'string' },
                  },
                  required: ['title', 'category', 'content'],
                },
              },
            },
            required: ['sources'],
          },
        },
        store: false,
      },
      { modelChain: aiSourcesChain }
    );

    const parsed = JSON.parse((interaction.output_text ?? '{"sources":[]}').trim()) as {
      sources?: { title?: string; category?: string; content?: string }[];
    };
    const items = Array.isArray(parsed.sources)
      ? parsed.sources
          .filter((s) => typeof s?.content === 'string' && s.content.trim().length > 0)
          .slice(0, packetCount)
          .map((s) => ({
            title: String(s.title || 'AI Research Source').trim().slice(0, 160),
            category: String(s.category || 'Academic Brief').trim().slice(0, 80),
            content: String(s.content || '').trim().slice(0, 14000),
          }))
      : [];

    if (items.length === 0) {
      res.status(502).json({ error: 'AI returned no source documents. Please retry.' });
      return;
    }

    res.json({ sources: items, modelUsed: interaction.modelUsed });
  } catch (err) {
    sendFriendlyAiError(res, err);
  }
});

const ALLOWED_CREATIVE_LAYOUTS = new Set([
  'hero_kinetic',
  'big_stat',
  'split_contrast',
  'process_steps',
  'quote_spotlight',
]);
const ALLOWED_CREATIVE_ACCENTS = new Set(['primary', 'secondary', 'emerald', 'rose']);

// POST /api/courses/generate-creative-video-script — Creative Explainer / Cinetic film storyboard (up to 24 scenes / 5 minutes, free brief or source-grounded)
router.post('/generate-creative-video-script', async (req: Request, res: Response) => {
  const ai = getAiClient();
  if (!ai) {
    res.status(503).json({
      error: 'Creative video director requires GEMINI_API_KEY configured in Settings > Secrets.',
    });
    return;
  }

  const courseTitle = typeof req.body?.title === 'string' ? req.body.title.trim() : '';
  const language = typeof req.body?.language === 'string' ? req.body.language : 'ar';
  const pace = req.body?.pace === 'calm' || req.body?.pace === 'launch' ? req.body.pace : 'crisp';
  const styleNote = typeof req.body?.styleNote === 'string' ? req.body.styleNote.trim().slice(0, 600) : '';
  const explainerChannel = typeof req.body?.explainerChannel === 'string' ? req.body.explainerChannel.trim() : 'none';
  const rawAspect = String(req.body?.aspectRatio || '16:9');
  const aspectRatio =
    rawAspect === '9:16' || rawAspect === '1:1' || rawAspect === '4:3' ? rawAspect : '16:9';
  const sceneCount = Math.min(Math.max(Number(req.body?.sceneCount) || 6, 4), 24);
  const rawTargetDuration = Number(req.body?.targetDurationSec) || 0;
  const targetDurationSec =
    rawTargetDuration > 0 ? Math.min(Math.max(rawTargetDuration, 30), 300) : 0;

  const sourcesInput = Array.isArray(req.body?.sources)
    ? (req.body.sources as CourseSourcePayload[])
    : [];

  const { digest: sourcesDigest, usableSources } = buildSourcesDigest(sourcesInput, {
    maxSources: 16,
    maxCharsPerSource: 5000,
    maxTotalChars: 34000,
  });

  if (usableSources.length === 0 && !courseTitle && !styleNote) {
    res.status(400).json({
      error:
        language === 'ar'
          ? 'اكتب موضوعاً أو توجيهاً إبداعياً أو أضف مصدراً واحداً على الأقل.'
          : 'Enter a topic, creative prompt, or add at least one readable source.',
    });
    return;
  }

  const paceHold = pace === 'calm' ? 4.8 : pace === 'launch' ? 3.2 : 3.9;
  const defaultHold =
    targetDurationSec > 0
      ? Number(Math.min(22, Math.max(2.8, (targetDurationSec * 0.92) / sceneCount)).toFixed(1))
      : paceHold;
  const wordsPerNarration =
    targetDurationSec >= 180
      ? '28–50 words (~2–3 rich spoken sentences)'
      : targetDurationSec >= 100
        ? '18–32 words (~1–2 spoken sentences)'
        : '14–24 words (~1–2 crisp sentences)';

  const workingTitle = courseTitle || styleNote.slice(0, 64) || usableSources[0]?.title || 'Explainer Film';
  const knowledgeSection =
    usableSources.length > 0
      ? `PROVIDED / UPLOADED USER SOURCES (GROUND FACTS HERE):\n${sourcesDigest}\n- Cite the exact source ref ("S1", "S2", ...) in "sourceRef".\n- Never invent numbers, studies, or facts absent from the provided sources.`
      : `CREATIVE TOPIC BRIEF (NO EXTERNAL FILES ATTACHED — FULL CREATIVE FREEDOM):\nTopic: "${workingTitle}"\nCreative Direction: "${styleNote || workingTitle}"\n- Use "TOPIC" or "S1" as "sourceRef". Deliver clear, accurate, vivid storytelling and illustrative domain diagrams matching this exact topic.`;

  const langInstruction =
    language === 'ar'
      ? 'Write ALL titles, kickers, subtitles, bullets, metricLabel, visualSpec.highlightTerm, visualSpec.nodes labels/details, and narration strictly in crisp, cinematic Modern Standard Arabic.'
      : language === 'fr'
        ? 'Write ALL titles, kickers, subtitles, bullets, metricLabel, visualSpec.highlightTerm, visualSpec.nodes labels/details, and narration strictly in crisp, cinematic French.'
        : 'Write ALL titles, kickers, subtitles, bullets, metricLabel, visualSpec.highlightTerm, visualSpec.nodes labels/details, and narration strictly in crisp, cinematic English.';

  try {
    const chain = resolveFreeModelChain(req.body?.model);
    const interaction = await createInteractionWithFallback(
      ai,
      {
        model: chain[0],
        input: `You are an elite motion-design film director crafting a bold, original Explainer / Cinetic-style motion film FROM SCRATCH — with rich storytelling freedom across ${sceneCount} chapters.

Film Brief / Working Title: "${workingTitle}"
Target Scene Count: EXACTLY ${sceneCount} scenes
Target Film Duration: ${targetDurationSec > 0 ? `${targetDurationSec} seconds (~${defaultHold}s per scene)` : `${pace} preset (~${defaultHold}s per scene)`}
Explainer Channel Visual Style: ${explainerChannel} (format: ${aspectRatio})
${styleNote ? `Creative Direction / Prompt: "${styleNote}"` : ''}

${knowledgeSection}

DESIGN RULES (Explainer Video + Cinetic Grammar):
- Build a multi-act narrative arc with rising curiosity, clear visual explanations, memorable metaphors, and a strong finale.
- Vary "layout" freely across scenes:
  1. "hero_kinetic" — monumental centered kinetic headline + punchy subtitle
  2. "big_stat" — ONE huge metric/number/year ("metric" <= 10 chars) + "metricLabel" (2–4 words)
  3. "split_contrast" — two contrasting short points in "bullets" (EXACTLY 2 concise items)
  4. "process_steps" — 3 crisp sequential steps in "bullets" (EXACTLY 3 short items, <= 7 words each)
  5. "quote_spotlight" — ONE sharp memorable insight/definition/principle as headline (<= 16 words)
- Keep "headline" punchy (3–9 words, max 14 for quote_spotlight).
- Keep "kicker" ultra-short (2–4 words).
- Keep "subtitle" <= 22 words.
- Keep "narration" natural spoken voiceover (${wordsPerNarration}) directly matching the scene's chapter so synthesized speech fills the target runtime smoothly.
- Set each scene's "durationSec" around ${defaultHold} (range 2.8 to 22.0).
- Vary "accentShift" among: "primary", "secondary", "emerald", "rose".
- **VISUAL SPEC (REQUIRED FOR EVERY SCENE)**:
  Attach "visualSpec" so our code-driven graphic engine renders an illustration/diagram literally depicting THIS scene:
  - "visualKind": choose ONE best fit: "orbit_system", "flow_diagram", "comparison_cards", "bar_chart", "timeline_track", "network_graph", "terminal_steps", "hero_emblem"
  - "highlightTerm": 1–3 words core concept
  - "nodes": 3 to 5 concise items ({ "label": max 4 words, "detail": optional max 8 words, "value": optional positive number })
  - "equationOrCode": optional short formula, rule, or CLI command (max 48 chars)${explainerChannel.startsWith('stick_b') ? `
- **STICKMAN VIDEO DIRECTOR MODE (${explainerChannel})**: Write punchy visual scenes optimized for animated stickman & whiteboard storytelling (doorlessai/stickman-video-director): clear contrast moments ("vs"), step-by-step climbing progressions, surprising metrics, warning hooks, and crisp conversational narration directly referencing the source facts.` : ''}`,
        system_instruction: `You are a Principal Explainer Video & Stickman Motion Director (doorlessai/explainer-video + doorlessai/stickman-video-director + Cinetic style) with full creative visual freedom. ${langInstruction} Return strictly valid JSON matching the schema.`,
        response_format: {
          type: 'text',
          mime_type: 'application/json',
          schema: {
            type: 'object',
            properties: {
              filmTitle: { type: 'string' },
              filmSubtitle: { type: 'string' },
              scenes: {
                type: 'array',
                items: {
                  type: 'object',
                  properties: {
                    act: { type: 'string' },
                    kicker: { type: 'string' },
                    headline: { type: 'string' },
                    subtitle: { type: 'string' },
                    narration: { type: 'string' },
                    sourceRef: { type: 'string' },
                    layout: { type: 'string' },
                    metric: { type: 'string' },
                    metricLabel: { type: 'string' },
                    bullets: { type: 'array', items: { type: 'string' } },
                    accentShift: { type: 'string' },
                    durationSec: { type: 'number' },
                    visualSpec: {
                      type: 'object',
                      properties: {
                        visualKind: { type: 'string' },
                        highlightTerm: { type: 'string' },
                        equationOrCode: { type: 'string' },
                        nodes: {
                          type: 'array',
                          items: {
                            type: 'object',
                            properties: {
                              label: { type: 'string' },
                              detail: { type: 'string' },
                              value: { type: 'number' },
                            },
                            required: ['label'],
                          },
                        },
                      },
                      required: ['visualKind', 'highlightTerm', 'nodes'],
                    },
                  },
                  required: ['kicker', 'headline', 'subtitle', 'narration', 'sourceRef', 'layout'],
                },
              },
            },
            required: ['filmTitle', 'filmSubtitle', 'scenes'],
          },
        },
        store: false,
      },
      { modelChain: chain, totalBudgetMs: 95_000 }
    );

    const parsed = JSON.parse((interaction.output_text ?? '{"scenes":[]}').trim()) as {
      filmTitle?: string;
      filmSubtitle?: string;
      scenes?: Array<{
        act?: string;
        kicker?: string;
        headline?: string;
        subtitle?: string;
        narration?: string;
        sourceRef?: string;
        layout?: string;
        metric?: string;
        metricLabel?: string;
        bullets?: string[];
        accentShift?: string;
        durationSec?: number;
        visualSpec?: {
          visualKind?: string;
          highlightTerm?: string;
          equationOrCode?: string;
          nodes?: Array<{ label?: string; detail?: string; value?: number }>;
        };
      }>;
    };

    const ALLOWED_VISUAL_KINDS = new Set([
      'orbit_system',
      'flow_diagram',
      'comparison_cards',
      'bar_chart',
      'timeline_track',
      'network_graph',
      'terminal_steps',
      'hero_emblem',
    ]);
    const validRefs = new Set(usableSources.map((s) => s.ref));
    const scenes = (Array.isArray(parsed.scenes) ? parsed.scenes : [])
      .filter((s) => typeof s?.headline === 'string' && s.headline.trim().length > 0)
      .slice(0, sceneCount)
      .map((s, idx) => {
        const rawLayout = String(s.layout || 'hero_kinetic').trim();
        const layout = ALLOWED_CREATIVE_LAYOUTS.has(rawLayout) ? rawLayout : 'hero_kinetic';
        const rawAccent = String(s.accentShift || 'primary').trim();
        const accentShift = ALLOWED_CREATIVE_ACCENTS.has(rawAccent) ? rawAccent : 'primary';
        const rawRef = String(s.sourceRef || (usableSources.length > 0 ? 'S1' : 'TOPIC')).trim().toUpperCase();
        const sourceRef =
          usableSources.length > 0
            ? validRefs.has(rawRef)
              ? rawRef
              : usableSources[idx % usableSources.length].ref
            : rawRef.slice(0, 12) || 'TOPIC';
        const durNum = Number(s.durationSec);
        const durationSec = Number.isFinite(durNum)
          ? Math.min(Math.max(durNum, 2.6), 24.0)
          : defaultHold;

        const rawVis = s.visualSpec;
        const validNodes = Array.isArray(rawVis?.nodes)
          ? rawVis!.nodes
              .filter((n) => typeof n?.label === 'string' && n.label.trim().length > 0)
              .slice(0, 5)
              .map((n) => ({
                label: String(n.label || '').trim().slice(0, 48),
                detail: typeof n.detail === 'string' && n.detail.trim() ? n.detail.trim().slice(0, 90) : undefined,
                value: typeof n.value === 'number' && Number.isFinite(n.value) && n.value > 0 ? n.value : undefined,
              }))
          : [];
        const rawKind = String(rawVis?.visualKind || '').trim();
        const visualSpec =
          validNodes.length > 0
            ? {
                visualKind: ALLOWED_VISUAL_KINDS.has(rawKind) ? rawKind : 'flow_diagram',
                highlightTerm: String(rawVis?.highlightTerm || s.headline || '').trim().slice(0, 40),
                equationOrCode:
                  typeof rawVis?.equationOrCode === 'string' && rawVis.equationOrCode.trim()
                    ? rawVis.equationOrCode.trim().slice(0, 72)
                    : undefined,
                nodes: validNodes,
                sourceRef,
              }
            : undefined;

        return {
          id: `cs_${idx + 1}`,
          act: String(s.act || `ACT ${String(idx + 1).padStart(2, '0')}`).trim().slice(0, 24),
          kicker: String(s.kicker || (language === 'ar' ? 'مشهد إبداعي' : 'KEY INSIGHT'))
            .trim()
            .slice(0, 48),
          headline: String(s.headline || '').trim().slice(0, 120),
          subtitle: String(s.subtitle || '').trim().slice(0, 180),
          narration: String(s.narration || '').trim().slice(0, 600),
          sourceRef,
          layout,
          metric: typeof s.metric === 'string' ? s.metric.trim().slice(0, 18) : '',
          metricLabel: typeof s.metricLabel === 'string' ? s.metricLabel.trim().slice(0, 60) : '',
          bullets: Array.isArray(s.bullets)
            ? s.bullets
                .map((b) => String(b ?? '').trim())
                .filter(Boolean)
                .slice(0, 4)
            : [],
          accentShift,
          durationSec,
          visualSpec,
        };
      });

    if (scenes.length === 0) {
      res.status(502).json({ error: 'AI returned no creative scenes. Please retry.' });
      return;
    }

    res.json({
      filmTitle: String(parsed.filmTitle || workingTitle).trim().slice(0, 120),
      filmSubtitle: String(parsed.filmSubtitle || '').trim().slice(0, 180),
      scenes,
      targetDurationSec,
      sourceCountUsed: usableSources.length,
      modelUsed: interaction.modelUsed,
    });
  } catch (err) {
    sendFriendlyAiError(res, err);
  }
});

// ==================== TOPIC AI IMAGE GENERATION & INTERNET IMAGE FETCH ====================

export interface WebImageResult {
  id: string;
  title: string;
  thumbUrl: string;
  fullUrl: string;
  width: number;
  height: number;
  source: 'Wikimedia' | 'Wikipedia' | 'Openverse' | 'NASA' | 'Archive' | 'ArtInstitute';
  attribution: string;
}

export function resolveImageDimsForAspect(aspectRatio?: string): { width: number; height: number } {
  if (aspectRatio === '9:16') return { width: 768, height: 1360 };
  if (aspectRatio === '1:1') return { width: 1024, height: 1024 };
  if (aspectRatio === '4:3') return { width: 1024, height: 768 };
  return { width: 1280, height: 720 };
}

export function buildVisualImagePrompt(
  topic: string,
  styleNote?: string,
  aspectRatio?: string
): string {
  const cleanTopic = String(topic || '').replace(/\s+/g, ' ').trim().slice(0, 220);
  const cleanStyle = String(styleNote || '').replace(/\s+/g, ' ').trim().slice(0, 120);
  const compHint =
    aspectRatio === '9:16'
      ? 'vertical portrait 9:16 editorial composition'
      : aspectRatio === '1:1'
        ? 'balanced square composition'
        : 'cinematic widescreen 16:9 editorial composition';
  const lowerStyle = cleanStyle.toLowerCase();
  const stickHint = lowerStyle.includes('stick_b9')
    ? 'clean pure-white whiteboard doodle illustration, bold black hand-drawn marker stickman figure and simple concept icons, minimal blue/green highlights'
    : lowerStyle.includes('stick_b3')
      ? 'retro CRT monitor aesthetic, glowing cyan/emerald neon stickman figure illustration on dark screen with subtle scanlines'
      : lowerStyle.includes('stick_b4')
        ? 'high-contrast noir thriller spotlight illustration, dramatic minimalist stickman silhouette in cone of light with crimson accents'
        : lowerStyle.includes('stick_b2')
          ? 'warm cream sketchbook hand-drawn pastel illustration with expressive cartoon stickman character explaining the concept'
          : lowerStyle.includes('stick_b5')
            ? 'clean modern explainer stage illustration with friendly presenter stickman character gesturing at visual diagrams'
            : lowerStyle.includes('stick_b1')
              ? 'minimalist near-white paper ink line-art illustration featuring expressive black stickman figures acting out the topic'
              : '';
  const stylePart = stickHint
    ? `, visual style: ${stickHint}`
    : cleanStyle
      ? `, visual style: ${cleanStyle}`
      : ', rich educational editorial photography and clean illustration';
  return `${cleanTopic || 'modern knowledge concept'}${stylePart}, ${compHint}, dramatic lighting, crisp high detail, no text, no watermark, no overlaid letters`.slice(0, 460);
}

function stripHtmlTags(raw: unknown): string {
  return String(raw ?? '')
    .replace(/<[^>]*>/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

export function detectImageMimeFromBuffer(buf: Buffer, headerType?: string): string | null {
  if (!buf || buf.length < 12) return null;
  // Reject HTML/SVG markup error pages disguised with 200 status
  const headText = buf.subarray(0, 64).toString('utf8').trimStart().toLowerCase();
  if (headText.startsWith('<!doctype') || headText.startsWith('<html') || headText.startsWith('<svg')) {
    return null;
  }
  if (buf[0] === 0xff && buf[1] === 0xd8 && buf[2] === 0xff) return 'image/jpeg';
  if (buf[0] === 0x89 && buf[1] === 0x50 && buf[2] === 0x4e && buf[3] === 0x47) return 'image/png';
  if (
    buf.subarray(0, 4).toString('ascii') === 'RIFF' &&
    buf.subarray(8, 12).toString('ascii') === 'WEBP'
  ) {
    return 'image/webp';
  }
  const gifSig = buf.subarray(0, 6).toString('ascii');
  if (gifSig === 'GIF87a' || gifSig === 'GIF89a') return 'image/gif';

  const normalizedHeader = String(headerType || '').split(';')[0].trim().toLowerCase();
  if (
    normalizedHeader === 'image/jpeg' ||
    normalizedHeader === 'image/png' ||
    normalizedHeader === 'image/webp' ||
    normalizedHeader === 'image/gif'
  ) {
    return normalizedHeader;
  }
  return null;
}

const MAX_IMAGE_DOWNLOAD_BYTES = 5 * 1024 * 1024;
let pollinationsCooldownUntilMs = 0;

export async function fetchSafeImageAsDataUrl(
  rawUrl: string,
  timeoutMs = 16_000
): Promise<{ dataUrl: string; mimeType: string; byteLength: number }> {
  let currentUrl = String(rawUrl || '').trim();
  const maxRedirects = 3;

  for (let hop = 0; hop <= maxRedirects; hop++) {
    const safeUrl = await assertPublicHttpUrl(currentUrl);
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), timeoutMs);
    let resp: globalThis.Response;
    try {
      resp = await fetch(safeUrl.toString(), {
        method: 'GET',
        redirect: 'manual',
        signal: controller.signal,
        headers: {
          'User-Agent': 'AlphaSlides/1.0 (https://localhost; educational-studio)',
          Accept: 'image/webp,image/png,image/jpeg,image/*;q=0.8',
        },
      });
    } finally {
      clearTimeout(timer);
    }

    if (resp.status >= 300 && resp.status < 400) {
      const loc = resp.headers.get('location');
      if (!loc || hop === maxRedirects) {
        throw new Error('Too many redirects while fetching image.');
      }
      currentUrl = new URL(loc, safeUrl).toString();
      continue;
    }

    if (!resp.ok) {
      const errSnippet = await resp.text().then((t) => t.slice(0, 320)).catch(() => '');
      const retryMatch = errSnippet.match(/retry after\s+(\d+)\s*s/i);
      const retrySuffix = retryMatch ? ` (Retry after ${retryMatch[1]}s)` : '';
      throw new Error(`Image host responded with HTTP ${resp.status}${retrySuffix}.`);
    }

    const lenHeader = Number(resp.headers.get('content-length') || '0');
    if (Number.isFinite(lenHeader) && lenHeader > MAX_IMAGE_DOWNLOAD_BYTES) {
      throw new Error('Remote image exceeds 5MB safety limit.');
    }

    const arrBuf = await resp.arrayBuffer();
    if (arrBuf.byteLength > MAX_IMAGE_DOWNLOAD_BYTES) {
      throw new Error('Remote image exceeds 5MB safety limit.');
    }
    const buf = Buffer.from(arrBuf);
    const mimeType = detectImageMimeFromBuffer(buf, resp.headers.get('content-type') || undefined);
    if (!mimeType) {
      throw new Error('URL did not return a valid raster image (JPEG, PNG, WebP, or GIF).');
    }
    return {
      dataUrl: `data:${mimeType};base64,${buf.toString('base64')}`,
      mimeType,
      byteLength: buf.byteLength,
    };
  }

  throw new Error('Failed to fetch image URL.');
}

export function sanitizeSvgToDataUrl(rawText: string, width: number, height: number): string | null {
  const match = String(rawText || '').match(/<svg[\s\S]*?<\/svg>/i);
  if (!match) return null;
  let svg = match[0]
    .replace(/<script[\s\S]*?<\/script>/gi, '')
    .replace(/<foreignObject[\s\S]*?<\/foreignObject>/gi, '')
    .replace(/<iframe[\s\S]*?<\/iframe>/gi, '')
    .replace(/<object[\s\S]*?<\/object>/gi, '')
    .replace(/<embed[^>]*>/gi, '')
    .replace(/\son[a-z]+\s*=\s*(?:"[^"]*"|'[^']*'|[^\s>]+)/gi, '')
    .replace(/javascript:/gi, '')
    .replace(/(?:xlink:)?href\s*=\s*(?:"https?:[^"]*"|'https?:[^']*')/gi, '');

  if (!/xmlns=/i.test(svg)) {
    svg = svg.replace(/^<svg\b/i, '<svg xmlns="http://www.w3.org/2000/svg"');
  }
  if (!/viewBox=/i.test(svg)) {
    svg = svg.replace(/^<svg\b/i, `<svg viewBox="0 0 ${width} ${height}"`);
  }
  if (!/<(?:path|circle|rect|polygon|ellipse|line|polyline)\b/i.test(svg) || svg.length < 140) {
    return null;
  }
  return `data:image/svg+xml;base64,${Buffer.from(svg, 'utf8').toString('base64')}`;
}

export function buildDeterministicTopicSvgDataUrl(
  topic: string,
  styleNote?: string,
  aspectRatio?: string,
  customPalette?: string[]
): string {
  const { width: w, height: h } = resolveImageDimsForAspect(aspectRatio);
  const seedStr = `${topic}::${styleNote || ''}`;
  let hash = 2166136261;
  for (let i = 0; i < seedStr.length; i++) {
    hash ^= seedStr.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }
  const palettes = [
    ['#071024', '#102A4C', '#00E5FF', '#FF7B54', '#A78BFA'],
    ['#110B22', '#261447', '#F472B6', '#38BDF8', '#FACC15'],
    ['#071A17', '#0F382F', '#34D399', '#60A5FA', '#FBBF24'],
    ['#19120B', '#332215', '#FB923C', '#38BDF8', '#E2E8F0'],
  ];
  const validCustom =
    Array.isArray(customPalette)
      ? customPalette.filter((c) => typeof c === 'string' && /^#[0-9a-fA-F]{3,8}$/.test(c.trim()))
      : [];
  const basePal = palettes[Math.abs(hash) % palettes.length];
  const pal =
    validCustom.length >= 3
      ? [validCustom[0], validCustom[1], validCustom[2], validCustom[3] || validCustom[1], validCustom[4] || '#ffffff']
      : basePal;
  const cx1 = Math.round(w * (0.25 + (Math.abs(hash >> 3) % 45) / 100));
  const cy1 = Math.round(h * (0.3 + (Math.abs(hash >> 7) % 35) / 100));
  const cx2 = Math.round(w * (0.55 + (Math.abs(hash >> 11) % 30) / 100));
  const cy2 = Math.round(h * (0.4 + (Math.abs(hash >> 15) % 40) / 100));
  const rMain = Math.round(Math.min(w, h) * 0.24);

  const stars = Array.from({ length: 18 }, (_, i) => {
    const sx = Math.abs((hash * (i + 3) * 73) % w);
    const sy = Math.abs((hash * (i + 7) * 41) % h);
    const sr = 1.5 + (i % 3);
    return `<circle cx="${sx}" cy="${sy}" r="${sr}" fill="${pal[4]}" opacity="${(0.25 + (i % 5) * 0.12).toFixed(2)}"/>`;
  }).join('');

  const bars = Array.from({ length: 6 }, (_, i) => {
    const bx = Math.round(w * 0.16 + i * (w * 0.12));
    const bh = Math.round(h * (0.14 + (Math.abs(hash >> (i * 2)) % 34) / 100));
    const by = h - Math.round(h * 0.14) - bh;
    return `<rect x="${bx}" y="${by}" width="${Math.round(w * 0.06)}" height="${bh}" rx="10" fill="url(#accentGrad)" opacity="${(0.32 + i * 0.08).toFixed(2)}"/>`;
  }).join('');

  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}">
  <defs>
    <linearGradient id="bgGrad" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="${pal[0]}"/>
      <stop offset="100%" stop-color="${pal[1]}"/>
    </linearGradient>
    <radialGradient id="orbA" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="${pal[2]}" stop-opacity="0.55"/>
      <stop offset="100%" stop-color="${pal[2]}" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="orbB" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="${pal[3]}" stop-opacity="0.45"/>
      <stop offset="100%" stop-color="${pal[3]}" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="accentGrad" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="${pal[2]}"/>
      <stop offset="100%" stop-color="${pal[3]}" stop-opacity="0.25"/>
    </linearGradient>
  </defs>
  <rect width="${w}" height="${h}" fill="url(#bgGrad)"/>
  ${stars}
  <circle cx="${cx1}" cy="${cy1}" r="${rMain * 1.9}" fill="url(#orbA)"/>
  <circle cx="${cx2}" cy="${cy2}" r="${rMain * 1.6}" fill="url(#orbB)"/>
  ${bars}
  <circle cx="${Math.round(w * 0.5)}" cy="${Math.round(h * 0.45)}" r="${rMain}" fill="none" stroke="${pal[2]}" stroke-width="3" stroke-opacity="0.55" stroke-dasharray="12 10"/>
  <circle cx="${Math.round(w * 0.5)}" cy="${Math.round(h * 0.45)}" r="${Math.round(rMain * 0.62)}" fill="url(#accentGrad)" fill-opacity="0.48" stroke="${pal[4]}" stroke-width="2" stroke-opacity="0.7"/>
  <path d="M 0 ${Math.round(h * 0.72)} Q ${Math.round(w * 0.25)} ${Math.round(h * 0.58)}, ${Math.round(w * 0.5)} ${Math.round(h * 0.69)} T ${w} ${Math.round(h * 0.62)}" fill="none" stroke="${pal[2]}" stroke-width="3.5" stroke-opacity="0.65"/>
  <path d="M 0 ${Math.round(h * 0.78)} Q ${Math.round(w * 0.35)} ${Math.round(h * 0.88)}, ${Math.round(w * 0.68)} ${Math.round(h * 0.72)} T ${w} ${Math.round(h * 0.79)}" fill="none" stroke="${pal[3]}" stroke-width="2.5" stroke-opacity="0.55"/>
</svg>`;
  return `data:image/svg+xml;base64,${Buffer.from(svg, 'utf8').toString('base64')}`;
}

export function parseWikimediaSearchResults(json: unknown): WebImageResult[] {
  const pages = (json as { query?: { pages?: Record<string, unknown> } })?.query?.pages;
  if (!pages || typeof pages !== 'object') return [];
  const results: WebImageResult[] = [];
  for (const rawPage of Object.values(pages)) {
    const p = rawPage as {
      pageid?: number;
      title?: string;
      imageinfo?: Array<{
        url?: string;
        thumburl?: string;
        width?: number;
        height?: number;
        mime?: string;
        extmetadata?: {
          Artist?: { value?: string };
          Credit?: { value?: string };
          LicenseShortName?: { value?: string };
        };
      }>;
    };
    const info = Array.isArray(p?.imageinfo) ? p.imageinfo[0] : undefined;
    const mime = String(info?.mime || '').toLowerCase();
    const thumbUrl = info?.thumburl || info?.url;
    const fullUrl = info?.url || info?.thumburl;
    const isRasterMime = ['image/jpeg', 'image/png', 'image/webp', 'image/gif'].includes(mime);
    const hasRasterThumb = Boolean(
      thumbUrl && /\.(?:jpe?g|png|webp|gif)(?:\?|$)/i.test(thumbUrl)
    );
    if (!isRasterMime && !hasRasterThumb) continue;
    if (!isSafeDisplayHttpUrl(thumbUrl) || !isSafeDisplayHttpUrl(fullUrl)) continue;
    const width = Number(info?.width) || 0;
    const height = Number(info?.height) || 0;
    if (width > 0 && width < 280) continue;

    const safeFullUrl = isRasterMime ? fullUrl : thumbUrl;
    const cleanTitle = String(p?.title || 'Wikimedia Photo')
      .replace(/^File:/i, '')
      .replace(/\.[a-z0-9]+$/i, '')
      .replace(/_/g, ' ')
      .trim()
      .slice(0, 80);
    const artist = stripHtmlTags(info?.extmetadata?.Artist?.value);
    const license = stripHtmlTags(info?.extmetadata?.LicenseShortName?.value);
    const attribution = [artist, license || 'Wikimedia Commons'].filter(Boolean).join(' · ').slice(0, 90);

    results.push({
      id: `wm_${p?.pageid ?? results.length}`,
      title: cleanTitle || 'Wikimedia Commons Image',
      thumbUrl,
      fullUrl: safeFullUrl,
      width,
      height,
      source: 'Wikimedia',
      attribution,
    });
  }
  return results;
}

export function parseWikipediaPageImages(json: unknown, lang: 'en' | 'ar'): WebImageResult[] {
  const pages = (json as { query?: { pages?: Record<string, unknown> } })?.query?.pages;
  if (!pages || typeof pages !== 'object') return [];
  const results: WebImageResult[] = [];
  for (const rawPage of Object.values(pages)) {
    const p = rawPage as {
      pageid?: number;
      title?: string;
      thumbnail?: { source?: string; width?: number; height?: number };
      original?: { source?: string; width?: number; height?: number };
    };
    const thumbUrl = p?.thumbnail?.source;
    const origUrl = p?.original?.source;
    if (!isSafeDisplayHttpUrl(thumbUrl)) continue;
    if (/\.svg(?:\?|$)/i.test(thumbUrl)) continue;
    const fullUrl =
      origUrl && isSafeDisplayHttpUrl(origUrl) && !/\.svg(?:\?|$)/i.test(origUrl)
        ? origUrl
        : thumbUrl;
    results.push({
      id: `wp_${lang}_${p?.pageid ?? results.length}`,
      title: String(p?.title || 'Wikipedia Article Image').slice(0, 80),
      thumbUrl,
      fullUrl,
      width: Number(p?.original?.width || p?.thumbnail?.width) || 0,
      height: Number(p?.original?.height || p?.thumbnail?.height) || 0,
      source: 'Wikipedia',
      attribution: `Wikipedia (${lang.toUpperCase()})`,
    });
  }
  return results;
}

export function parseOpenverseResults(json: unknown): WebImageResult[] {
  const items = (json as { results?: Array<Record<string, unknown>> })?.results;
  if (!Array.isArray(items)) return [];
  const results: WebImageResult[] = [];
  for (const item of items) {
    const fullUrl = typeof item.url === 'string' ? item.url : '';
    const thumbUrl = typeof item.thumbnail === 'string' ? item.thumbnail : fullUrl;
    if (!isSafeDisplayHttpUrl(thumbUrl) || !isSafeDisplayHttpUrl(fullUrl)) continue;
    if (/\.svg(\?|$)/i.test(fullUrl)) continue;
    const creator = typeof item.creator === 'string' ? item.creator.trim() : '';
    const license = typeof item.license === 'string' ? item.license.toUpperCase() : '';
    results.push({
      id: `ov_${String(item.id || results.length)}`,
      title: String(item.title || 'Openverse CC Image').slice(0, 80),
      thumbUrl,
      fullUrl,
      width: Number(item.width) || 0,
      height: Number(item.height) || 0,
      source: 'Openverse',
      attribution: [creator, license ? `CC-${license}` : 'Openverse'].filter(Boolean).join(' · ').slice(0, 90),
    });
  }
  return results;
}

export function parseNasaImageResults(json: unknown): WebImageResult[] {
  const items = (json as { collection?: { items?: Array<Record<string, unknown>> } })?.collection?.items;
  if (!Array.isArray(items)) return [];
  const results: WebImageResult[] = [];
  for (const item of items) {
    const dataArr = Array.isArray(item.data) ? (item.data as Array<Record<string, unknown>>) : [];
    const linksArr = Array.isArray(item.links) ? (item.links as Array<Record<string, unknown>>) : [];
    const meta = dataArr[0];
    const imgLink = linksArr.find((l) => typeof l.href === 'string' && isSafeDisplayHttpUrl(l.href));
    if (!imgLink || typeof imgLink.href !== 'string') continue;
    const nasaId = String(meta?.nasa_id || results.length);
    const title = String(meta?.title || 'NASA Image').slice(0, 80);
    results.push({
      id: `nasa_${nasaId}`,
      title,
      thumbUrl: imgLink.href,
      fullUrl: imgLink.href,
      width: 0,
      height: 0,
      source: 'NASA',
      attribution: 'NASA Image Library (Public Domain)',
    });
  }
  return results;
}

export function parseArchiveImageResults(json: unknown): WebImageResult[] {
  const docs = (json as { response?: { docs?: Array<Record<string, unknown>> } })?.response?.docs;
  if (!Array.isArray(docs)) return [];
  const results: WebImageResult[] = [];
  for (const doc of docs) {
    const identifier = typeof doc.identifier === 'string' ? doc.identifier.trim() : '';
    if (!identifier || /[^a-zA-Z0-9._-]/.test(identifier)) continue;
    const thumbUrl = `https://archive.org/services/img/${encodeURIComponent(identifier)}`;
    results.push({
      id: `arc_${identifier}`,
      title: String(doc.title || identifier).slice(0, 80),
      thumbUrl,
      fullUrl: thumbUrl,
      width: 0,
      height: 0,
      source: 'Archive',
      attribution: 'Internet Archive',
    });
  }
  return results;
}

export function parseArtInstituteResults(json: unknown): WebImageResult[] {
  const data = (json as { data?: Array<Record<string, unknown>> })?.data;
  if (!Array.isArray(data)) return [];
  const results: WebImageResult[] = [];
  for (const row of data) {
    const imageId = typeof row.image_id === 'string' ? row.image_id.trim() : '';
    if (!imageId) continue;
    const url = `https://www.artic.edu/iiif/2/${encodeURIComponent(imageId)}/full/843,/0/default.jpg`;
    const artist = typeof row.artist_title === 'string' ? row.artist_title.trim() : '';
    results.push({
      id: `aic_${String(row.id || imageId)}`,
      title: String(row.title || 'Artwork').slice(0, 80),
      thumbUrl: url,
      fullUrl: url,
      width: 843,
      height: 0,
      source: 'ArtInstitute',
      attribution: [artist, 'Art Institute of Chicago (CC0)'].filter(Boolean).join(' · ').slice(0, 90),
    });
  }
  return results;
}

async function fetchJsonWithTimeout(url: string, timeoutMs = 8_000): Promise<unknown> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    const resp = await fetch(url, {
      signal: controller.signal,
      headers: {
        'User-Agent': 'AlphaSlides/1.0 (https://localhost; educational-studio)',
        Accept: 'application/json',
      },
    });
    if (!resp.ok) throw new Error(`HTTP ${resp.status}`);
    return await resp.json();
  } finally {
    clearTimeout(timer);
  }
}

export async function searchAllWebImages(
  query: string,
  language = 'auto',
  limit = 12
): Promise<WebImageResult[]> {
  const rawClean = String(query || '')
    .replace(/[«»""''`~!@#$%^&*()+=[\]{};:|\\<>?/،؟]+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
  if (!rawClean) return [];
  // Keep search focused on core keywords (Wikipedia & Wikimedia perform best with <= 5 words)
  const words = rawClean.split(' ').filter(Boolean);
  const cleanQuery = words.slice(0, 5).join(' ').slice(0, 100);
  const slugQuery = words.slice(0, 4).join('_');
  const hasArabic = /[\u0600-\u06FF]/.test(cleanQuery) || language === 'ar';

  const wpArRestUrl = `https://ar.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(slugQuery)}`;
  const wpEnRestUrl = `https://en.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(slugQuery)}`;
  const wpArUrl = `https://ar.wikipedia.org/w/api.php?action=query&generator=search&gsrsearch=${encodeURIComponent(cleanQuery)}&gsrlimit=8&prop=pageimages&piprop=thumbnail|original&pithumbsize=900&format=json&origin=*`;
  const wpEnUrl = `https://en.wikipedia.org/w/api.php?action=query&generator=search&gsrsearch=${encodeURIComponent(cleanQuery)}&gsrlimit=8&prop=pageimages&piprop=thumbnail|original&pithumbsize=900&format=json&origin=*`;
  const wmUrl = `https://commons.wikimedia.org/w/api.php?action=query&generator=search&gsrnamespace=6&gsrsearch=${encodeURIComponent(cleanQuery)}&gsrlimit=12&prop=imageinfo&iiprop=url|size|mime|extmetadata&iiurlwidth=900&format=json&origin=*`;
  const nasaUrl = `https://images-api.nasa.gov/search?q=${encodeURIComponent(cleanQuery)}&media_type=image&page_size=6`;
  const arcTerm = words
    .slice(0, 3)
    .map((w) => `"${w.replace(/"/g, '')}"`)
    .join(' AND ');
  const arcUrl = `https://archive.org/advancedsearch.php?q=mediatype:image+AND+(${encodeURIComponent(arcTerm)})&fl[]=identifier,title&rows=6&output=json`;
  const aicUrl = `https://api.artic.edu/api/v1/artworks/search?q=${encodeURIComponent(cleanQuery)}&fields=id,title,image_id,artist_title&limit=5`;

  const settled = await Promise.allSettled([
    hasArabic ? fetchJsonWithTimeout(wpArRestUrl, 5_000) : Promise.resolve(null),
    !hasArabic ? fetchJsonWithTimeout(wpEnRestUrl, 5_000) : Promise.resolve(null),
    hasArabic ? fetchJsonWithTimeout(wpArUrl, 6_000) : Promise.resolve(null),
    fetchJsonWithTimeout(wpEnUrl, 6_000),
    fetchJsonWithTimeout(wmUrl, 6_000),
    fetchJsonWithTimeout(nasaUrl, 6_000),
    fetchJsonWithTimeout(arcUrl, 6_000),
    fetchJsonWithTimeout(aicUrl, 6_000),
  ]);

  const combined: WebImageResult[] = [];
  const parseRestSummary = (val: unknown, lang: 'ar' | 'en') => {
    const obj = val as {
      title?: string;
      thumbnail?: { source?: string; width?: number; height?: number };
      originalimage?: { source?: string; width?: number; height?: number };
    };
    const thumb = obj?.thumbnail?.source;
    const orig = obj?.originalimage?.source;
    if (!isSafeDisplayHttpUrl(thumb) || /\.svg(?:\?|$)/i.test(thumb)) return;
    const full = orig && isSafeDisplayHttpUrl(orig) && !/\.svg(?:\?|$)/i.test(orig) ? orig : thumb;
    combined.push({
      id: `wp_rest_${lang}_${obj.title || 'summary'}`,
      title: String(obj.title || cleanQuery).slice(0, 80),
      thumbUrl: thumb,
      fullUrl: full,
      width: Number(obj.originalimage?.width || obj.thumbnail?.width) || 0,
      height: Number(obj.originalimage?.height || obj.thumbnail?.height) || 0,
      source: 'Wikipedia',
      attribution: `Wikipedia (${lang.toUpperCase()})`,
    });
  };

  if (settled[0].status === 'fulfilled' && settled[0].value) parseRestSummary(settled[0].value, 'ar');
  if (settled[1].status === 'fulfilled' && settled[1].value) parseRestSummary(settled[1].value, 'en');
  if (settled[2].status === 'fulfilled' && settled[2].value) {
    combined.push(...parseWikipediaPageImages(settled[2].value, 'ar'));
  }
  if (settled[3].status === 'fulfilled' && settled[3].value) {
    combined.push(...parseWikipediaPageImages(settled[3].value, 'en'));
  }
  if (settled[4].status === 'fulfilled' && settled[4].value) {
    combined.push(...parseWikimediaSearchResults(settled[4].value));
  }
  if (settled[5].status === 'fulfilled' && settled[5].value) {
    combined.push(...parseNasaImageResults(settled[5].value));
  }
  if (settled[6].status === 'fulfilled' && settled[6].value) {
    combined.push(...parseArchiveImageResults(settled[6].value));
  }
  if (settled[7].status === 'fulfilled' && settled[7].value) {
    combined.push(...parseArtInstituteResults(settled[7].value));
  }

  const seenUrls = new Set<string>();
  const deduped: WebImageResult[] = [];
  for (const item of combined) {
    if (seenUrls.has(item.fullUrl)) continue;
    seenUrls.add(item.fullUrl);
    deduped.push(item);
    if (deduped.length >= limit) break;
  }
  return deduped;
}

// POST /api/courses/search-web-images — Search free photos across Wikipedia, Wikimedia Commons, NASA, Archive.org & Art Institute
router.post('/search-web-images', async (req: Request, res: Response) => {
  const query = typeof req.body?.query === 'string' ? req.body.query.trim() : '';
  const language = typeof req.body?.language === 'string' ? req.body.language.trim() : 'auto';
  const limit = Math.min(24, Math.max(1, Number(req.body?.limit) || 12));

  if (!query) {
    res.status(400).json({ error: 'Search query is required.' });
    return;
  }

  try {
    let results = await searchAllWebImages(query, language, limit);

    // If an Arabic or complex query yielded < 3 results, translate keyword via free fast LLM and search English libraries too
    if (results.length < 3) {
      const ai = getAiClient();
      if (ai) {
        try {
          const trans = await createInteractionWithFallback(
            ai,
            {
              model: LITE_MODEL,
              input: `Convert this visual query into 2-3 simple English nouns for photo search. Output ONLY 2-3 words.\nQuery: ${query}`,
              generation_config: { temperature: 0.2 },
            },
            { totalBudgetMs: 6_500, modelChain: [LITE_MODEL, FAST_MODEL, POLLINATIONS_MODEL] }
          );
          const enKw = (trans.output_text || '').replace(/["`*]/g, '').trim();
          if (enKw) {
            const extra = await searchAllWebImages(enKw, 'en', limit);
            const seen = new Set(results.map((r) => r.fullUrl));
            for (const item of extra) {
              if (!seen.has(item.fullUrl)) {
                results.push(item);
                seen.add(item.fullUrl);
              }
            }
            results = results.slice(0, limit);
          }
        } catch {
          // keep primary results
        }
      }
    }

    res.json({ query, results });
  } catch (err) {
    res.status(500).json({
      error: err instanceof Error ? err.message : 'Internet image search failed.',
    });
  }
});

// POST /api/courses/fetch-image-url — SSRF-safe server download returning CORS-clean dataUrl for Canvas/SVG video & slides
router.post('/fetch-image-url', async (req: Request, res: Response) => {
  const url = typeof req.body?.url === 'string' ? req.body.url.trim() : '';
  if (!url) {
    res.status(400).json({ error: 'Image URL is required.' });
    return;
  }
  try {
    const fetched = await fetchSafeImageAsDataUrl(url, 18_000);
    res.json({ ...fetched, sourceUrl: url });
  } catch (err) {
    res.status(400).json({
      error: err instanceof Error ? err.message : 'Failed to fetch remote image URL.',
    });
  }
});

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

function roundDim16(val: number, min = 512, max = 1024): number {
  const clamped = Math.max(min, Math.min(max, Math.round(val)));
  return Math.max(min, Math.round(clamped / 16) * 16);
}

/**
 * Extracts the first image URL from Gradio SSE completion payloads, including
 * direct FileData objects ({ url }) and GalleryImage items ({ image: { url } })
 * such as DeepSeek Janus-Pro 7B.
 */
export function extractGradioImageUrlFromSse(sseText: string): string | null {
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
        // ignore malformed chunk
      }
    }
  }
  return null;
}

/**
 * Extracts a raw base64 image string from NVIDIA NIM /v1/genai/* JSON responses
 * (supports Stability artifacts[0].base64, FLUX image, and OpenAI-style data[0].b64_json).
 */
export function parseNvidiaImageBase64(payload: unknown): string | null {
  if (!payload || typeof payload !== 'object') return null;
  const obj = payload as Record<string, unknown>;
  if (Array.isArray(obj.artifacts) && obj.artifacts.length > 0) {
    const first = obj.artifacts[0] as Record<string, unknown> | undefined;
    if (first && typeof first.base64 === 'string' && first.base64.length > 100) {
      return first.base64;
    }
  }
  if (typeof obj.image === 'string' && obj.image.length > 100) {
    return obj.image;
  }
  if (Array.isArray(obj.data) && obj.data.length > 0) {
    const first = obj.data[0] as Record<string, unknown> | undefined;
    if (first && typeof first.b64_json === 'string' && first.b64_json.length > 100) {
      return first.b64_json;
    }
  }
  return null;
}

async function runNvidiaNimImageGen(
  modelSlug: string,
  body: Record<string, unknown>,
  timeoutMs = 24_000
): Promise<{ dataUrl: string; mimeType: string; byteLength: number }> {
  const apiKey = String(process.env.NVIDIA_API_KEY || '').trim();
  if (!apiKey) {
    throw new Error('NVIDIA_API_KEY is not configured');
  }
  const resp = await fetch(`https://ai.api.nvidia.com/v1/genai/${modelSlug}`, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${apiKey}`,
      Accept: 'application/json',
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(body),
    signal: AbortSignal.timeout(timeoutMs),
  });
  if (!resp.ok) {
    const errText = await resp.text().catch(() => '');
    throw new Error(`NVIDIA NIM HTTP ${resp.status}: ${errText.slice(0, 120)}`);
  }
  const json = (await resp.json()) as unknown;
  const b64 = parseNvidiaImageBase64(json);
  if (!b64) {
    throw new Error('NVIDIA NIM returned no image payload.');
  }
  const cleaned = b64.replace(/^data:image\/[a-z0-9+.-]+;base64,/i, '').trim();
  const buf = Buffer.from(cleaned, 'base64');
  if (buf.byteLength < 256 || buf.byteLength > 8 * 1024 * 1024) {
    throw new Error('NVIDIA NIM image size out of bounds.');
  }
  const mimeType = detectImageMimeFromBuffer(buf) || 'image/jpeg';
  return {
    dataUrl: `data:${mimeType};base64,${buf.toString('base64')}`,
    mimeType,
    byteLength: buf.byteLength,
  };
}

async function runGradioImageSpace(
  baseUrl: string,
  endpoint: string,
  dataPayload: unknown[],
  timeoutMs = 28_000
): Promise<{ dataUrl: string; mimeType: string; byteLength: number }> {
  const callResp = await fetch(`${baseUrl}/gradio_api/call${endpoint}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ data: dataPayload }),
    signal: AbortSignal.timeout(9_000),
  });
  if (!callResp.ok) {
    throw new Error(`Gradio call failed (${callResp.status})`);
  }
  const callJson = (await callResp.json()) as { event_id?: string };
  if (!callJson?.event_id) {
    throw new Error('Gradio space did not return event_id.');
  }
  const sseResp = await fetch(`${baseUrl}/gradio_api/call${endpoint}/${encodeURIComponent(callJson.event_id)}`, {
    signal: AbortSignal.timeout(timeoutMs),
  });
  if (!sseResp.ok) {
    throw new Error(`Gradio stream failed (${sseResp.status})`);
  }
  const sseText = await sseResp.text();
  if (sseText.includes('event: error')) {
    throw new Error('Gradio worker quota or inference error.');
  }
  const imageUrl = extractGradioImageUrlFromSse(sseText);
  if (!imageUrl) {
    throw new Error('Gradio space completed without image output.');
  }
  return await fetchSafeImageAsDataUrl(imageUrl, 12_000);
}

async function uploadDataUrlToGradio(baseUrl: string, dataUrl: string): Promise<string> {
  const m = dataUrl.match(/^data:(image\/(?:png|jpeg|jpg|webp|gif));base64,([A-Za-z0-9+/=]+)$/i);
  if (!m) {
    throw new Error('Invalid reference image format.');
  }
  const mime = m[1].toLowerCase() === 'image/jpg' ? 'image/jpeg' : m[1].toLowerCase();
  const ext = mime.split('/')[1] || 'png';
  const bytes = Buffer.from(m[2], 'base64');
  if (bytes.byteLength < 256 || bytes.byteLength > 3 * 1024 * 1024) {
    throw new Error('Reference image size out of bounds.');
  }
  const form = new FormData();
  form.append('files', new Blob([bytes], { type: mime }), `reference.${ext}`);
  const upResp = await fetch(`${baseUrl}/gradio_api/upload`, {
    method: 'POST',
    body: form,
    signal: AbortSignal.timeout(10_000),
  });
  if (!upResp.ok) {
    throw new Error(`Reference upload failed (${upResp.status})`);
  }
  const paths = (await upResp.json()) as unknown;
  if (!Array.isArray(paths) || typeof paths[0] !== 'string') {
    throw new Error('Reference upload returned no path.');
  }
  return paths[0];
}

/**
 * Compacts structured graphic-story prompts for free diffusion engines (FLUX/Turbo/SANA)
 * using scene-first ordering so the exact story action, setting, and character outfits
 * receive top token priority and NEVER get truncated behind style boilerplate or hex codes.
 */
export function compactDiffusionPrompt(raw: string, maxLen = 440): string {
  const input = String(raw || '').replace(/\s+/g, ' ').trim();
  if (!input) return '';

  const styleMatch = input.match(/SINGLE (?:UNIFIED|LOCKED) ART STYLE(?:\s*\(([^)]+)\))?:\s*([^.]*)/i);
  const sceneMatch = input.match(
    /SCENE & COMPOSITION\s*\(([^)]+)\):\s*(.*?)(?=\.\s*(?:CHARACTERS IN THIS SCENE|Locked palette:|Color palette:|Zero text|No text)|$)/i
  );
  const charMatch = input.match(
    /CHARACTERS IN THIS SCENE(?:\s*\([^)]+\))?:\s*(.*?)(?=\.\s*(?:Locked palette:|Color palette:|Zero text|No text)|$)/i
  );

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

// POST /api/courses/generate-topic-image — Zero-fail topic AI visual synthesis with unified style & character lock:
// Supports selectable free raster AI generators: FLUX.1 Kontext (reference lock), FLUX.1 Schnell, FLUX.1 Merged, SDXL Flash, Pollinations Flux
router.post('/generate-topic-image', async (req: Request, res: Response) => {
  const topic = typeof req.body?.topic === 'string' ? req.body.topic.trim() : '';
  const subtitle = typeof req.body?.subtitle === 'string' ? req.body.subtitle.trim() : '';
  const styleNote = typeof req.body?.styleNote === 'string' ? req.body.styleNote.trim() : '';
  const negativeCue = typeof req.body?.negativeCue === 'string' ? req.body.negativeCue.trim().slice(0, 260) : '';
  const aspectRatio = typeof req.body?.aspectRatio === 'string' ? req.body.aspectRatio.trim() : '16:9';
  const quality = req.body?.quality === 'high' ? 'high' : 'balanced';
  const strictPrompt = Boolean(req.body?.strictPrompt);
  const rawEngine = typeof req.body?.imageEngine === 'string' ? req.body.imageEngine.trim() : 'auto';
  const imageEngine: FreeImageEngineId = (
    [
      'auto',
      'deepseek_janus_pro',
      'nvidia_flux_schnell',
      'nvidia_flux_dev',
      'nvidia_sd35_large',
      'qwen_image',
      'kwai_kolors',
      'hf_flux_dev',
      'hf_flux_kontext',
      'hf_z_image_turbo',
      'hf_flux_schnell',
      'hf_flux_merged',
      'hf_sdxl_flash',
      'hf_sd35_large_turbo',
      'hf_sana_sprint',
      'hf_lumina_2',
      'hf_omnigen',
      'hf_sdxl_lightning',
      'pollinations_flux',
      'pollinations_turbo',
      'pollinations_sana',
      'vector_unified',
    ] as const
  ).includes(rawEngine as FreeImageEngineId)
    ? (rawEngine as FreeImageEngineId)
    : 'auto';
  const requireRaster = req.body?.requireRaster !== false && imageEngine !== 'vector_unified';
  const referenceImageDataUrl =
    typeof req.body?.referenceImageDataUrl === 'string' &&
    req.body.referenceImageDataUrl.startsWith('data:image/')
      ? req.body.referenceImageDataUrl
      : '';
  const rawSeed = Number(req.body?.seed);
  const lockedSeed =
    Number.isFinite(rawSeed) && rawSeed > 0 ? Math.floor(rawSeed) % 999_999 || 1 : null;
  const paletteList = Array.isArray(req.body?.palette)
    ? req.body.palette
        .filter((c: unknown): c is string => typeof c === 'string' && /^#[0-9a-fA-F]{3,8}$/.test(c.trim()))
        .slice(0, 6)
    : [];
  const characterSheet =
    typeof req.body?.characterSheet === 'string' ? req.body.characterSheet.trim().slice(0, 420) : '';
  const rawCtx = (req.body?.storyContext && typeof req.body.storyContext === 'object'
    ? (req.body.storyContext as Record<string, unknown>)
    : null);
  const storyContext = rawCtx
    ? {
        storyTitle: String(rawCtx.storyTitle || '').trim().slice(0, 140),
        storyLogline: String(rawCtx.storyLogline || '').trim().slice(0, 280),
        genre: String(rawCtx.genre || '').trim().slice(0, 48),
        panelTitle: String(rawCtx.panelTitle || '').trim().slice(0, 100),
        panelCaption: String(rawCtx.panelCaption || '').trim().slice(0, 280),
        panelDialogue: String(rawCtx.panelDialogue || '').trim().slice(0, 260),
        cameraAngle: String(rawCtx.cameraAngle || '').trim().slice(0, 48),
        mood: String(rawCtx.mood || '').trim().slice(0, 32),
      }
    : null;

  if (!topic && !subtitle) {
    res.status(400).json({ error: 'A topic or prompt is required to generate an image.' });
    return;
  }

  const rawTopic = [topic, subtitle].filter(Boolean).join(' — ').slice(0, 520);
  let enrichedSubject = topic || rawTopic;
  let searchKeywords = topic || subtitle;
  const { width, height } = resolveImageDimsForAspect(aspectRatio);
  const ai = getAiClient();

  // Extract pure scene text when topic is already structured from Graphic Story Studio
  const structuredSceneMatch = enrichedSubject.match(
    /SCENE & COMPOSITION\s*\(([^)]+)\):\s*(.*?)(?=\.\s*(?:CHARACTERS IN THIS SCENE|Locked palette:|Color palette:|Zero text|No text)|$)/i
  );
  const sceneOnlyText = structuredSceneMatch ? structuredSceneMatch[2].trim() : enrichedSubject;
  const sceneHasNonLatin = /[\u0600-\u06FF\u0750-\u077F\u08A0-\u08FF\u0400-\u04FF\u4E00-\u9FFF]/.test(sceneOnlyText);
  const sceneTooShortForStory = Boolean(
    strictPrompt &&
      storyContext &&
      (sceneOnlyText.length < 34 ||
        (storyContext.storyTitle && sceneOnlyText.toLowerCase() === storyContext.storyTitle.toLowerCase()))
  );

  // Critical story-fidelity fix: translate/ground Arabic or short strictPrompt panel scenes into vivid literal English
  // WITHOUT altering or overriding the user's ONE locked art style!
  if (ai && strictPrompt && (sceneHasNonLatin || sceneTooShortForStory) && (storyContext || sceneHasNonLatin)) {
    try {
      const ctxLines = [
        storyContext?.storyTitle ? `Story title: ${storyContext.storyTitle}` : '',
        storyContext?.storyLogline ? `Story world/premise: ${storyContext.storyLogline}` : '',
        storyContext?.genre ? `Genre: ${storyContext.genre}` : '',
        storyContext?.panelTitle ? `Panel beat: ${storyContext.panelTitle}` : '',
        storyContext?.panelCaption ? `Panel caption: ${storyContext.panelCaption}` : '',
        storyContext?.panelDialogue ? `Panel dialogue: ${storyContext.panelDialogue}` : '',
        characterSheet ? `Active characters (describe their visual actions, keep outfits consistent): ${characterSheet}` : '',
        `Current scene hint: ${sceneOnlyText}`,
      ]
        .filter(Boolean)
        .join('\n');
      const groundRes = await createInteractionWithFallback(
        ai,
        {
          model: LITE_MODEL,
          input: `Translate and expand this graphic-story panel into ONE literal, concrete visual scene description in English (28-44 words) so an image generator draws the EXACT story moment.\nRules:\n- Show the exact action, era/location, specific props, character expressions, lighting, and camera angle from the caption, dialogue, and story world.\n- Do NOT mention ANY art style/medium words (no comic, anime, watercolor, 3D, photorealistic, ink, sketch, manga, painting).\n- Do NOT include text, letters, captions, or speech bubbles.\n- Output ONLY the plain English scene sentence.\n\n${ctxLines}`,
          generation_config: { temperature: 0.3 },
        },
        { totalBudgetMs: 7_500, modelChain: [LITE_MODEL, FAST_MODEL, POLLINATIONS_MODEL] }
      );
      const grounded = (groundRes.output_text || '')
        .replace(/^(?:scene(?:\s+description)?|visual\s+prompt):\s*/i, '')
        .replace(/["`*]/g, '')
        .replace(/\s+/g, ' ')
        .trim();
      if (grounded.length >= 16) {
        if (structuredSceneMatch) {
          enrichedSubject = enrichedSubject.replace(structuredSceneMatch[2], grounded);
        } else {
          enrichedSubject = grounded.slice(0, 360);
        }
      }
    } catch {
      // keep original enrichedSubject
    }
  }

  // Only rewrite generic topics when strictPrompt is NOT requested (story panels keep exact character + style bible)
  if (ai && !strictPrompt) {
    try {
      const promptRes = await createInteractionWithFallback(
        ai,
        {
          model: LITE_MODEL,
          input: `Convert this educational topic into ONE vivid, concrete visual scene description in English (18-30 words) suitable for a photograph or editorial illustration with NO overlaid text. Also output on a second line: KEYWORDS: <2-3 English search nouns>.\nTopic: ${rawTopic}\nStyle cue: ${styleNote || 'editorial documentary'}`,
          generation_config: { temperature: 0.45 },
        },
        { totalBudgetMs: 7_000, modelChain: [LITE_MODEL, FAST_MODEL, POLLINATIONS_MODEL] }
      );
      const rawOut = (promptRes.output_text || '').trim();
      const kwMatch = rawOut.match(/KEYWORDS:\s*(.+)$/im);
      if (kwMatch?.[1]) {
        searchKeywords = kwMatch[1].replace(/["`*]/g, '').trim().slice(0, 60);
      }
      const descLine = rawOut
        .replace(/KEYWORDS:.*$/im, '')
        .replace(/^scene description:\s*/i, '')
        .replace(/["`*]/g, '')
        .trim();
      if (descLine.length >= 12) {
        enrichedSubject = descLine.slice(0, 260);
      }
    } catch {
      // keep rawTopic
    }
  }

  // Front-load SINGLE LOCKED ART STYLE cleanly without duplicating scene/character headers
  const alreadyStructured = /^SINGLE UNIFIED ART STYLE/i.test(enrichedSubject);
  const promptUsed = strictPrompt
    ? (alreadyStructured
        ? enrichedSubject
        : [
            styleNote ? `SINGLE LOCKED ART STYLE: ${styleNote}` : '',
            storyContext?.cameraAngle || storyContext?.mood
              ? `SCENE & COMPOSITION (${storyContext?.cameraAngle || 'dynamic shot'}, mood ${storyContext?.mood || 'dramatic'}): ${enrichedSubject}`
              : enrichedSubject,
            characterSheet ? `CHARACTERS IN THIS SCENE: ${characterSheet}` : '',
            paletteList.length > 0 ? `Color palette: ${paletteList.join(', ')}` : '',
            'No text, no speech bubbles, no watermarks.',
          ]
            .filter(Boolean)
            .join('. ')
      ).slice(0, 780)
    : buildVisualImagePrompt(enrichedSubject, styleNote, aspectRatio);

  const seed = lockedSeed ?? Math.floor(Math.random() * 999_999) + 1;
  const reqW = quality === 'high' ? Math.max(width, 1024) : width;
  const reqH =
    quality === 'high'
      ? Math.max(64, Math.round((reqW * height) / Math.max(1, width)))
      : height;
  const hfW = roundDim16(Math.min(1024, reqW), 512, 1024);
  const hfH = roundDim16(Math.min(1024, Math.round((hfW * height) / Math.max(1, width))), 512, 1024);

  if (imageEngine !== 'vector_unified') {
    const engineOrder: Array<Exclude<FreeImageEngineId, 'auto' | 'vector_unified'>> = [];
    const pushUnique = (id: Exclude<FreeImageEngineId, 'auto' | 'vector_unified'>) => {
      if (!engineOrder.includes(id)) engineOrder.push(id);
    };

    const hasNvidiaKey = Boolean(String(process.env.NVIDIA_API_KEY || '').trim());

    if (imageEngine === 'deepseek_janus_pro') {
      pushUnique('deepseek_janus_pro');
      pushUnique('qwen_image');
      pushUnique('hf_flux_schnell');
      pushUnique('pollinations_flux');
    } else if (imageEngine === 'nvidia_flux_schnell') {
      if (hasNvidiaKey) pushUnique('nvidia_flux_schnell');
      pushUnique('hf_flux_schnell');
      pushUnique('pollinations_flux');
      pushUnique('deepseek_janus_pro');
    } else if (imageEngine === 'nvidia_flux_dev') {
      if (hasNvidiaKey) pushUnique('nvidia_flux_dev');
      pushUnique('hf_flux_dev');
      pushUnique('qwen_image');
      pushUnique('pollinations_flux');
    } else if (imageEngine === 'nvidia_sd35_large') {
      if (hasNvidiaKey) pushUnique('nvidia_sd35_large');
      pushUnique('qwen_image');
      pushUnique('hf_flux_dev');
      pushUnique('kwai_kolors');
      pushUnique('pollinations_flux');
    } else if (imageEngine === 'qwen_image') {
      pushUnique('qwen_image');
      pushUnique('hf_flux_dev');
      pushUnique('deepseek_janus_pro');
      pushUnique('pollinations_flux');
    } else if (imageEngine === 'kwai_kolors') {
      pushUnique('kwai_kolors');
      pushUnique('qwen_image');
      pushUnique('hf_flux_schnell');
      pushUnique('pollinations_flux');
    } else if (imageEngine === 'hf_flux_dev') {
      pushUnique('hf_flux_dev');
      if (hasNvidiaKey) pushUnique('nvidia_flux_dev');
      pushUnique('hf_flux_schnell');
      pushUnique('pollinations_flux');
    } else if (imageEngine === 'hf_flux_kontext') {
      if (referenceImageDataUrl) pushUnique('hf_flux_kontext');
      if (hasNvidiaKey) pushUnique('nvidia_flux_dev');
      pushUnique('pollinations_flux');
      pushUnique('qwen_image');
      pushUnique('pollinations_sana');
      pushUnique('hf_z_image_turbo');
      pushUnique('hf_flux_schnell');
      pushUnique('hf_flux_merged');
      pushUnique('hf_sdxl_flash');
    } else if (imageEngine === 'hf_z_image_turbo') {
      pushUnique('hf_z_image_turbo');
      pushUnique('pollinations_turbo');
      pushUnique('pollinations_flux');
      pushUnique('hf_flux_schnell');
    } else if (imageEngine === 'pollinations_turbo') {
      pushUnique('pollinations_turbo');
      pushUnique('pollinations_flux');
      pushUnique('hf_z_image_turbo');
      pushUnique('hf_flux_schnell');
    } else if (imageEngine === 'pollinations_sana') {
      pushUnique('pollinations_sana');
      pushUnique('pollinations_flux');
      pushUnique('hf_flux_schnell');
    } else if (imageEngine === 'hf_flux_schnell') {
      if (hasNvidiaKey) pushUnique('nvidia_flux_schnell');
      pushUnique('hf_flux_schnell');
      pushUnique('pollinations_flux');
      pushUnique('hf_z_image_turbo');
      pushUnique('hf_flux_merged');
      pushUnique('hf_sdxl_flash');
    } else if (imageEngine === 'hf_flux_merged') {
      pushUnique('hf_flux_merged');
      pushUnique('pollinations_flux');
      pushUnique('hf_flux_schnell');
      pushUnique('hf_sdxl_flash');
    } else if (imageEngine === 'hf_sdxl_flash') {
      pushUnique('hf_sdxl_flash');
      pushUnique('hf_sdxl_lightning');
      pushUnique('pollinations_flux');
      pushUnique('hf_flux_schnell');
      pushUnique('hf_flux_merged');
    } else if (imageEngine === 'hf_sd35_large_turbo') {
      pushUnique('hf_sd35_large_turbo');
      if (hasNvidiaKey) pushUnique('nvidia_sd35_large');
      pushUnique('hf_sana_sprint');
      pushUnique('hf_flux_schnell');
      pushUnique('pollinations_flux');
    } else if (imageEngine === 'hf_sana_sprint') {
      pushUnique('hf_sana_sprint');
      pushUnique('hf_sd35_large_turbo');
      pushUnique('pollinations_sana');
      pushUnique('hf_flux_schnell');
    } else if (imageEngine === 'hf_lumina_2') {
      pushUnique('hf_lumina_2');
      pushUnique('hf_sd35_large_turbo');
      pushUnique('qwen_image');
      pushUnique('hf_flux_dev');
    } else if (imageEngine === 'hf_omnigen') {
      pushUnique('hf_omnigen');
      pushUnique('hf_flux_dev');
      pushUnique('qwen_image');
      pushUnique('pollinations_flux');
    } else if (imageEngine === 'hf_sdxl_lightning') {
      pushUnique('hf_sdxl_lightning');
      pushUnique('hf_sdxl_flash');
      pushUnique('pollinations_turbo');
      pushUnique('hf_flux_schnell');
    } else if (imageEngine === 'pollinations_flux') {
      pushUnique('pollinations_flux');
      pushUnique('pollinations_turbo');
      pushUnique('pollinations_sana');
      pushUnique('deepseek_janus_pro');
      pushUnique('hf_flux_schnell');
    } else {
      // Smart Auto: NVIDIA NIM (when key set) + SD 3.5 Turbo + SanaSprint + Pollinations + DeepSeek Janus-Pro + Qwen-Image + FLUX + Lumina + Kolors + SDXL-Lightning
      if (referenceImageDataUrl) pushUnique('hf_flux_kontext');
      if (hasNvidiaKey) {
        pushUnique('nvidia_flux_schnell');
        pushUnique('nvidia_sd35_large');
      }
      pushUnique('hf_sd35_large_turbo');
      pushUnique('hf_sana_sprint');
      pushUnique('pollinations_flux');
      pushUnique('deepseek_janus_pro');
      pushUnique('qwen_image');
      pushUnique('hf_flux_schnell');
      pushUnique('hf_lumina_2');
      pushUnique('hf_sdxl_lightning');
      pushUnique('hf_flux_dev');
      pushUnique('kwai_kolors');
      pushUnique('hf_omnigen');
      pushUnique('pollinations_turbo');
      pushUnique('pollinations_sana');
      pushUnique('hf_z_image_turbo');
      pushUnique('hf_flux_merged');
      pushUnique('hf_sdxl_flash');
    }

    for (const candidate of engineOrder) {
      try {
        if (candidate === 'nvidia_flux_schnell') {
          const img = await runNvidiaNimImageGen(
            'black-forest-labs/flux.1-schnell',
            {
              prompt: promptUsed,
              width: hfW,
              height: hfH,
              seed,
              steps: 4,
            },
            20_000
          );
          res.json({ ...img, promptUsed, seedUsed: seed, provider: 'nvidia:flux.1-schnell' });
          return;
        }

        if (candidate === 'nvidia_flux_dev') {
          const img = await runNvidiaNimImageGen(
            'black-forest-labs/flux.1-dev',
            {
              prompt: promptUsed,
              width: hfW,
              height: hfH,
              seed,
              steps: quality === 'high' ? 28 : 20,
              cfg_scale: 3.5,
            },
            28_000
          );
          res.json({ ...img, promptUsed, seedUsed: seed, provider: 'nvidia:flux.1-dev' });
          return;
        }

        if (candidate === 'nvidia_sd35_large') {
          const sdAspect = ['1:1', '16:9', '9:16', '4:3'].includes(aspectRatio) ? aspectRatio : '16:9';
          const img = await runNvidiaNimImageGen(
            'stabilityai/stable-diffusion-3.5-large',
            {
              prompt: promptUsed,
              aspect_ratio: sdAspect,
              negative_prompt:
                negativeCue ||
                'deformed, inconsistent style, bad anatomy, extra limbs, text, speech bubbles, watermark, blurry',
              cfg_scale: 5.0,
              steps: quality === 'high' ? 32 : 24,
              seed,
              output_format: 'jpeg',
            },
            30_000
          );
          res.json({ ...img, promptUsed, seedUsed: seed, provider: 'nvidia:sd-3.5-large' });
          return;
        }

        if (candidate === 'deepseek_janus_pro') {
          const janusPrompt = compactDiffusionPrompt(promptUsed, 440);
          const img = await runGradioImageSpace(
            'https://deepseek-ai-janus-pro-7b.hf.space',
            '/generate_image',
            [janusPrompt, seed, 5.0, 1.0],
            24_000
          );
          res.json({ ...img, promptUsed: janusPrompt, seedUsed: seed, provider: 'deepseek-janus-pro-7b' });
          return;
        }

        if (candidate === 'qwen_image') {
          const qRatio = ['1:1', '16:9', '9:16', '4:3'].includes(aspectRatio) ? aspectRatio : '16:9';
          const img = await runGradioImageSpace(
            'https://qwen-qwen-image.hf.space',
            '/infer',
            [promptUsed, seed, false, qRatio, 4.0, quality === 'high' ? 28 : 20, false],
            26_000
          );
          res.json({ ...img, promptUsed, seedUsed: seed, provider: 'qwen-image' });
          return;
        }

        if (candidate === 'kwai_kolors') {
          const neg =
            negativeCue ||
            'deformed, inconsistent style, bad anatomy, extra limbs, text, speech bubbles, watermark, blurry';
          const img = await runGradioImageSpace(
            'https://kwai-kolors-kolors.hf.space',
            '/infer',
            [promptUsed, null, 0.5, neg, seed, false, hfW, hfH, 5.0, quality === 'high' ? 24 : 18],
            26_000
          );
          res.json({ ...img, promptUsed, seedUsed: seed, provider: 'kwai-kolors' });
          return;
        }

        if (candidate === 'hf_flux_dev') {
          const img = await runGradioImageSpace(
            'https://black-forest-labs-flux-1-dev.hf.space',
            '/infer',
            [promptUsed, seed, false, hfW, hfH, 3.5, quality === 'high' ? 24 : 18],
            26_000
          );
          res.json({ ...img, promptUsed, seedUsed: seed, provider: 'hf-flux-dev' });
          return;
        }

        if (candidate === 'hf_flux_kontext' && referenceImageDataUrl) {
          const uploadedPath = await uploadDataUrlToGradio(
            'https://black-forest-labs-flux-1-kontext-dev.hf.space',
            referenceImageDataUrl
          );
          const kontextPrompt = [
            'Preserve ONLY the exact art style, linework, and color grading from the reference image (and keep the same face/clothes only for matching named character), while freely drawing the new scene, camera angle, background, and distinct characters described here',
            promptUsed,
          ]
            .join('. ')
            .slice(0, 740);
          const img = await runGradioImageSpace(
            'https://black-forest-labs-flux-1-kontext-dev.hf.space',
            '/infer',
            [
              { path: uploadedPath, meta: { _type: 'gradio.FileData' } },
              kontextPrompt,
              seed,
              false,
              2.5,
              quality === 'high' ? 14 : 10,
            ],
            20_000
          );
          res.json({ ...img, promptUsed: kontextPrompt, seedUsed: seed, provider: 'hf-flux-kontext' });
          return;
        }

        if (candidate === 'hf_z_image_turbo') {
          const zRes = aspectRatio === '9:16' ? '720x1280 ( 9:16 )' : aspectRatio === '1:1' ? '1024x1024 ( 1:1 )' : '1280x720 ( 16:9 )';
          const img = await runGradioImageSpace(
            'https://tongyi-mai-z-image-turbo.hf.space',
            '/generate',
            [promptUsed, zRes, seed, 8, 3, false, []],
            14_000
          );
          res.json({ ...img, promptUsed, seedUsed: seed, provider: 'hf-z-image-turbo' });
          return;
        }

        if (candidate === 'hf_flux_schnell') {
          let img: { dataUrl: string; mimeType: string; byteLength: number };
          try {
            img = await runGradioImageSpace(
              'https://black-forest-labs-flux-1-schnell.hf.space',
              '/infer',
              [promptUsed, seed, false, hfW, hfH, 4],
              16_000
            );
          } catch {
            img = await runGradioImageSpace(
              'https://evalstate-flux1-schnell.hf.space',
              '/infer',
              [promptUsed, seed, false, hfW, hfH, 4],
              14_000
            );
          }
          res.json({ ...img, promptUsed, seedUsed: seed, provider: 'hf-flux-schnell' });
          return;
        }

        if (candidate === 'hf_flux_merged') {
          const img = await runGradioImageSpace(
            'https://multimodalart-flux-1-merged.hf.space',
            '/infer',
            [promptUsed, seed, false, hfW, hfH, 3.5, quality === 'high' ? 8 : 6],
            14_000
          );
          res.json({ ...img, promptUsed, seedUsed: seed, provider: 'hf-flux-merged' });
          return;
        }

        if (candidate === 'hf_sdxl_flash') {
          const neg =
            negativeCue ||
            'deformed, inconsistent style, bad anatomy, extra limbs, text, speech bubbles, watermark, blurry';
          const img = await runGradioImageSpace(
            'https://kingnish-sdxl-flash.hf.space',
            '/run',
            [promptUsed, neg, true, seed, hfW, hfH, 3.0, 8, false],
            14_000
          );
          res.json({ ...img, promptUsed, seedUsed: seed, provider: 'hf-sdxl-flash' });
          return;
        }

        if (candidate === 'hf_sd35_large_turbo') {
          const neg =
            negativeCue ||
            'deformed, inconsistent style, bad anatomy, extra limbs, text, speech bubbles, watermark, blurry';
          const img = await runGradioImageSpace(
            'https://stabilityai-stable-diffusion-3-5-large-turbo.hf.space',
            '/infer',
            [promptUsed, neg, seed, false, hfW, hfH, 0, quality === 'high' ? 6 : 4],
            20_000
          );
          res.json({ ...img, promptUsed, seedUsed: seed, provider: 'hf-sd35-large-turbo' });
          return;
        }

        if (candidate === 'hf_sana_sprint') {
          const img = await runGradioImageSpace(
            'https://efficient-large-model-sanasprint.hf.space',
            '/infer',
            [promptUsed, '1.0', quality === 'high' ? 4 : 2, 4.5, seed, false, hfW, hfH],
            18_000
          );
          res.json({ ...img, promptUsed, seedUsed: seed, provider: 'hf-sana-sprint' });
          return;
        }

        if (candidate === 'hf_lumina_2') {
          const neg =
            negativeCue ||
            'deformed, inconsistent style, bad anatomy, extra limbs, text, speech bubbles, watermark, blurry';
          const lumRes =
            aspectRatio === '9:16'
              ? '768x1344 (9:16)'
              : aspectRatio === '1:1'
                ? '1024x1024 (1:1)'
                : '1344x768 (16:9)';
          const img = await runGradioImageSpace(
            'https://multimodalart-lumina-image-2-0.hf.space',
            '/generate_image',
            [promptUsed, neg, lumRes, quality === 'high' ? 28 : 20, 4.0, seed, false],
            26_000
          );
          res.json({ ...img, promptUsed, seedUsed: seed, provider: 'hf-lumina-2' });
          return;
        }

        if (candidate === 'hf_omnigen') {
          const img = await runGradioImageSpace(
            'https://shitao-omnigen.hf.space',
            '/generate_image',
            [promptUsed, null, null, null, hfH, hfW, 2.5, 1.6, quality === 'high' ? 32 : 24, seed, false, true, 1024, false],
            28_000
          );
          res.json({ ...img, promptUsed, seedUsed: seed, provider: 'hf-omnigen' });
          return;
        }

        if (candidate === 'hf_sdxl_lightning') {
          const img = await runGradioImageSpace(
            'https://bytedance-sdxl-lightning.hf.space',
            '/generate_image',
            [promptUsed, '4-Step'],
            18_000
          );
          res.json({ ...img, promptUsed, seedUsed: seed, provider: 'hf-sdxl-lightning' });
          return;
        }

        if (
          candidate === 'pollinations_flux' ||
          candidate === 'pollinations_turbo' ||
          candidate === 'pollinations_sana'
        ) {
          if (Date.now() < pollinationsCooldownUntilMs) {
            continue;
          }
          const pollModel =
            candidate === 'pollinations_turbo'
              ? 'turbo'
              : candidate === 'pollinations_sana'
                ? 'sana'
                : 'flux';
          const pollW = Math.min(reqW, 896);
          const pollH = Math.max(256, Math.round((pollW * reqH) / Math.max(1, reqW)));
          const pollPrompt = compactDiffusionPrompt(promptUsed, 440);
          const pollinationsUrl = `https://image.pollinations.ai/prompt/${encodeURIComponent(pollPrompt)}?width=${pollW}&height=${pollH}&model=${pollModel}&nologo=true&enhance=false&seed=${seed}`;

          try {
            const img = await fetchSafeImageAsDataUrl(pollinationsUrl, 16_000);
            res.json({
              ...img,
              promptUsed,
              seedUsed: seed,
              provider: `pollinations-${pollModel}`,
            });
            return;
          } catch (err) {
            const msg = err instanceof Error ? err.message : '';
            const retryMatch = msg.match(/Retry after\s+(\d+)\s*s/i);
            if (retryMatch || msg.includes('402') || msg.includes('429') || msg.includes('503')) {
              const waitSec = retryMatch ? Math.min(60, Math.max(3, Number(retryMatch[1]) + 1)) : 45;
              pollinationsCooldownUntilMs = Date.now() + waitSec * 1000;
            }
          }
        }
      } catch {
        // try next free raster provider in order
      }
    }

    // Strict story panels NEVER silently swap into a different art style;
    // return exact cooldown seconds so the client keeps waiting or retries in the exact user-chosen style.
    if (strictPrompt && requireRaster) {
      const retryAfterSec = Math.max(
        5,
        Math.ceil(Math.max(0, pollinationsCooldownUntilMs - Date.now()) / 1000) || 45
      );
      res.status(429).json({
        error: `Free external raster image quota is temporarily limited (retry after ${retryAfterSec}s).`,
        code: 'RASTER_UNAVAILABLE_RETRY_CLIENT',
        retryAfterSec,
        promptUsed,
        seedUsed: seed,
      });
      return;
    }
  }

  // Vector Illustration mode (explicitly selected via vector_unified or non-strict slide fallback)
  if (ai) {
    try {
      const paletteRule =
        paletteList.length > 0
          ? `- STRICTLY lock colors to this exact palette (${paletteList.join(', ')}) plus tasteful light/dark tints/shades of those exact colors so EVERY panel in the story shares identical color grading.`
          : '- Maintain harmonious cohesive lighting and shading.';
      const svgInteraction = await createInteractionWithFallback(
        ai,
        {
          model: LITE_MODEL,
          input: `You are a lead graphic-novel art director illustrating one panel of a cohesive multi-panel story.
Create ONE rich, cinema-quality self-contained <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${width} ${height}"> illustration strictly matching this SINGLE art style:

SCENE: ${enrichedSubject}
LOCKED ART STYLE: ${styleNote || 'cinematic graphic novel comic art'}
${characterSheet ? `RECURRING CHARACTERS (draw identical silhouettes, hair, outfits, glasses/accessories, and colors): ${characterSheet}` : ''}
${negativeCue ? `STRICTLY AVOID: ${negativeCue}` : ''}

Art direction rules:
${paletteRule}
- Use layered depth planes: (1) atmospheric <linearGradient>/<radialGradient> sky/backdrop, (2) midground architecture/landscape/lighting shafts, (3) foreground characters & focal props with dramatic rim lighting and cast shadows, (4) subtle vignette or texture accents matching the locked style.
- Use 32–55 crisp SVG elements (<path>, <circle>, <ellipse>, <rect>, <polygon>, <line>, <g>) with consistent ink contour weight and expressive composition (rule of thirds, strong silhouette readability).
- ZERO text words, ZERO letters, ZERO speech bubbles inside the SVG, ZERO <script>, ZERO <foreignObject>, ZERO external image hrefs.
- Output ONLY valid <svg ...>...</svg> markup with nothing before or after.`,
          generation_config: { temperature: strictPrompt ? 0.25 : 0.5 },
        },
        {
          totalBudgetMs: 28_000,
          modelChain: [LITE_MODEL, LITE_31_MODEL, FLASH_38_MODEL, FLASH_35_MODEL, POLLINATIONS_MODEL],
        }
      );
      const svgDataUrl = sanitizeSvgToDataUrl(svgInteraction.output_text || '', width, height);
      if (svgDataUrl) {
        res.json({
          dataUrl: svgDataUrl,
          mimeType: 'image/svg+xml',
          promptUsed,
          seedUsed: lockedSeed ?? undefined,
          provider: `ai-illustration (${svgInteraction.modelUsed})`,
        });
        return;
      }
    } catch {
      // fall through
    }
  }

  // Layer 3: Real Web Photo Fallback (skip when strictPrompt is true so comic series stay stylistically unified!)
  if (!strictPrompt) {
    try {
      const candidates = await searchAllWebImages(searchKeywords || topic, 'auto', 6);
      for (const cand of candidates) {
        for (const candidateUrl of [cand.thumbUrl, cand.fullUrl]) {
          if (!candidateUrl) continue;
          try {
            const fallbackImg = await fetchSafeImageAsDataUrl(candidateUrl, 10_000);
            res.json({
              ...fallbackImg,
              promptUsed,
              provider: `web-fallback:${cand.source}`,
              attribution: cand.attribution,
            });
            return;
          } catch {
            // try next url
          }
        }
      }
    } catch {
      // fall through to deterministic artwork
    }
  }

  // Layer 4: Zero-fail deterministic topic-seeded vector artwork honoring locked palette
  const localSvg = buildDeterministicTopicSvgDataUrl(rawTopic, styleNote, aspectRatio, paletteList);
  res.json({
    dataUrl: localSvg,
    mimeType: 'image/svg+xml',
    promptUsed,
    seedUsed: lockedSeed ?? undefined,
    provider: 'studio-vector-synthesis',
  });
});

export default router;

