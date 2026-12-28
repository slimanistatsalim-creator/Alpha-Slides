import {
  buildCineticTimeline,
  CINETIC_LOOK_PRESETS,
  CINETIC_PACE_PRESETS,
  CineticCreativeAccent,
  CineticCreativeScene,
  CineticCreativeStoryboard,
  CineticFilmConfig,
  computeSlideSpeechWeights,
  creativeStoryboardToSlidesLike,
  DEFAULT_CINETIC_CONFIG,
  detectAudioSceneBoundaries,
  easeInOutQuint,
  easeOutCubic,
  easeOutExpo,
  easeOutQuint,
  lintCineticFilm,
  MAX_VIDEO_DURATION_SEC,
} from './cineticEngine';
import {
  drawHuashuArtBackdrop,
  drawHuashuGrammarOverlay,
  getHuashuArtStyle,
  HuashuArtStyleId,
  HuashuGrammarId,
  startHuashuSoundscape,
} from './huashuArtEngine';
import {
  drawProceduralIllustration,
  DrawingStyleId,
  getDrawingStyle,
  startDrawingFoleyTrack,
} from './proceduralDrawingEngine';
import {
  drawExplainerChannelBackdrop,
  drawExplainerTopicVisual,
  ExplainerChannelId,
  getExplainerChannel,
  getExplainerDimensions,
  isStickmanChannel,
  resolveSceneVisualSpec,
} from './explainerVideoEngine';
import { drawStickmanSceneStage } from './stickmanDirectorEngine';
import { renderSlideToSvg } from './exportEngine';
import { mixStoryAudioTracksToWavBlob } from './graphicStoryEngine';
import { Presentation, Slide } from './types';
import { convertVideoBlobToMp4, resolveVideoFileExtension, VideoOutputFormat } from './videoExportClient';

export interface CourseVideoOptions {
  slides: Slide[];
  presentation: Presentation;
  audioDataUrl?: string | null;
  musicUrl?: string | null;
  musicVolume?: number;
  secondsPerSlide?: number;
  width?: number;
  height?: number;
  isRtl?: boolean;
  courseTitle?: string;
  courseSubtitle?: string;
  cinetic?: CineticFilmConfig;
  onProgress?: (pct: number, label: string) => void;
}

export interface CourseVideoResult {
  blob: Blob;
  url: string;
  mimeType: string;
  extension: VideoOutputFormat;
  durationSec: number;
  bpm: number;
  hasVoice?: boolean;
  hasMusic?: boolean;
}

async function decodeUrlOfflineForCourse(url: string): Promise<AudioBuffer | null> {
  if (typeof window === 'undefined' || !url) return null;
  const OfflineCtx =
    window.OfflineAudioContext ||
    (window as unknown as { webkitOfflineAudioContext?: typeof OfflineAudioContext }).webkitOfflineAudioContext;
  if (!OfflineCtx) return null;
  try {
    const resp = await fetch(url);
    if (!resp.ok) return null;
    const arr = await resp.arrayBuffer();
    if (!arr || arr.byteLength < 64) return null;
    const decoder = new OfflineCtx(1, 1, 24000);
    return await decoder.decodeAudioData(arr);
  } catch {
    return null;
  }
}

function loadImage(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => resolve(img);
    img.onerror = () => reject(new Error('Failed to render slide frame'));
    img.src = src;
  });
}

function pickSupportedVideoMime(): string {
  const candidates = [
    'video/webm;codecs=vp9,opus',
    'video/webm;codecs=vp8,opus',
    'video/webm;codecs=vp9',
    'video/webm',
  ];
  for (const m of candidates) {
    if (typeof MediaRecorder !== 'undefined' && MediaRecorder.isTypeSupported(m)) {
      return m;
    }
  }
  return 'video/webm';
}

function buildGrainPatternCanvas(): HTMLCanvasElement {
  const c = document.createElement('canvas');
  c.width = 160;
  c.height = 160;
  const g = c.getContext('2d');
  if (g) {
    const imgData = g.createImageData(c.width, c.height);
    for (let i = 0; i < imgData.data.length; i += 4) {
      const v = Math.floor(Math.random() * 255);
      imgData.data[i] = v;
      imgData.data[i + 1] = v;
      imgData.data[i + 2] = v;
      imgData.data[i + 3] = 255;
    }
    g.putImageData(imgData, 0, 0);
  }
  return c;
}

function drawRoundedRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number
) {
  const rr = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + rr, y);
  ctx.arcTo(x + w, y, x + w, y + h, rr);
  ctx.arcTo(x + w, y + h, x, y + h, rr);
  ctx.arcTo(x, y + h, x, y, rr);
  ctx.arcTo(x, y, x + w, y, rr);
  ctx.closePath();
}

function resolveSyncedTimeline(
  slidesLike: Pick<Slide, 'title' | 'notes'>[],
  targetDurationSec: number | undefined,
  cinetic: CineticFilmConfig,
  audioBuffer: AudioBuffer | null,
  explicitWeights?: number[]
) {
  const syncMode = cinetic.audioSyncMode ?? 'pause_snap';
  const weights =
    syncMode === 'equal'
      ? slidesLike.map(() => 1)
      : explicitWeights && explicitWeights.length === slidesLike.length
        ? explicitWeights
        : computeSlideSpeechWeights(slidesLike);

  if (audioBuffer && audioBuffer.duration > 1.5) {
    const audioDur = Math.min(audioBuffer.duration, MAX_VIDEO_DURATION_SEC);
    let slideDurationsSec: number[] | undefined;
    if (syncMode === 'pause_snap' && slidesLike.length > 1) {
      try {
        const mono = audioBuffer.getChannelData(0);
        slideDurationsSec = detectAudioSceneBoundaries(
          mono,
          audioBuffer.sampleRate,
          slidesLike.length,
          weights
        );
      } catch {
        slideDurationsSec = undefined;
      }
    }
    return buildCineticTimeline(slidesLike, undefined, cinetic, {
      audioDurationSec: audioDur,
      weights,
      slideDurationsSec,
    });
  }

  return buildCineticTimeline(slidesLike, targetDurationSec, cinetic, {
    weights,
  });
}

function drawLiveAudioMeter(
  ctx: CanvasRenderingContext2D,
  analyser: AnalyserNode | null,
  freqData: Uint8Array<ArrayBuffer> | null,
  x: number,
  centerY: number,
  color: string,
  active: boolean
) {
  if (!active || !analyser || !freqData) return;
  analyser.getByteFrequencyData(freqData);
  const bars = 6;
  const barW = 3;
  const gap = 3;
  ctx.save();
  ctx.fillStyle = color;
  for (let i = 0; i < bars; i++) {
    const bin = Math.min(freqData.length - 1, Math.floor((i + 1) * (freqData.length / 18)));
    const norm = Math.max(0.18, freqData[bin] / 255);
    const h = Math.round(6 + norm * 16);
    ctx.globalAlpha = 0.55 + norm * 0.45;
    drawRoundedRect(ctx, x + i * (barW + gap), centerY - h / 2, barW, h, 1.5);
    ctx.fill();
  }
  ctx.restore();
}

/**
 * Generates a real playable & downloadable HD Video Overview (.webm) directly in the browser
 * powered by Cinetic motion design: BPM-paced acts, non-linear easings, continuous drift/creep,
 * optional film grain & letterbox framing, kinetic intro/outro cards, synthesized beat-synced
 * ambient score, and optional synchronized Gemini 3.8 TTS narration/podcast audio.
 */
