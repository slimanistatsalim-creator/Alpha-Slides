import React, { useRef, useState } from 'react';
import {
  FileText,
  Link2,
  Loader2,
  Lock,
  Mic,
  Music,
  Play,
  Plus,
  Sparkles,
  Trash2,
  Upload,
  X,
  Youtube,
} from 'lucide-react';
import { FREE_AI_MODEL_OPTIONS } from '../core/courseEngine';
import { FREE_IMAGE_ENGINE_OPTIONS, type FreeImageEngineId } from '../core/topicImageClient';
import { FREE_VIDEO_MODEL_OPTIONS, type FreeVideoModelId } from '../core/freeVideoClient';
import {
  STICKMAN_STORY_TONES,
  STICKMAN_TTS_VOICES,
  VIDEO_DURATION_PRESETS,
  createPastedTextSource,
  extractStickmanSourceFromFile,
  extractStickmanSourceFromUrl,
  generateStudioProjectBackdrops,
  generateStickmanProjectFromAi,
  requestSmartAiIconsForProject,
  synthesizeStickmanVoiceover,
  synthesizeSyncedSceneVoiceover,
  type StickmanAiSourceItem,
  type StickmanStoryTone,
} from '../core/stickmanAiStory';
import {
  ARABIC_DIALECTS,
  ARABIC_DIALECT_GROUPS,
  JOURNALIST_FORMAT_OPTIONS,
  OUTFIT_OPTIONS,
  RHETORIC_LEVEL_OPTIONS,
  SCENE_SETTING_OPTIONS,
  SONNET_STYLE_FORMAT_OPTIONS,
  STAGE_OBJECT_CATALOG,
  STICKMAN_BACKGROUNDS,
  STUDIO_MODES,
  VOICE_EMOTION_OPTIONS,
  getArabicDialectMeta,
  syncProjectToSceneTimings,
  type ArabicDialectId,
  type JournalistFormatId,
  type ProjectSpeakerProfile,
  type RhetoricLevelId,
  type SceneSettingId,
  type SonnetStyleFormatId,
  type SpeakerRoleKey,
  type StageObjectKind,
  type StickmanAspectRatio,
  type StickmanBackgroundId,
  type StickmanMotionProject,
  type StickmanOutfitId,
  type StudioRenderMode,
  type VoiceEmotionId,
  type VoiceSpeakerMode,
} from '../core/stickmanMotionEngine';
import { STORY_MUSIC_PRESETS, type StoryMusicPresetId } from '../core/storyMusicEngine';

interface StickmanAiStoryModalProps {
  isRtl: boolean;
  defaultAspectRatio: StickmanAspectRatio;
  studioMode?: StudioRenderMode;
  onGenerated: (result: {
    project: StickmanMotionProject;
    narrationScript: string;
    audioBlob?: Blob | null;
    audioUrl?: string | null;
    audioLabel?: string;
    voiceWarning?: string;
    modelUsed: string;
    freeVideoModel?: FreeVideoModelId;
  }) => void;
  onClose: () => void;
}

type InputMode = 'topic' | 'sources';

