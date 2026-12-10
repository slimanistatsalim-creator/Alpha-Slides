import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  Check,
  ChevronLeft,
  ChevronRight,
  Clock,
  Eraser,
  ExternalLink,
  Film,
  Grid,
  Highlighter,
  Mic,
  Monitor,
  Music,
  Pause,
  Pen,
  Play,
  Pointer,
  Repeat,
  RotateCcw,
  Square,
  X,
} from 'lucide-react';
import {
  computeSlideAnimationSchedule,
  resolveElementAnimationStyle,
} from '../core/animationEngine';
import { getImageFilterCss, getImageFrameStyle, getTextEffectStyle } from '../core/canvaCatalog';
import { renderSlideToSvg } from '../core/exportEngine';
import { formatLatexToUnicode } from '../core/mathRenderer';
import {
  formatRehearsalDuration,
  mergeSlideshowSettings,
  resolvePlayableSlides,
} from '../core/slideshowEngine';
import { playTransitionSound, resolveTransitionCss } from '../core/transitionEngine';
import { Presentation, Slide, SlideElement } from '../core/types';
import { AlphaSlidesLogo } from './AlphaSlidesLogo';
import { ChartRenderer } from './ChartRenderer';
import { RenderShapeSvgNode } from './SlideCanvas';

interface SlideshowModalProps {
  presentation: Presentation;
  initialSlideIndex: number;
  presenterMode: boolean;
  mode?: 'present' | 'rehearse' | 'record';
  customShowId?: string;
  onSaveRehearsedTimings?: (timingsBySlideId: Record<string, number>) => void;
  onAttachRecordedAudio?: (slideId: string, dataUrl: string, title: string) => void;
  onClose: () => void;
}

type PointerTool = 'none' | 'laser' | 'pen' | 'highlighter';

interface InkStroke {
  points: { x: number; y: number }[];
  color: string;
  width: number;
  opacity: number;
}

const PEN_COLOR_SWATCHES = ['#EF4444', '#3B82F6', '#10B981', '#FACC15', '#FFFFFF'];