export async function generateCourseVideoOverview(
  opts: CourseVideoOptions
): Promise<CourseVideoResult> {
  const cinetic = opts.cinetic ?? DEFAULT_CINETIC_CONFIG;
  const aspectDims = getExplainerDimensions(cinetic.explainerAspect);
  const W = opts.width ?? aspectDims.width;
  const H = opts.height ?? aspectDims.height;
  const slides = opts.slides.slice(0, 24);
  if (slides.length === 0) {
    throw new Error('No slides available to render into video.');
  }

  const pace = CINETIC_PACE_PRESETS[cinetic.pace];
  const look = CINETIC_LOOK_PRESETS[cinetic.look];

  // 1. Pre-render every slide SVG into an HTMLImageElement
  opts.onProgress?.(5, opts.isRtl ? 'جارٍ تجهيز إطارات Cinetic…' : 'Preparing Cinetic frames…');
  const images: HTMLImageElement[] = [];
  for (let i = 0; i < slides.length; i++) {
    const svg = renderSlideToSvg(slides[i], opts.presentation);
    const url = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
    images.push(await loadImage(url));
    opts.onProgress?.(
      5 + Math.round(((i + 1) / slides.length) * 20),
      opts.isRtl ? `تجهيز اللقطة ${i + 1}/${slides.length}` : `Preparing shot ${i + 1}/${slides.length}`
    );
  }

  // 2. Prepare optional synchronized audio & music tracks (decoded offline — zero gesture dependency!)
  let audioCtx: AudioContext | null = null;
  let audioBuffer: AudioBuffer | null = null;
  let musicBuffer: AudioBuffer | null = null;
  let audioDest: MediaStreamAudioDestinationNode | null = null;
  let targetDurationSec: number | undefined =
    typeof cinetic.targetDurationSec === 'number' && cinetic.targetDurationSec > 2
      ? Math.min(cinetic.targetDurationSec, MAX_VIDEO_DURATION_SEC)
      : typeof opts.secondsPerSlide === 'number'
        ? Math.max(4, slides.length * opts.secondsPerSlide)
        : undefined;

  const ensureAudioCtx = () => {
    if (!audioCtx) {
      const AudioCtxCtor =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      audioCtx = new AudioCtxCtor();
      audioDest = audioCtx.createMediaStreamDestination();
    }
    return audioCtx;
  };

  if (opts.audioDataUrl) {
    audioBuffer = await decodeUrlOfflineForCourse(opts.audioDataUrl);
    if (audioBuffer && audioBuffer.duration > 2) {
      targetDurationSec = Math.min(audioBuffer.duration, MAX_VIDEO_DURATION_SEC);
    }
  }
  if (opts.musicUrl) {
    musicBuffer = await decodeUrlOfflineForCourse(opts.musicUrl);
  }

  const timeline = resolveSyncedTimeline(slides, targetDurationSec, cinetic, audioBuffer);
  const durationSec = timeline.totalSec;

  const wantsAudio = Boolean(audioBuffer) || Boolean(musicBuffer) || Boolean(cinetic.includeAmbientScore);
  let mixedAudioBlob: Blob | null = null;
  if (wantsAudio) {
    try {
      mixedAudioBlob = await mixStoryAudioTracksToWavBlob({
        voiceBuffer: audioBuffer,
        musicBuffer,
        durationSec,
        voiceOffsetSec: timeline.audioOffsetSec,
        includeAmbientScore: cinetic.includeAmbientScore,
        musicVolume: opts.musicVolume ?? (audioBuffer ? 0.22 : 0.56),
      });
    } catch {
      mixedAudioBlob = null;
    }
  }

  if (wantsAudio && !audioCtx) {
    try {
      ensureAudioCtx();
    } catch {
      audioCtx = null;
      audioDest = null;
    }
  }

  const canvas = document.createElement('canvas');
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext('2d');
  if (!ctx) throw new Error('Canvas 2D context unavailable.');

  const grainCanvas = cinetic.includeFilmGrain ? buildGrainPatternCanvas() : null;
  const canvasStream = canvas.captureStream(30);
  const combinedTracks: MediaStreamTrack[] = [...canvasStream.getVideoTracks()];
  if (audioDest) {
    combinedTracks.push(...(audioDest as MediaStreamAudioDestinationNode).stream.getAudioTracks());
  }
  const combinedStream = new MediaStream(combinedTracks);

  const mimeType = pickSupportedVideoMime();
  const recorder = new MediaRecorder(combinedStream, {
    mimeType,
    videoBitsPerSecond: 3_200_000,
  });

  const chunks: BlobPart[] = [];
  recorder.ondataavailable = (ev) => {
    if (ev.data && ev.data.size > 0) chunks.push(ev.data);
  };

  const totalMs = Math.round(durationSec * 1000);
  let masterStartCtxTime: number | null = null;
  let fallbackStartTime = performance.now();

  let sourceNode: AudioBufferSourceNode | null = null;
  let analyser: AnalyserNode | null = null;
  let freqData: Uint8Array<ArrayBuffer> | null = null;
  let stopAmbient: (() => void) | null = null;
  let stopFoley: (() => void) | null = null;

  const donePromise = new Promise<Blob>((resolve, reject) => {
    recorder.onstop = () => resolve(new Blob(chunks, { type: mimeType }));
    recorder.onerror = () => reject(new Error('Video encoding failed.'));
  });

  if (audioCtx && audioDest) {
    const activeCtx = audioCtx as AudioContext;
    if (activeCtx.state === 'suspended') {
      await activeCtx.resume().catch(() => {});
    }
    masterStartCtxTime = activeCtx.currentTime;
    if (audioBuffer) {
      analyser = activeCtx.createAnalyser();
      analyser.fftSize = 128;
      freqData = new Uint8Array(new ArrayBuffer(analyser.frequencyBinCount));
      sourceNode = activeCtx.createBufferSource();
      sourceNode.buffer = audioBuffer;
      sourceNode.connect(analyser);
      analyser.connect(audioDest);
      // Schedule speech right after the compact intro card so visuals & narration stay locked!
      sourceNode.start(masterStartCtxTime + timeline.audioOffsetSec);
    }
    if (cinetic.includeAmbientScore) {
      stopAmbient = startHuashuSoundscape(
        activeCtx,
        audioDest,
        cinetic.huashuSoundscape,
        pace.bpm,
        durationSec,
        Boolean(audioBuffer),
        masterStartCtxTime
      );
    }
    if (cinetic.includeDrawingFoley && cinetic.drawingStyle && cinetic.drawingStyle !== 'none') {
      stopFoley = startDrawingFoleyTrack(
        activeCtx,
        audioDest,
        cinetic.drawingStyle,
        durationSec,
        Boolean(audioBuffer),
        masterStartCtxTime
      );
    }
  }
  fallbackStartTime = performance.now();
  recorder.start(250);

  const barHeight = 48;
  const padX = cinetic.includeLetterbox ? 44 : 34;
  const padY = cinetic.includeLetterbox ? 52 : 24;
  const stageW = W - padX * 2;
  const stageH = H - barHeight - padY * 2;
  const dirSign = opts.isRtl ? -1 : 1;
  const courseTitle = opts.courseTitle || opts.presentation.title || slides[0]?.title || '';
  const courseSubtitle =
    opts.courseSubtitle ||
    (opts.isRtl ? `${slides.length} شريحة · ${pace.bpm} BPM` : `${slides.length} slides · ${pace.bpm} BPM`);

  const drawStageBg = (elapsedSec: number, localT = 1, sceneSeed = 42) => {
    const drewExplainer =
      cinetic.explainerChannel && cinetic.explainerChannel !== 'none'
        ? drawExplainerChannelBackdrop(ctx, cinetic.explainerChannel, W, H, elapsedSec, sceneSeed)
        : false;
    const drewDraw =
      !drewExplainer && cinetic.drawingStyle && cinetic.drawingStyle !== 'none'
        ? drawProceduralIllustration(
            ctx,
            cinetic.drawingStyle,
            W,
            H,
            cinetic.drawingDrawOn !== false ? Math.min(1, 0.12 + localT * 1.15) : 1,
            sceneSeed
          )
        : false;
    const drewArt =
      drewExplainer ||
      drewDraw ||
      drawHuashuArtBackdrop(ctx, cinetic.huashuArtStyle, W, H, elapsedSec, 42);
    if (!drewArt) {
      const grad = ctx.createLinearGradient(0, 0, W, H);
      grad.addColorStop(0, look.stageBgStart);
      grad.addColorStop(1, look.stageBgEnd);
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, W, H);

      // Subtle moving ambient glow for cinematic depth
      const glowX = W * (0.25 + 0.5 * (0.5 + 0.5 * Math.sin(elapsedSec * 0.45)));
      const glowY = H * 0.35;
      const radial = ctx.createRadialGradient(glowX, glowY, 20, glowX, glowY, W * 0.55);
      radial.addColorStop(0, `${look.accent}1A`);
      radial.addColorStop(1, 'transparent');
      ctx.fillStyle = radial;
      ctx.fillRect(0, 0, W, H);
    }
  };

  const drawSlideCard = (
    img: HTMLImageElement,
    localT: number,
    extraOffsetX = 0,
    extraScale = 1,
    alpha = 1
  ) => {
    const drift = (localT - 0.5) * pace.driftPx * dirSign;
    const creep = (1 + localT * pace.creepZoom) * extraScale;
    const cardAspect = 16 / 9;
    let cw = stageW;
    let ch = cw / cardAspect;
    if (ch > stageH) {
      ch = stageH;
      cw = ch * cardAspect;
    }
    const cx = (W - cw) / 2 + extraOffsetX;
    const cy = padY + (stageH - ch) / 2;

    ctx.save();
    ctx.globalAlpha = Math.max(0, Math.min(1, alpha));
    ctx.shadowColor = look.cardShadow;
    ctx.shadowBlur = 36;
    ctx.shadowOffsetY = 14;
    drawRoundedRect(ctx, cx, cy, cw, ch, 14);
    ctx.fillStyle = '#0F172A';
    ctx.fill();
    ctx.shadowBlur = 0;
    ctx.shadowOffsetY = 0;

    ctx.save();
    drawRoundedRect(ctx, cx, cy, cw, ch, 14);
    ctx.clip();
    const dw = cw * creep;
    const dh = ch * creep;
    ctx.drawImage(img, cx - (dw - cw) / 2 + drift, cy - (dh - ch) / 2, dw, dh);
    ctx.restore();

    drawRoundedRect(ctx, cx, cy, cw, ch, 14);
    ctx.strokeStyle = look.frameBorder;
    ctx.lineWidth = 1.5;
    ctx.stroke();
    ctx.restore();
  };

  const drawTitleCard = (kicker: string, mainText: string, subText: string, localT: number) => {
    const enter = easeOutExpo(Math.min(1, localT / 0.35));
    const exit = localT > 0.78 ? 1 - easeInOutQuint((localT - 0.78) / 0.22) : 1;
    const vis = enter * exit;
    const shiftY = (1 - enter) * 32 - (1 - exit) * 18;

    ctx.save();
    ctx.globalAlpha = Math.max(0, Math.min(1, vis));
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';

    // Kicker badge
    ctx.fillStyle = look.accent;
    ctx.font = '700 15px system-ui, -apple-system, sans-serif';
    ctx.fillText(kicker.toUpperCase(), W / 2, H / 2 - 72 + shiftY * 0.7);

    // Expanding kinetic accent rule
    const ruleW = 140 * easeOutQuint(Math.min(1, localT / 0.42));
    ctx.fillStyle = look.accent;
    ctx.fillRect(W / 2 - ruleW / 2, H / 2 - 46 + shiftY * 0.7, ruleW, 3);

    // Main title
    ctx.fillStyle = look.textPrimary;
    ctx.font = '800 48px system-ui, -apple-system, sans-serif';
    const clipped = mainText.length > 52 ? `${mainText.slice(0, 50)}…` : mainText;
    ctx.fillText(clipped, W / 2, H / 2 + 4 + shiftY);

    // Subtitle
    ctx.fillStyle = look.textMuted;
    ctx.font = '500 20px system-ui, -apple-system, sans-serif';
    ctx.fillText(subText.slice(0, 72), W / 2, H / 2 + 64 + shiftY * 1.1);
    ctx.restore();
  };

  // 3. Render loop @ 30fps with Cinetic motion rules
  await new Promise<void>((resolve) => {
    const drawFrame = () => {
      // Single hardware audio clock when AudioContext is active -> eliminates A/V drift
      const elapsedSecRaw =
        audioCtx && masterStartCtxTime !== null
          ? Math.max(0, (audioCtx as AudioContext).currentTime - masterStartCtxTime)
          : Math.max(0, (performance.now() - fallbackStartTime) / 1000);
      const elapsedMs = elapsedSecRaw * 1000;
      const elapsedSec = Math.min(durationSec, elapsedSecRaw);
      const segIdx = Math.max(
        0,
        timeline.segments.findIndex((s) => elapsedSec >= s.startSec && elapsedSec < s.endSec)
      );
      const seg = timeline.segments[segIdx] ?? timeline.segments[timeline.segments.length - 1];
      const localT = Math.max(0, Math.min(1, (elapsedSec - seg.startSec) / Math.max(0.01, seg.durationSec)));

      drawStageBg(elapsedSec, localT, 42 + segIdx * 17);

      if (seg.kind === 'intro') {
        drawTitleCard(
          opts.isRtl ? 'إنتاج سينمائي · CINETIC' : 'CINETIC COURSE FILM',
          courseTitle,
          courseSubtitle,
          localT
        );
      } else if (seg.kind === 'outro') {
        drawTitleCard(
          opts.isRtl ? 'خلاصة المقرر' : 'FINALE · SUMMARY',
          courseTitle,
          opts.isRtl
            ? `تم الإعداد عبر Alpha Slides · ${pace.bpm} BPM`
            : `Crafted in Alpha Slides · ${pace.bpm} BPM`,
          localT
        );
      } else {
        const sIdx = seg.slideIndex;
        const currImg = images[sIdx];
        const prevImg = sIdx > 0 ? images[sIdx - 1] : null;
        const transFrac = pace.transitionFraction;
        const inTrans = prevImg && localT < transFrac;

        if (inTrans && prevImg) {
          const tt = easeOutQuint(localT / transFrac);
          if (cinetic.transition === 'slide_push') {
            drawSlideCard(prevImg, 1, -tt * W * 0.65 * dirSign, 0.96, 1 - tt * 0.7);
            drawSlideCard(currImg, localT, (1 - tt) * W * 0.65 * dirSign, 0.96 + tt * 0.04, 0.4 + tt * 0.6);
          } else if (cinetic.transition === 'zoom_through') {
            drawSlideCard(prevImg, 1, 0, 1 + tt * 0.14, 1 - tt);
            drawSlideCard(currImg, localT, 0, 0.92 + tt * 0.08, tt);
          } else if (cinetic.transition === 'wipe_reveal') {
            drawSlideCard(prevImg, 1, 0, 1, 1);
            ctx.save();
            const wipeW = W * tt;
            if (opts.isRtl) {
              ctx.beginPath();
              ctx.rect(W - wipeW, 0, wipeW, H - barHeight);
              ctx.clip();
            } else {
              ctx.beginPath();
              ctx.rect(0, 0, wipeW, H - barHeight);
              ctx.clip();
            }
            drawSlideCard(currImg, localT, 0, 1, 1);
            ctx.restore();
          } else {
            drawSlideCard(prevImg, 1, 0, 1, 1);
            drawSlideCard(currImg, localT, 0, 1, tt);
          }
        } else if (currImg) {
          drawSlideCard(currImg, localT, 0, 1, 1);
        }
      }

      // Huashu explainer grammar edge cues (3B1B vector wave, Vox highlighter, Whiteboard stroke, etc.)
      drawHuashuGrammarOverlay(
        ctx,
        cinetic.huashuGrammar,
        W,
        H,
        barHeight,
        localT,
        elapsedSec,
        look.accent,
        look.accentSecondary
      );

      // Optional subtle cinema letterbox bars
      if (cinetic.includeLetterbox) {
        ctx.fillStyle = '#05080F';
        ctx.fillRect(0, 0, W, 24);
        ctx.fillRect(0, H - barHeight - 16, W, 16);
      }

      // Optional animated film grain + vignette
      if (grainCanvas && look.grainAlpha > 0) {
        ctx.save();
        ctx.globalAlpha = look.grainAlpha;
        const ox = Math.floor(Math.random() * grainCanvas.width);
        const oy = Math.floor(Math.random() * grainCanvas.height);
        for (let gx = -ox; gx < W; gx += grainCanvas.width) {
          for (let gy = -oy; gy < H; gy += grainCanvas.height) {
            ctx.drawImage(grainCanvas, gx, gy);
          }
        }
        ctx.restore();
      }
      if (look.vignetteAlpha > 0) {
        const vig = ctx.createRadialGradient(W / 2, H / 2, W * 0.34, W / 2, H / 2, W * 0.72);
        vig.addColorStop(0, 'transparent');
        vig.addColorStop(1, `rgba(0,0,0,${look.vignetteAlpha})`);
        ctx.fillStyle = vig;
        ctx.fillRect(0, 0, W, H);
      }

      // Cinetic lower-third broadcast bar + beat-reactive progress pulse
      const beatPhase = ((elapsedSec * pace.bpm) / 60) % 1;
      const beatPulse = Math.pow(1 - beatPhase, 3);
      ctx.fillStyle = look.barBg;
      ctx.fillRect(0, H - barHeight, W, barHeight);
      ctx.fillStyle = look.barTrack;
      ctx.fillRect(0, H - barHeight, W, 4);
      ctx.fillStyle = beatPulse > 0.7 ? look.accentSecondary : look.accent;
      ctx.fillRect(0, H - barHeight, W * (elapsedSec / durationSec), 4);

      const labelText =
        seg.kind === 'slide'
          ? `${seg.actLabel}  ·  ${seg.title.slice(0, 62)}`
          : `${seg.actLabel}  ·  ${courseTitle.slice(0, 56)}`;

      ctx.fillStyle = look.textPrimary;
      ctx.font = '700 14px system-ui, -apple-system, sans-serif';
      ctx.textBaseline = 'middle';
      ctx.textAlign = opts.isRtl ? 'right' : 'left';
      ctx.fillText(labelText, opts.isRtl ? W - 22 : 22, H - barHeight / 2 + 2);

      ctx.fillStyle = look.textMuted;
      ctx.font = '600 12px monospace';
      ctx.textAlign = opts.isRtl ? 'left' : 'right';
      const rightMeta =
        seg.kind === 'slide'
          ? `${seg.slideIndex + 1} / ${slides.length}  ·  ${pace.bpm} BPM`
          : `CINETIC  ·  ${pace.bpm} BPM`;
      ctx.fillText(rightMeta, opts.isRtl ? 22 : W - 22, H - barHeight / 2 + 2);
      const meterX = opts.isRtl ? 195 : W - 238;
      drawLiveAudioMeter(
        ctx,
        analyser,
        freqData,
        meterX,
        H - barHeight / 2 + 2,
        look.accent,
        Boolean(audioBuffer && elapsedSec >= timeline.audioOffsetSec)
      );

      const pct = Math.min(99, 25 + Math.round((elapsedMs / totalMs) * 74));
      opts.onProgress?.(
        pct,
        opts.isRtl
          ? `تسجيل فيلم Cinetic (${Math.round(elapsedSec)}/${Math.round(durationSec)} ث)`
          : `Recording Cinetic film (${Math.round(elapsedSec)}/${Math.round(durationSec)}s)`
      );

      if (elapsedMs >= totalMs) {
        resolve();
        return;
      }
      requestAnimationFrame(drawFrame);
    };
    requestAnimationFrame(drawFrame);
  });

  if (sourceNode) {
    try {
      sourceNode.stop();
    } catch {
      // ignore
    }
  }
  stopAmbient?.();
  stopFoley?.();
  recorder.stop();
  let blob = await donePromise;
  let finalMime = mimeType;
  let extension: VideoOutputFormat = resolveVideoFileExtension(mimeType);
  if (audioCtx) {
    await (audioCtx as AudioContext).close().catch(() => {});
  }
  canvasStream.getTracks().forEach((t) => t.stop());

  const hadVoice = Boolean(audioBuffer);
  const hadMusic = Boolean(musicBuffer || (!musicBuffer && cinetic.includeAmbientScore));
  const shouldMuxOrConvert =
    (opts.cinetic?.outputFormat ?? 'mp4') === 'mp4' &&
    (extension !== 'mp4' || Boolean(mixedAudioBlob));
  if (shouldMuxOrConvert) {
    opts.onProgress?.(
      94,
      opts.isRtl
        ? 'جارٍ تحويل الفيديو ودمج الصوت والموسيقى في MP4…'
        : 'Muxing voice & music into MP4 (H.264 · AAC)…'
    );
    try {
      const mp4 = await convertVideoBlobToMp4(blob, {
        isRtl: opts.isRtl,
        audioBlob: mixedAudioBlob,
        onStatus: (msg) => opts.onProgress?.(96, msg),
      });
      blob = mp4.blob;
      finalMime = mp4.mimeType;
      extension = mp4.extension;
    } catch {
      // Keep valid recorded WebM if MP4 encoder is temporarily unavailable
    }
  }
  mixedAudioBlob = null;

  opts.onProgress?.(
    100,
    opts.isRtl
      ? `فيلم Cinetic جاهز للتنزيل (${extension.toUpperCase()})!`
      : `Cinetic film ready (${extension.toUpperCase()})!`
  );

  return {
    blob,
    url: URL.createObjectURL(blob),
    mimeType: finalMime,
    extension,
    durationSec,
    bpm: pace.bpm,
    hasVoice: hadVoice,
    hasMusic: hadMusic,
  };
}