export const StickmanAiStoryModal: React.FC<StickmanAiStoryModalProps> = ({
  isRtl,
  defaultAspectRatio,
  studioMode = 'stickman',
  onGenerated,
  onClose,
}) => {
  const t = (ar: string, en: string) => (isRtl ? ar : en);
  const [activeStudioMode, setActiveStudioMode] = useState<StudioRenderMode>(studioMode);
  const modeMeta = STUDIO_MODES[activeStudioMode];

  const [mode, setMode] = useState<InputMode>('topic');
  const [topic, setTopic] = useState('');
  const [premise, setPremise] = useState('');

  // External sources state
  const [urlInput, setUrlInput] = useState('');
  const [pasteTitle, setPasteTitle] = useState('');
  const [pasteText, setPasteText] = useState('');
  const [sources, setSources] = useState<StickmanAiSourceItem[]>([]);
  const [sourceBusy, setSourceBusy] = useState(false);

  // Generation options
  const [language, setLanguage] = useState<'ar' | 'en' | 'fr'>(isRtl ? 'ar' : 'en');
  const [targetDurationSec, setTargetDurationSec] = useState(60);
  const [sceneCount, setSceneCount] = useState(6);
  const [tone, setTone] = useState<StickmanStoryTone>('adventure');
  const [aspectRatio, setAspectRatio] = useState<StickmanAspectRatio>(defaultAspectRatio);
  const [preferredBackground, setPreferredBackground] = useState<'auto' | StickmanBackgroundId>('auto');
  const [preferredOutfit, setPreferredOutfit] = useState<'auto' | StickmanOutfitId>('auto');
  const [preferredSetting, setPreferredSetting] = useState<'auto' | SceneSettingId>('auto');
  const [vehicleMode, setVehicleMode] = useState<'auto' | 'none' | StageObjectKind>('auto');
  const [lockStyle, setLockStyle] = useState(true);
  const [generatePixarBackdrops, setGeneratePixarBackdrops] = useState(studioMode === 'pixar_2d');
  const [backdropImageEngine, setBackdropImageEngine] = useState<FreeImageEngineId>('auto');
  const [freeVideoModel, setFreeVideoModel] = useState<FreeVideoModelId>('auto');
  const [autoSmartIcons, setAutoSmartIcons] = useState(true);
  const [model, setModel] = useState('nvidia-deepseek-qwen-auto');
  const [autoVoiceover, setAutoVoiceover] = useState(true);
  const [arabicDialect, setArabicDialect] = useState<ArabicDialectId>('msa');
  const [voiceEmotion, setVoiceEmotion] = useState<VoiceEmotionId>(studioMode === 'journalist' ? 'news_anchor' : 'auto');
  const [rhetoricLevel, setRhetoricLevel] = useState<RhetoricLevelId>('eloquent_literary');
  const [journalistFormat, setJournalistFormat] = useState<JournalistFormatId>('news_bulletin');
  const [sonnetStyleFormat, setSonnetStyleFormat] = useState<SonnetStyleFormatId>('motion_collage');
  const [speakerMode, setSpeakerMode] = useState<VoiceSpeakerMode>('single');
  const [speakers, setSpeakers] = useState<ProjectSpeakerProfile[]>([
    { role: 'A', name: isRtl ? 'المذيع طارق' : 'Host A', voice: 'Charon' },
    { role: 'B', name: isRtl ? 'المراسلة سارة' : 'Guest B', voice: 'Aoede' },
    { role: 'C', name: isRtl ? 'الصحفي كريم' : 'Speaker C', voice: 'Puck' },
  ]);
  const [voiceName, setVoiceName] = useState('Charon');
  const [previewingVoice, setPreviewingVoice] = useState(false);
  const [voiceSampleUrl, setVoiceSampleUrl] = useState<string | null>(null);
  const voiceSampleAudioRef = useRef<HTMLAudioElement | null>(null);
  const [includeMusic, setIncludeMusic] = useState(true);
  const [musicPreset, setMusicPreset] = useState<'auto' | StoryMusicPresetId>('auto');
  const [musicVolume, setMusicVolume] = useState(studioMode === 'journalist' ? 0.18 : 0.28);

  // Status
  const [generating, setGenerating] = useState(false);
  const [genProgress, setGenProgress] = useState(0);
  const [statusText, setStatusText] = useState('');
  const [errorText, setErrorText] = useState('');

  const handleSelectDuration = (sec: number) => {
    setTargetDurationSec(sec);
    const preset = VIDEO_DURATION_PRESETS.find((p) => p.sec === sec);
    if (preset) setSceneCount(preset.recommendedScenes);
  };

  const handlePreviewVoiceSample = async () => {
    setPreviewingVoice(true);
    setErrorText('');
    try {
      const sampleText =
        language === 'ar'
          ? getArabicDialectMeta(arabicDialect).sampleAr
          : language === 'fr'
            ? 'Bienvenue ! Voici un aperçu de la voix qui racontera votre histoire complète avec précision et émotion.'
            : 'Welcome! This is a preview of the narrator voice that will tell your complete story with real emotion.';
      const res = await synthesizeStickmanVoiceover(sampleText, {
        language,
        arabicDialect,
        voiceEmotion,
        rhetoricLevel,
        voice: voiceName,
        styleHint: tone,
      });
      if (voiceSampleUrl) URL.revokeObjectURL(voiceSampleUrl);
      setVoiceSampleUrl(res.url);
      window.setTimeout(() => {
        const el = voiceSampleAudioRef.current;
        if (el) {
          el.load();
          el.play().catch(() => {});
        }
      }, 40);
    } catch (err) {
      setErrorText(err instanceof Error ? err.message : t('تعذّر تشغيل عينة الصوت.', 'Could not preview voice.'));
    } finally {
      setPreviewingVoice(false);
    }
  };

  const handleAddUrl = async () => {
    const raw = urlInput.trim();
    if (!raw) return;
    setSourceBusy(true);
    setErrorText('');
    try {
      const item = await extractStickmanSourceFromUrl(raw);
      setSources((prev) => [...prev, item]);
      setUrlInput('');
      setStatusText(t(`تمت إضافة المصدر: ${item.title}`, `Added source: ${item.title}`));
    } catch (err) {
      setErrorText(err instanceof Error ? err.message : t('تعذّر قراءة الرابط.', 'Failed to extract URL.'));
    } finally {
      setSourceBusy(false);
    }
  };

  const handleUploadFiles = async (fileList: FileList | null) => {
    if (!fileList || fileList.length === 0) return;
    setSourceBusy(true);
    setErrorText('');
    try {
      const added: StickmanAiSourceItem[] = [];
      for (const file of Array.from(fileList)) {
        const item = await extractStickmanSourceFromFile(file, language);
        added.push(item);
      }
      setSources((prev) => [...prev, ...added]);
      setStatusText(t(`تم استخراج ${added.length} ملف بنجاح.`, `Extracted ${added.length} file(s).`));
    } catch (err) {
      setErrorText(err instanceof Error ? err.message : t('تعذّر قراءة الملف.', 'Failed to extract file.'));
    } finally {
      setSourceBusy(false);
    }
  };

  const handleAddPastedText = () => {
    if (!pasteText.trim()) return;
    const item = createPastedTextSource(pasteTitle, pasteText);
    setSources((prev) => [...prev, item]);
    setPasteTitle('');
    setPasteText('');
    setStatusText(t(`تمت إضافة النص: ${item.title}`, `Added text: ${item.title}`));
  };

  const handleGenerate = async () => {
    setErrorText('');
    const hasTopic = topic.trim().length > 0 || premise.trim().length > 0;
    const hasSources = sources.length > 0;

    if (mode === 'topic' && !hasTopic && !hasSources) {
      setErrorText(t('اكتب عنوان أو موضوع القصة أولاً.', 'Enter a story topic or title first.'));
      return;
    }
    if (mode === 'sources' && !hasSources && !hasTopic) {
      setErrorText(t('أضف رابط يوتيوب أو ملف PDF أو الصق نصاً أولاً.', 'Add a YouTube URL, PDF file, or pasted text first.'));
      return;
    }

    setGenerating(true);
    setGenProgress(10);
    setStatusText(t('جارٍ تأليف القصة وإخراج مشاهد ستيك مان ومجسمات 3D…', 'Writing story and directing scenes & 3D objects…'));

    const activeSpeakerCount = speakerMode === 'multi' ? 3 : speakerMode === 'dual' ? 2 : 1;
    const activeSpeakers = speakers.slice(0, activeSpeakerCount).map((sp, sIdx) =>
      sIdx === 0 ? { ...sp, voice: voiceName || sp.voice } : sp
    );

    try {
      const generated = await generateStickmanProjectFromAi({
        topic: topic.trim(),
        premise: premise.trim(),
        sources,
        language,
        studioMode: activeStudioMode,
        journalistFormat: activeStudioMode === 'journalist' ? journalistFormat : undefined,
        sonnetStyleFormat: activeStudioMode === 'sonnet_styles' ? sonnetStyleFormat : undefined,
        speakerMode,
        speakers: activeSpeakers,
        arabicDialect,
        voiceEmotion,
        rhetoricLevel,
        sceneCount,
        targetDurationSec,
        lockStyle,
        tone,
        aspectRatio,
        preferredBackground,
        preferredOutfit,
        preferredSetting,
        vehicleMode,
        model,
      });

      let audioBlob: Blob | null = null;
      let audioUrl: string | null = null;
      let audioLabel = '';
      let voiceWarning = '';
      let syncedProject: StickmanMotionProject = {
        ...generated.project,
        language,
        arabicDialect,
        voiceEmotion,
        rhetoricLevel,
        voiceName,
        targetDurationSec,
        bgAudioPresetId: includeMusic
          ? musicPreset === 'auto'
            ? generated.project.bgAudioPresetId
            : musicPreset
          : 'none',
        bgAudioVolume: includeMusic ? musicVolume : 0,
      };

      setGenProgress(38);

      if (generatePixarBackdrops) {
        setStatusText(
          t(
            `جارٍ رسم خلفيات ${modeMeta.titleAr} المجانية للمشاهد (${syncedProject.scenes.length} مشاهد)…`,
            `Rendering AI ${modeMeta.titleEn} backdrops (${syncedProject.scenes.length} scenes)…`
          )
        );
        try {
          syncedProject = await generateStudioProjectBackdrops(
            syncedProject,
            (done, total) => {
              setGenProgress(Math.round(38 + (done / Math.max(1, total)) * 28));
              setStatusText(
                t(
                  `جارٍ رسم خلفيات المشاهد (${done}/${total})…`,
                  `Rendering scene backdrops (${done}/${total})…`
                )
              );
            },
            backdropImageEngine
          );
        } catch {
          // Graceful fallback to procedural studio canvas background
        }
      }

      if (autoSmartIcons) {
        setGenProgress(62);
        setStatusText(
          t(
            'جارٍ مطابقة الشخصيات والأعلام والأشياء وتوليد أيقونات ذكية لموضوع الفيديو…',
            'Matching mentioned figures/assets & generating AI topic icons…'
          )
        );
        try {
          const smartRes = await requestSmartAiIconsForProject(syncedProject, { model });
          syncedProject = smartRes.project;
        } catch {
          // Non-blocking: deterministic figure/domain auto-insertion already ran inside mapAiStoryboardToStickmanProject
        }
      }

      if (autoVoiceover && syncedProject.scenes.some((s) => (s.notes || '').trim().length > 0 || (s.turns && s.turns.length > 0))) {
        setGenProgress(72);
        setStatusText(
          t(
            `جارٍ توليد صوت الراوي لكل مشهد (${syncedProject.scenes.length} مشاهد) ومزامنة الفيديو مع الصوت بدقة…`,
            `Generating per-scene voiceover (${syncedProject.scenes.length} scenes) and syncing video…`
          )
        );
        try {
          const voiceRes = await synthesizeSyncedSceneVoiceover(
            syncedProject.scenes.map((s) => ({
              id: s.id,
              text: s.notes || s.title,
              mood: s.actors[0]?.mood,
              action: s.actors[0]?.action,
              setting: s.setting,
              turns: s.turns,
            })),
            {
              language,
              arabicDialect,
              voiceEmotion,
              rhetoricLevel,
              voice: voiceName,
              speakerMode,
              speakers: activeSpeakers,
              tone,
              pauseMs: 350,
            }
          );
          audioBlob = voiceRes.blob;
          audioUrl = voiceRes.url;
          audioLabel = `${voiceRes.label} · ${t('مزامنة دقيقة', 'Synced')}`;
          if (voiceRes.usedFallbackVoice) {
            voiceWarning = t(
              `تم استخدام الصوت الاحتياطي (${voiceRes.modelUsed}) لأن محرك Gemini 3.8 البشري غير متاح حالياً.`,
              `Backup voice (${voiceRes.modelUsed}) used because Gemini 3.8 human TTS was unavailable.`
            );
          }
          if (voiceRes.sceneTimings.length > 0) {
            syncedProject = syncProjectToSceneTimings(syncedProject, voiceRes.sceneTimings);
          }
        } catch (ttsErr) {
          voiceWarning =
            ttsErr instanceof Error
              ? ttsErr.message
              : t('تعذّر توليد صوت الراوي تلقائياً.', 'Could not generate voiceover automatically.');
        }
      }

      setGenProgress(100);
      onGenerated({
        project: syncedProject,
        narrationScript: generated.narrationScript,
        audioBlob,
        audioUrl,
        audioLabel,
        voiceWarning: voiceWarning || undefined,
        modelUsed: generated.modelUsed,
        freeVideoModel,
      });
    } catch (err) {
      setErrorText(err instanceof Error ? err.message : t('تعذّر توليد القصة، حاول مرة أخرى.', 'Story generation failed.'));
    } finally {
      setGenerating(false);
    }
  };

  return (
    <div dir={isRtl ? 'rtl' : 'ltr'} className="fixed inset-0 z-[135] bg-black/55 flex items-center justify-center p-4">
      <div className="w-full max-w-2xl max-h-[92vh] overflow-hidden flex flex-col rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-2xl">
        {/* Header */}
        <div className="px-5 py-4 flex items-center justify-between border-b border-slate-200 dark:border-slate-800 shrink-0">
          <div className="flex items-center gap-2.5">
            <div
              className="w-9 h-9 rounded-xl text-white flex items-center justify-center shrink-0"
              style={{ backgroundColor: modeMeta.badgeColor }}
            >
              <Sparkles className="w-4.5 h-4.5" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100">
                {t(`توليد فيلم ${modeMeta.titleAr} بالذكاء`, `AI ${modeMeta.titleEn} Generator`)}
              </h3>
              <p className="text-[11px] text-slate-500 dark:text-slate-400">
                {t(modeMeta.subtitleAr, modeMeta.subtitleEn)}
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            disabled={generating}
            className="p-1.5 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 disabled:opacity-40"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto p-5 space-y-4 text-xs">
          {/* Studio Art Mode Selector */}
          <div className="space-y-1.5">
            <div className="font-bold text-slate-700 dark:text-slate-200">
              {t('ستايل الاستوديو الفعلي', 'Animation Studio Engine')}
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5 p-1 rounded-xl bg-slate-100 dark:bg-slate-800">
              {(['stickman', 'stickman_3d', 'pixar_2d', 'ghibli_2d', 'lego_3d', 'opus_motion', 'journalist', 'sonnet_styles'] as StudioRenderMode[]).map((m) => {
                const isSelected = activeStudioMode === m;
                return (
                  <button
                    key={m}
                    type="button"
                    title={t(STUDIO_MODES[m].subtitleAr, STUDIO_MODES[m].subtitleEn)}
                    onClick={() => {
                      setActiveStudioMode(m);
                      setPreferredBackground('auto');
                      if (m === 'journalist') {
                        const fmt = JOURNALIST_FORMAT_OPTIONS.find((f) => f.id === journalistFormat) || JOURNALIST_FORMAT_OPTIONS[0];
                        setVoiceEmotion(fmt.defaultEmotion);
                        setSpeakerMode(fmt.defaultSpeakerMode);
                      } else if (m === 'sonnet_styles') {
                        const fmt = SONNET_STYLE_FORMAT_OPTIONS.find((f) => f.id === sonnetStyleFormat) || SONNET_STYLE_FORMAT_OPTIONS[0];
                        setPreferredBackground(fmt.defaultBgId);
                      }
                    }}
                    className={`py-2 px-2 rounded-lg font-bold text-[11px] whitespace-nowrap truncate transition-colors ${
                      isSelected
                        ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-sm'
                        : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                    }`}
                  >
                    {m === 'pixar_2d'
                      ? t('بيكسار', 'Pixar Studio')
                      : m === 'ghibli_2d'
                        ? t('جيبلي', 'Ghibli 2D')
                        : m === 'opus_motion'
                          ? t('كلود أوبوس', 'Claude Opus')
                          : m === 'stickman_3d'
                            ? t('ستيك 3D', 'Stickman 3D')
                            : m === 'lego_3d'
                              ? t('ليغو', 'LEGO')
                              : m === 'journalist'
                                ? t('ستوديو الصحفي', 'Journalist')
                                : m === 'sonnet_styles'
                                  ? t('ستايلات يوتيوب', 'YT 5 Styles')
                                  : t('ستيك مان', 'Stickman')}
                  </button>
                );
              })}
            </div>
          </div>

          {activeStudioMode === 'journalist' && (
            <div className="space-y-1.5 p-2.5 rounded-xl bg-red-50/70 dark:bg-red-950/25 border border-red-200 dark:border-red-900/60">
              <div className="font-bold text-red-900 dark:text-red-200 text-[11px]">
                {t('نوع البرنامج / التغطية الصحفية', 'Broadcast Journalism Format')}
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
                {JOURNALIST_FORMAT_OPTIONS.map((fmt) => {
                  const selected = journalistFormat === fmt.id;
                  return (
                    <button
                      key={fmt.id}
                      type="button"
                      onClick={() => {
                        setJournalistFormat(fmt.id);
                        setPreferredBackground(fmt.defaultBgId);
                        setPreferredSetting(fmt.defaultSetting);
                        setSpeakerMode(fmt.defaultSpeakerMode);
                        setVoiceEmotion(fmt.defaultEmotion);
                      }}
                      className={`px-2.5 py-1.5 rounded-lg border text-start text-[11px] font-bold transition-colors ${
                        selected
                          ? 'bg-red-600 text-white border-red-600 shadow-sm'
                          : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-red-50 dark:hover:bg-red-950/40'
                      }`}
                    >
                      {t(fmt.labelAr, fmt.labelEn)}
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {activeStudioMode === 'sonnet_styles' && (
            <div className="space-y-1.5 p-2.5 rounded-xl bg-sky-50/70 dark:bg-sky-950/25 border border-sky-200 dark:border-sky-900/60">
              <div className="font-bold text-sky-900 dark:text-sky-200 text-[11px]">
                {t('اختر ستايل الفيديو (الستايلات الخمسة)', 'Select YouTube Style Format (5 Styles)')}
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
                {SONNET_STYLE_FORMAT_OPTIONS.map((fmt) => {
                  const selected = sonnetStyleFormat === fmt.id;
                  return (
                    <button
                      key={fmt.id}
                      type="button"
                      onClick={() => {
                        setSonnetStyleFormat(fmt.id);
                        setPreferredBackground(fmt.defaultBgId);
                      }}
                      className={`px-2.5 py-1.5 rounded-lg border text-start transition-colors ${
                        selected
                          ? 'bg-sky-600 text-white border-sky-600 shadow-sm'
                          : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-sky-50 dark:hover:bg-sky-950/40'
                      }`}
                    >
                      <div className="text-[11px] font-bold">{t(fmt.labelAr, fmt.labelEn)}</div>
                      <div className={`text-[9px] mt-0.5 line-clamp-1 ${selected ? 'text-sky-100' : 'text-slate-500 dark:text-slate-400'}`}>
                        {t(fmt.descAr, fmt.descEn)}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* Mode Switch */}
          <div className="grid grid-cols-2 gap-1.5 p-1 rounded-xl bg-slate-100 dark:bg-slate-800">
            <button
              type="button"
              onClick={() => setMode('topic')}
              className={`py-2 px-3 rounded-lg font-bold flex items-center justify-center gap-1.5 transition-colors ${
                mode === 'topic'
                  ? 'bg-white dark:bg-slate-900 text-blue-600 dark:text-blue-400 shadow-sm'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              <Sparkles className="w-3.5 h-3.5" />
              {t('اكتب موضوع أو عنوان القصة', 'Write Topic / Title')}
            </button>
            <button
              type="button"
              onClick={() => setMode('sources')}
              className={`py-2 px-3 rounded-lg font-bold flex items-center justify-center gap-1.5 transition-colors ${
                mode === 'sources'
                  ? 'bg-white dark:bg-slate-900 text-blue-600 dark:text-blue-400 shadow-sm'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              <Youtube className="w-3.5 h-3.5" />
              {t('مصادر خارجية (YouTube / PDF / لصق)', 'External Sources (YT / PDF / Paste)')}
            </button>
          </div>

          {mode === 'topic' ? (
            <div className="space-y-3">
              <label className="block space-y-1">
                <span className="font-semibold text-slate-600 dark:text-slate-300">
                  {t('عنوان أو موضوع القصة', 'Story Topic or Title')}
                </span>
                <input
                  value={topic}
                  onChange={(e) => setTopic(e.target.value)}
                  placeholder={t(
                    'مثال: كيف استطاع طفل صغير ابتكار حل لتوفير المياه في قريته',
                    'e.g. How a curious student built a solar water filter for her town'
                  )}
                  className="w-full px-3 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm outline-none focus:border-blue-500"
                />
              </label>

              <label className="block space-y-1">
                <span className="font-semibold text-slate-600 dark:text-slate-300">
                  {t('تفاصيل أو فكرة إضافية (اختياري)', 'Extra Plot Direction (optional)')}
                </span>
                <textarea
                  rows={3}
                  value={premise}
                  onChange={(e) => setPremise(e.target.value)}
                  placeholder={t(
                    'مثال: ابدأ بسؤال مشوّق، ثم أظهر الصراع، وانتهِ بنصيحة ملهمة مع رقم إحصائي...',
                    'e.g. Open with a mystery hook, include a turning point, and end with an inspiring lesson...'
                  )}
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 outline-none focus:border-blue-500"
                />
              </label>
            </div>
          ) : (
            <div className="space-y-3.5">
              {/* YouTube / Web URL */}
              <div className="p-3 rounded-xl border border-slate-200 dark:border-slate-800 space-y-2">
                <div className="font-bold flex items-center gap-1.5 text-slate-800 dark:text-slate-100">
                  <Link2 className="w-3.5 h-3.5 text-red-500" />
                  {t('رابط فيديو يوتيوب أو صفحة ويب', 'YouTube Video or Web URL')}
                </div>
                <div className="flex gap-2">
                  <input
                    value={urlInput}
                    onChange={(e) => setUrlInput(e.target.value)}
                    placeholder="https://www.youtube.com/watch?v=..."
                    className="flex-1 px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 outline-none focus:border-blue-500"
                  />
                  <button
                    type="button"
                    onClick={handleAddUrl}
                    disabled={sourceBusy || !urlInput.trim()}
                    className="px-3 py-1.5 rounded-lg bg-slate-900 dark:bg-white text-white dark:text-slate-900 font-bold whitespace-nowrap disabled:opacity-40"
                  >
                    {sourceBusy ? t('جارٍ القراءة…', 'Reading…') : t('استخراج', 'Extract')}
                  </button>
                </div>
              </div>

              {/* PDF / File Upload */}
              <div className="p-3 rounded-xl border border-dashed border-slate-300 dark:border-slate-700 flex items-center justify-between gap-3">
                <div className="flex items-center gap-2.5 min-w-0">
                  <FileText className="w-5 h-5 text-blue-600 shrink-0" />
                  <div className="min-w-0">
                    <div className="font-bold text-slate-800 dark:text-slate-100">
                      {t('رفع ملف PDF أو نص أو فيديو', 'Upload PDF, Text, or Video File')}
                    </div>
                    <div className="text-[11px] text-slate-500">PDF · TXT · MD · CSV · MP4 · MP3</div>
                  </div>
                </div>
                <label className="px-3 py-1.5 rounded-lg bg-blue-600 hover:bg-blue-700 text-white font-bold cursor-pointer flex items-center gap-1.5 whitespace-nowrap shrink-0">
                  <Upload className="w-3.5 h-3.5" />
                  {t('اختيار ملف', 'Choose File')}
                  <input
                    type="file"
                    accept=".pdf,.txt,.md,.csv,.json,.srt,.vtt,.mp4,.webm,.mp3,.wav"
                    multiple
                    className="hidden"
                    onChange={(e) => {
                      handleUploadFiles(e.target.files);
                      e.target.value = '';
                    }}
                  />
                </label>
              </div>

              {/* Pasted Text */}
              <div className="p-3 rounded-xl border border-slate-200 dark:border-slate-800 space-y-2">
                <div className="font-bold text-slate-800 dark:text-slate-100">
                  {t('أو الصق نص القصة / المقال / السكربت', 'Or Paste Story / Article / Script')}
                </div>
                <input
                  value={pasteTitle}
                  onChange={(e) => setPasteTitle(e.target.value)}
                  placeholder={t('عنوان قصير للمصدر (اختياري)', 'Short source title (optional)')}
                  className="w-full px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800"
                />
                <textarea
                  rows={3}
                  value={pasteText}
                  onChange={(e) => setPasteText(e.target.value)}
                  placeholder={t('الصق هنا أي نص أو مقال أو ملخص لتحويله إلى فيديو ستيك مان كامل…', 'Paste any text, article, or notes to turn into a Stickman story video…')}
                  className="w-full px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800"
                />
                <button
                  type="button"
                  onClick={handleAddPastedText}
                  disabled={!pasteText.trim()}
                  className="px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 font-semibold flex items-center gap-1 disabled:opacity-40"
                >
                  <Plus className="w-3.5 h-3.5" />
                  {t('إضافة النص كمصدر', 'Add Pasted Text')}
                </button>
              </div>

              {/* Optional custom title override */}
              <label className="block space-y-1">
                <span className="font-semibold text-slate-500">
                  {t('عنوان مقترح للفيديو (اختياري)', 'Custom Video Title (optional)')}
                </span>
                <input
                  value={topic}
                  onChange={(e) => setTopic(e.target.value)}
                  placeholder={t('اتركه فارغاً ليبتكر الذكاء الاصطناعي عنواناً من المصادر', 'Leave blank to generate a title from your sources')}
                  className="w-full px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800"
                />
              </label>

              {/* Attached Sources List */}
              {sources.length > 0 && (
                <div className="space-y-1.5">
                  <div className="font-bold text-slate-600 dark:text-slate-300">
                    {t('المصادر المرفقة', 'Attached Sources')} ({sources.length})
                  </div>
                  {sources.map((src) => (
                    <div
                      key={src.id}
                      className="px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/70 flex items-center justify-between gap-2"
                    >
                      <div className="min-w-0">
                        <div className="font-bold truncate">{src.title}</div>
                        <div className="text-[10px] text-slate-500">
                          {src.kind.toUpperCase()} {src.meta ? `· ${src.meta}` : ''} · {src.content.length} {t('حرف', 'chars')}
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() => setSources((prev) => prev.filter((s) => s.id !== src.id))}
                        className="p-1 rounded hover:bg-red-100 dark:hover:bg-red-900/40 text-red-600 shrink-0"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* Target Video Duration Selector */}
          <div className="pt-3 border-t border-slate-200 dark:border-slate-800 space-y-2">
            <div className="flex items-center justify-between gap-2">
              <span className="font-bold text-slate-700 dark:text-slate-200">
                {t('زمن الفيديو المطلوب', 'Target Video Duration')}
              </span>
              <span className="text-[11px] text-slate-500 tabular-nums">
                {targetDurationSec} {t('ثانية', 'sec')} · {sceneCount} {t('مشاهد', 'scenes')}
              </span>
            </div>
            <div className="grid grid-cols-3 sm:grid-cols-5 gap-1.5">
              {VIDEO_DURATION_PRESETS.map((p) => {
                const active = targetDurationSec === p.sec;
                return (
                  <button
                    key={p.sec}
                    type="button"
                    onClick={() => handleSelectDuration(p.sec)}
                    className={`py-2 px-2 rounded-lg border text-center transition-colors ${
                      active
                        ? 'border-blue-600 bg-blue-50 dark:bg-blue-950/50 text-blue-700 dark:text-blue-300 font-bold'
                        : 'border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:border-blue-400'
                    }`}
                  >
                    <div className="text-xs font-bold tabular-nums">{p.sec === 180 ? '3m' : p.sec === 120 ? '2m' : `${p.sec}s`}</div>
                    <div className="text-[10px] opacity-75 truncate">{t(p.wordsHintAr, p.wordsHintEn)}</div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Story Direction Settings */}
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
            <label className="space-y-1">
              <span className="font-semibold text-slate-500">{t('اللغة', 'Language')}</span>
              <select
                value={language}
                onChange={(e) => setLanguage(e.target.value as 'ar' | 'en' | 'fr')}
                className="w-full px-2.5 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800"
              >
                <option value="ar">العربية</option>
                <option value="en">English</option>
                <option value="fr">Français</option>
              </select>
            </label>

            <label className="space-y-1">
              <span className="font-semibold text-slate-500">{t('عدد المشاهد', 'Scenes')}</span>
              <select
                value={sceneCount}
                onChange={(e) => setSceneCount(Number(e.target.value))}
                className="w-full px-2.5 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 tabular-nums"
              >
                {[3, 4, 5, 6, 7, 8, 9, 10, 11, 12].map((n) => (
                  <option key={n} value={n}>
                    {n} {t('مشاهد', 'scenes')}
                  </option>
                ))}
              </select>
            </label>

            <label className="space-y-1">
              <span className="font-semibold text-slate-500">{t('طابع القصة', 'Tone')}</span>
              <select
                value={tone}
                onChange={(e) => setTone(e.target.value as StickmanStoryTone)}
                className="w-full px-2.5 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800"
              >
                {STICKMAN_STORY_TONES.map((tn) => (
                  <option key={tn.id} value={tn.id}>
                    {t(tn.labelAr, tn.labelEn)}
                  </option>
                ))}
              </select>
            </label>

            <label className="space-y-1">
              <span className="font-semibold text-slate-500">{t('المقاس', 'Format')}</span>
              <select
                value={aspectRatio}
                onChange={(e) => setAspectRatio(e.target.value as StickmanAspectRatio)}
                className="w-full px-2.5 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800"
              >
                <option value="16:9">16:9 YouTube</option>
                <option value="9:16">9:16 Reels / Shorts</option>
                <option value="1:1">1:1 Square</option>
              </select>
            </label>

            <label className="space-y-1">
              <span className="font-semibold text-slate-500">{t('الستايل البصري الموحّد', 'Unified Visual Style')}</span>
              <select
                value={preferredBackground}
                onChange={(e) => setPreferredBackground(e.target.value as 'auto' | StickmanBackgroundId)}
                className="w-full px-2.5 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800"
              >
                <option value="auto">{t('ستايل واحد تلقائي للقصة', 'Auto single unified style')}</option>
                {STICKMAN_BACKGROUNDS.filter((b) =>
                  activeStudioMode === 'pixar_2d'
                    ? b.category === 'pixar_2d'
                    : activeStudioMode === 'ghibli_2d'
                      ? b.category === 'ghibli_2d'
                      : activeStudioMode === 'opus_motion'
                        ? b.category === 'opus_motion'
                        : activeStudioMode === 'stickman_3d'
                          ? b.category === 'stickman_3d'
                          : activeStudioMode === 'lego_3d'
                            ? b.category === 'lego_3d'
                            : activeStudioMode === 'journalist'
                              ? b.category === 'journalist'
                              : activeStudioMode === 'sonnet_styles'
                                ? b.category === 'sonnet_styles'
                                : b.category === 'director' || b.category === 'studio'
                ).map((b) => (
                  <option key={b.id} value={b.id}>
                    {t(b.labelAr, b.labelEn)}
                  </option>
                ))}
              </select>
            </label>

            <label className="space-y-1">
              <span className="font-semibold text-slate-500">{t('نموذج الذكاء المجاني', 'AI Model')}</span>
              <select
                value={model}
                onChange={(e) => setModel(e.target.value)}
                className="w-full px-2.5 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800"
              >
                {FREE_AI_MODEL_OPTIONS.map((opt) => (
                  <option key={opt.id} value={opt.id}>
                    {isRtl ? opt.labelAr : opt.labelEn}
                  </option>
                ))}
              </select>
            </label>

            {activeStudioMode !== 'opus_motion' && (
              <>
                <label className="space-y-1">
                  <span className="font-semibold text-slate-500">{t('أزياء الشخصيات', 'Character Outfits')}</span>
                  <select
                    value={preferredOutfit}
                    onChange={(e) => setPreferredOutfit(e.target.value as 'auto' | StickmanOutfitId)}
                    className="w-full px-2.5 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800"
                  >
                    <option value="auto">{t('تلقائي حسب القصة', 'Auto match story')}</option>
                    {OUTFIT_OPTIONS.map((o) => (
                      <option key={o.id} value={o.id}>
                        {t(o.labelAr, o.labelEn)}
                      </option>
                    ))}
                  </select>
                </label>

                <label className="space-y-1">
                  <span className="font-semibold text-slate-500">{t('المكان / داخلي أو خارجي', 'Location / Indoor-Outdoor')}</span>
                  <select
                    value={preferredSetting}
                    onChange={(e) => setPreferredSetting(e.target.value as 'auto' | SceneSettingId)}
                    className="w-full px-2.5 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800"
                  >
                    <option value="auto">{t('تلقائي حسب أحداث القصة', 'Auto per scene')}</option>
                    {SCENE_SETTING_OPTIONS.filter((s) => s.id !== 'none').map((s) => (
                      <option key={s.id} value={s.id}>
                        {t(s.labelAr, s.labelEn)}
                      </option>
                    ))}
                  </select>
                </label>

                <label className="space-y-1">
                  <span className="font-semibold text-slate-500">{t('السيارات والمركبات', 'Cars & Vehicles')}</span>
                  <select
                    value={vehicleMode}
                    onChange={(e) => setVehicleMode(e.target.value as 'auto' | 'none' | StageObjectKind)}
                    className="w-full px-2.5 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800"
                  >
                    <option value="auto">{t('تلقائي حسب القصة', 'Auto match story')}</option>
                    <option value="none">{t('بدون سيارات أو مركبات', 'No vehicles')}</option>
                    {STAGE_OBJECT_CATALOG.filter((o) => o.category === 'vehicles').map((v) => (
                      <option key={v.kind} value={v.kind}>
                        {t(v.labelAr, v.labelEn)}
                      </option>
                    ))}
                  </select>
                </label>
              </>
            )}
          </div>

          {/* Consistency & Full Story Locks */}
          <label className="flex items-center gap-2 px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50/70 dark:bg-slate-800/40 cursor-pointer">
            <input
              type="checkbox"
              checked={lockStyle}
              onChange={(e) => setLockStyle(e.target.checked)}
              className="accent-blue-600"
            />
            <Lock className="w-3.5 h-3.5 text-blue-600 shrink-0" />
            <span className="font-semibold text-slate-700 dark:text-slate-200">
              {t(
                'الحفاظ على نفس الستايل البصري والشخصيات من الأول إلى الآخر (قصة كاملة متماسكة)',
                'Lock visual style & recurring characters from first frame to end (complete story arc)'
              )}
            </span>
          </label>

          <div className="px-3 py-2.5 rounded-xl border border-emerald-200 dark:border-emerald-800/60 bg-emerald-50/60 dark:bg-emerald-950/25 space-y-2">
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={generatePixarBackdrops}
                onChange={(e) => setGeneratePixarBackdrops(e.target.checked)}
                className="accent-emerald-600"
              />
              <Sparkles className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
              <span className="font-semibold text-emerald-950 dark:text-emerald-200">
                {t(
                  `توليد خلفيات ${modeMeta.titleAr} تلقائياً بالذكاء لكل مشهد (نماذج مجانية)`,
                  `Auto-generate AI ${modeMeta.titleEn} backdrops per scene (Free models)`
                )}
              </span>
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-[11px]">
              <label className="space-y-1">
                <span className="font-semibold text-emerald-900 dark:text-emerald-300">
                  {t('نموذج توليد الصور المجاني:', 'Free Image Model:')}
                </span>
                <select
                  value={backdropImageEngine}
                  onChange={(e) => setBackdropImageEngine(e.target.value as FreeImageEngineId)}
                  className="w-full px-2 py-1 rounded-lg border border-emerald-200 dark:border-emerald-800 bg-white dark:bg-slate-900 text-[11px]"
                >
                  {FREE_IMAGE_ENGINE_OPTIONS.map((eng) => (
                    <option key={eng.id} value={eng.id}>
                      {t(eng.labelAr, eng.labelEn)}
                    </option>
                  ))}
                </select>
              </label>
              <label className="space-y-1">
                <span className="font-semibold text-emerald-900 dark:text-emerald-300">
                  {t('نموذج الفيديو المجاني للاستوديو:', 'Free Video Model:')}
                </span>
                <select
                  value={freeVideoModel}
                  onChange={(e) => setFreeVideoModel(e.target.value as FreeVideoModelId)}
                  className="w-full px-2 py-1 rounded-lg border border-emerald-200 dark:border-emerald-800 bg-white dark:bg-slate-900 text-[11px]"
                >
                  {FREE_VIDEO_MODEL_OPTIONS.map((vm) => (
                    <option key={vm.id} value={vm.id}>
                      {t(vm.labelAr, vm.labelEn)}
                    </option>
                  ))}
                </select>
              </label>
            </div>
          </div>

          <label className="flex items-center gap-2 p-2.5 rounded-xl border border-indigo-200 dark:border-indigo-900 bg-indigo-50/70 dark:bg-indigo-950/30 cursor-pointer font-semibold">
            <input
              type="checkbox"
              checked={autoSmartIcons}
              onChange={(e) => setAutoSmartIcons(e.target.checked)}
              className="accent-indigo-600"
            />
            <span>
              {t(
                'إدراج تلقائي للعلماء والمشاهير والأعلام والأشياء المذكورة + توليد أيقونات ذكية لموضوع الفيديو',
                'Auto-insert mentioned figures, flags & domain objects + generate AI icons for video topic'
              )}
            </span>
          </label>

          {/* Voiceover & Optional Music Panel */}
          <div className="space-y-2.5 p-3 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <label className="flex items-center gap-2 cursor-pointer font-bold">
                <input
                  type="checkbox"
                  checked={autoVoiceover}
                  onChange={(e) => setAutoVoiceover(e.target.checked)}
                  className="accent-blue-600"
                />
                <Mic className="w-4 h-4 text-blue-600 shrink-0" />
                <span>{t('صوت راوٍ احترافي ومزامنة تلقائية لكل مشهد', 'Expressive AI Voiceover + Per-Scene Sync')}</span>
              </label>
              {autoVoiceover && (
                <div className="flex items-center gap-1.5">
                  <select
                    value={voiceName}
                    onChange={(e) => setVoiceName(e.target.value)}
                    className="px-2 py-1 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-[11px] font-semibold"
                  >
                    {STICKMAN_TTS_VOICES.map((v) => (
                      <option key={v.id} value={v.id}>
                        {t(v.labelAr, v.labelEn)}
                      </option>
                    ))}
                  </select>
                  <button
                    type="button"
                    onClick={handlePreviewVoiceSample}
                    disabled={previewingVoice}
                    className="px-2.5 py-1 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 hover:bg-slate-100 dark:hover:bg-slate-800 text-[11px] font-semibold flex items-center gap-1 whitespace-nowrap disabled:opacity-50"
                    title={t('استمع لعينة من الصوت المختار', 'Listen to a voice sample')}
                  >
                    {previewingVoice ? <Loader2 className="w-3 h-3 animate-spin" /> : <Play className="w-3 h-3" />}
                    {t('تجربة الصوت', 'Test')}
                  </button>
                </div>
              )}
            </div>

            {autoVoiceover && (
              <div className="space-y-2 pt-1">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-[11px] font-semibold text-slate-600 dark:text-slate-300">
                    {t('عدد الأصوات والحوار:', 'Speakers / Dialogue:')}
                  </span>
                  <div className="grid grid-cols-3 gap-1 bg-white dark:bg-slate-900 p-0.5 rounded-lg border border-slate-200 dark:border-slate-700">
                    {(
                      [
                        { id: 'single', ar: 'صوت واحد', en: '1 Voice' },
                        { id: 'dual', ar: 'حوار شخصين', en: '2 Voices' },
                        { id: 'multi', ar: 'حوار 3+ أشخاص', en: '3+ Voices' },
                      ] as Array<{ id: VoiceSpeakerMode; ar: string; en: string }>
                    ).map((opt) => (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => setSpeakerMode(opt.id)}
                        className={`px-2.5 py-1 rounded-md text-[11px] font-bold whitespace-nowrap transition-colors ${
                          speakerMode === opt.id
                            ? 'bg-blue-600 text-white'
                            : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
                        }`}
                      >
                        {t(opt.ar, opt.en)}
                      </button>
                    ))}
                  </div>
                </div>

                {speakerMode !== 'single' && (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 p-2 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700">
                    {speakers.slice(0, speakerMode === 'multi' ? 3 : 2).map((sp, spIdx) => (
                      <div key={sp.role} className="space-y-1">
                        <div className="flex items-center gap-1.5">
                          <span className="px-1.5 py-0.5 rounded bg-blue-100 dark:bg-blue-900/50 text-blue-700 dark:text-blue-300 text-[10px] font-bold">
                            {sp.role}
                          </span>
                          <input
                            value={sp.name}
                            onChange={(e) => {
                              const nextName = e.target.value;
                              setSpeakers((prev) => prev.map((it, idx) => (idx === spIdx ? { ...it, name: nextName } : it)));
                            }}
                            className="flex-1 min-w-0 px-2 py-0.5 rounded border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-[11px]"
                          />
                        </div>
                        <select
                          value={spIdx === 0 ? voiceName : sp.voice}
                          onChange={(e) => {
                            const nextV = e.target.value;
                            if (spIdx === 0) setVoiceName(nextV);
                            setSpeakers((prev) => prev.map((it, idx) => (idx === spIdx ? { ...it, voice: nextV } : it)));
                          }}
                          className="w-full px-2 py-1 rounded border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-[11px] font-semibold"
                        >
                          {STICKMAN_TTS_VOICES.map((v) => (
                            <option key={v.id} value={v.id}>
                              {t(v.labelAr, v.labelEn)}
                            </option>
                          ))}
                        </select>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {autoVoiceover && (
              <div className={`grid grid-cols-1 ${language === 'ar' ? 'sm:grid-cols-2' : ''} gap-2`}>
                {language === 'ar' && (
                  <label className="space-y-1 block">
                    <span className="text-[11px] font-semibold text-slate-500">
                      {t('اللهجة العربية (بما فيها الجزائرية)', 'Arabic Dialect (incl. Algerian)')}
                    </span>
                    <select
                      value={arabicDialect}
                      onChange={(e) => setArabicDialect(e.target.value as ArabicDialectId)}
                      className="w-full px-2 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-[11px] font-semibold"
                    >
                      {ARABIC_DIALECT_GROUPS.map((grp) => (
                        <optgroup key={grp.id} label={t(grp.labelAr, grp.labelEn)}>
                          {ARABIC_DIALECTS.filter((d) => d.group === grp.id).map((d) => (
                            <option key={d.id} value={d.id}>
                              {t(d.labelAr, d.labelEn)}
                            </option>
                          ))}
                        </optgroup>
                      ))}
                    </select>
                  </label>
                )}
                <label className="space-y-1 block">
                  <span className="text-[11px] font-semibold text-slate-500">
                    {t('مشاعر ونبرة الصوت حسب الموقف', 'Voice Emotion & Delivery')}
                  </span>
                  <select
                    value={voiceEmotion}
                    onChange={(e) => setVoiceEmotion(e.target.value as VoiceEmotionId)}
                    className="w-full px-2 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-[11px] font-semibold"
                  >
                    {VOICE_EMOTION_OPTIONS.map((em) => (
                      <option key={em.id} value={em.id}>
                        {t(em.labelAr, em.labelEn)}
                      </option>
                    ))}
                  </select>
                </label>
                <label className={`space-y-1 block ${language === 'ar' ? 'sm:col-span-2' : ''}`}>
                  <span className="text-[11px] font-semibold text-slate-500">
                    {t('مستوى البلاغة والأداء البشري (بدون روبوتية)', 'Eloquence & Human Delivery')}
                  </span>
                  <select
                    value={rhetoricLevel}
                    onChange={(e) => setRhetoricLevel(e.target.value as RhetoricLevelId)}
                    className="w-full px-2 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-[11px] font-semibold"
                  >
                    {RHETORIC_LEVEL_OPTIONS.map((rh) => (
                      <option key={rh.id} value={rh.id}>
                        {t(rh.labelAr, rh.labelEn)}
                      </option>
                    ))}
                  </select>
                </label>
              </div>
            )}

            {autoVoiceover && voiceSampleUrl && (
              <audio ref={voiceSampleAudioRef} src={voiceSampleUrl} controls autoPlay preload="auto" className="w-full h-8" />
            )}

            <div className="pt-2 border-t border-slate-200 dark:border-slate-700 space-y-2">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <label className="flex items-center gap-2 cursor-pointer font-bold">
                  <input
                    type="checkbox"
                    checked={includeMusic}
                    onChange={(e) => setIncludeMusic(e.target.checked)}
                    className="accent-blue-600"
                  />
                  <Music className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span>{t('إضافة موسيقى خلفية (اختياري)', 'Add Background Music (Optional)')}</span>
                </label>
                {includeMusic && (
                  <select
                    value={musicPreset}
                    onChange={(e) => setMusicPreset(e.target.value as 'auto' | StoryMusicPresetId)}
                    className="px-2 py-1 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-[11px] font-semibold"
                  >
                    <option value="auto">{t('تلقائي مناسب للقصة', 'Auto match story mood')}</option>
                    {STORY_MUSIC_PRESETS.map((m) => (
                      <option key={m.id} value={m.id}>
                        {t(m.labelAr, m.labelEn)}
                      </option>
                    ))}
                  </select>
                )}
              </div>
              {includeMusic && (
                <label className="flex items-center gap-2 text-[11px] text-slate-500">
                  <span>{t('مستوى الموسيقى', 'Music Level')}</span>
                  <input
                    type="range"
                    min={0.05}
                    max={0.8}
                    step={0.05}
                    value={musicVolume}
                    onChange={(e) => setMusicVolume(Number(e.target.value))}
                    className="flex-1 accent-emerald-600"
                  />
                  <span className="tabular-nums w-9 text-end">{Math.round(musicVolume * 100)}%</span>
                </label>
              )}
            </div>
          </div>

          {errorText && (
            <div className="p-2.5 rounded-xl bg-red-50 dark:bg-red-950/40 border border-red-200 dark:border-red-900 text-red-700 dark:text-red-300 font-semibold">
              {errorText}
            </div>
          )}

          {(generating || statusText) && !errorText && (
            <div className="p-3 rounded-xl bg-blue-50 dark:bg-blue-950/40 border border-blue-200 dark:border-blue-900 space-y-2">
              <div className="flex items-center justify-between gap-2 text-blue-700 dark:text-blue-300 font-semibold text-xs">
                <span className="flex items-center gap-2">
                  {generating && <Loader2 className="w-3.5 h-3.5 animate-spin shrink-0" />}
                  <span>{statusText}</span>
                </span>
                {generating && <span className="font-mono tabular-nums shrink-0">{genProgress}%</span>}
              </div>
              {generating && (
                <div className="h-2.5 rounded-full bg-blue-100 dark:bg-slate-800 overflow-hidden">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-blue-600 via-sky-500 to-indigo-500 transition-all duration-300"
                    style={{ width: `${Math.max(5, genProgress)}%` }}
                  />
                </div>
              )}
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="px-5 py-3.5 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between gap-2 shrink-0">
          <button
            type="button"
            onClick={onClose}
            disabled={generating}
            className="px-4 py-2 rounded-xl border border-slate-200 dark:border-slate-700 text-xs font-semibold hover:bg-slate-50 dark:hover:bg-slate-800 disabled:opacity-40"
          >
            {t('إلغاء', 'Cancel')}
          </button>
          <button
            type="button"
            onClick={handleGenerate}
            disabled={generating}
            className="px-5 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 disabled:opacity-60 text-white text-xs font-bold flex items-center gap-2"
          >
            {generating ? <Loader2 className="w-4 h-4 animate-spin" /> : <Sparkles className="w-4 h-4" />}
            {generating
              ? t('جارٍ توليد القصة…', 'Generating Story…')
              : t('توليد القصة والمشاهد الآن', 'Generate Full Story Video')}
          </button>
        </div>
      </div>
    </div>
  );
};
