export type FreeMusicEngineId = 'studio_symphony' | 'musicgen_hf';

export type StoryMusicPresetId =
  | 'epic_orchestral'
  | 'warm_acoustic'
  | 'mystery_noir'
  | 'playful_adventure'
  | 'scifi_synth'
  | 'calm_lofi';

export const FREE_MUSIC_ENGINE_OPTIONS: Array<{
  id: FreeMusicEngineId;
  labelAr: string;
  labelEn: string;
}> = [
  {
    id: 'studio_symphony',
    labelAr: 'Studio Symphony Composer (مجاني فوري · WAV)',
    labelEn: 'Studio Symphony Composer (Instant Free WAV)',
  },
  {
    id: 'musicgen_hf',
    labelAr: 'Meta MusicGen AI + احتياطي Symphony',
    labelEn: 'Meta MusicGen AI + Symphony Fallback',
  },
];

export const STORY_MUSIC_PRESETS: Array<{
  id: StoryMusicPresetId;
  labelAr: string;
  labelEn: string;
  promptCue: string;
  bpm: number;
  scaleHz: number[];
  progression: number[][];
  waveType: OscillatorType;
}> = [
  {
    id: 'epic_orchestral',
    labelAr: 'أوركسترا ملحمية (دراما ومغامرة)',
    labelEn: 'Epic Orchestral',
    promptCue: 'cinematic orchestral soundtrack, warm strings, French horn swells, subtle timpani, heroic film score',
    bpm: 88,
    scaleHz: [220, 246.94, 261.63, 293.66, 329.63, 349.23, 392.0, 440],
    progression: [
      [110, 164.81, 220, 261.63, 329.63],
      [87.31, 130.81, 174.61, 220, 261.63],
      [130.81, 196.0, 261.63, 329.63, 392.0],
      [98.0, 146.83, 196.0, 246.94, 293.66],
    ],
    waveType: 'triangle',
  },
  {
    id: 'warm_acoustic',
    labelAr: 'بيانو وأوتار دافئة (قصص وتعليم)',
    labelEn: 'Warm Acoustic Piano',
    promptCue: 'gentle acoustic piano and soft cello, warm inspiring educational storytelling background music',
    bpm: 82,
    scaleHz: [261.63, 293.66, 329.63, 392.0, 440.0, 523.25],
    progression: [
      [130.81, 196.0, 261.63, 329.63],
      [110.0, 164.81, 220.0, 261.63],
      [87.31, 130.81, 174.61, 220.0],
      [98.0, 146.83, 196.0, 246.94],
    ],
    waveType: 'sine',
  },
  {
    id: 'mystery_noir',
    labelAr: 'غموض وتشويق سينمائي',
    labelEn: 'Mystery & Suspense',
    promptCue: 'atmospheric detective noir ambient piano, deep cello bass pulsing, moody rain tension',
    bpm: 72,
    scaleHz: [196.0, 207.65, 246.94, 261.63, 293.66, 311.13, 392.0],
    progression: [
      [98.0, 146.83, 196.0, 233.08],
      [103.83, 155.56, 207.65, 246.94],
      [82.41, 123.47, 164.81, 196.0],
      [92.5, 138.59, 185.0, 220.0],
    ],
    waveType: 'sine',
  },
  {
    id: 'playful_adventure',
    labelAr: 'مغامرة مبهجة (أنمي وكوميكس)',
    labelEn: 'Playful Adventure',
    promptCue: 'bright uplifting anime adventure marimba, plucked strings, cheerful upbeat acoustic rhythm',
    bpm: 112,
    scaleHz: [293.66, 329.63, 369.99, 440.0, 493.88, 587.33],
    progression: [
      [146.83, 220.0, 293.66, 369.99],
      [123.47, 185.0, 246.94, 293.66],
      [98.0, 146.83, 196.0, 246.94],
      [110.0, 164.81, 220.0, 277.18],
    ],
    waveType: 'triangle',
  },
  {
    id: 'scifi_synth',
    labelAr: 'فضاء ومستقبل (Synthwave)',
    labelEn: 'Sci-Fi Atmospheric Synth',
    promptCue: 'futuristic sci-fi ambient analog synthesizer pads, sparkling arpeggio pulse, cosmic discovery',
    bpm: 98,
    scaleHz: [220.0, 261.63, 293.66, 329.63, 392.0, 440.0],
    progression: [
      [110.0, 164.81, 220.0, 329.63],
      [98.0, 146.83, 196.0, 293.66],
      [87.31, 130.81, 174.61, 261.63],
      [123.47, 185.0, 246.94, 369.99],
    ],
    waveType: 'sawtooth',
  },
  {
    id: 'calm_lofi',
    labelAr: 'لو-فاي هادئ ومريح',
    labelEn: 'Calm Lo-Fi Chill',
    promptCue: 'warm lofi electric piano Rhodes chords, subtle dusty groove, relaxing study storytelling',
    bpm: 76,
    scaleHz: [261.63, 293.66, 329.63, 392.0, 440.0, 493.88],
    progression: [
      [130.81, 196.0, 246.94, 329.63],
      [110.0, 164.81, 220.0, 293.66],
      [146.83, 220.0, 261.63, 349.23],
      [98.0, 146.83, 196.0, 246.94],
    ],
    waveType: 'sine',
  },
];