/**
 * Generates a downloadable PNG Contact Sheet summarizing every Act, keyframe thumbnail,
 * timecode, BPM rhythm, and Cinetic lint grade (mirrors Leonxlnx/cinetic self-critique workflow).
 */
export async function generateCineticContactSheet(
  slides: Slide[],
  presentation: Presentation,
  config: CineticFilmConfig,
  courseTitle: string,
  hasAudio: boolean,
  isRtl: boolean
): Promise<{ blob: Blob; url: string }> {
  const safeSlides = slides.slice(0, 12);
  if (safeSlides.length === 0) {
    throw new Error('No slides available to build contact sheet.');
  }

  const look = CINETIC_LOOK_PRESETS[config.look];
  const pace = CINETIC_PACE_PRESETS[config.pace];
  const timeline = buildCineticTimeline(safeSlides, undefined, config);
  const lint = lintCineticFilm(safeSlides, config, hasAudio);

  const cols = 3;
  const rows = Math.ceil(safeSlides.length / cols);
  const thumbW = 360;
  const thumbH = 202;
  const gap = 24;
  const headerH = 96;
  const W = cols * thumbW + (cols + 1) * gap;
  const H = headerH + rows * (thumbH + 46) + gap;

  const canvas = document.createElement('canvas');
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext('2d');
  if (!ctx) throw new Error('Canvas unavailable.');

  ctx.fillStyle = look.stageBgStart;
  ctx.fillRect(0, 0, W, H);

  // Header
  ctx.fillStyle = look.textPrimary;
  ctx.font = '800 24px system-ui, -apple-system, sans-serif';
  ctx.textAlign = isRtl ? 'right' : 'left';
  ctx.fillText(
    `${courseTitle || 'Course Film'} — Cinetic Contact Sheet`,
    isRtl ? W - gap : gap,
    40
  );
  ctx.fillStyle = look.accent;
  ctx.font = '600 14px monospace';
  ctx.fillText(
    `LINT ${lint.score}/100 (${lint.grade})  ·  ${pace.bpm} BPM  ·  ${timeline.totalSec.toFixed(1)}s  ·  ${safeSlides.length} shots`,
    isRtl ? W - gap : gap,
    68
  );

  for (let i = 0; i < safeSlides.length; i++) {
    const col = i % cols;
    const row = Math.floor(i / cols);
    const x = gap + col * (thumbW + gap);
    const y = headerH + row * (thumbH + 46);
    const svg = renderSlideToSvg(safeSlides[i], presentation);
    const img = await loadImage(`data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`);

    ctx.save();
    drawRoundedRect(ctx, x, y, thumbW, thumbH, 10);
    ctx.clip();
    ctx.drawImage(img, x, y, thumbW, thumbH);
    ctx.restore();

    ctx.strokeStyle = look.frameBorder;
    ctx.lineWidth = 1.5;
    drawRoundedRect(ctx, x, y, thumbW, thumbH, 10);
    ctx.stroke();

    const seg = timeline.segments.find((s) => s.kind === 'slide' && s.slideIndex === i);
    const tc = seg ? `${seg.startSec.toFixed(1)}s–${seg.endSec.toFixed(1)}s` : '';

    ctx.fillStyle = look.textPrimary;
    ctx.font = '700 12px system-ui, sans-serif';
    ctx.textAlign = 'left';
    ctx.fillText(`${seg?.actLabel || `ACT ${i + 1}`}  ${tc}`, x, y + thumbH + 18);

    ctx.fillStyle = look.textMuted;
    ctx.font = '500 12px system-ui, sans-serif';
    ctx.fillText((safeSlides[i]?.title || '').slice(0, 40), x, y + thumbH + 34);
  }

  const blob = await new Promise<Blob>((resolve, reject) => {
    canvas.toBlob((b) => (b ? resolve(b) : reject(new Error('PNG export failed'))), 'image/png');
  });
  return { blob, url: URL.createObjectURL(blob) };
}