export const SlideshowModal: React.FC<SlideshowModalProps> = ({
  presentation,
  initialSlideIndex,
  presenterMode: initialPresenterMode,
  mode = 'present',
  customShowId,
  onSaveRehearsedTimings,
  onAttachRecordedAudio,
  onClose,
}) => {
  const settings = useMemo(
    () => mergeSlideshowSettings(presentation.slideshowSettings),
    [presentation.slideshowSettings]
  );

  const playableSlides = useMemo(
    () => resolvePlayableSlides(presentation, customShowId),
    [presentation, customShowId]
  );

  const initialSlideId = presentation.slides[initialSlideIndex]?.id;
  const resolvedStart = Math.max(
    0,
    playableSlides.findIndex((s) => s.id === initialSlideId)
  );

  const [index, setIndex] = useState(resolvedStart);
  const [presenterMode, setPresenterMode] = useState(initialPresenterMode);
  const [blackScreen, setBlackScreen] = useState(false);
  const [paused, setPaused] = useState(false);
  const [elapsedSec, setElapsedSec] = useState(0);
  const [showSlideGrid, setShowSlideGrid] = useState(false);

  const [tool, setTool] = useState<PointerTool>('none');
  const [penColor, setPenColor] = useState(settings.penColor);
  const [laserPos, setLaserPos] = useState<{ x: number; y: number } | null>(null);
  const [strokesBySlide, setStrokesBySlide] = useState<Record<string, InkStroke[]>>({});
  const activeStrokeRef = useRef<InkStroke | null>(null);
  const [, setStrokeTick] = useState(0);

  // Rehearsal timings state
  const [slideElapsedMs, setSlideElapsedMs] = useState(0);
  const recordedTimingsRef = useRef<Record<string, number>>({});

  // Narration recording state
  const [isMicRecording, setIsMicRecording] = useState(false);
  const [micError, setMicError] = useState<string | null>(null);
  const [recordedClipsCount, setRecordedClipsCount] = useState(0);
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const micStreamRef = useRef<MediaStream | null>(null);

  const slide = playableSlides[index] ?? playableSlides[0];
  const nextSlide = playableSlides[index + 1];

  const [clickStep, setClickStep] = useState(0);
  const [clickedElementIds, setClickedElementIds] = useState<Set<string>>(() => new Set());
  const [activeExternalLink, setActiveExternalLink] = useState<string | null>(null);

  const animSchedule = useMemo(() => computeSlideAnimationSchedule(slide.elements), [slide]);
  const effectiveClickSteps = settings.showWithoutAnimation ? 0 : animSchedule.totalClickSteps;

  useEffect(() => {
    setClickStep(0);
    setClickedElementIds(new Set());
    setActiveExternalLink(null);
    setSlideElapsedMs(0);
    if (!settings.showWithoutNarration) {
      playTransitionSound(slide.transition.sound);
    }
  }, [slide.id, slide.transition.sound, settings.showWithoutNarration]);

  // Rehearsal slide timer tick
  useEffect(() => {
    if (mode !== 'rehearse' || paused || blackScreen || showSlideGrid) return;
    const timer = setInterval(() => {
      setSlideElapsedMs((ms) => ms + 250);
    }, 250);
    return () => clearInterval(timer);
  }, [mode, paused, blackScreen, showSlideGrid]);

  const stopMicRecording = useCallback(() => {
    const rec = mediaRecorderRef.current;
    if (rec && rec.state !== 'inactive') {
      try {
        rec.stop();
      } catch {
        // ignore
      }
    }
    if (micStreamRef.current) {
      micStreamRef.current.getTracks().forEach((t) => t.stop());
      micStreamRef.current = null;
    }
    mediaRecorderRef.current = null;
    setIsMicRecording(false);
  }, []);

  useEffect(() => {
    return () => {
      stopMicRecording();
    };
  }, [stopMicRecording]);

  const startMicRecording = async () => {
    if (isMicRecording) {
      stopMicRecording();
      return;
    }
    setMicError(null);
    if (!navigator.mediaDevices || typeof navigator.mediaDevices.getUserMedia !== 'function') {
      setMicError('Microphone recording is unavailable in this browser context.');
      return;
    }
    const targetSlideId = slide.id;
    const targetSlideNum = index + 1;
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const chunks: Blob[] = [];
      const recorder = new MediaRecorder(stream);
      micStreamRef.current = stream;
      mediaRecorderRef.current = recorder;
      recorder.ondataavailable = (ev) => {
        if (ev.data && ev.data.size > 0) chunks.push(ev.data);
      };
      recorder.onstop = () => {
        stream.getTracks().forEach((t) => t.stop());
        micStreamRef.current = null;
        mediaRecorderRef.current = null;
        setIsMicRecording(false);
        if (chunks.length === 0) return;
        const blob = new Blob(chunks, { type: recorder.mimeType || 'audio/webm' });
        const reader = new FileReader();
        reader.onload = () => {
          const dataUrl = String(reader.result ?? '');
          if (dataUrl) {
            onAttachRecordedAudio?.(targetSlideId, dataUrl, `Slide ${targetSlideNum} Narration`);
            setRecordedClipsCount((c) => c + 1);
          }
        };
        reader.readAsDataURL(blob);
      };
      recorder.start();
      setIsMicRecording(true);
    } catch {
      setIsMicRecording(false);
      setMicError('Microphone permission denied or blocked inside preview iframe.');
    }
  };

  const snapshotCurrentSlideTiming = useCallback(() => {
    if (mode === 'rehearse') {
      recordedTimingsRef.current[slide.id] = Math.max(1000, slideElapsedMs);
    }
  }, [mode, slide.id, slideElapsedMs]);

  const navigateToSlideIndex = useCallback(
    (nextIdx: number) => {
      snapshotCurrentSlideTiming();
      if (isMicRecording) stopMicRecording();
      setIndex(nextIdx);
    },
    [snapshotCurrentSlideTiming, isMicRecording, stopMicRecording]
  );

  const finishRehearsalAndExit = useCallback(() => {
    snapshotCurrentSlideTiming();
    onSaveRehearsedTimings?.({ ...recordedTimingsRef.current });
    onClose();
  }, [snapshotCurrentSlideTiming, onSaveRehearsedTimings, onClose]);

  const handleCloseModal = useCallback(() => {
    if (isMicRecording) stopMicRecording();
    onClose();
  }, [isMicRecording, stopMicRecording, onClose]);

  const advancePresentation = useCallback(() => {
    if (clickStep < effectiveClickSteps) {
      setClickStep((c) => c + 1);
    } else if (index < playableSlides.length - 1) {
      navigateToSlideIndex(Math.min(playableSlides.length - 1, index + 1));
    } else if (settings.loopUntilEsc && mode === 'present') {
      navigateToSlideIndex(0);
    }
  }, [
    clickStep,
    effectiveClickSteps,
    index,
    playableSlides.length,
    navigateToSlideIndex,
    settings.loopUntilEsc,
    mode,
  ]);

  useEffect(() => {
    const autoMs = slide.transition.autoAdvanceAfterMs ?? 0;
    if (mode !== 'present' || !settings.useTimings || paused || blackScreen || showSlideGrid || autoMs <= 0) {
      return;
    }
    const hasMoreCues = clickStep < effectiveClickSteps;
    const hasNextSlide = index < playableSlides.length - 1 || settings.loopUntilEsc;
    if (!hasMoreCues && !hasNextSlide) return;
    const timer = setTimeout(() => {
      advancePresentation();
    }, autoMs);
    return () => clearTimeout(timer);
  }, [
    mode,
    settings.useTimings,
    settings.loopUntilEsc,
    slide.id,
    slide.transition.autoAdvanceAfterMs,
    paused,
    blackScreen,
    showSlideGrid,
    clickStep,
    effectiveClickSteps,
    index,
    playableSlides.length,
    advancePresentation,
  ]);

  const rewindPresentation = useCallback(() => {
    if (clickStep > 0) {
      setClickStep((c) => Math.max(0, c - 1));
    } else if (index > 0) {
      navigateToSlideIndex(Math.max(0, index - 1));
    }
  }, [clickStep, index, navigateToSlideIndex]);

  useEffect(() => {
    const timer = setInterval(() => {
      if (!paused) setElapsedSec((s) => s + 1);
    }, 1000);
    return () => clearInterval(timer);
  }, [paused]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (showSlideGrid) setShowSlideGrid(false);
        else handleCloseModal();
      } else if (e.key === 'ArrowRight' || e.key === ' ' || e.key === 'Enter') {
        e.preventDefault();
        advancePresentation();
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        rewindPresentation();
      } else if (e.key.toLowerCase() === 'b') {
        setBlackScreen((b) => !b);
      } else if (e.key.toLowerCase() === 'p') {
        setPaused((p) => !p);
      } else if (e.key.toLowerCase() === 'l') {
        setTool((t) => (t === 'laser' ? 'none' : 'laser'));
      } else if (e.key.toLowerCase() === 'd') {
        setTool((t) => (t === 'pen' ? 'none' : 'pen'));
      } else if (e.key.toLowerCase() === 'h') {
        setTool((t) => (t === 'highlighter' ? 'none' : 'highlighter'));
      } else if (e.key.toLowerCase() === 'e') {
        setStrokesBySlide((prev) => ({ ...prev, [slide.id]: [] }));
      } else if (e.key.toLowerCase() === 'g') {
        setShowSlideGrid((g) => !g);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [
    showSlideGrid,
    slide.id,
    handleCloseModal,
    advancePresentation,
    rewindPresentation,
  ]);

  const formattedClock = useMemo(() => {
    const m = Math.floor(elapsedSec / 60);
    const s = elapsedSec % 60;
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  }, [elapsedSec]);

  const getTransitionAnim = (s: Slide): React.CSSProperties => {
    return resolveTransitionCss(s.transition, true);
  };

  const getElAnim = (el: SlideElement, targetSlideId: string): React.CSSProperties => {
    if (settings.showWithoutAnimation || targetSlideId !== slide.id) return {};
    return resolveElementAnimationStyle(el, animSchedule.byElementId[el.id], {
      active: true,
      currentClickStep: clickStep,
      clickedElementIds,
    });
  };

  const nextSlideSvg = useMemo(() => {
    if (!nextSlide) return null;
    return `data:image/svg+xml;utf8,${encodeURIComponent(renderSlideToSvg(nextSlide, presentation))}`;
  }, [nextSlide, presentation]);

  const toStageCoords = (e: React.PointerEvent<SVGSVGElement>): { x: number; y: number } => {
    const rect = e.currentTarget.getBoundingClientRect();
    const { width, height } = presentation.dimensions;
    return {
      x: ((e.clientX - rect.left) / rect.width) * width,
      y: ((e.clientY - rect.top) / rect.height) * height,
    };
  };

  const handleStagePointerDown = (e: React.PointerEvent<SVGSVGElement>) => {
    if (tool !== 'pen' && tool !== 'highlighter') return;
    const pt = toStageCoords(e);
    activeStrokeRef.current = {
      points: [pt],
      color: tool === 'pen' ? penColor : '#FACC15',
      width: tool === 'pen' ? 4 : 18,
      opacity: tool === 'pen' ? 0.95 : 0.45,
    };
    setStrokeTick((t) => t + 1);
  };

  const handleStagePointerMove = (e: React.PointerEvent<SVGSVGElement>) => {
    const pt = toStageCoords(e);
    if (tool === 'laser') {
      setLaserPos(pt);
    }
    if (activeStrokeRef.current) {
      activeStrokeRef.current.points.push(pt);
      setStrokeTick((t) => t + 1);
    }
  };

  const handleStagePointerUp = () => {
    if (activeStrokeRef.current) {
      const finished = activeStrokeRef.current;
      activeStrokeRef.current = null;
      setStrokesBySlide((prev) => ({
        ...prev,
        [slide.id]: [...(prev[slide.id] ?? []), finished],
      }));
    }
  };

  const renderSlideStage = (targetSlide: Slide) => {
    const { width, height } = presentation.dimensions;
    const sorted = [...targetSlide.elements].sort((a, b) => a.zIndex - b.zIndex);
    const savedStrokes = strokesBySlide[targetSlide.id] ?? [];
    const currentStrokes =
      activeStrokeRef.current && targetSlide.id === slide.id
        ? [...savedStrokes, activeStrokeRef.current]
        : savedStrokes;

    const actualSlideNumber =
      Math.max(0, presentation.slides.findIndex((s) => s.id === targetSlide.id)) + 1;
    const hf = presentation.headerFooter;
    const showHf = hf && !(hf.skipTitleSlide && actualSlideNumber === 1);

    return (
      <div
        key={targetSlide.id}
        onClick={() => {
          if (tool !== 'none') return;
          if (targetSlide.transition.advanceOnClick !== false) {
            advancePresentation();
          }
        }}
        className={`relative w-full h-full overflow-hidden shadow-2xl ${
          tool === 'none' && targetSlide.transition.advanceOnClick !== false ? 'cursor-pointer' : ''
        }`}
        style={{
          backgroundColor: targetSlide.backgroundColor || '#FFFFFF',
          backgroundImage: targetSlide.backgroundGradient || undefined,
          ...getTransitionAnim(targetSlide),
        }}
      >
        <svg
          viewBox={`0 0 ${width} ${height}`}
          className={`w-full h-full ${tool === 'laser' ? 'cursor-none' : tool === 'pen' || tool === 'highlighter' ? 'cursor-crosshair' : ''}`}
          onPointerDown={handleStagePointerDown}
          onPointerMove={handleStagePointerMove}
          onPointerUp={handleStagePointerUp}
          onPointerLeave={() => {
            setLaserPos(null);
            handleStagePointerUp();
          }}
        >
          <foreignObject x="0" y="0" width={width} height={height}>
            <div
              className="relative w-full h-full"
              style={{
                backgroundColor: targetSlide.backgroundColor,
                backgroundImage: targetSlide.backgroundGradient || undefined,
              }}
            >
              {targetSlide.backgroundImageUrl && (
                <>
                  <img
                    src={targetSlide.backgroundImageUrl}
                    alt="Slide Background"
                    className="absolute inset-0 w-full h-full object-cover pointer-events-none"
                  />
                  {(targetSlide.backgroundOverlay ?? 0) > 0 && (
                    <div
                      className="absolute inset-0 pointer-events-none"
                      style={{
                        backgroundColor: '#0F172A',
                        opacity: Math.min(0.85, targetSlide.backgroundOverlay ?? 0),
                      }}
                    />
                  )}
                </>
              )}
              {sorted.map((el) => {
                const transformParts = [`rotate(${el.rotation || 0}deg)`];
                if (el.flipX) transformParts.push('scaleX(-1)');
                if (el.flipY) transformParts.push('scaleY(-1)');
                const cue = animSchedule.byElementId[el.id];
                const isSelfClickTrigger = cue?.isElementClickTrigger;
                const hasLink = Boolean(el.linkAction || el.linkSlideId || el.linkUrl);
                return (
                  <div
                    key={el.id}
                    onClick={(e) => {
                      if (tool !== 'none') return;
                      if (isSelfClickTrigger) {
                        e.stopPropagation();
                        setClickedElementIds((prev) => {
                          const next = new Set(prev);
                          next.add(el.id);
                          return next;
                        });
                      }
                      if (el.linkAction) {
                        e.stopPropagation();
                        if (el.linkAction === 'first') navigateToSlideIndex(0);
                        else if (el.linkAction === 'last') navigateToSlideIndex(playableSlides.length - 1);
                        else if (el.linkAction === 'prev') navigateToSlideIndex(Math.max(0, index - 1));
                        else if (el.linkAction === 'next')
                          navigateToSlideIndex(Math.min(playableSlides.length - 1, index + 1));
                        return;
                      }
                      if (el.linkSlideId) {
                        e.stopPropagation();
                        const dest = playableSlides.findIndex((s) => s.id === el.linkSlideId);
                        if (dest >= 0) navigateToSlideIndex(dest);
                        return;
                      }
                      if (el.linkUrl && /^https?:\/\//i.test(el.linkUrl)) {
                        e.stopPropagation();
                        setActiveExternalLink(el.linkUrl);
                      }
                    }}
                    className={hasLink || isSelfClickTrigger ? 'cursor-pointer' : undefined}
                    style={{
                      position: 'absolute',
                      left: el.x,
                      top: el.y,
                      width: el.width,
                      height: el.height,
                      transform: transformParts.join(' '),
                      opacity: el.opacity ?? 1,
                      filter: el.shadow ? 'drop-shadow(0 6px 12px rgba(15,23,42,0.18))' : undefined,
                      ...getElAnim(el, targetSlide.id),
                    }}
                  >
                    {el.type === 'text' && (
                      <div
                        dir={el.textDirection ?? (el.align === 'right' ? 'rtl' : 'auto')}
                        className="w-full h-full px-2 py-1.5 rounded-md whitespace-pre-wrap"
                        style={{
                          backgroundColor: el.backgroundColor,
                          fontFamily: el.fontFamily,
                          fontSize: el.fontSize,
                          fontWeight: el.fontWeight,
                          fontStyle: el.italic ? 'italic' : 'normal',
                          textDecoration:
                            [el.underline ? 'underline' : '', el.strikethrough ? 'line-through' : '']
                              .filter(Boolean)
                              .join(' ') || 'none',
                          color: el.color,
                          textAlign: el.align,
                          lineHeight: el.lineHeight,
                          ...getTextEffectStyle(el),
                        }}
                      >
                        {el.text
                          .split(/\r?\n/)
                          .map((l, idx) =>
                            el.listStyle === 'bullet' && l.trim()
                              ? `• ${l}`
                              : el.listStyle === 'number' && l.trim()
                                ? `${idx + 1}. ${l}`
                                : l
                          )
                          .join('\n')}
                      </div>
                    )}
                    {el.type === 'shape' && <RenderShapeSvgNode el={el} />}
                    {el.type === 'image' && (
                      <img
                        src={el.src}
                        alt={el.alt}
                        referrerPolicy="no-referrer"
                        className="w-full h-full"
                        style={{
                          ...getImageFrameStyle(el),
                          filter: getImageFilterCss(el),
                        }}
                      />
                    )}
                    {el.type === 'chart' && <ChartRenderer element={el} />}
                    {el.type === 'equation' && (
                      <div
                        className="w-full h-full flex items-center justify-center rounded-lg"
                        style={{
                          backgroundColor: el.backgroundColor,
                          color: el.color,
                          fontSize: el.fontSize,
                          fontFamily: 'Georgia, serif',
                          fontStyle: 'italic',
                        }}
                      >
                        {formatLatexToUnicode(el.latex)}
                      </div>
                    )}
                    {el.type === 'table' && (
                      <table className="w-full h-full border-collapse table-fixed" style={{ fontSize: el.fontSize }}>
                        <tbody>
                          {el.rows.map((r, ri) => {
                            const isHdr = el.headerRow && ri === 0;
                            const isOddBand = el.bandedRows && !isHdr && ri % 2 === 1;
                            const bg = isHdr ? el.headerBg : isOddBand ? el.bandedBg || '#F1F5F9' : el.cellBg;
                            return (
                              <tr key={ri}>
                                {r.map((cell, ci) => (
                                  <td
                                    key={ci}
                                    className="px-2 py-1 border"
                                    style={{
                                      backgroundColor: bg,
                                      color: isHdr ? el.headerColor : el.cellColor,
                                      borderColor: el.borderColor,
                                      fontWeight: isHdr ? 600 : 400,
                                    }}
                                  >
                                    {cell}
                                  </td>
                                ))}
                              </tr>
                            );
                          })}
                        </tbody>
                      </table>
                    )}
                    {el.type === 'media' && (
                      <div
                        onClick={(e) => e.stopPropagation()}
                        className="w-full h-full rounded-lg border border-slate-700 bg-slate-900 text-slate-100 flex flex-col justify-between p-2.5"
                      >
                        <div className="flex items-center gap-1.5 text-[11px] font-medium">
                          {el.mediaKind === 'audio' ? (
                            <Music className="w-3.5 h-3.5 text-sky-400" />
                          ) : (
                            <Film className="w-3.5 h-3.5 text-sky-400" />
                          )}
                          <span className="truncate">{el.title}</span>
                        </div>
                        {el.mediaKind === 'audio' ? (
                          <audio
                            controls={settings.showMediaControls}
                            muted={settings.showWithoutNarration || !settings.playNarrations}
                            src={el.src}
                            className="w-full h-8"
                          />
                        ) : (
                          <video
                            controls={settings.showMediaControls}
                            muted={settings.showWithoutNarration}
                            src={el.src}
                            className="w-full flex-1 min-h-0 rounded object-contain bg-black"
                          />
                        )}
                      </div>
                    )}
                  </div>
                );
              })}

              {showHf && (
                <div
                  className="absolute inset-x-9 bottom-3 flex items-center justify-between text-[11px] pointer-events-none opacity-80"
                  style={{ color: presentation.theme.secondaryText }}
                >
                  <span>{hf.showDate ? hf.dateText : ''}</span>
                  <span>{hf.showFooter ? hf.footerText : ''}</span>
                  <span className="font-mono tabular-nums">{hf.showSlideNumber ? actualSlideNumber : ''}</span>
                </div>
              )}
            </div>
          </foreignObject>

          {/* Live Ink Strokes */}
          {currentStrokes.map((st, sIdx) => (
            <polyline
              key={sIdx}
              fill="none"
              stroke={st.color}
              strokeWidth={st.width}
              strokeOpacity={st.opacity}
              strokeLinecap="round"
              strokeLinejoin="round"
              points={st.points.map((p) => `${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(' ')}
              className="pointer-events-none"
            />
          ))}

          {/* Live Laser Pointer */}
          {tool === 'laser' && laserPos && (
            <g className="pointer-events-none">
              <circle cx={laserPos.x} cy={laserPos.y} r="13" fill="#EF4444" fillOpacity="0.25" />
              <circle cx={laserPos.x} cy={laserPos.y} r="5.5" fill="#EF4444" stroke="#FFFFFF" strokeWidth="1.5" />
            </g>
          )}
        </svg>
      </div>
    );
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-950 text-slate-100 flex flex-col">
      {/* Control Strip */}
      <div className="flex items-center justify-between px-5 py-2.5 bg-slate-900 border-b border-slate-800 text-xs gap-3 overflow-x-auto">
        <div className="flex items-center gap-3 shrink-0">
          <AlphaSlidesLogo size={20} />
          <span className="font-semibold text-white truncate max-w-[200px]">{presentation.title}</span>
          <span className="font-mono tabular-nums text-slate-400">
            Slide {index + 1} / {playableSlides.length}
          </span>
          <span className="font-mono tabular-nums text-sky-400">{formattedClock}</span>
        </div>

        <div className="flex items-center gap-1.5 shrink-0">
          <button
            onClick={() => setTool((t) => (t === 'laser' ? 'none' : 'laser'))}
            className={`inline-flex items-center gap-1 px-2.5 py-1 rounded ${
              tool === 'laser' ? 'bg-rose-600 text-white' : 'bg-slate-800 hover:bg-slate-700'
            }`}
            title="Laser Pointer (L)"
          >
            <Pointer className="w-3.5 h-3.5" /> Laser
          </button>
          <button
            onClick={() => setTool((t) => (t === 'pen' ? 'none' : 'pen'))}
            className={`inline-flex items-center gap-1 px-2.5 py-1 rounded ${
              tool === 'pen' ? 'bg-blue-600 text-white' : 'bg-slate-800 hover:bg-slate-700'
            }`}
            title="Pen Draw (D)"
          >
            <Pen className="w-3.5 h-3.5" /> Pen
          </button>
          {tool === 'pen' && (
            <div className="inline-flex items-center gap-1 px-1.5 py-1 rounded bg-slate-800">
              {PEN_COLOR_SWATCHES.map((swatch) => (
                <button
                  key={swatch}
                  onClick={() => setPenColor(swatch)}
                  className={`w-3.5 h-3.5 rounded-full border ${
                    penColor === swatch ? 'border-white scale-110' : 'border-slate-600'
                  }`}
                  style={{ backgroundColor: swatch }}
                  title={`Pen Color ${swatch}`}
                />
              ))}
            </div>
          )}
          <button
            onClick={() => setTool((t) => (t === 'highlighter' ? 'none' : 'highlighter'))}
            className={`inline-flex items-center gap-1 px-2.5 py-1 rounded ${
              tool === 'highlighter' ? 'bg-amber-500 text-slate-950 font-medium' : 'bg-slate-800 hover:bg-slate-700'
            }`}
            title="Highlighter (H)"
          >
            <Highlighter className="w-3.5 h-3.5" /> Highlight
          </button>
          {(strokesBySlide[slide.id]?.length ?? 0) > 0 && (
            <button
              onClick={() => setStrokesBySlide((prev) => ({ ...prev, [slide.id]: [] }))}
              className="inline-flex items-center gap-1 px-2.5 py-1 rounded bg-slate-800 hover:bg-slate-700"
              title="Clear Ink (E)"
            >
              <Eraser className="w-3.5 h-3.5" /> Clear Ink
            </button>
          )}
          <span className="h-4 w-px bg-slate-800 mx-1" />
          <button
            onClick={() => setShowSlideGrid((g) => !g)}
            className={`inline-flex items-center gap-1 px-2.5 py-1 rounded ${
              showSlideGrid ? 'bg-blue-600 text-white' : 'bg-slate-800 hover:bg-slate-700'
            }`}
            title="All Slides Jump Grid (G)"
          >
            <Grid className="w-3.5 h-3.5" /> Slides
          </button>
          <button
            onClick={() => setPaused((p) => !p)}
            className="inline-flex items-center gap-1 px-2.5 py-1 rounded bg-slate-800 hover:bg-slate-700"
            title="Pause/Resume Timer (P)"
          >
            {paused ? <Play className="w-3.5 h-3.5" /> : <Pause className="w-3.5 h-3.5" />}
            {paused ? 'Resume' : 'Pause'}
          </button>
          <button
            onClick={() => setElapsedSec(0)}
            className="inline-flex items-center gap-1 px-2.5 py-1 rounded bg-slate-800 hover:bg-slate-700"
            title="Reset Timer"
          >
            <RotateCcw className="w-3.5 h-3.5" /> Reset
          </button>
          <button
            onClick={() => setBlackScreen((b) => !b)}
            className={`inline-flex items-center gap-1 px-2.5 py-1 rounded ${
              blackScreen ? 'bg-amber-600 text-white' : 'bg-slate-800 hover:bg-slate-700'
            }`}
            title="Toggle Black Screen (B)"
          >
            <Square className="w-3.5 h-3.5" /> Blackout
          </button>
          <button
            onClick={() => setPresenterMode((m) => !m)}
            className={`inline-flex items-center gap-1 px-2.5 py-1 rounded ${
              presenterMode ? 'bg-blue-600 text-white' : 'bg-slate-800 hover:bg-slate-700'
            }`}
          >
            <Monitor className="w-3.5 h-3.5" /> {presenterMode ? 'Presenter View' : 'Full Stage'}
          </button>
          {mode === 'rehearse' ? (
            <button
              onClick={finishRehearsalAndExit}
              className="inline-flex items-center gap-1 px-3 py-1 rounded bg-emerald-600 hover:bg-emerald-700 text-white font-medium"
            >
              <Check className="w-3.5 h-3.5" /> Save Timings
            </button>
          ) : (
            <button
              onClick={handleCloseModal}
              className="inline-flex items-center gap-1 px-3 py-1 rounded bg-rose-600 hover:bg-rose-700 text-white font-medium"
            >
              <X className="w-3.5 h-3.5" /> Exit
            </button>
          )}
        </div>
      </div>

      {mode === 'rehearse' && (
        <div className="px-5 py-2 bg-slate-900/95 border-b border-slate-800 flex flex-wrap items-center justify-between gap-3 text-xs">
          <div className="flex items-center gap-3">
            <span className="inline-flex items-center gap-1.5 text-sky-300 font-semibold">
              <Clock className="w-3.5 h-3.5" /> Rehearse Timings
            </span>
            <span className="font-mono tabular-nums px-2 py-0.5 rounded bg-slate-800 text-white">
              Slide: {formatRehearsalDuration(slideElapsedMs)}
            </span>
            <span className="font-mono tabular-nums text-slate-400">
              Total: {formattedClock}
            </span>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={() => setSlideElapsedMs(0)}
              className="inline-flex items-center gap-1 px-2.5 py-1 rounded bg-slate-800 hover:bg-slate-700 text-slate-200"
            >
              <Repeat className="w-3.5 h-3.5" /> Repeat Slide
            </button>
            <button
              onClick={finishRehearsalAndExit}
              className="inline-flex items-center gap-1 px-3 py-1 rounded bg-emerald-600 hover:bg-emerald-700 text-white font-medium"
            >
              <Check className="w-3.5 h-3.5" /> Save Timings & Exit
            </button>
            <button
              onClick={handleCloseModal}
              className="inline-flex items-center gap-1 px-2.5 py-1 rounded bg-slate-800 hover:bg-slate-700 text-slate-300"
            >
              Discard
            </button>
          </div>
        </div>
      )}

      {mode === 'record' && (
        <div className="px-5 py-2 bg-slate-900/95 border-b border-slate-800 flex flex-wrap items-center justify-between gap-3 text-xs">
          <div className="flex items-center gap-3">
            <span className="inline-flex items-center gap-1.5 text-rose-400 font-semibold">
              <Mic className="w-3.5 h-3.5" /> Record Slide Show
            </span>
            {recordedClipsCount > 0 && (
              <span className="text-emerald-400 font-medium">
                {recordedClipsCount} narration clip(s) saved
              </span>
            )}
            {micError && <span className="text-amber-300">{micError}</span>}
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={startMicRecording}
              className={`inline-flex items-center gap-1.5 px-3 py-1 rounded font-medium ${
                isMicRecording
                  ? 'bg-rose-600 hover:bg-rose-700 text-white animate-pulse'
                  : 'bg-[#9dd2ff] hover:bg-[#8bc8fc] text-black'
              }`}
            >
              {isMicRecording ? (
                <>
                  <Square className="w-3 h-3 fill-current" /> Stop & Save Narration
                </>
              ) : (
                <>
                  <Mic className="w-3.5 h-3.5" /> Record Slide {index + 1} Audio
                </>
              )}
            </button>
            <button
              onClick={handleCloseModal}
              className="inline-flex items-center gap-1 px-2.5 py-1 rounded bg-slate-800 hover:bg-slate-700 text-slate-200"
            >
              Done
            </button>
          </div>
        </div>
      )}

      {activeExternalLink && (
        <div className="px-5 py-2 bg-slate-900/95 border-b border-slate-800 flex items-center justify-center gap-3 text-xs">
          <span className="text-slate-300">External Hyperlink:</span>
          <a
            href={activeExternalLink}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#9dd2ff] text-black font-medium hover:bg-[#8bc8fc]"
          >
            <ExternalLink className="w-3.5 h-3.5" />
            <span className="truncate max-w-md">{activeExternalLink}</span>
          </a>
          <button
            onClick={() => setActiveExternalLink(null)}
            className="text-slate-400 hover:text-white"
          >
            Dismiss
          </button>
        </div>
      )}

      {showSlideGrid ? (
        <div className="flex-1 overflow-y-auto p-6 bg-slate-950">
          <div className="max-w-5xl mx-auto">
            <div className="flex items-center justify-between mb-4">
              <span className="text-sm font-semibold text-white">Jump to Slide</span>
              <button
                onClick={() => setShowSlideGrid(false)}
                className="text-xs text-slate-400 hover:text-white"
              >
                Close Grid (G)
              </button>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
              {playableSlides.map((s, idx) => {
                const svgUrl = `data:image/svg+xml;utf8,${encodeURIComponent(renderSlideToSvg(s, presentation))}`;
                return (
                  <button
                    key={s.id}
                    onClick={() => {
                      navigateToSlideIndex(idx);
                      setShowSlideGrid(false);
                    }}
                    className={`rounded-lg p-2 text-left transition-all bg-slate-900 ${
                      idx === index ? 'ring-2 ring-sky-400' : 'ring-1 ring-slate-800 hover:ring-slate-600'
                    }`}
                  >
                    <div className="text-[11px] font-mono text-slate-400 mb-1">
                      {idx + 1}. {s.title}
                    </div>
                    <img src={svgUrl} alt={s.title} className="w-full rounded bg-white aspect-video object-contain" />
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      ) : blackScreen ? (
        <div
          onClick={() => setBlackScreen(false)}
          className="flex-1 bg-black flex items-center justify-center cursor-pointer"
        >
          <span className="text-xs text-slate-600">Screen paused · Press B or click to resume</span>
        </div>
      ) : presenterMode ? (
        <div className="flex-1 grid grid-cols-1 lg:grid-cols-3 gap-6 p-6 overflow-hidden">
          <div className="lg:col-span-2 flex flex-col justify-center">
            <div
              className="w-full max-h-[75vh] mx-auto rounded-lg overflow-hidden ring-1 ring-slate-700"
              style={{
                aspectRatio: `${presentation.dimensions.width} / ${presentation.dimensions.height}`,
              }}
            >
              {renderSlideStage(slide)}
            </div>
          </div>

          <div className="flex flex-col gap-4 min-h-0">
            <div className="rounded-lg border border-slate-800 bg-slate-900 p-3">
              <div className="text-xs font-medium text-slate-400 mb-2">Next Slide</div>
              {nextSlide && nextSlideSvg ? (
                <div
                  className="w-full rounded overflow-hidden border border-slate-700"
                  style={{
                    aspectRatio: `${presentation.dimensions.width} / ${presentation.dimensions.height}`,
                  }}
                >
                  <img src={nextSlideSvg} alt={nextSlide.title} className="w-full h-full object-contain" />
                </div>
              ) : (
                <div className="h-28 flex items-center justify-center text-xs text-slate-500 border border-dashed border-slate-800 rounded">
                  End of presentation
                </div>
              )}
            </div>

            <div className="flex-1 rounded-lg border border-slate-800 bg-slate-900 p-4 overflow-y-auto">
              <div className="text-xs font-medium text-slate-400 mb-2">Speaker Notes</div>
              <p dir="auto" className="text-sm leading-relaxed text-slate-200 whitespace-pre-wrap">
                {slide.notes || 'No speaker notes for this slide.'}
              </p>
            </div>
          </div>
        </div>
      ) : (
        <div className="flex-1 flex items-center justify-center p-6 overflow-hidden">
          <div
            className="w-full max-w-6xl max-h-full rounded-lg overflow-hidden ring-1 ring-slate-800"
            style={{
              aspectRatio: `${presentation.dimensions.width} / ${presentation.dimensions.height}`,
            }}
          >
            {renderSlideStage(slide)}
          </div>
        </div>
      )}

      {/* Navigation footer */}
      <div className="flex items-center justify-center gap-4 py-2.5 bg-slate-900 border-t border-slate-800">
        <button
          disabled={index === 0 && clickStep === 0}
          onClick={rewindPresentation}
          className="inline-flex items-center gap-1 px-3 py-1.5 text-xs rounded bg-slate-800 hover:bg-slate-700 disabled:opacity-40"
        >
          <ChevronLeft className="w-4 h-4" /> Previous
        </button>
        {effectiveClickSteps > 0 && (
          <span className="text-[11px] font-mono tabular-nums text-sky-300 px-2.5 py-1 rounded-full bg-slate-800">
            Click Cue {clickStep}/{effectiveClickSteps}
          </span>
        )}
        {settings.useTimings && (slide.transition.autoAdvanceAfterMs ?? 0) > 0 && (
          <span className="text-[11px] font-mono tabular-nums text-emerald-300 px-2.5 py-1 rounded-full bg-slate-800">
            Auto {((slide.transition.autoAdvanceAfterMs ?? 0) / 1000).toFixed(1)}s
          </span>
        )}
        {settings.loopUntilEsc && (
          <span className="text-[11px] font-medium text-sky-300 px-2.5 py-1 rounded-full bg-slate-800">
            Loop
          </span>
        )}
        <button
          disabled={
            !(settings.loopUntilEsc && mode === 'present') &&
            index >= playableSlides.length - 1 &&
            clickStep >= effectiveClickSteps
          }
          onClick={advancePresentation}
          className="inline-flex items-center gap-1 px-3 py-1.5 text-xs rounded bg-blue-600 hover:bg-blue-700 disabled:opacity-40 text-white font-medium"
        >
          {clickStep < effectiveClickSteps ? 'Next Cue' : 'Next'} <ChevronRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};