export function suggestMusicPresetForGenre(genre?: string): StoryMusicPresetId {
  const g = String(genre || '').toLowerCase();
  if (g.includes('sci') || g.includes('tech') || g.includes('space') || g.includes('خيال') || g.includes('فضاء')) {
    return 'scifi_synth';
  }
  if (g.includes('mystery') || g.includes('noir') || g.includes('detective') || g.includes('غموض')) {
    return 'mystery_noir';
  }
  if (g.includes('adventure') || g.includes('fantasy') || g.includes('kids') || g.includes('مغامر')) {
    return 'playful_adventure';
  }
  if (g.includes('history') || g.includes('drama') || g.includes('epic') || g.includes('تاريخ')) {
    return 'epic_orchestral';
  }
  return 'warm_acoustic';
}

/**
 * Encodes an AudioBuffer into a standard 16-bit PCM RIFF WAV Blob.
 */
export function encodeAudioBufferToWavBlob(buffer: AudioBuffer): Blob {
  const numChannels = Math.min(2, buffer.numberOfChannels);
  const sampleRate = buffer.sampleRate;
  const length = buffer.length;
  const bytesPerSample = 2;
  const blockAlign = numChannels * bytesPerSample;
  const dataBytes = length * blockAlign;
  const ab = new ArrayBuffer(44 + dataBytes);
  const view = new DataView(ab);

  const writeStr = (offset: number, s: string) => {
    for (let i = 0; i < s.length; i++) view.setUint8(offset + i, s.charCodeAt(i));
  };
  writeStr(0, 'RIFF');
  view.setUint32(4, 36 + dataBytes, true);
  writeStr(8, 'WAVE');
  writeStr(12, 'fmt ');
  view.setUint32(16, 16, true);
  view.setUint16(20, 1, true);
  view.setUint16(22, numChannels, true);
  view.setUint32(24, sampleRate, true);
  view.setUint32(28, sampleRate * blockAlign, true);
  view.setUint16(32, blockAlign, true);
  view.setUint16(34, 16, true);
  writeStr(36, 'data');
  view.setUint32(40, dataBytes, true);

  const channels: Float32Array[] = [];
  for (let ch = 0; ch < numChannels; ch++) channels.push(buffer.getChannelData(ch));

  let offset = 44;
  for (let i = 0; i < length; i++) {
    for (let ch = 0; ch < numChannels; ch++) {
      const sample = Math.max(-1, Math.min(1, channels[ch][i]));
      view.setInt16(offset, sample < 0 ? sample * 0x8000 : sample * 0x7fff, true);
      offset += 2;
    }
  }
  return new Blob([ab], { type: 'audio/wav' });
}