// ==================== CREATIVE FROM-SCRATCH KINETIC SOURCE VIDEO ====================

export interface CreativeSourceVideoOptions {
  storyboard: CineticCreativeStoryboard;
  audioDataUrl?: string | null;
  musicUrl?: string | null;
  musicVolume?: number;
  width?: number;
  height?: number;
  isRtl?: boolean;
  cinetic?: CineticFilmConfig;
  onProgress?: (pct: number, label: string) => void;
}

function wrapCanvasText(
  ctx: CanvasRenderingContext2D,
  text: string,
  maxWidth: number,
  maxLines = 3
): string[] {
  const words = String(text || '').trim().split(/\s+/).filter(Boolean);
  if (words.length === 0) return [];
  const lines: string[] = [];
  let current = words[0];

  for (let i = 1; i < words.length; i++) {
    const candidate = `${current} ${words[i]}`;
    if (ctx.measureText(candidate).width <= maxWidth) {
      current = candidate;
    } else {
      lines.push(current);
      current = words[i];
      if (lines.length >= maxLines - 1) break;
    }
  }
  lines.push(current);
  if (lines.length === maxLines) {
    const consumed = lines.join(' ').split(/\s+/).length;
    if (consumed < words.length) {
      const last = lines[maxLines - 1];
      lines[maxLines - 1] = last.length > 3 ? `${last.slice(0, -1)}…` : `${last}…`;
    }
  }
  return lines;
}

function resolveCreativeAccent(
  shift: CineticCreativeAccent | undefined,
  defaultAccent: string,
  secondaryAccent: string
): string {
  if (shift === 'secondary') return secondaryAccent;
  if (shift === 'emerald') return '#10B981';
  if (shift === 'rose') return '#F43F5E';
  return defaultAccent;
}

function drawScenePhotoCover(
  ctx: CanvasRenderingContext2D,
  img: HTMLImageElement,
  x: number,
  y: number,
  w: number,
  h: number,
  zoom: number,
  alpha = 1
) {
  const iw = img.naturalWidth || img.width || w;
  const ih = img.naturalHeight || img.height || h;
  if (iw <= 0 || ih <= 0) return;
  const scale = Math.max(w / iw, h / ih) * zoom;
  const dw = iw * scale;
  const dh = ih * scale;
  const dx = x + (w - dw) / 2;
  const dy = y + (h - dh) / 2;
  ctx.save();
  ctx.globalAlpha = Math.max(0, Math.min(1, alpha));
  ctx.drawImage(img, dx, dy, dw, dh);
  ctx.restore();
}

async function preloadCreativeSceneImages(
  scenes: CineticCreativeScene[]
): Promise<Map<string, HTMLImageElement>> {
  const map = new Map<string, HTMLImageElement>();
  const uniqueUrls = Array.from(
    new Set(
      scenes
        .map((s) => s.backgroundImageDataUrl)
        .filter((u): u is string => typeof u === 'string' && u.trim().length > 0)
    )
  );
  await Promise.all(
    uniqueUrls.map(async (url) => {
      try {
        const img = await loadImage(url);
        map.set(url, img);
      } catch {
        // Ignore broken optional scene image
      }
    })
  );
  return map;
}

function drawCreativeSceneFrame(
  ctx: CanvasRenderingContext2D,
  scene: CineticCreativeScene,
  localT: number,
  elapsedSec: number,
  W: number,
  H: number,
  barHeight: number,
  look: (typeof CINETIC_LOOK_PRESETS)[keyof typeof CINETIC_LOOK_PRESETS],
  bpm: number,
  isRtl: boolean,
  includeLetterbox: boolean,
  huashuArtStyle?: HuashuArtStyleId,
  huashuGrammar?: HuashuGrammarId,
  drawingStyle?: DrawingStyleId,
  drawingDrawOn = true,
  explainerChannel?: ExplainerChannelId,
  explainerAccentOverride?: string,
  sceneImage?: HTMLImageElement
) {
  const explainerSpec =
    explainerChannel && explainerChannel !== 'none'
      ? getExplainerChannel(explainerChannel, explainerAccentOverride)
      : null;
  const drawSpec =
    !explainerSpec && drawingStyle && drawingStyle !== 'none'
      ? getDrawingStyle(drawingStyle)
      : null;
  const artSpec =
    !explainerSpec && !drawSpec && huashuArtStyle && huashuArtStyle !== 'none'
      ? getHuashuArtStyle(huashuArtStyle)
      : null;
  const effectiveLook = explainerSpec
    ? {
        ...look,
        stageBgStart: explainerSpec.bgStart,
        stageBgEnd: explainerSpec.bgEnd,
        textPrimary: explainerSpec.primaryText,
        textMuted: explainerSpec.secondaryText,
        accent: explainerSpec.accent,
        accentSecondary: explainerSpec.secondaryAccent,
        barBg: explainerSpec.isDark ? 'rgba(11,17,32,0.9)' : 'rgba(255,250,240,0.95)',
        frameBorder: explainerSpec.isDark ? 'rgba(255,255,255,0.18)' : 'rgba(15,23,42,0.16)',
      }
    : drawSpec
      ? {
          ...look,
          stageBgStart: drawSpec.bg,
          stageBgEnd: drawSpec.surface,
          textPrimary: drawSpec.primaryText,
          textMuted: drawSpec.secondaryText,
          accent: drawSpec.accent,
          accentSecondary: drawSpec.secondaryAccent,
          barBg: drawSpec.isDark ? 'rgba(11,17,32,0.88)' : 'rgba(248,246,241,0.92)',
          frameBorder: drawSpec.isDark ? 'rgba(255,255,255,0.18)' : 'rgba(15,23,42,0.15)',
        }
      : artSpec
        ? {
            ...look,
            stageBgStart: artSpec.palette.background,
            stageBgEnd: artSpec.palette.surface,
            textPrimary: artSpec.palette.primaryText,
            textMuted: artSpec.palette.secondaryText,
            accent: artSpec.palette.accent,
            accentSecondary: artSpec.palette.secondaryAccent,
            barBg: artSpec.isDark ? 'rgba(11,17,32,0.88)' : 'rgba(248,246,241,0.9)',
            frameBorder: artSpec.isDark ? 'rgba(255,255,255,0.18)' : 'rgba(15,23,42,0.15)',
          }
        : look;
  const accent = resolveCreativeAccent(
    scene.accentShift,
    effectiveLook.accent,
    effectiveLook.accentSecondary
  );
  const enter = easeOutExpo(Math.min(1, localT / 0.28));
  const subEnter = easeOutQuint(Math.min(1, Math.max(0, localT - 0.12) / 0.3));
  const exit = localT > 0.88 ? 1 - easeInOutQuint((localT - 0.88) / 0.12) : 1;
  const vis = enter * exit;
  const usableH = H - barHeight - (includeLetterbox ? 40 : 0);
  const topOffset = includeLetterbox ? 24 : 0;
  const centerY = topOffset + usableH / 2 - 10;
  const dirSign = isRtl ? -1 : 1;

  // If an Explainer channel template is active, render its iconic backdrop + live source-grounded topic diagram
  if (explainerSpec) {
    drawExplainerChannelBackdrop(ctx, explainerChannel, W, H, elapsedSec, 77, explainerAccentOverride);
    const pad = Math.round(Math.min(W, H) * 0.055);
    const isPortrait = H > W;
    const vis = enter * exit;
    const topY = topOffset + pad;

    ctx.save();
    ctx.globalAlpha = Math.max(0, Math.min(1, vis));

    // Top channel + act + source citation pill
    ctx.fillStyle = explainerSpec.accent;
    drawRoundedRect(ctx, isRtl ? W - pad - 156 : pad, topY, 156, 28, 8);
    ctx.fill();
    ctx.fillStyle = explainerSpec.id === 'vox' ? '#141413' : '#08101F';
    ctx.font = '800 11px monospace';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(
      `${explainerSpec.badge} · ${scene.act} · [${scene.sourceRef || 'S1'}]`.slice(0, 22),
      isRtl ? W - pad - 78 : pad + 78,
      topY + 14
    );

    // Scene headline & subtitle grounded in user source
    ctx.textAlign = isRtl ? 'right' : 'left';
    ctx.textBaseline = 'top';
    ctx.fillStyle = explainerSpec.primaryText;
    const hSize = isPortrait ? 34 : 38;
    ctx.font = `900 ${hSize}px "Cairo", system-ui, sans-serif`;
    const hLines = wrapCanvasText(ctx, scene.headline, W - pad * 2, isPortrait ? 2 : 1);
    hLines.forEach((ln, idx) => {
      ctx.fillText(ln, isRtl ? W - pad : pad, topY + 44 + idx * (hSize + 8) + (1 - enter) * 14);
    });

    const subY = topY + 44 + hLines.length * (hSize + 8) + 8;
    if (scene.subtitle) {
      ctx.fillStyle = explainerSpec.secondaryText;
      ctx.font = `600 ${isPortrait ? 18 : 19}px "Cairo", system-ui, sans-serif`;
      const sLines = wrapCanvasText(ctx, scene.subtitle, W - pad * 2, isPortrait ? 2 : 1);
      sLines.forEach((ln, idx) => {
        ctx.fillText(ln, isRtl ? W - pad : pad, subY + idx * 26);
      });
    }
    ctx.restore();

    // Source-grounded visual diagram (+ optional AI/web topic photograph side-by-side)
    const diagTop = subY + (scene.subtitle ? (isPortrait ? 64 : 42) : 16);
    const diagH = Math.max(200, H - barHeight - (includeLetterbox ? 20 : 0) - diagTop - pad);
    const diagW = W - pad * 2;
    const visualSpec = resolveSceneVisualSpec(scene, explainerChannel);
    ctx.save();
    ctx.globalAlpha = Math.max(0.05, exit);

    if (sceneImage) {
      const gapPx = 18;
      if (isPortrait) {
        const photoH = Math.round(diagH * 0.44);
        const diagramH = Math.max(120, diagH - photoH - gapPx);
        const photoBox = { x: pad, y: diagTop, w: diagW, h: photoH };
        ctx.save();
        drawRoundedRect(ctx, photoBox.x, photoBox.y, photoBox.w, photoBox.h, 16);
        ctx.clip();
        drawScenePhotoCover(ctx, sceneImage, photoBox.x, photoBox.y, photoBox.w, photoBox.h, 1 + localT * 0.06, 1);
        ctx.restore();
        ctx.strokeStyle = `${explainerSpec.accent}88`;
        ctx.lineWidth = 2;
        drawRoundedRect(ctx, photoBox.x, photoBox.y, photoBox.w, photoBox.h, 16);
        ctx.stroke();

        if (isStickmanChannel(explainerChannel)) {
          drawStickmanSceneStage(
            ctx,
            scene,
            explainerChannel,
            visualSpec,
            { x: pad, y: diagTop + photoH + gapPx, w: diagW, h: diagramH },
            localT,
            elapsedSec,
            isRtl,
            explainerAccentOverride
          );
        } else {
          drawExplainerTopicVisual(
            ctx,
            visualSpec,
            explainerChannel,
            { x: pad, y: diagTop + photoH + gapPx, w: diagW, h: diagramH },
            localT,
            elapsedSec,
            isRtl,
            explainerAccentOverride
          );
        }
      } else {
        const photoW = Math.round(diagW * 0.44);
        const diagramW = diagW - photoW - gapPx;
        const photoX = isRtl ? pad : pad + diagramW + gapPx;
        const diagX = isRtl ? pad + photoW + gapPx : pad;

        ctx.save();
        drawRoundedRect(ctx, photoX, diagTop, photoW, diagH, 16);
        ctx.clip();
        drawScenePhotoCover(ctx, sceneImage, photoX, diagTop, photoW, diagH, 1 + localT * 0.06, 1);
        const edgeGrad = ctx.createLinearGradient(0, diagTop + diagH - 60, 0, diagTop + diagH);
        edgeGrad.addColorStop(0, 'transparent');
        edgeGrad.addColorStop(1, 'rgba(6,10,20,0.65)');
        ctx.fillStyle = edgeGrad;
        ctx.fillRect(photoX, diagTop + diagH - 60, photoW, 60);
        ctx.restore();

        ctx.strokeStyle = `${explainerSpec.accent}88`;
        ctx.lineWidth = 2;
        drawRoundedRect(ctx, photoX, diagTop, photoW, diagH, 16);
        ctx.stroke();

        if (isStickmanChannel(explainerChannel)) {
          drawStickmanSceneStage(
            ctx,
            scene,
            explainerChannel,
            visualSpec,
            { x: diagX, y: diagTop, w: diagramW, h: diagH },
            localT,
            elapsedSec,
            isRtl,
            explainerAccentOverride
          );
        } else {
          drawExplainerTopicVisual(
            ctx,
            visualSpec,
            explainerChannel,
            { x: diagX, y: diagTop, w: diagramW, h: diagH },
            localT,
            elapsedSec,
            isRtl,
            explainerAccentOverride
          );
        }
      }
    } else {
      if (isStickmanChannel(explainerChannel)) {
        drawStickmanSceneStage(
          ctx,
          scene,
          explainerChannel,
          visualSpec,
          { x: pad, y: diagTop, w: diagW, h: diagH },
          localT,
          elapsedSec,
          isRtl,
          explainerAccentOverride
        );
      } else {
        drawExplainerTopicVisual(
          ctx,
          visualSpec,
          explainerChannel,
          { x: pad, y: diagTop, w: diagW, h: diagH },
          localT,
          elapsedSec,
          isRtl,
          explainerAccentOverride
        );
      }
    }
    ctx.restore();
    return;
  }

  // Procedural drawing staged draw-on OR Huashu art backdrop OR default stage gradient
  const drewDraw = drawSpec
    ? drawProceduralIllustration(
        ctx,
        drawingStyle,
        W,
        H,
        drawingDrawOn ? Math.min(1, 0.15 + localT * 1.15) : 1,
        99
      )
    : false;
  const drewArt = drewDraw || drawHuashuArtBackdrop(ctx, huashuArtStyle, W, H, elapsedSec, 99);
  if (!drewArt) {
    const bg = ctx.createLinearGradient(0, 0, W, H);
    bg.addColorStop(0, effectiveLook.stageBgStart);
    bg.addColorStop(1, effectiveLook.stageBgEnd);
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, W, H);
  }
  // Use effectiveLook for downstream elements
  look = effectiveLook;

  // Topic-matched AI or Internet photo backdrop with subtle Ken Burns motion & legible contrast scrim
  if (sceneImage) {
    drawScenePhotoCover(ctx, sceneImage, 0, 0, W, H - barHeight, 1 + localT * 0.065, 0.88);
    const isLightPalette = Boolean((drawSpec && !drawSpec.isDark) || (artSpec && !artSpec.isDark));
    const scrim = ctx.createLinearGradient(0, 0, 0, H - barHeight);
    if (isLightPalette) {
      scrim.addColorStop(0, 'rgba(248, 250, 252, 0.78)');
      scrim.addColorStop(0.5, 'rgba(248, 250, 252, 0.68)');
      scrim.addColorStop(1, 'rgba(241, 245, 249, 0.84)');
    } else {
      scrim.addColorStop(0, 'rgba(7, 11, 24, 0.68)');
      scrim.addColorStop(0.5, 'rgba(7, 11, 24, 0.56)');
      scrim.addColorStop(1, 'rgba(7, 11, 24, 0.78)');
    }
    ctx.fillStyle = scrim;
    ctx.fillRect(0, 0, W, H - barHeight);
  }

  const beatPhase = ((elapsedSec * bpm) / 60) % 1;
  const beatPulse = Math.pow(1 - beatPhase, 3);
  const orbX = W * (0.5 + 0.28 * Math.sin(elapsedSec * 0.4 + dirSign));
  const orbY = centerY + Math.cos(elapsedSec * 0.35) * 48;
  const radial = ctx.createRadialGradient(orbX, orbY, 24, orbX, orbY, W * (0.48 + beatPulse * 0.04));
  radial.addColorStop(0, `${accent}2E`);
  radial.addColorStop(1, 'transparent');
  ctx.fillStyle = radial;
  ctx.fillRect(0, 0, W, H);

  // Subtle moving geometric grid
  ctx.save();
  ctx.strokeStyle = look.frameBorder;
  ctx.globalAlpha = 0.22;
  ctx.lineWidth = 1;
  const gridSize = 64;
  const shiftX = (elapsedSec * 12 * dirSign) % gridSize;
  for (let gx = shiftX; gx < W; gx += gridSize) {
    ctx.beginPath();
    ctx.moveTo(gx, 0);
    ctx.lineTo(gx, H - barHeight);
    ctx.stroke();
  }
  for (let gy = 0; gy < H - barHeight; gy += gridSize) {
    ctx.beginPath();
    ctx.moveTo(0, gy);
    ctx.lineTo(W, gy);
    ctx.stroke();
  }
  ctx.restore();

  // Top meta badge: ACT + KICKER + Source Citation [S1]
  ctx.save();
  ctx.globalAlpha = Math.max(0, Math.min(1, vis));
  ctx.textBaseline = 'middle';
  ctx.font = '700 13px system-ui, -apple-system, sans-serif';
  const kickerText = `${scene.act}  ·  ${scene.kicker}`.slice(0, 48);
  ctx.fillStyle = accent;
  ctx.textAlign = isRtl ? 'right' : 'left';
  ctx.fillText(kickerText, isRtl ? W - 64 : 64, topOffset + 42);

  // Source citation pill
  if (scene.sourceRef) {
    const refText = `[${scene.sourceRef}]`;
    ctx.font = '700 12px monospace';
    const rw = ctx.measureText(refText).width + 20;
    const rx = isRtl ? 64 : W - 64 - rw;
    drawRoundedRect(ctx, rx, topOffset + 29, rw, 26, 13);
    ctx.fillStyle = `${accent}26`;
    ctx.fill();
    ctx.strokeStyle = `${accent}66`;
    ctx.lineWidth = 1;
    ctx.stroke();
    ctx.fillStyle = accent;
    ctx.textAlign = 'center';
    ctx.fillText(refText, rx + rw / 2, topOffset + 42);
  }
  ctx.restore();

  const creep = 1 + localT * 0.035;
  ctx.save();
  ctx.translate(W / 2, centerY);
  ctx.scale(creep, creep);
  ctx.translate(-W / 2, -centerY);
  ctx.globalAlpha = Math.max(0, Math.min(1, exit));

  if (scene.layout === 'big_stat') {
    const pop = easeOutCubic(Math.min(1, localT / 0.32));
    // Pulsing halo ring
    ctx.save();
    ctx.strokeStyle = `${accent}44`;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(W / 2, centerY - 26, 118 + beatPulse * 14, 0, Math.PI * 2);
    ctx.stroke();
    ctx.restore();

    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.save();
    ctx.globalAlpha = pop * exit;
    ctx.translate(W / 2, centerY - 40);
    ctx.scale(0.84 + pop * 0.16, 0.84 + pop * 0.16);
    ctx.fillStyle = accent;
    ctx.font = '900 108px system-ui, -apple-system, sans-serif';
    ctx.fillText((scene.metric || scene.headline.slice(0, 8)).slice(0, 14), 0, 0);
    ctx.restore();

    ctx.globalAlpha = subEnter * exit;
    ctx.fillStyle = look.textPrimary;
    ctx.font = '800 34px system-ui, -apple-system, sans-serif';
    const headlineLines = wrapCanvasText(ctx, scene.metricLabel || scene.headline, W - 260, 2);
    headlineLines.forEach((ln, i) => {
      ctx.fillText(ln, W / 2, centerY + 62 + i * 42 + (1 - subEnter) * 18);
    });

    ctx.fillStyle = look.textMuted;
    ctx.font = '500 20px system-ui, -apple-system, sans-serif';
    const subLines = wrapCanvasText(ctx, scene.subtitle, W - 300, 2);
    subLines.forEach((ln, i) => {
      ctx.fillText(ln, W / 2, centerY + 136 + i * 28 + (1 - subEnter) * 20);
    });
  } else if (scene.layout === 'split_contrast') {
    const items = (scene.bullets && scene.bullets.length >= 2
      ? scene.bullets
      : [scene.headline, scene.subtitle]
    ).slice(0, 2);

    ctx.textAlign = 'center';
    ctx.fillStyle = look.textPrimary;
    ctx.font = '800 38px system-ui, -apple-system, sans-serif';
    const hLines = wrapCanvasText(ctx, scene.headline, W - 220, 2);
    hLines.forEach((ln, i) => {
      ctx.fillText(ln, W / 2, centerY - 120 + i * 44 + (1 - enter) * 16);
    });

    const cardW = 470;
    const cardH = 190;
    const gap = 42;
    const leftX = (W - (cardW * 2 + gap)) / 2;
    const cardY = centerY - 22;

    items.forEach((itemText, idx) => {
      const cardEnter = easeOutQuint(Math.min(1, Math.max(0, localT - idx * 0.14) / 0.34));
      const slideFrom = (idx === 0 ? -1 : 1) * (1 - cardEnter) * 60;
      const cx = leftX + idx * (cardW + gap) + slideFrom;
      const stripeColor = idx === 0 ? accent : look.accentSecondary;

      ctx.save();
      ctx.globalAlpha = cardEnter * exit;
      drawRoundedRect(ctx, cx, cardY, cardW, cardH, 18);
      ctx.fillStyle = look.barBg;
      ctx.fill();
      ctx.strokeStyle = `${stripeColor}66`;
      ctx.lineWidth = 2;
      ctx.stroke();

      // Accent top bar
      ctx.fillStyle = stripeColor;
      drawRoundedRect(ctx, cx + 22, cardY + 20, 56, 5, 3);
      ctx.fill();

      ctx.fillStyle = stripeColor;
      ctx.font = '800 13px monospace';
      ctx.textAlign = isRtl ? 'right' : 'left';
      ctx.fillText(`0${idx + 1}`, isRtl ? cx + cardW - 22 : cx + 22, cardY + 46);

      ctx.fillStyle = look.textPrimary;
      ctx.font = '700 24px system-ui, -apple-system, sans-serif';
      const lines = wrapCanvasText(ctx, itemText, cardW - 44, 3);
      lines.forEach((ln, li) => {
        ctx.fillText(ln, isRtl ? cx + cardW - 22 : cx + 22, cardY + 86 + li * 32);
      });
      ctx.restore();
    });
  } else if (scene.layout === 'process_steps') {
    const steps = (scene.bullets && scene.bullets.length > 0
      ? scene.bullets
      : [scene.kicker, scene.headline, scene.subtitle]
    ).slice(0, 3);

    ctx.textAlign = 'center';
    ctx.fillStyle = look.textPrimary;
    ctx.font = '800 38px system-ui, -apple-system, sans-serif';
    ctx.fillText(scene.headline.slice(0, 54), W / 2, centerY - 128 + (1 - enter) * 16);

    const cardW = 310;
    const cardH = 196;
    const gap = 36;
    const totalW = steps.length * cardW + (steps.length - 1) * gap;
    const startX = (W - totalW) / 2;
    const cardY = centerY - 34;

    // Animated connecting progress track
    ctx.save();
    ctx.strokeStyle = `${accent}44`;
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(startX + cardW / 2, cardY + 26);
    ctx.lineTo(startX + totalW - cardW / 2, cardY + 26);
    ctx.stroke();
    ctx.restore();

    steps.forEach((stepText, idx) => {
      const visualIdx = isRtl ? steps.length - 1 - idx : idx;
      const stepEnter = easeOutQuint(Math.min(1, Math.max(0, localT - idx * 0.14) / 0.3));
      const cx = startX + visualIdx * (cardW + gap);
      const liftY = (1 - stepEnter) * 34;

      ctx.save();
      ctx.globalAlpha = stepEnter * exit;
      drawRoundedRect(ctx, cx, cardY + liftY, cardW, cardH, 18);
      ctx.fillStyle = look.barBg;
      ctx.fill();
      ctx.strokeStyle = look.frameBorder;
      ctx.lineWidth = 1.5;
      ctx.stroke();

      // Step circle
      ctx.beginPath();
      ctx.arc(cx + cardW / 2, cardY + liftY + 34, 18, 0, Math.PI * 2);
      ctx.fillStyle = accent;
      ctx.fill();
      ctx.fillStyle = '#FFFFFF';
      ctx.font = '800 14px monospace';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(String(idx + 1), cx + cardW / 2, cardY + liftY + 35);

      ctx.fillStyle = look.textPrimary;
      ctx.font = '700 22px system-ui, -apple-system, sans-serif';
      const lines = wrapCanvasText(ctx, stepText, cardW - 36, 3);
      lines.forEach((ln, li) => {
        ctx.fillText(ln, cx + cardW / 2, cardY + liftY + 92 + li * 30);
      });
      ctx.restore();
    });
  } else if (scene.layout === 'quote_spotlight') {
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.save();
    ctx.globalAlpha = enter * 0.25 * exit;
    ctx.fillStyle = accent;
    ctx.font = '900 160px Georgia, serif';
    ctx.fillText('“', W / 2, centerY - 108);
    ctx.restore();

    ctx.fillStyle = look.textPrimary;
    ctx.font = '800 42px system-ui, -apple-system, sans-serif';
    const lines = wrapCanvasText(ctx, scene.headline, W - 240, 3);
    lines.forEach((ln, i) => {
      ctx.fillText(ln, W / 2, centerY - 26 + i * 54 + (1 - enter) * 20);
    });

    const ruleW = 120 * subEnter;
    ctx.fillStyle = accent;
    ctx.fillRect(W / 2 - ruleW / 2, centerY + 126, ruleW, 3);

    ctx.globalAlpha = subEnter * exit;
    ctx.fillStyle = look.textMuted;
    ctx.font = '500 20px system-ui, -apple-system, sans-serif';
    const subLines = wrapCanvasText(ctx, scene.subtitle, W - 320, 2);
    subLines.forEach((ln, i) => {
      ctx.fillText(ln, W / 2, centerY + 158 + i * 28);
    });
  } else {
    // hero_kinetic
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    const ruleW = 160 * enter;
    ctx.fillStyle = accent;
    ctx.fillRect(W / 2 - ruleW / 2, centerY - 82, ruleW, 4);

    ctx.save();
    ctx.globalAlpha = enter * exit;
    ctx.fillStyle = look.textPrimary;
    ctx.font = '900 56px system-ui, -apple-system, sans-serif';
    const hLines = wrapCanvasText(ctx, scene.headline, W - 200, 2);
    hLines.forEach((ln, i) => {
      ctx.fillText(ln, W / 2, centerY - 18 + i * 66 + (1 - enter) * 28);
    });
    ctx.restore();

    ctx.save();
    ctx.globalAlpha = subEnter * exit;
    ctx.fillStyle = look.textMuted;
    ctx.font = '500 24px system-ui, -apple-system, sans-serif';
    const sLines = wrapCanvasText(ctx, scene.subtitle, W - 260, 2);
    sLines.forEach((ln, i) => {
      ctx.fillText(ln, W / 2, centerY + 102 + i * 34 + (1 - subEnter) * 18);
    });
    ctx.restore();
  }

  ctx.restore();
}