function deterministicSeedHash(seedText: string): number {
  let h = 2166136261;
  for (let i = 0; i < seedText.length; i++) {
    h ^= seedText.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

/**
 * Generates an instant, free, offline multi-layered WAV soundtrack matched to mood & BPM
 * using Web Audio API OfflineAudioContext (zero rate limits, studio warmth).
 */
export async function composeProceduralMusicWav(params: {
  presetId: StoryMusicPresetId;
  durationSec?: number;
  seedText?: string;
}): Promise<{ blob: Blob; url: string; mimeType: string; ext: 'wav'; provider: string }> {
  const preset = STORY_MUSIC_PRESETS.find((p) => p.id === params.presetId) ?? STORY_MUSIC_PRESETS[1];
  const durationSec = Math.max(12, Math.min(120, params.durationSec ?? 28));
  const sampleRate = 44100;
  const OfflineCtx =
    window.OfflineAudioContext ||
    (window as unknown as { webkitOfflineAudioContext?: typeof OfflineAudioContext }).webkitOfflineAudioContext;
  if (!OfflineCtx) {
    throw new Error('OfflineAudioContext unavailable in this browser.');
  }

  const ctx = new OfflineCtx(2, Math.floor(sampleRate * durationSec), sampleRate);

  const compressor = ctx.createDynamicsCompressor();
  compressor.threshold.setValueAtTime(-14, 0);
  compressor.knee.setValueAtTime(12, 0);
  compressor.ratio.setValueAtTime(3.6, 0);
  compressor.attack.setValueAtTime(0.008, 0);
  compressor.release.setValueAtTime(0.18, 0);

  const master = ctx.createGain();
  master.gain.setValueAtTime(0.001, 0);
  master.gain.linearRampToValueAtTime(0.9, 0.9);
  master.gain.setValueAtTime(0.9, Math.max(1.0, durationSec - 1.8));
  master.gain.linearRampToValueAtTime(0.001, durationSec);

  const warmthFilter = ctx.createBiquadFilter();
  warmthFilter.type = 'lowpass';
  warmthFilter.frequency.setValueAtTime(
    params.presetId === 'scifi_synth' ? 3200 : params.presetId === 'playful_adventure' ? 2900 : 2300,
    0
  );
  warmthFilter.Q.setValueAtTime(0.65, 0);

  // Subtle slapback stereo echo bus for organic room ambience
  const delayL = ctx.createDelay(1.0);
  delayL.delayTime.setValueAtTime(0.24, 0);
  const delayR = ctx.createDelay(1.0);
  delayR.delayTime.setValueAtTime(0.36, 0);
  const delayTone = ctx.createBiquadFilter();
  delayTone.type = 'lowpass';
  delayTone.frequency.setValueAtTime(1550, 0);
  const delayWet = ctx.createGain();
  delayWet.gain.setValueAtTime(0.22, 0);

  warmthFilter.connect(compressor);
  warmthFilter.connect(delayL);
  delayL.connect(delayR);
  delayR.connect(delayTone);
  delayTone.connect(delayWet);
  delayWet.connect(compressor);

  compressor.connect(master);
  master.connect(ctx.destination);

  const beatSec = 60 / preset.bpm;
  const barSec = beatSec * 4;
  const totalBars = Math.ceil(durationSec / barSec);
  let prng = deterministicSeedHash(`${params.presetId}:${params.seedText || 'story'}`) || 98765;
  const nextRand = () => {
    prng = (Math.imul(prng, 1664525) + 1013904223) >>> 0;
    return prng / 4294967296;
  };

  // Pre-build a repeatable 2-bar melodic motif so it sounds composed rather than random
  const motifIndices = Array.from({ length: 8 }, (_, idx) =>
    idx === 0 ? 0 : Math.floor(nextRand() * preset.scaleHz.length)
  );

  for (let bar = 0; bar < totalBars; bar++) {
    const barStart = bar * barSec;
    const chord = preset.progression[bar % preset.progression.length];

    // 1. Grounded Warm Sub-Bass Root (octave below root + gentle octave reinforcement)
    const bassFreq = Math.max(55, chord[0] * 0.5);
    const bassOsc = ctx.createOscillator();
    const bassGain = ctx.createGain();
    bassOsc.type = params.presetId === 'scifi_synth' ? 'triangle' : 'sine';
    bassOsc.frequency.setValueAtTime(bassFreq, barStart);
    bassGain.gain.setValueAtTime(0.0001, barStart);
    bassGain.gain.linearRampToValueAtTime(0.24, barStart + 0.09);
    bassGain.gain.setValueAtTime(0.19, barStart + barSec * 0.65);
    bassGain.gain.linearRampToValueAtTime(0.0001, Math.min(durationSec, barStart + barSec));
    bassOsc.connect(bassGain);
    bassGain.connect(compressor);
    bassOsc.start(barStart);
    bassOsc.stop(Math.min(durationSec, barStart + barSec + 0.05));

    // 2. Stereo-widened sustained harmonic pad chord
    chord.forEach((freq, idx) => {
      const panVal = idx % 2 === 0 ? -0.32 : 0.32;
      const panner = ctx.createStereoPanner ? ctx.createStereoPanner() : null;
      if (panner) panner.pan.setValueAtTime(panVal, barStart);

      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = preset.waveType;
      osc.frequency.setValueAtTime(freq, barStart);
      if (osc.detune) osc.detune.setValueAtTime(idx % 2 === 0 ? -4 : 4, barStart);

      const peak = idx === 0 ? 0.16 : 0.075;
      gain.gain.setValueAtTime(0.0001, barStart);
      gain.gain.linearRampToValueAtTime(peak, barStart + Math.min(0.42, barSec * 0.2));
      gain.gain.setValueAtTime(peak * 0.88, barStart + barSec * 0.74);
      gain.gain.linearRampToValueAtTime(0.0001, Math.min(durationSec, barStart + barSec));

      osc.connect(gain);
      if (panner) {
        gain.connect(panner);
        panner.connect(warmthFilter);
      } else {
        gain.connect(warmthFilter);
      }
      osc.start(barStart);
      osc.stop(Math.min(durationSec, barStart + barSec + 0.05));
    });

    // 3. Soft rhythmic heartbeat / pulse on beats 0 & 2 for momentum
    for (const beatOffset of [0, 2]) {
      const bt = barStart + beatOffset * beatSec;
      if (bt >= durationSec - 0.2) break;
      const pulseOsc = ctx.createOscillator();
      const pulseGain = ctx.createGain();
      pulseOsc.type = 'sine';
      pulseOsc.frequency.setValueAtTime(beatOffset === 0 ? 112 : 84, bt);
      pulseOsc.frequency.exponentialRampToValueAtTime(46, bt + 0.12);
      const pulseLevel =
        params.presetId === 'epic_orchestral' || params.presetId === 'playful_adventure'
          ? 0.17
          : params.presetId === 'warm_acoustic'
            ? 0.08
            : 0.12;
      pulseGain.gain.setValueAtTime(0.0001, bt);
      pulseGain.gain.linearRampToValueAtTime(pulseLevel, bt + 0.012);
      pulseGain.gain.exponentialRampToValueAtTime(0.0005, Math.min(durationSec, bt + 0.2));
      pulseOsc.connect(pulseGain);
      pulseGain.connect(compressor);
      pulseOsc.start(bt);
      pulseOsc.stop(Math.min(durationSec, bt + 0.22));
    }

    // 4. Expressive melodic motif + arpeggio counter-voice synced to BPM
    const subSteps = 8;
    const stepDur = barSec / subSteps;
    for (let s = 0; s < subSteps; s++) {
      const t = barStart + s * stepDur;
      if (t >= durationSec - 0.25) break;
      if (s > 0 && s !== 4 && nextRand() < 0.22) continue;
      const useMotif = s % 2 === 0;
      const noteFreq = useMotif
        ? preset.scaleHz[(motifIndices[s] + (bar % 2 === 1 ? 1 : 0)) % preset.scaleHz.length]
        : chord[(s + bar) % chord.length] * 2;
      const panner = ctx.createStereoPanner ? ctx.createStereoPanner() : null;
      if (panner) panner.pan.setValueAtTime(useMotif ? 0.18 : -0.22, t);

      const osc = ctx.createOscillator();
      const nGain = ctx.createGain();
      osc.type = useMotif ? 'triangle' : 'sine';
      osc.frequency.setValueAtTime(noteFreq, t);
      const peakAmp = useMotif ? 0.16 : 0.105;
      nGain.gain.setValueAtTime(0.0001, t);
      nGain.gain.linearRampToValueAtTime(peakAmp, t + 0.02);
      nGain.gain.exponentialRampToValueAtTime(0.0008, Math.min(durationSec, t + stepDur * 1.45));

      osc.connect(nGain);
      if (panner) {
        nGain.connect(panner);
        panner.connect(warmthFilter);
      } else {
        nGain.connect(warmthFilter);
      }
      osc.start(t);
      osc.stop(Math.min(durationSec, t + stepDur * 1.5));
    }
  }

  const rendered = await ctx.startRendering();
  const blob = encodeAudioBufferToWavBlob(rendered);
  return {
    blob,
    url: URL.createObjectURL(blob),
    mimeType: 'audio/wav',
    ext: 'wav',
    provider: 'studio-symphony-wav',
  };
}

function extractGradioAudioUrlFromSse(sseText: string): string | null {
  const match = sseText.match(/https:\/\/[^\s"']+\.(?:wav|mp3|ogg|flac)/i);
  return match?.[0] ?? null;
}

/**
 * Generates a custom AI music track: optionally tries Meta MusicGen directly from the browser IP
 * and falls back seamlessly to Studio Symphony Composer WAV (instant, free, unlimited).
 */
export async function generateStoryMusicTrack(params: {
  engine: FreeMusicEngineId;
  presetId: StoryMusicPresetId;
  storyTitle: string;
  durationSec?: number;
}): Promise<{ url: string; mimeType: string; ext: 'wav' | 'mp3'; provider: string }> {
  const preset = STORY_MUSIC_PRESETS.find((p) => p.id === params.presetId) ?? STORY_MUSIC_PRESETS[1];

  if (params.engine === 'musicgen_hf' && typeof window !== 'undefined') {
    try {
      const prompt = `${preset.promptCue}, theme inspired by ${params.storyTitle.slice(0, 80)}`.slice(0, 220);
      const callResp = await fetch('https://facebook-musicgen.hf.space/gradio_api/call/predict_batched', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ data: [prompt, null] }),
        signal: AbortSignal.timeout(8_000),
      });
      if (callResp.ok) {
        const callJson = (await callResp.json()) as { event_id?: string };
        if (callJson?.event_id) {
          const sseResp = await fetch(
            `https://facebook-musicgen.hf.space/gradio_api/call/predict_batched/${encodeURIComponent(callJson.event_id)}`,
            { signal: AbortSignal.timeout(22_000) }
          );
          if (sseResp.ok) {
            const sseText = await sseResp.text();
            const audioUrl = !sseText.includes('event: error') ? extractGradioAudioUrlFromSse(sseText) : null;
            if (audioUrl) {
              const aResp = await fetch(audioUrl, { signal: AbortSignal.timeout(15_000) });
              if (aResp.ok) {
                const blob = await aResp.blob();
                if (blob.size > 2048) {
                  const isMp3 = blob.type.includes('mpeg') || audioUrl.endsWith('.mp3');
                  return {
                    url: URL.createObjectURL(blob),
                    mimeType: blob.type || (isMp3 ? 'audio/mpeg' : 'audio/wav'),
                    ext: isMp3 ? 'mp3' : 'wav',
                    provider: 'browser:meta-musicgen',
                  };
                }
              }
            }
          }
        }
      }
    } catch {
      // Fall back cleanly to instant Studio Symphony WAV Composer
    }
  }

  const localRes = await composeProceduralMusicWav({
    presetId: params.presetId,
    durationSec: params.durationSec ?? 28,
    seedText: params.storyTitle,
  });
  return {
    url: localRes.url,
    mimeType: localRes.mimeType,
    ext: localRes.ext,
    provider: localRes.provider,
  };
}