export async function generateCreativeSourceVideo(
  opts: CreativeSourceVideoOptions
): Promise<CourseVideoResult> {
  const cinetic = opts.cinetic ?? DEFAULT_CINETIC_CONFIG;
  const aspectDims = getExplainerDimensions(cinetic.explainerAspect);
  const W = opts.width ?? aspectDims.width;
  const H = opts.height ?? aspectDims.height;
  const scenes = opts.storyboard.scenes.slice(0, 24);
  if (scenes.length === 0) {
    throw new Error('No creative scenes available to render.');
  }

  const pace = CINETIC_PACE_PRESETS[cinetic.pace];
  const look = CINETIC_LOOK_PRESETS[cinetic.look];

  opts.onProgress?.(5, opts.isRtl ? 'جارٍ تهيئة الفيلم الإبداعي من المصادر…' : 'Preparing creative source film…');

  let audioCtx: AudioContext | null = null;
  let audioBuffer: AudioBuffer | null = null;
  let musicBuffer: AudioBuffer | null = null;
  let audioDest: MediaStreamAudioDestinationNode | null = null;

  const ensureAudioCtx = () => {
    if (!audioCtx) {
      const AudioCtxCtor =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      audioCtx = new AudioCtxCtor();
      audioDest = audioCtx.createMediaStreamDestination();
    }
    return audioCtx;
  };

  let targetDurationSec: number | undefined;
  if (opts.audioDataUrl) {
    audioBuffer = await decodeUrlOfflineForCourse(opts.audioDataUrl);
    if (audioBuffer && audioBuffer.duration > 2) {
      targetDurationSec = Math.min(audioBuffer.duration, MAX_VIDEO_DURATION_SEC);
    }
  } else if (typeof cinetic.targetDurationSec === 'number' && cinetic.targetDurationSec > 2) {
    targetDurationSec = Math.min(cinetic.targetDurationSec, MAX_VIDEO_DURATION_SEC);
  } else {
    targetDurationSec = scenes.reduce((acc, s) => acc + Math.max(2.6, s.durationSec || pace.defaultSecondsPerSlide), 0);
    if (cinetic.includeIntroOutro) {
      targetDurationSec += pace.introSec + pace.outroSec;
    }
    targetDurationSec = Math.min(targetDurationSec, MAX_VIDEO_DURATION_SEC);
  }
  if (opts.musicUrl) {
    musicBuffer = await decodeUrlOfflineForCourse(opts.musicUrl);
  }

  const sceneWeights = scenes.map((s) => {
    const narLen = String(s.narration || '').trim().length;
    if (narLen > 0) return Math.max(20, Math.min(480, narLen));
    return Math.max(2.6, s.durationSec || pace.defaultSecondsPerSlide) * 40;
  });
  const timeline = resolveSyncedTimeline(
    creativeStoryboardToSlidesLike(opts.storyboard),
    targetDurationSec,
    cinetic,
    audioBuffer,
    sceneWeights
  );
  const durationSec = timeline.totalSec;

  const wantsAudio = Boolean(audioBuffer) || Boolean(musicBuffer) || Boolean(cinetic.includeAmbientScore);
  let mixedAudioBlob: Blob | null = null;
  if (wantsAudio) {
    try {
      mixedAudioBlob = await mixStoryAudioTracksToWavBlob({
        voiceBuffer: audioBuffer,
        musicBuffer,
        durationSec,
        voiceOffsetSec: timeline.audioOffsetSec,
        includeAmbientScore: cinetic.includeAmbientScore,
        musicVolume: opts.musicVolume ?? (audioBuffer ? 0.22 : 0.56),
      });
    } catch {
      mixedAudioBlob = null;
    }
  }

  if (wantsAudio && !audioCtx) {
    try {
      ensureAudioCtx();
    } catch {
      audioCtx = null;
      audioDest = null;
    }
  }

  const sceneImageMap = await preloadCreativeSceneImages(scenes);

  const canvas = document.createElement('canvas');
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext('2d');
  if (!ctx) throw new Error('Canvas 2D context unavailable.');

  const grainCanvas = cinetic.includeFilmGrain ? buildGrainPatternCanvas() : null;
  const canvasStream = canvas.captureStream(30);
  const combinedTracks: MediaStreamTrack[] = [...canvasStream.getVideoTracks()];
  if (audioDest) {
    combinedTracks.push(...(audioDest as MediaStreamAudioDestinationNode).stream.getAudioTracks());
  }
  const combinedStream = new MediaStream(combinedTracks);

  const mimeType = pickSupportedVideoMime();
  const recorder = new MediaRecorder(combinedStream, {
    mimeType,
    videoBitsPerSecond: 3_500_000,
  });

  const chunks: BlobPart[] = [];
  recorder.ondataavailable = (ev) => {
    if (ev.data && ev.data.size > 0) chunks.push(ev.data);
  };

  const donePromise = new Promise<Blob>((resolve, reject) => {
    recorder.onstop = () => resolve(new Blob(chunks, { type: mimeType }));
    recorder.onerror = () => reject(new Error('Creative video encoding failed.'));
  });

  let sourceNode: AudioBufferSourceNode | null = null;
  let analyser: AnalyserNode | null = null;
  let freqData: Uint8Array<ArrayBuffer> | null = null;
  let stopAmbient: (() => void) | null = null;
  let stopFoley: (() => void) | null = null;
  let masterStartCtxTime: number | null = null;

  if (audioCtx && audioDest) {
    const activeCtx = audioCtx as AudioContext;
    if (activeCtx.state === 'suspended') {
      await activeCtx.resume().catch(() => {});
    }
    masterStartCtxTime = activeCtx.currentTime;
    if (audioBuffer) {
      analyser = activeCtx.createAnalyser();
      analyser.fftSize = 128;
      freqData = new Uint8Array(new ArrayBuffer(analyser.frequencyBinCount));
      sourceNode = activeCtx.createBufferSource();
      sourceNode.buffer = audioBuffer;
      sourceNode.connect(analyser);
      analyser.connect(audioDest);
      // Lock speech start to the exact end of the compact intro card
      sourceNode.start(masterStartCtxTime + timeline.audioOffsetSec);
    }
    if (cinetic.includeAmbientScore) {
      stopAmbient = startHuashuSoundscape(
        activeCtx,
        audioDest,
        cinetic.huashuSoundscape,
        pace.bpm,
        durationSec,
        Boolean(audioBuffer),
        masterStartCtxTime
      );
    }
    if (cinetic.includeDrawingFoley && cinetic.drawingStyle && cinetic.drawingStyle !== 'none') {
      stopFoley = startDrawingFoleyTrack(
        activeCtx,
        audioDest,
        cinetic.drawingStyle,
        durationSec,
        Boolean(audioBuffer),
        masterStartCtxTime
      );
    }
  }

  const barHeight = 58;
  const totalMs = Math.round(durationSec * 1000);
  const fallbackStartTime = performance.now();
  recorder.start(250);

  const drawTitleCard = (kicker: string, title: string, subtitle: string, localT: number, elapsedSec: number) => {
    const enter = easeOutExpo(Math.min(1, localT / 0.32));
    const exit = localT > 0.78 ? 1 - easeInOutQuint((localT - 0.78) / 0.22) : 1;
    const vis = enter * exit;
    const grad = ctx.createLinearGradient(0, 0, W, H);
    grad.addColorStop(0, look.stageBgStart);
    grad.addColorStop(1, look.stageBgEnd);
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, W, H);

    const glowX = W * (0.3 + 0.4 * (0.5 + 0.5 * Math.sin(elapsedSec * 0.5)));
    const rad = ctx.createRadialGradient(glowX, H * 0.42, 20, glowX, H * 0.42, W * 0.55);
    rad.addColorStop(0, `${look.accent}2B`);
    rad.addColorStop(1, 'transparent');
    ctx.fillStyle = rad;
    ctx.fillRect(0, 0, W, H);

    ctx.save();
    ctx.globalAlpha = Math.max(0, Math.min(1, vis));
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillStyle = look.accent;
    ctx.font = '800 14px system-ui, -apple-system, sans-serif';
    ctx.fillText(kicker.toUpperCase(), W / 2, H / 2 - 86 + (1 - enter) * 20);
    const ruleW = 140 * enter;
    ctx.fillRect(W / 2 - ruleW / 2, H / 2 - 58, ruleW, 3);
    ctx.fillStyle = look.textPrimary;
    ctx.font = '900 50px system-ui, -apple-system, sans-serif';
    const lines = wrapCanvasText(ctx, title, W - 200, 2);
    lines.forEach((ln, i) => ctx.fillText(ln, W / 2, H / 2 - 4 + i * 58 + (1 - enter) * 28));
    ctx.fillStyle = look.textMuted;
    ctx.font = '500 20px system-ui, -apple-system, sans-serif';
    const sLines = wrapCanvasText(ctx, subtitle, W - 260, 2);
    sLines.forEach((ln, i) => ctx.fillText(ln, W / 2, H / 2 + 104 + i * 28));
    ctx.restore();
  };

  await new Promise<void>((resolve) => {
    const drawFrame = () => {
      // Single hardware audio clock for drift-free creative film synchronization
      const elapsedSecRaw =
        audioCtx && masterStartCtxTime !== null
          ? Math.max(0, (audioCtx as AudioContext).currentTime - masterStartCtxTime)
          : Math.max(0, (performance.now() - fallbackStartTime) / 1000);
      const elapsedMs = elapsedSecRaw * 1000;
      const elapsedSec = Math.min(durationSec, elapsedSecRaw);
      const segIdx = Math.max(
        0,
        timeline.segments.findIndex((s) => elapsedSec >= s.startSec && elapsedSec < s.endSec)
      );
      const seg = timeline.segments[segIdx] ?? timeline.segments[timeline.segments.length - 1];
      const localT = Math.max(0, Math.min(1, (elapsedSec - seg.startSec) / Math.max(0.01, seg.durationSec)));

      let activeCaption = opts.storyboard.filmSubtitle || opts.storyboard.filmTitle;

      if (seg.kind === 'intro') {
        drawTitleCard(
          opts.isRtl ? 'فيلم إبداعي من المصادر · CINETIC' : 'CREATIVE SOURCE FILM · CINETIC',
          opts.storyboard.filmTitle,
          opts.storyboard.filmSubtitle ||
            (opts.isRtl ? `${scenes.length} مشاهد حركية · ${pace.bpm} BPM` : `${scenes.length} kinetic scenes · ${pace.bpm} BPM`),
          localT,
          elapsedSec
        );
      } else if (seg.kind === 'outro') {
        drawTitleCard(
          opts.isRtl ? 'الخلاصة النهائية' : 'FINALE · GROUNDED IN SOURCES',
          opts.storyboard.filmTitle,
          opts.isRtl
            ? `مُنشأ إبداعياً من ${opts.storyboard.sourceCountUsed} مصدر · ${pace.bpm} BPM`
            : `Synthesized from ${opts.storyboard.sourceCountUsed} source(s) · ${pace.bpm} BPM`,
          localT,
          elapsedSec
        );
      } else {
        const sc = scenes[seg.slideIndex] ?? scenes[0];
        activeCaption = sc.narration || sc.subtitle || sc.headline;
        drawCreativeSceneFrame(
          ctx,
          sc,
          localT,
          elapsedSec,
          W,
          H,
          barHeight,
          look,
          pace.bpm,
          Boolean(opts.isRtl),
          cinetic.includeLetterbox,
          cinetic.huashuArtStyle,
          cinetic.huashuGrammar,
          cinetic.drawingStyle,
          cinetic.drawingDrawOn !== false,
          cinetic.explainerChannel,
          cinetic.explainerAccentOverride,
          sc.backgroundImageDataUrl ? sceneImageMap.get(sc.backgroundImageDataUrl) : undefined
        );
        drawHuashuGrammarOverlay(
          ctx,
          cinetic.huashuGrammar,
          W,
          H,
          barHeight,
          localT,
          elapsedSec,
          look.accent,
          look.accentSecondary
        );
      }

      if (cinetic.includeLetterbox) {
        ctx.fillStyle = '#05080F';
        ctx.fillRect(0, 0, W, 24);
        ctx.fillRect(0, H - barHeight - 16, W, 16);
      }

      if (grainCanvas && look.grainAlpha > 0) {
        ctx.save();
        ctx.globalAlpha = look.grainAlpha;
        const ox = Math.floor(Math.random() * grainCanvas.width);
        const oy = Math.floor(Math.random() * grainCanvas.height);
        for (let gx = -ox; gx < W; gx += grainCanvas.width) {
          for (let gy = -oy; gy < H; gy += grainCanvas.height) {
            ctx.drawImage(grainCanvas, gx, gy);
          }
        }
        ctx.restore();
      }

      if (look.vignetteAlpha > 0) {
        const vig = ctx.createRadialGradient(W / 2, H / 2, W * 0.34, W / 2, H / 2, W * 0.72);
        vig.addColorStop(0, 'transparent');
        vig.addColorStop(1, `rgba(0,0,0,${look.vignetteAlpha})`);
        ctx.fillStyle = vig;
        ctx.fillRect(0, 0, W, H);
      }

      // Caption & progress lower-third
      const beatPhase = ((elapsedSec * pace.bpm) / 60) % 1;
      const beatPulse = Math.pow(1 - beatPhase, 3);
      ctx.fillStyle = look.barBg;
      ctx.fillRect(0, H - barHeight, W, barHeight);
      ctx.fillStyle = look.barTrack;
      ctx.fillRect(0, H - barHeight, W, 4);
      ctx.fillStyle = beatPulse > 0.7 ? look.accentSecondary : look.accent;
      ctx.fillRect(0, H - barHeight, W * (elapsedSec / durationSec), 4);

      ctx.fillStyle = look.textPrimary;
      ctx.font = '600 14px system-ui, -apple-system, sans-serif';
      ctx.textBaseline = 'middle';
      ctx.textAlign = opts.isRtl ? 'right' : 'left';
      ctx.fillText(
        activeCaption.slice(0, 88),
        opts.isRtl ? W - 24 : 24,
        H - barHeight / 2 + 2
      );

      ctx.fillStyle = look.textMuted;
      ctx.font = '600 11px monospace';
      ctx.textAlign = opts.isRtl ? 'left' : 'right';
      const rightLabel =
        seg.kind === 'slide'
          ? `${seg.slideIndex + 1}/${scenes.length} · ${pace.bpm} BPM`
          : `CREATIVE · ${pace.bpm} BPM`;
      ctx.fillText(rightLabel, opts.isRtl ? 24 : W - 24, H - barHeight / 2 + 2);
      const meterX = opts.isRtl ? 190 : W - 235;
      drawLiveAudioMeter(
        ctx,
        analyser,
        freqData,
        meterX,
        H - barHeight / 2 + 2,
        look.accent,
        Boolean(audioBuffer && elapsedSec >= timeline.audioOffsetSec)
      );

      const pct = Math.min(99, 8 + Math.round((elapsedMs / totalMs) * 91));
      opts.onProgress?.(
        pct,
        opts.isRtl
          ? `تسجيل الفيلم الإبداعي (${Math.round(elapsedSec)}/${Math.round(durationSec)} ث)`
          : `Recording creative film (${Math.round(elapsedSec)}/${Math.round(durationSec)}s)`
      );

      if (elapsedMs >= totalMs) {
        resolve();
        return;
      }
      requestAnimationFrame(drawFrame);
    };
    requestAnimationFrame(drawFrame);
  });

  if (sourceNode) {
    try {
      sourceNode.stop();
    } catch {
      // ignore
    }
  }
  stopAmbient?.();
  stopFoley?.();
  recorder.stop();
  let blob = await donePromise;
  let finalMime = mimeType;
  let extension: VideoOutputFormat = resolveVideoFileExtension(mimeType);
  if (audioCtx) {
    await (audioCtx as AudioContext).close().catch(() => {});
  }
  canvasStream.getTracks().forEach((t) => t.stop());

  const hadVoice = Boolean(audioBuffer);
  const hadMusic = Boolean(musicBuffer || (!musicBuffer && cinetic.includeAmbientScore));
  const shouldMuxOrConvert =
    (opts.cinetic?.outputFormat ?? 'mp4') === 'mp4' &&
    (extension !== 'mp4' || Boolean(mixedAudioBlob));
  if (shouldMuxOrConvert) {
    opts.onProgress?.(
      94,
      opts.isRtl
        ? 'جارٍ تحويل الفيديو ودمج الصوت والموسيقى في MP4…'
        : 'Muxing voice & music into MP4 (H.264 · AAC)…'
    );
    try {
      const mp4 = await convertVideoBlobToMp4(blob, {
        isRtl: opts.isRtl,
        audioBlob: mixedAudioBlob,
        onStatus: (msg) => opts.onProgress?.(96, msg),
      });
      blob = mp4.blob;
      finalMime = mp4.mimeType;
      extension = mp4.extension;
    } catch {
      // Keep valid recorded WebM if MP4 encoder is temporarily unavailable
    }
  }
  mixedAudioBlob = null;

  opts.onProgress?.(
    100,
    opts.isRtl
      ? `الفيلم الإبداعي جاهز (${extension.toUpperCase()})!`
      : `Creative film ready (${extension.toUpperCase()})!`
  );

  return {
    blob,
    url: URL.createObjectURL(blob),
    mimeType: finalMime,
    extension,
    durationSec,
    bpm: pace.bpm,
    hasVoice: hadVoice,
    hasMusic: hadMusic,
  };
}

export async function generateCreativeContactSheet(
  storyboard: CineticCreativeStoryboard,
  config: CineticFilmConfig,
  hasAudio: boolean,
  isRtl: boolean
): Promise<{ blob: Blob; url: string }> {
  const scenes = storyboard.scenes.slice(0, 24);
  if (scenes.length === 0) throw new Error('No creative scenes available.');

  const look = CINETIC_LOOK_PRESETS[config.look];
  const pace = CINETIC_PACE_PRESETS[config.pace];
  const slidesLike = creativeStoryboardToSlidesLike(storyboard);
  const timeline = buildCineticTimeline(slidesLike, undefined, config);
  const lint = lintCineticFilm(slidesLike, config, hasAudio);

  const cols = 3;
  const rows = Math.ceil(scenes.length / cols);
  const thumbW = 360;
  const thumbH = 202;
  const gap = 24;
  const headerH = 96;
  const W = cols * thumbW + (cols + 1) * gap;
  const H = headerH + rows * (thumbH + 46) + gap;

  const canvas = document.createElement('canvas');
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext('2d');
  if (!ctx) throw new Error('Canvas unavailable.');

  ctx.fillStyle = look.stageBgStart;
  ctx.fillRect(0, 0, W, H);

  ctx.fillStyle = look.textPrimary;
  ctx.font = '800 24px system-ui, -apple-system, sans-serif';
  ctx.textAlign = isRtl ? 'right' : 'left';
  ctx.fillText(
    `${storyboard.filmTitle} — Creative Contact Sheet`,
    isRtl ? W - gap : gap,
    40
  );
  ctx.fillStyle = look.accent;
  ctx.font = '600 14px monospace';
  ctx.fillText(
    `LINT ${lint.score}/100 (${lint.grade})  ·  ${pace.bpm} BPM  ·  ${timeline.totalSec.toFixed(1)}s  ·  ${scenes.length} creative scenes`,
    isRtl ? W - gap : gap,
    68
  );

  const sheetImageMap = await preloadCreativeSceneImages(scenes);
  const off = document.createElement('canvas');
  off.width = 1280;
  off.height = 720;
  const octx = off.getContext('2d');

  for (let i = 0; i < scenes.length; i++) {
    const col = i % cols;
    const row = Math.floor(i / cols);
    const x = gap + col * (thumbW + gap);
    const y = headerH + row * (thumbH + 46);

    if (octx) {
      const scBg = scenes[i].backgroundImageDataUrl;
      drawCreativeSceneFrame(
        octx,
        scenes[i],
        0.55,
        i * 1.3,
        1280,
        720,
        0,
        look,
        pace.bpm,
        isRtl,
        false,
        config.huashuArtStyle,
        config.huashuGrammar,
        config.drawingStyle,
        false,
        config.explainerChannel,
        config.explainerAccentOverride,
        scBg ? sheetImageMap.get(scBg) : undefined
      );
    }

    ctx.save();
    drawRoundedRect(ctx, x, y, thumbW, thumbH, 10);
    ctx.clip();
    ctx.drawImage(off, x, y, thumbW, thumbH);
    ctx.restore();

    ctx.strokeStyle = look.frameBorder;
    ctx.lineWidth = 1.5;
    drawRoundedRect(ctx, x, y, thumbW, thumbH, 10);
    ctx.stroke();

    ctx.fillStyle = look.textPrimary;
    ctx.font = '700 12px system-ui, sans-serif';
    ctx.textAlign = 'left';
    ctx.fillText(`${scenes[i].act} · ${scenes[i].layout} · [${scenes[i].sourceRef}]`, x, y + thumbH + 18);

    ctx.fillStyle = look.textMuted;
    ctx.font = '500 12px system-ui, sans-serif';
    ctx.fillText(scenes[i].headline.slice(0, 42), x, y + thumbH + 34);
  }

  const blob = await new Promise<Blob>((resolve, reject) => {
    canvas.toBlob((b) => (b ? resolve(b) : reject(new Error('PNG export failed'))), 'image/png');
  });
  return { blob, url: URL.createObjectURL(blob) };
}

/**
 * Joins creative storyboard scene narrations (falling back to headlines/subtitles)
 * into a clean voiceover script suitable for free TTS synthesis.
 */
export function buildCreativeStoryboardNarration(
  storyboard: Pick<CineticCreativeStoryboard, 'filmTitle' | 'scenes'>
): string {
  const parts = (storyboard.scenes || [])
    .map((sc) => {
      const nar = String(sc.narration || '').trim();
      if (nar) return nar;
      return [sc.headline, sc.subtitle].filter(Boolean).join('. ').trim();
    })
    .filter(Boolean);
  if (parts.length > 0) return parts.join('\n\n').slice(0, 6000);
  return String(storyboard.filmTitle || '').trim();
}

/**
 * Builds a concise narration summary directly from a generated CourseBlueprint's
 * modules and lessons if the optional AI script endpoint is busy or returns empty.
 */
export function buildCourseFallbackNarration(course: {
  title?: string;
  description?: string;
  modules?: Array<{ title?: string; summary?: string; lessons?: Array<{ title?: string; bullets?: string[] }> }>;
}): string {
  const lines: string[] = [];
  if (course.title) lines.push(course.title.trim());
  if (course.description) lines.push(course.description.trim());
  for (const m of (course.modules || []).slice(0, 8)) {
    const modBits = [m.title?.trim(), m.summary?.trim()].filter(Boolean);
    if (modBits.length > 0) lines.push(modBits.join('. '));
    const firstLesson = m.lessons?.[0];
    if (firstLesson?.bullets?.length) {
      lines.push(firstLesson.bullets.slice(0, 2).join('. '));
    }
  }
  return lines.filter(Boolean).join('\n\n').slice(0, 6000);
}
