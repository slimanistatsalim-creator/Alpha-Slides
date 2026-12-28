import * as THREE from 'three';
import { describe, expect, it } from 'vitest';
import {
  ALL_SONNET_ASSETS,
  SONNET_CHARACTERS_LIBRARY,
  SONNET_ICONS_LIBRARY,
  SONNET_LIBRARY_BACKGROUNDS,
  SONNET_LIBRARY_STATS,
  SONNET_OBJECTS_LIBRARY,
  SONNET_SCENARIOS,
  SONNET_SCENE_PRESETS,
  buildLayerFromSonnetAsset,
} from '../sonnetAssetLibrary';
import {
  ACTION_PRESETS,
  ARABIC_DIALECTS,
  GHIBLI_2D_BACKGROUNDS,
  GHIBLI_2D_TEMPLATES,
  JOURNALIST_BACKGROUNDS,
  JOURNALIST_FORMAT_OPTIONS,
  JOURNALIST_TEMPLATES,
  LEGO_3D_TEMPLATES,
  LEGO_BACKGROUNDS,
  OPUS_BACKGROUNDS,
  OPUS_TEMPLATES,
  PIXAR_2D_BACKGROUNDS,
  PIXAR_2D_TEMPLATES,
  RHETORIC_LEVEL_OPTIONS,
  SONNET_STYLE_BACKGROUNDS,
  SONNET_STYLE_FORMAT_OPTIONS,
  SONNET_STYLES_TEMPLATES,
  STAGE_OBJECT_CATALOG,
  STICKMAN_3D_BACKGROUNDS,
  STICKMAN_3D_TEMPLATES,
  STICKMAN_BACKGROUNDS,
  STICKMAN_TEMPLATES,
  STUDIO_MODES,
  VOICE_EMOTION_OPTIONS,
  applyCastConsistencyLock,
  applyStyleLockToProject,
  computeLayerProgress,
  computePhysicsElevationShadow,
  createDefaultActor,
  createDefaultMotionLayer,
  createDefaultStageObject,
  createStarterProjectForMode,
  describeSceneSituation,
  enrichProjectMotionGraphics,
  getArabicDialectMeta,
  getDefaultObjectsForSetting,
  getDefaultZLayerForKind,
  getEdgeProsodyForEmotion,
  getTemplatesForStudioMode,
  getTotalProjectDuration,
  hasArabicText,
  inferActionFromText,
  inferAnimalFromText,
  inferMoodFromText,
  inferOutfitFromText,
  inferSettingFromText,
  inferVehicleFromText,
  isGhibliBackground,
  isJournalistBackground,
  isLegoBackground,
  isOpusBackground,
  isPixar2DBackground,
  isSonnetStyleBackground,
  isStickman3DBackground,
  mapMoodAndActionToVoiceEmotion,
  prepareSpokenTextForTts,
  renderStickmanMotionFrame,
  resolveCharacterLook,
  resolveEffectiveThreePreset,
  resolveSceneAtTime,
  resolveStoryMatchedAction,
  resolveStoryMatchedMood,
  scaleProjectScenesToDuration,
  simulatePhysicsBodies,
  solveStickmanPose,
  suggestThreeObjectsForScene,
  syncProjectToSceneTimings,
  THREE_BUILDING_Z,
  THREE_GROUND_Y,
  THREE_OBJECT_CATALOG,
  THREE_OBJECT_CATEGORIES,
  THREE_ROAD_Z,
  THREE_TREE_Z,
  THREE_WATER_Y,
  getPhysicalDefaultCoords,
  getAllowedAnimationsForKind,
  validateThreeScenePlacement,
  buildThreeScenarioForScene,
  THREE_PHYSICS_PRESETS,
  buildThreeLibraryObject,
  disposeThreeObjectGroup,
  inferThreeThemeFromText,
} from '../stickmanMotionEngine';
import {
  BROADCAST_VOICE_PRESETS,
  computeArabicDiacriticRatio,
  computePhraseProsody,
  inferEmotionFromText,
  enhanceArabicEloquenceForTts,
  enrichHumanBreathPauses,
  getBroadcastVoicePreset,
  getEdgeVoiceVibrancyBoost,
  hasSameArabicWordSkeleton,
  resolveGeminiTtsLanguage,
  splitTextIntoEloquentPhrases,
} from '../arabicDialects';
import { STORY_MUSIC_PRESETS } from '../storyMusicEngine';
import { getThreeObjectFootprintRadius } from '../threeObjectLibrary';

import {
  alignSceneMotionGraphicsToSpeech,
  createDomainAssetLayer,
  createFigureAssetLayer,
  createPastedTextSource,
  extractSpeechMatchedGraphicCue,
  injectMentionedEntitiesIntoScene,
  mapAiStoryboardToStickmanProject,
  STICKMAN_TTS_VOICES,
  syncSceneGraphicsAndIconsToSpeech,
} from '../stickmanAiStory';
import {
  FAMOUS_FIGURES_CATALOG,
  findMentionedFiguresInText,
  findMentionedFiguresWithPositions,
  getFigureFallbackPortraitDataUrl,
  searchFamousFigures,
} from '../famousFiguresCatalog';
import { WORLD_COUNTRIES_AND_CAPITALS, getCountryFlagDataUrl } from '../worldFlagsAndCapitals';
import {
  VISUAL_ASSETS_CATALOG,
  VISUAL_DOMAIN_META,
  findMentionedAssetsInText,
  findMentionedAssetsWithPositions,
  renderVisualAssetDataUrl,
  searchVisualAssets,
} from '../visualAssetLibrary';

describe('Stickman AI Story Video Generator helpers', () => {
  it('builds a pasted text source with inferred title and word count meta', () => {
    const src = createPastedTextSource('', 'رحلة الشمس الذهبية. بدأت القصة عند الفجر في قرية صغيرة.');
    expect(src.kind).toBe('text');
    expect(src.title).toContain('رحلة الشمس');
    expect(src.meta).toMatch(/\d+w/);
  });

  it('maps AI storyboard JSON into a valid multi-scene StickmanMotionProject', () => {
    const proj = mapAiStoryboardToStickmanProject(
      {
        title: 'سر المحرك الشمسي',
        bgAudioPresetId: 'scifi_synth',
        narrationScript: 'بدأت التجربة بفكرة بسيطة.',
        scenes: [
          {
            title: 'البداية',
            durationSec: 4.5,
            backgroundId: 'stick_b1_minimal',
            camera: 'zoom_in',
            transition: 'cut',
            headline: 'فكرة تغيّر العالم',
            subtitle: 'كيف تعمل الطاقة الشمسية؟',
            narration: 'بدأت التجربة بفكرة بسيطة في ورشة صغيرة.',
            speechText: 'شاهد النتيجة!',
            motionKind: 'stat_counter',
            motionTitle: 'الكفاءة',
            motionValue: 92,
            motionSuffix: '%',
            fx: 'particles',
            actors: [
              { name: 'سامي', action: 'presenting', mood: 'excited', prop: 'lightbulb', speaking: true },
            ],
          },
          {
            title: 'المقارنة',
            durationSec: 5,
            backgroundId: 'neon_stage',
            camera: 'pan_ltr',
            transition: 'wipe_ltr',
            headline: 'قبل وبعد',
            subtitle: 'وفر كبير في الطاقة.',
            narration: 'انخفض الاستهلاك مقارنة بالنظام القديم.',
            motionKind: 'vs_badge',
            fx: 'speed_lines',
            actors: [
              { name: 'سامي', action: 'pointing', mood: 'happy', prop: 'pointer_stick', speaking: true },
              { name: 'ريم', action: 'thinking', mood: 'curious', prop: 'laptop', speaking: false },
            ],
          },
        ],
      },
      { aspectRatio: '9:16', language: 'ar', preferredBackground: 'auto' }
    );

    expect(proj.title).toBe('سر المحرك الشمسي');
    expect(proj.aspectRatio).toBe('9:16');
    expect(proj.scenes).toHaveLength(2);
    expect(proj.scenes[0].layers.some((l) => l.kind === 'stat_counter')).toBe(true);
    expect(proj.scenes[0].layers.some((l) => l.kind === 'speech_bubble')).toBe(true);
    expect(proj.scenes[0].layers.some((l) => l.kind === 'subtitle_bar')).toBe(true);
    expect(proj.scenes[1].actors).toHaveLength(2);
    expect(proj.scenes[1].actors[1].flipX).toBe(true);
    expect(proj.scenes[1].transition).toBe('wipe_ltr');
    expect(proj.language).toBe('ar');
    expect(hasArabicText('مرحباً بالعالم')).toBe(true);
    expect(hasArabicText('Hello world')).toBe(false);

    const synced = scaleProjectScenesToDuration(proj, 24);
    expect(getTotalProjectDuration(synced)).toBeCloseTo(24, 0);
  });

  it('enforces exact per-scene audio sync, character consistency, and visual style lock', () => {
    const baseProj = mapAiStoryboardToStickmanProject(
      {
        title: 'رحلة الابتكار',
        bgAudioPresetId: 'warm_acoustic',
        primaryBackgroundId: 'warm_studio',
        characters: [
          { id: 'c1', name: 'طارق', role: 'المخترع', prop: 'glasses', accentColor: '#2563EB', scale: 1.08 },
          { id: 'c2', name: 'ليلى', role: 'المهندسة', prop: 'backpack', accentColor: '#EA580C', scale: 0.96 },
        ],
        narrationScript: '...',
        scenes: [
          {
            title: 'البداية',
            durationSec: 4,
            backgroundId: 'warm_studio',
            camera: 'zoom_in',
            transition: 'cut',
            headline: 'البداية',
            subtitle: 'طارق يكتشف المشكلة',
            narration: 'في صباح هادئ لاحظ طارق أن المياه تتبخر سريعاً.',
            actors: [{ characterId: 'c1', name: 'طارق', action: 'thinking', mood: 'curious', prop: 'none', speaking: true }],
          },
          {
            title: 'الحل',
            durationSec: 4,
            backgroundId: 'neon_stage', // intentionally mismatched
            camera: 'pan_ltr',
            transition: 'wipe_rtl',
            headline: 'فكرة جديدة',
            subtitle: 'ليلى تنضم للتجربة',
            narration: 'انضمت ليلى وابتكرا معاً نظاماً ذكياً لحفظ الطاقة.',
            actors: [
              { characterId: 'c1', name: 'طارق', action: 'presenting', mood: 'happy', prop: 'none', speaking: true },
              { characterId: 'c2', name: 'ليلى', action: 'explaining', mood: 'excited', prop: 'none', speaking: false },
            ],
          },
        ],
      },
      { aspectRatio: '16:9', language: 'ar', preferredBackground: 'auto', lockStyle: true, targetDurationSec: 60 }
    );

    // Style lock enforces identical background across all scenes
    expect(baseProj.scenes[0].backgroundId).toBe('warm_studio');
    expect(baseProj.scenes[1].backgroundId).toBe('warm_studio');

    // Cast lock enforces identical character name, accentColor, and signature wearable prop across all scenes
    expect(baseProj.scenes[0].actors[0].characterId).toBe('c1');
    expect(baseProj.scenes[0].actors[0].accentColor).toBe('#2563EB');
    expect(baseProj.scenes[0].actors[0].prop).toBe('glasses');
    expect(baseProj.scenes[1].actors[0].accentColor).toBe('#2563EB');
    expect(baseProj.scenes[1].actors[0].prop).toBe('glasses');
    expect(baseProj.scenes[1].actors[1].accentColor).toBe('#EA580C');
    expect(baseProj.scenes[1].actors[1].prop).toBe('backpack');

    // Per-scene voice timing sync sets exact scene durations & stores voice metadata
    const synced = syncProjectToSceneTimings(baseProj, [
      { id: baseProj.scenes[0].id, startSec: 0, audioDurationSec: 6.2, sceneDurationSec: 6.55 },
      { id: baseProj.scenes[1].id, startSec: 6.55, audioDurationSec: 8.1, sceneDurationSec: 8.55 },
    ]);
    expect(synced.scenes[0].durationSec).toBeCloseTo(6.55, 2);
    expect(synced.scenes[1].durationSec).toBeCloseTo(8.55, 2);
    expect(synced.scenes[1].voiceStartSec).toBeCloseTo(6.55, 2);
    expect(synced.scenes[0].layers.find((l) => l.kind === 'subtitle_bar')?.endTime).toBeCloseTo(6.55, 2);

    // Manual style lock and cast lock helpers update mutated scenes cleanly
    const mutated = {
      ...synced,
      scenes: synced.scenes.map((sc, i) =>
        i === 1
          ? { ...sc, backgroundId: 'spotlight_noir' as const, actors: sc.actors.map((a) => ({ ...a, accentColor: '#000000' })) }
          : sc
      ),
    };
    const relocked = applyCastConsistencyLock(applyStyleLockToProject(mutated, { primaryBackgroundId: 'warm_studio' }));
    expect(relocked.scenes[1].backgroundId).toBe('warm_studio');
    expect(relocked.scenes[1].actors[0].accentColor).toBe('#2563EB');
  });

  it('matches thematic scene settings, cinematic FX, and valid animated stage objects to story text', () => {
    expect(inferSettingFromText('انطلق الصاروخ نحو كوكب المريخ في الفضاء')).toBe('space');
    expect(inferSettingFromText('رحلة سفينة وسط أمواج البحر نحو الجزيرة')).toBe('ocean');
    expect(inferSettingFromText('تجربة علمية داخل المختبر باستخدام الطاقة الشمسية')).toBe('lab');
    expect(inferSettingFromText('في الصحراء الذهبية وبين الكثبان والواحة')).toBe('desert');

    const validKinds = new Set(STAGE_OBJECT_CATALOG.map((o) => o.kind));
    for (const st of ['city', 'forest', 'desert', 'ocean', 'space', 'lab', 'castle'] as const) {
      const objs = getDefaultObjectsForSetting(st);
      expect(objs.length).toBeGreaterThanOrEqual(2);
      for (const o of objs) {
        expect(validKinds.has(o.kind)).toBe(true);
        // Keep stage objects away from the exact center so actors stay clear
        expect(o.x < 0.35 || o.x > 0.65).toBe(true);
      }
    }

    const storyProj = mapAiStoryboardToStickmanProject(
      {
        title: 'مغامرة الفضاء الكبرى',
        bgAudioPresetId: 'scifi_synth',
        narrationScript: '...',
        scenes: [
          {
            title: 'الإطلاق',
            durationSec: 5,
            backgroundId: 'spotlight_noir',
            camera: 'zoom_in',
            transition: 'cut',
            headline: 'نحو النجوم',
            subtitle: 'انطلاق الصاروخ',
            narration: 'انطلق الصاروخ نحو القمر في أعماق الفضاء.',
            actors: [{ name: 'رائد', action: 'pointing', mood: 'excited', prop: 'cape', speaking: true }],
          },
        ],
      },
      { aspectRatio: '16:9', language: 'ar', preferredBackground: 'auto', lockStyle: true }
    );
    expect(storyProj.scenes[0].setting).toBe('space');
    expect(storyProj.scenes[0].cinematicFx).toBe('stars_twinkle');
    expect((storyProj.scenes[0].stageObjects || []).length).toBeGreaterThanOrEqual(2);

    // Locking style updates background without erasing the scene's story setting or objects
    const locked = applyStyleLockToProject(storyProj, { primaryBackgroundId: 'neon_stage' });
    expect(locked.scenes[0].backgroundId).toBe('neon_stage');
    expect(locked.scenes[0].setting).toBe('space');
    expect((locked.scenes[0].stageObjects || []).length).toBeGreaterThanOrEqual(2);
  });

  it('infers cultural outfits, indoor/outdoor home settings, worship buildings, and optional/auto vehicles', () => {
    expect(inferOutfitFromText('قصة تاجر خليجي من الرياض يذهب إلى المسجد')).toBe('gulf');
    expect(inferOutfitFromText('محقق أوروبي يرتدي بدلة رسمية في لندن')).toBe('european_suit');
    expect(inferOutfitFromText('معلم صيني حكيم في معبد قديم في بكين')).toBe('chinese_hanfu');
    expect(inferOutfitFromText('مغامر أفريقي من كينيا في السافانا')).toBe('african_dashiki');

    expect(inferSettingFromText('حوار عائلي دافئ داخل البيت في غرفة المعيشة')).toBe('home_interior');
    expect(inferSettingFromText('اجتمع الأصدقاء خارج البيت أمام المنزل في الحديقة')).toBe('home_exterior');
    expect(inferSettingFromText('صلاة العيد في ساحة المسجد الكبير')).toBe('mosque_courtyard');
    expect(inferSettingFromText('قرع جرس الكنيسة في الساحة')).toBe('church_square');
    expect(inferSettingFromText('تأمل هادئ في حديقة المعبد')).toBe('temple_garden');

    expect(inferVehicleFromText('وصلت سيارة شرطة مسرعة')).toBe('police_car');
    expect(inferVehicleFromText('نقلت سيارة إسعاف المريض إلى المستشفى')).toBe('ambulance');
    expect(inferVehicleFromText('سارت قافلة الجمال في الصحراء')).toBe('camel_caravan');
    expect(inferVehicleFromText('انطلق القطار من المحطة')).toBe('train');

    expect(getDefaultObjectsForSetting('mosque_courtyard').some((o) => o.kind === 'mosque')).toBe(true);
    expect(getDefaultObjectsForSetting('church_square').some((o) => o.kind === 'church')).toBe(true);
    expect(getDefaultObjectsForSetting('temple_garden').some((o) => o.kind === 'temple')).toBe(true);
    expect(getDefaultObjectsForSetting('home_exterior').some((o) => o.kind === 'villa_modern')).toBe(true);

    const noVehicleProj = mapAiStoryboardToStickmanProject(
      {
        title: 'أمام البيت',
        bgAudioPresetId: 'warm_acoustic',
        narrationScript: '...',
        scenes: [
          {
            title: 'مشهد',
            durationSec: 5,
            backgroundId: 'warm_studio',
            camera: 'zoom_in',
            transition: 'cut',
            headline: 'بداية',
            subtitle: 'خارج البيت',
            narration: 'خرجت العائلة أمام البيت في الصباح.',
            actors: [{ name: 'خالد', action: 'wave', mood: 'happy', prop: 'none', speaking: true }],
          },
        ],
      },
      {
        aspectRatio: '16:9',
        language: 'ar',
        preferredBackground: 'auto',
        preferredOutfit: 'gulf',
        preferredSetting: 'home_exterior',
        vehicleMode: 'none',
      }
    );
    expect(noVehicleProj.scenes[0].actors[0].outfit).toBe('gulf');
    expect(noVehicleProj.scenes[0].setting).toBe('home_exterior');
    expect((noVehicleProj.scenes[0].stageObjects || []).some((o) => o.kind === 'car')).toBe(false);

    const forcedCarProj = mapAiStoryboardToStickmanProject(
      {
        title: 'سباق المدينة',
        bgAudioPresetId: 'playful_adventure',
        narrationScript: '...',
        scenes: [
          {
            title: 'الانطلاق',
            durationSec: 5,
            backgroundId: 'stick_b1_minimal',
            camera: 'pan_ltr',
            transition: 'cut',
            headline: 'السرعة',
            subtitle: 'انطلاق السيارة',
            narration: 'وصلت السيارة الرياضية إلى نقطة البداية.',
            actors: [{ name: 'ماجد', action: 'pointing', mood: 'excited', prop: 'cap', speaking: true }],
          },
        ],
      },
      {
        aspectRatio: '16:9',
        language: 'ar',
        preferredBackground: 'auto',
        preferredOutfit: 'european_suit',
        vehicleMode: 'sports_car',
      }
    );
    expect(forcedCarProj.scenes[0].actors[0].outfit).toBe('european_suit');
    expect((forcedCarProj.scenes[0].stageObjects || []).some((o) => o.kind === 'sports_car')).toBe(true);
  });

  it('matches authentic story emotions & actions and prevents random dancing/smiling on serious scenes', () => {
    expect(inferMoodFromText('بكت الأم بحرقة وانهمرت دموعها عند الوداع')).toBe('crying');
    expect(inferActionFromText('بكت الأم بحرقة وانهمرت دموعها', { isSpeaker: true })).toBe('crying');
    expect(inferActionFromText('الحزن والوداع في الصباح', { isSpeaker: false, isSecondActor: true, mood: 'sad' })).toBe('comforting');

    expect(inferMoodFromText('رفع يديه بالدعاء في ساحة المسجد بخشوع')).toBe('grateful');
    expect(inferActionFromText('رفع يديه بالدعاء في ساحة المسجد', { isSpeaker: true, setting: 'mosque_courtyard' })).toBe('praying');

    expect(inferMoodFromText('شعر بخوف شديد ورعب من الظلام')).toBe('scared');
    expect(inferActionFromText('شعر بخوف شديد وبدأ يتراجع', { isSpeaker: true })).toBe('scared');

    expect(inferActionFromText('يقرأ كتاباً قديماً في المكتبة', { isSpeaker: true })).toBe('reading');
    expect(inferActionFromText('رحب بالضيوف قائلاً السلام عليكم', { isSpeaker: true })).toBe('greeting_respect');

    // Mismatched AI moods/actions on serious scenes get corrected automatically
    expect(resolveStoryMatchedMood('حزن شديد بعد خسارة البيت وفراق العائلة', 'happy')).toBe('sad');
    expect(resolveStoryMatchedAction('حزن شديد بعد خسارة البيت وفراق العائلة', 'celebrating', { isSpeaker: true, mood: 'sad' })).toBe('sad_slump');
    expect(resolveStoryMatchedAction('يروي القصة بهدوء لصديقه', 'listening', { isSpeaker: false, isSecondActor: true, mood: 'neutral' })).toBe('listening');

    const sadProj = mapAiStoryboardToStickmanProject(
      {
        title: 'ليلة الوداع',
        bgAudioPresetId: 'mystery_noir',
        narrationScript: '...',
        scenes: [
          {
            title: 'الفراق',
            durationSec: 5,
            backgroundId: 'spotlight_noir',
            camera: 'zoom_in',
            transition: 'fade',
            headline: 'لحظة مؤثرة',
            subtitle: 'وداع حزين عند الباب',
            narration: 'وقف حزيناً عند الباب وبكى عند وداع صديقه القديم.',
            actors: [
              { name: 'سالم', action: 'celebrating', mood: 'happy', prop: 'none', speaking: true },
              { name: 'عمر', action: 'wave', mood: 'excited', prop: 'none', speaking: false },
            ],
          },
        ],
      },
      { aspectRatio: '16:9', language: 'ar', preferredBackground: 'auto' }
    );
    expect(sadProj.scenes[0].actors[0].mood).toBe('crying');
    expect(sadProj.scenes[0].actors[0].action).toBe('crying');
    expect(sadProj.scenes[0].actors[1].action).toBe('comforting');
  });

  it('provides rich Arabic & Algerian dialect profiles and maps scene emotions/situations for expressive TTS', () => {
    const algerian = ARABIC_DIALECTS.filter((d) => d.group === 'algerian');
    expect(algerian.length).toBeGreaterThanOrEqual(5);
    for (const dz of algerian) {
      expect(dz.bcp47).toBe('ar-DZ');
      expect(dz.edgeFemale).toContain('ar-DZ-');
      expect(dz.edgeMale).toContain('ar-DZ-');
      expect(dz.sampleAr.length).toBeGreaterThan(20);
      expect(dz.writerDirective.length).toBeGreaterThan(20);
    }
    expect(getArabicDialectMeta('dz_algiers').bcp47).toBe('ar-DZ');
    expect(getArabicDialectMeta('eg_cairo').bcp47).toBe('ar-EG');
    expect(getArabicDialectMeta('ma_darija').bcp47).toBe('ar-MA');
    expect(getArabicDialectMeta('tn_derja').bcp47).toBe('ar-TN');
    expect(getArabicDialectMeta('sy_damascus').bcp47).toBe('ar-SY');
    expect(getArabicDialectMeta('iq_baghdadi').bcp47).toBe('ar-IQ');

    expect(VOICE_EMOTION_OPTIONS.length).toBeGreaterThanOrEqual(15);
    expect(mapMoodAndActionToVoiceEmotion('crying', 'crying')).toBe('crying_broken');
    expect(mapMoodAndActionToVoiceEmotion('grateful', 'praying')).toBe('praying_reverent');
    expect(mapMoodAndActionToVoiceEmotion('scared', 'scared')).toBe('scared_tense');
    expect(mapMoodAndActionToVoiceEmotion('sad', 'sad_slump')).toBe('sad_emotional');
    expect(describeSceneSituation({ setting: 'mosque_courtyard', action: 'praying' })).toContain('prayer');
  });
});

describe('Stickman Motion Graphics Studio Engine', () => {
  it('provides valid starter templates with valid music presets and backgrounds', () => {
    const validMusicIds = new Set(['none', ...STORY_MUSIC_PRESETS.map((m) => m.id)]);
    const validBgIds = new Set(STICKMAN_BACKGROUNDS.map((b) => b.id));

    expect(STICKMAN_TEMPLATES.length).toBeGreaterThanOrEqual(5);
    for (const tpl of STICKMAN_TEMPLATES) {
      const proj = tpl.build();
      expect(proj.scenes.length).toBeGreaterThan(0);
      expect(validMusicIds.has(proj.bgAudioPresetId)).toBe(true);
      expect(getTotalProjectDuration(proj)).toBeGreaterThan(0);
      for (const sc of proj.scenes) {
        expect(validBgIds.has(sc.backgroundId)).toBe(true);
        expect(sc.durationSec).toBeGreaterThanOrEqual(1);
        expect(sc.actors.length).toBeGreaterThan(0);
      }
    }
  });

  it('solves finite joint coordinates across all 18 action presets and respects flipX + manual offsets', () => {
    for (const preset of ACTION_PRESETS) {
      const pose = solveStickmanPose(preset.id, 0.75, 1, false, 1);
      const pts = [
        pose.head,
        pose.neck,
        pose.shoulder,
        pose.hip,
        pose.lElbow,
        pose.lHand,
        pose.rElbow,
        pose.rHand,
        pose.lKnee,
        pose.lFoot,
        pose.rKnee,
        pose.rFoot,
      ];
      for (const p of pts) {
        expect(Number.isFinite(p.x)).toBe(true);
        expect(Number.isFinite(p.y)).toBe(true);
      }
    }

    const walkA = solveStickmanPose('walk', 0.15, 1);
    const walkB = solveStickmanPose('walk', 0.55, 1);
    expect(Math.abs(walkA.lFoot.x - walkB.lFoot.x)).toBeGreaterThan(5);

    const idleRight = solveStickmanPose('pointing', 0, 1, false);
    const idleLeft = solveStickmanPose('pointing', 0, 1, true);
    expect(Math.sign(idleRight.rHand.x)).toBe(-Math.sign(idleLeft.rHand.x));

    const baseJump = solveStickmanPose('jump', 0.12, 1);
    const customJump = solveStickmanPose('jump', 0.12, 1, false, 1, { bobOffset: -40 });
    expect(customJump.hip.y).toBeLessThan(baseJump.hip.y - 30);
  });

  it('computes motion graphic visibility windows and eased progress cleanly', () => {
    const layer = createDefaultMotionLayer('kinetic_title', 4, true, false);
    layer.startTime = 0.5;
    layer.endTime = 3.0;
    layer.enterDuration = 0.5;

    expect(computeLayerProgress(layer, 0.2).visible).toBe(false);
    expect(computeLayerProgress(layer, 3.2).visible).toBe(false);

    const mid = computeLayerProgress(layer, 1.5);
    expect(mid.visible).toBe(true);
    expect(mid.enterP).toBeCloseTo(1, 3);
    expect(mid.exitP).toBeCloseTo(1, 3);

    const exiting = computeLayerProgress(layer, 2.95);
    expect(exiting.visible).toBe(true);
    expect(exiting.exitP).toBeLessThan(0.8);
  });

  it('resolves active scene and local time accurately across multi-scene timelines', () => {
    const proj = STICKMAN_TEMPLATES[0].build();
    const d0 = proj.scenes[0].durationSec;
    const d1 = proj.scenes[1].durationSec;

    const r0 = resolveSceneAtTime(proj, 1.0);
    expect(r0.sceneIndex).toBe(0);
    expect(r0.localTimeSec).toBeCloseTo(1.0, 2);

    const r1 = resolveSceneAtTime(proj, d0 + 1.2);
    expect(r1.sceneIndex).toBe(1);
    expect(r1.localTimeSec).toBeCloseTo(1.2, 2);

    const r2 = resolveSceneAtTime(proj, d0 + d1 + 0.8);
    expect(r2.sceneIndex).toBe(2);
    expect(r2.localTimeSec).toBeCloseTo(0.8, 2);

    const actor = createDefaultActor({}, 'chroma_green');
    expect(actor.strokeColor).toBe('#FFFFFF');
  });

  it('provides rhetoric levels, human TTS text sanitization preserving tashkeel, and adaptive Edge prosody', () => {
    expect(RHETORIC_LEVEL_OPTIONS.map((r) => r.id)).toEqual([
      'natural_human',
      'eloquent_literary',
      'poetic_epic',
      'conversational_warm',
    ]);

    const cleaned = prepareSpokenTextForTts(
      '**فِي لَحْظَةٍ** هادئة 😍 <breath> تبدّلتِ المَوازينُ!!!!!\nوسَادَ الصّمتُ…',
      { allowVocalTags: false }
    );
    expect(cleaned).not.toContain('**');
    expect(cleaned).not.toContain('😍');
    expect(cleaned).not.toContain('<breath>');
    expect(cleaned).toContain('فِي لَحْظَةٍ');
    expect(cleaned).toContain('تبدّلتِ المَوازينُ!');
    expect(cleaned).toContain('...');

    const withTags = prepareSpokenTextForTts('مرحباً <breath> كيف حالك؟', { allowVocalTags: true });
    expect(withTags).toContain('<breath>');

    const sadProsody = getEdgeProsodyForEmotion('crying_broken');
    const happyProsody = getEdgeProsodyForEmotion('excited_epic');
    expect(sadProsody.ratePct).toBeLessThan(0);
    expect(sadProsody.pitchHz).toBeLessThan(0);
    expect(happyProsody.ratePct).toBeGreaterThan(0);
    expect(happyProsody.pitchHz).toBeGreaterThan(0);
  });

  it('provides full isolated Pixar 2D and Ghibli 2D studio modes, backdrops, templates, character looks, and AI mapping', () => {
    expect(STUDIO_MODES.stickman.storageKey).not.toBe(STUDIO_MODES.pixar_2d.storageKey);
    expect(STUDIO_MODES.pixar_2d.storageKey).not.toBe(STUDIO_MODES.ghibli_2d.storageKey);

    expect(PIXAR_2D_BACKGROUNDS.length).toBeGreaterThanOrEqual(6);
    expect(GHIBLI_2D_BACKGROUNDS.length).toBeGreaterThanOrEqual(6);
    for (const bg of PIXAR_2D_BACKGROUNDS) {
      expect(STICKMAN_BACKGROUNDS.some((b) => b.id === bg.id)).toBe(true);
      expect(isPixar2DBackground(bg.id)).toBe(true);
    }
    for (const bg of GHIBLI_2D_BACKGROUNDS) {
      expect(STICKMAN_BACKGROUNDS.some((b) => b.id === bg.id)).toBe(true);
      expect(isGhibliBackground(bg.id)).toBe(true);
    }

    expect(getTemplatesForStudioMode('pixar_2d').length).toBe(PIXAR_2D_TEMPLATES.length);
    expect(getTemplatesForStudioMode('ghibli_2d').length).toBe(GHIBLI_2D_TEMPLATES.length);

    const pixarStarter = createStarterProjectForMode('pixar_2d');
    expect(pixarStarter.studioMode).toBe('pixar_2d');
    expect(isPixar2DBackground(pixarStarter.scenes[0].backgroundId)).toBe(true);

    const ghibliStarter = createStarterProjectForMode('ghibli_2d');
    expect(ghibliStarter.studioMode).toBe('ghibli_2d');
    expect(isGhibliBackground(ghibliStarter.scenes[0].backgroundId)).toBe(true);

    const actor = createDefaultActor({
      name: 'لينا',
      hairStyle: 'twin_braids',
      hairColor: '#4A2C1D',
      skinTone: '#F2C19E',
      eyeColor: '#2563EB',
      topColor: '#EA580C',
    });
    const lookPixar = resolveCharacterLook(actor, 'pixar_2d');
    const lookGhibli = resolveCharacterLook(actor, 'ghibli_2d');
    expect(lookPixar.hairStyle).toBe('twin_braids');
    expect(lookPixar.skinTone).toBe('#F2C19E');
    expect(lookGhibli.eyeColor).toBe('#2563EB');
    expect(lookPixar.topColor).toBe('#EA580C');

    const aiPixarProj = mapAiStoryboardToStickmanProject(
      {
        title: 'سر اللوحة الضائعة',
        studioMode: 'pixar_2d',
        bgAudioPresetId: 'playful_adventure',
        primaryBackgroundId: 'pixar_piazza_2d',
        narrationScript: 'في قلب الساحة الدافئة...',
        characters: [
          {
            id: 'char_1',
            name: 'كريم',
            prop: 'backpack',
            accentColor: '#EA580C',
            hairStyle: 'curly_puff',
            skinTone: '#E8B48A',
          },
        ],
        scenes: [
          {
            title: 'الساحة الصباحية',
            durationSec: 5,
            backgroundId: 'pixar_piazza_2d',
            camera: 'zoom_in',
            transition: 'fade',
            headline: 'بداية الحكاية',
            subtitle: 'في قلب الساحة المتوسطية الدافئة',
            narration: 'استيقظ كريم في صباحٍ دافئٍ يحملُ حقيبته.',
            actors: [{ characterId: 'char_1', name: 'كريم', action: 'talking_calm', mood: 'curious', prop: 'backpack', speaking: true }],
          },
        ],
      },
      { aspectRatio: '16:9', language: 'ar', studioMode: 'pixar_2d' }
    );
    expect(aiPixarProj.studioMode).toBe('pixar_2d');
    expect(aiPixarProj.scenes[0].studioMode).toBe('pixar_2d');
    expect(aiPixarProj.scenes[0].showGroundLine).toBe(false);
    expect(aiPixarProj.scenes[0].actors[0].hairStyle).toBe('curly_puff');
    expect(aiPixarProj.scenes[0].actors[0].skinTone).toBe('#E8B48A');

    const aiGhibliProj = mapAiStoryboardToStickmanProject(
      {
        title: 'قطار المطر والرياح',
        studioMode: 'ghibli_2d',
        bgAudioPresetId: 'warm_acoustic',
        primaryBackgroundId: 'ghibli_rain_train',
        narrationScript: 'حين تهمس الغيوم فوق البحيرة...',
        scenes: [
          {
            title: 'محطة البحر',
            durationSec: 6,
            backgroundId: 'ghibli_rain_train',
            camera: 'pan_ltr',
            transition: 'fade',
            headline: 'على الرصيف الهادئ',
            subtitle: 'تنتظرُ القطارَ وسطَ المطر الخفيف',
            narration: 'وقفت بصمتٍ تراقبُ انعكاس الغيوم على صفحة الماء.',
            actors: [{ characterId: 'char_1', name: 'مريم', action: 'listening', mood: 'calm', prop: 'none', speaking: true }],
          },
        ],
      },
      { aspectRatio: '16:9', language: 'ar', studioMode: 'ghibli_2d' }
    );
    expect(aiGhibliProj.studioMode).toBe('ghibli_2d');
    expect(aiGhibliProj.scenes[0].backgroundId).toBe('ghibli_rain_train');
    expect(aiGhibliProj.scenes[0].showGroundLine).toBe(false);
  });

  it('prevents double head transforms for Gulf headgear, preserves skin tone under Abaya, and normalizes Gemini 3.8 TTS locales', () => {
    // 1. Gemini TTS language normalization & natural <breath> cues
    expect(resolveGeminiTtsLanguage('ar')).toBeUndefined();
    expect(resolveGeminiTtsLanguage('fr')).toBe('fr-FR');
    expect(resolveGeminiTtsLanguage('en')).toBe('en-US');

    const breathed = enrichHumanBreathPauses('في لحظة صمت... تذكّر كل شيء... وعاد الأمل.');
    expect(breathed).toContain('... <breath> ');
    const alreadyTagged = enrichHumanBreathPauses('في لحظة <gasp> صمت... وعاد الأمل.');
    expect(alreadyTagged).not.toContain('<breath>');

    // 2. Canvas render regression: Gulf headgear must stay anchored to head (no double Y translate) & Abaya preserves brown skinTone
    const translates: Array<{ x: number; y: number; cumulativeY: number }> = [];
    const fillStylesUsed: string[] = [];
    const stack: Array<{ tx: number; ty: number }> = [{ tx: 0, ty: 0 }];
    let currentFill = '#000000';
    const noop = () => {};
    const mockCtx = {
      save: () => stack.push({ ...stack[stack.length - 1] }),
      restore: () => {
        if (stack.length > 1) stack.pop();
      },
      translate: (x: number, y: number) => {
        const top = stack[stack.length - 1];
        top.tx += x;
        top.ty += y;
        translates.push({ x, y, cumulativeY: top.ty });
      },
      rotate: noop,
      scale: noop,
      beginPath: noop,
      closePath: noop,
      moveTo: noop,
      lineTo: noop,
      quadraticCurveTo: noop,
      bezierCurveTo: noop,
      arc: noop,
      arcTo: noop,
      ellipse: noop,
      rect: noop,
      roundRect: noop,
      fillRect: noop,
      strokeRect: noop,
      clearRect: noop,
      clip: noop,
      setLineDash: noop,
      fillText: noop,
      measureText: () => ({ width: 40 }),
      createLinearGradient: () => ({ addColorStop: noop }),
      createRadialGradient: () => ({ addColorStop: noop }),
      fill: () => {
        fillStylesUsed.push(currentFill);
      },
      stroke: noop,
      get fillStyle() {
        return currentFill;
      },
      set fillStyle(v: string) {
        currentFill = String(v);
      },
      strokeStyle: '#000',
      lineWidth: 1,
      lineCap: 'round',
      lineJoin: 'round',
      globalAlpha: 1,
      font: '12px sans-serif',
      textAlign: 'center',
      textBaseline: 'middle',
      direction: 'rtl',
      shadowColor: 'transparent',
      shadowBlur: 0,
    } as unknown as CanvasRenderingContext2D;

    const proj = createStarterProjectForMode('pixar_2d');
    const scene = proj.scenes[0];
    scene.actors[0].outfit = 'gulf';
    scene.actors[0].skinTone = '#B9784E';
    renderStickmanMotionFrame(mockCtx, scene, 1.0, {
      width: 1280,
      height: 720,
      studioMode: 'pixar_2d',
    });

    // Exclude camera center/recenter translates; verify no head translate drops cumulativeY twice (~ < 220px)
    const headTranslates = translates.filter((t) => Math.abs(t.x) !== 640 && t.y < -80);
    expect(headTranslates.length).toBeGreaterThan(0);
    expect(headTranslates.every((t) => t.cumulativeY > 250)).toBe(true);

    // Verify Abaya renders cleanly and NEVER paints a stark '#FFFFFF' oval over brown face skin
    fillStylesUsed.length = 0;
    scene.actors[0].outfit = 'gulf_abaya';
    scene.actors[0].skinTone = '#B9784E';
    renderStickmanMotionFrame(mockCtx, scene, 1.0, {
      width: 1280,
      height: 720,
      studioMode: 'pixar_2d',
    });
    expect(fillStylesUsed).toContain('#B9784E');

    // Verify new Pixar animals, fire_truck/sailboat/fruit_basket, and customBgImageUrl fallback render cleanly
    expect(inferAnimalFromText('الطفل يحتضن قطة برتقالية صغيرة')).toBe('cat_orange');
    expect(inferAnimalFromText('لعب الولد مع كلب ذهبي في الحديقة')).toBe('dog_golden');
    expect(inferAnimalFromText('ركب الفارس حصان بني أصيل')).toBe('horse');

    const petProj = mapAiStoryboardToStickmanProject(
      {
        title: 'صديقي القط',
        studioMode: 'pixar_2d',
        bgAudioPresetId: 'playful_adventure',
        primaryBackgroundId: 'pixar_meadow_2d',
        narrationScript: '...',
        scenes: [
          {
            title: 'في الحديقة',
            durationSec: 4,
            backgroundId: 'pixar_meadow_2d',
            camera: 'zoom_in',
            transition: 'cut',
            headline: 'صديقي',
            subtitle: 'لعب الولد مع قطة لطيفة',
            narration: 'خرجت قطة صغيرة تلعب مع الولد تحت الشمس.',
            actors: [{ name: 'آدم', action: 'happy_idle', mood: 'happy', prop: 'none', speaking: true }],
          },
        ],
      },
      { aspectRatio: '16:9', language: 'ar', studioMode: 'pixar_2d' }
    );
    expect((petProj.scenes[0].stageObjects || []).some((o) => o.kind === 'cat_orange')).toBe(true);

    scene.customBgImageUrl = 'data:image/jpeg;base64,/9j/4AAQ';
    scene.stageObjects = [
      createDefaultStageObject('cat_orange'),
      createDefaultStageObject('dog_golden'),
      createDefaultStageObject('fire_truck'),
      createDefaultStageObject('sailboat'),
      createDefaultStageObject('fruit_basket'),
    ];
    expect(() =>
      renderStickmanMotionFrame(mockCtx, scene, 1.2, {
        width: 1280,
        height: 720,
        studioMode: 'pixar_2d',
      })
    ).not.toThrow();
  });

  it('provides Claude Opus Motion Video Studio mode, 6 backdrops, 8 animated modules, templates & actorless AI mapping', () => {
    expect(STUDIO_MODES.opus_motion.storageKey).toBe('alpha_opus_motion_studio_v1');
    expect(OPUS_BACKGROUNDS).toHaveLength(6);
    expect(OPUS_TEMPLATES.length).toBeGreaterThanOrEqual(2);
    expect(getTemplatesForStudioMode('opus_motion')).toEqual(OPUS_TEMPLATES);
    expect(isOpusBackground('opus_parchment')).toBe(true);
    expect(isOpusBackground('opus_terminal')).toBe(true);
    expect(isOpusBackground('pixar_piazza_2d')).toBe(false);

    const starter = createStarterProjectForMode('opus_motion');
    expect(starter.studioMode).toBe('opus_motion');
    expect(starter.scenes.length).toBeGreaterThanOrEqual(3);
    expect(starter.scenes[0].actors).toEqual([]);

    // Lightweight Canvas 2D mock to verify rendering all 6 Opus backdrops and all 8 Opus motion modules
    const noop = () => {};
    const mockCtx = {
      save: noop,
      restore: noop,
      translate: noop,
      rotate: noop,
      scale: noop,
      beginPath: noop,
      closePath: noop,
      moveTo: noop,
      lineTo: noop,
      quadraticCurveTo: noop,
      bezierCurveTo: noop,
      arc: noop,
      arcTo: noop,
      ellipse: noop,
      rect: noop,
      roundRect: noop,
      fillRect: noop,
      strokeRect: noop,
      clearRect: noop,
      clip: noop,
      setLineDash: noop,
      fillText: noop,
      measureText: () => ({ width: 48 }),
      createLinearGradient: () => ({ addColorStop: noop }),
      createRadialGradient: () => ({ addColorStop: noop }),
      fill: noop,
      stroke: noop,
      fillStyle: '#000',
      strokeStyle: '#000',
      lineWidth: 1,
      lineCap: 'round',
      lineJoin: 'round',
      globalAlpha: 1,
      font: '12px sans-serif',
      textAlign: 'center',
      textBaseline: 'middle',
      direction: 'ltr',
      shadowColor: 'transparent',
      shadowBlur: 0,
    } as unknown as CanvasRenderingContext2D;

    const opusKinds = [
      'opus_terminal_code',
      'opus_architecture_flow',
      'opus_chart_bars',
      'opus_bento_cards',
      'opus_math_curve',
      'opus_timeline_steps',
      'opus_comparison_split',
      'opus_metric_hero',
    ] as const;

    OPUS_BACKGROUNDS.forEach((bg, idx) => {
      const kind = opusKinds[idx % opusKinds.length];
      const scene = {
        ...starter.scenes[0],
        backgroundId: bg.id,
        actors: [],
        layers: [createDefaultMotionLayer(kind, 4.5, idx % 2 === 0, bg.isDark)],
      };
      expect(() =>
        renderStickmanMotionFrame(mockCtx, scene, 1.4, {
          width: 1280,
          height: 720,
          studioMode: 'opus_motion',
        })
      ).not.toThrow();
    });

    // Ensure the remaining 2 opus widget kinds also render cleanly
    for (const kind of opusKinds.slice(6)) {
      const scene = {
        ...starter.scenes[0],
        backgroundId: 'opus_glass_ui' as const,
        actors: [],
        layers: [createDefaultMotionLayer(kind, 4.5, false, true)],
      };
      expect(() =>
        renderStickmanMotionFrame(mockCtx, scene, 1.2, {
          width: 1280,
          height: 720,
          studioMode: 'opus_motion',
        })
      ).not.toThrow();
    }

    const mapped = mapAiStoryboardToStickmanProject(
      {
        title: 'كيف تعمل الشبكات العصبية',
        studioMode: 'opus_motion',
        bgAudioPresetId: 'calm_lofi',
        primaryBackgroundId: 'opus_math_dark',
        narrationScript: 'تعتمد الشبكات العصبية على الطبقات المترابطة.',
        scenes: [
          {
            title: 'خط الأنابيب',
            durationSec: 5,
            backgroundId: 'opus_math_dark',
            camera: 'zoom_in',
            transition: 'cut',
            headline: 'تدفق البيانات',
            subtitle: 'كيف تعالج النماذج السياق؟',
            narration: 'تمر الإشارات عبر طبقات متتالية حتى تصل إلى الإجابة.',
            motionKind: 'opus_architecture_flow',
            motionTitle: 'سلسلة المعالجة',
            motionItems: ['التحليل', 'الانتباه', 'الاستدلال', 'الإجابة'],
            fx: 'none',
            actors: [],
          },
        ],
      },
      { aspectRatio: '16:9', language: 'ar', studioMode: 'opus_motion' }
    );
    expect(mapped.studioMode).toBe('opus_motion');
    expect(mapped.scenes[0].actors).toEqual([]);
    const archLayer = mapped.scenes[0].layers.find((l) => l.kind === 'opus_architecture_flow');
    expect(archLayer).toBeDefined();
    expect(archLayer?.items).toEqual(['التحليل', 'الانتباه', 'الاستدلال', 'الإجابة']);
    expect(mapped.scenes[0].stageObjects).toEqual([]);
  });
});

describe('Three.js physics, Z-layer cast shadows, and motion graphics coverage', () => {
  it('runs deterministic 60Hz rigid-body & spring-damper physics across all presets', () => {
    expect(THREE_PHYSICS_PRESETS.length).toBeGreaterThanOrEqual(6);
    expect(resolveEffectiveThreePreset('auto', 'opus_motion')).toBe('editorial_depth');
    expect(resolveEffectiveThreePreset('auto', 'pixar_2d')).toBe('gravity_bounce');
    expect(resolveEffectiveThreePreset('auto', 'ghibli_2d')).toBe('spring_lattice');
    expect(resolveEffectiveThreePreset('auto', 'stickman')).toBe('quantum_orbit');

    const presets = ['editorial_depth', 'glass_cards_3d', 'gravity_bounce', 'spring_lattice', 'quantum_orbit'] as const;
    for (const preset of presets) {
      const a = simulatePhysicsBodies('scene-seed-1', 1.25, preset, 1.0);
      const b = simulatePhysicsBodies('scene-seed-1', 1.25, preset, 1.0);
      const c = simulatePhysicsBodies('scene-seed-1', 2.45, preset, 1.0);

      expect(a.bodies.length).toBeGreaterThanOrEqual(4);
      // Determinism: identical inputs produce identical coordinates
      expect(a.bodies[0].pos[0]).toBeCloseTo(b.bodies[0].pos[0], 6);
      expect(a.bodies[0].pos[1]).toBeCloseTo(b.bodies[0].pos[1], 6);
      expect(a.bodies[0].rot[1]).toBeCloseTo(b.bodies[0].rot[1], 6);
      // Motion: bodies evolve smoothly over time
      const totalDelta =
        Math.abs(c.bodies[0].pos[0] - a.bodies[0].pos[0]) +
        Math.abs(c.bodies[0].pos[1] - a.bodies[0].pos[1]) +
        Math.abs(c.bodies[0].rot[1] - a.bodies[0].rot[1]);
      expect(totalDelta).toBeGreaterThan(0.01);
      // Floor collision clamp in gravity bounce
      if (preset === 'gravity_bounce') {
        expect(a.bodies.every((body) => body.pos[1] >= -1.43)).toBe(true);
      }
    }
  });

  it('produces monotonically stronger elevation, offset plates, and shadows from Z-Layer 0 to 3', () => {
    const tiers = [0, 1, 2, 3].map((zLayer) =>
      computePhysicsElevationShadow({
        zLayer,
        timeSec: 1.5,
        enterP: 1,
        shadowDepth: 0.9,
        baseUnit: 1,
        isDarkBackdrop: true,
        seed: 42,
      })
    );

    for (let i = 1; i < tiers.length; i++) {
      expect(tiers[i].scaleMult).toBeGreaterThan(tiers[i - 1].scaleMult);
      expect(tiers[i].keyShadowDy).toBeGreaterThan(tiers[i - 1].keyShadowDy);
      expect(tiers[i].keyShadowBlur).toBeGreaterThan(tiers[i - 1].keyShadowBlur);
      expect(tiers[i].plateOffsetDy).toBeGreaterThan(tiers[i - 1].plateOffsetDy);
      expect(tiers[i].plateAlpha).toBeGreaterThan(tiers[i - 1].plateAlpha);
    }
    expect(getDefaultZLayerForKind('particles')).toBe(0);
    expect(getDefaultZLayerForKind('opus_architecture_flow')).toBe(1);
    expect(getDefaultZLayerForKind('kinetic_title')).toBe(2);
    expect(getDefaultZLayerForKind('floating_card')).toBe(2);
    expect(getDefaultZLayerForKind('subtitle_bar')).toBe(3);
  });

  it('guarantees every template scene across all 4 studios has active motion graphics and renders cleanly', () => {
    const noop = () => {};
    const mockCtx = {
      save: noop,
      restore: noop,
      translate: noop,
      rotate: noop,
      scale: noop,
      beginPath: noop,
      closePath: noop,
      moveTo: noop,
      lineTo: noop,
      quadraticCurveTo: noop,
      bezierCurveTo: noop,
      arc: noop,
      arcTo: noop,
      ellipse: noop,
      rect: noop,
      roundRect: noop,
      fillRect: noop,
      strokeRect: noop,
      clearRect: noop,
      clip: noop,
      setLineDash: noop,
      fillText: noop,
      measureText: () => ({ width: 48 }),
      createLinearGradient: () => ({ addColorStop: noop }),
      createRadialGradient: () => ({ addColorStop: noop }),
      fill: noop,
      stroke: noop,
      fillStyle: '#000',
      strokeStyle: '#000',
      lineWidth: 1,
      lineCap: 'round',
      lineJoin: 'round',
      globalAlpha: 1,
      font: '12px sans-serif',
      textAlign: 'center',
      textBaseline: 'middle',
      direction: 'ltr',
      shadowColor: 'transparent',
      shadowBlur: 0,
      shadowOffsetX: 0,
      shadowOffsetY: 0,
    } as unknown as CanvasRenderingContext2D;

    const allTemplates = [
      { mode: 'stickman' as const, templates: STICKMAN_TEMPLATES },
      { mode: 'pixar_2d' as const, templates: PIXAR_2D_TEMPLATES },
      { mode: 'ghibli_2d' as const, templates: GHIBLI_2D_TEMPLATES },
      { mode: 'opus_motion' as const, templates: OPUS_TEMPLATES },
    ];

    for (const { mode, templates } of allTemplates) {
      for (const tpl of templates) {
        const proj = tpl.build();
        for (const sc of proj.scenes) {
          expect(sc.layers.length, `${tpl.id} -> ${sc.title}`).toBeGreaterThanOrEqual(1);
          expect(() =>
            renderStickmanMotionFrame(mockCtx, sc, 1.2, {
              width: 1280,
              height: 720,
              studioMode: mode,
              enable3DPhysics: proj.enable3DPhysics,
            })
          ).not.toThrow();
        }
      }
    }

    // Also verify the dedicated layered Opus 3D showcase template has explicit multi-tier separation
    const layeredTpl = OPUS_TEMPLATES.find((t) => t.id === 'opus_layered_depth_showcase');
    expect(layeredTpl).toBeDefined();
    const layeredProj = layeredTpl!.build();
    expect(layeredProj.enable3DPhysics).toBe(true);
    const zTiers = new Set(layeredProj.scenes[0].layers.map((l) => l.zLayer));
    expect(zTiers.has(0)).toBe(true);
    expect(zTiers.has(1)).toBe(true);
    expect(zTiers.has(2)).toBe(true);
    expect(zTiers.has(3)).toBe(true);
  });

  it('enriches empty scenes and AI-mapped storyboards with motion graphics, zLayers, and threePreset', () => {
    const bare = createStarterProjectForMode('opus_motion');
    bare.scenes[0].layers = [];
    const enriched = enrichProjectMotionGraphics(bare);
    expect(enriched.enable3DPhysics).toBe(true);
    expect(enriched.scenes[0].layers.length).toBeGreaterThanOrEqual(3);
    expect(enriched.scenes[0].threePreset).toBeDefined();

    for (const mode of ['stickman', 'pixar_2d', 'ghibli_2d', 'opus_motion'] as const) {
      const mapped = mapAiStoryboardToStickmanProject(
        {
          title: `اختبار ${mode}`,
          studioMode: mode,
          bgAudioPresetId: 'calm_lofi',
          narrationScript: 'هذا اختبار متكامل للفيزياء والموشن غرافيك والطبقات.',
          scenes: [
            {
              title: 'مشهد البداية',
              durationSec: 5,
              backgroundId: mode === 'opus_motion' ? 'opus_terminal' : mode === 'pixar_2d' ? 'pixar_piazza_2d' : mode === 'ghibli_2d' ? 'ghibli_summer_hill' : 'stick_b1_minimal',
              camera: 'zoom_in',
              transition: 'cut',
              headline: 'عنوان المشهد',
              subtitle: 'ملخص قصير للمشهد.',
              narration: 'هذا اختبار متكامل للفيزياء والموشن غرافيك والطبقات.',
              motionKind: mode === 'opus_motion' ? 'opus_terminal_code' : 'none',
              fx: 'none',
              actors: mode === 'opus_motion' ? [] : [{ name: 'سامي', action: 'talking_calm', mood: 'calm', prop: 'none', speaking: true }],
            },
          ],
        },
        { aspectRatio: '16:9', language: 'ar', studioMode: mode }
      );
      expect(mapped.enable3DPhysics).toBe(true);
      expect(mapped.scenes[0].threePreset).toBeTruthy();
      expect(mapped.scenes[0].layers.some((l) => l.kind === 'particles')).toBe(true);
      expect(mapped.scenes[0].layers.every((l) => typeof l.zLayer === 'number' && typeof l.shadowDepth === 'number')).toBe(true);
      if (mode === 'opus_motion') {
        expect(mapped.scenes[0].layers.some((l) => l.zLayer === 1)).toBe(true);
        expect(mapped.scenes[0].layers.some((l) => l.zLayer === 3 && l.kind !== 'subtitle_bar')).toBe(true);
      }
    }
  });
});

describe('Stickman 3D FX Studio & LEGO Brick World Studio', () => {
  it('registers isolated studio metadata, backgrounds, and auto Three.js physics rigs', () => {
    expect(STUDIO_MODES.stickman_3d.storageKey).toBe('alpha_stickman_3d_studio_v1');
    expect(STUDIO_MODES.lego_3d.storageKey).toBe('alpha_lego_3d_studio_v1');
    expect(STICKMAN_3D_BACKGROUNDS.length).toBe(6);
    expect(LEGO_BACKGROUNDS.length).toBe(6);

    expect(isStickman3DBackground('stick3d_neon_arena')).toBe(true);
    expect(isStickman3DBackground('lego_sunny_city')).toBe(false);
    expect(isLegoBackground('lego_sunny_city')).toBe(true);
    expect(isLegoBackground('stick3d_neon_arena')).toBe(false);

    expect(resolveEffectiveThreePreset('auto', 'stickman_3d')).toBe('stick3d_arena');
    expect(resolveEffectiveThreePreset('auto', 'lego_3d')).toBe('lego_brick_world');
  });

  it('simulates deterministic Three.js physics for stick3d_arena and lego_brick_world with brick floor clamp', () => {
    const s1 = simulatePhysicsBodies('seed-3d', 1.5, 'stick3d_arena', 1.0);
    const s2 = simulatePhysicsBodies('seed-3d', 1.5, 'stick3d_arena', 1.0);
    const s3 = simulatePhysicsBodies('seed-3d', 2.4, 'stick3d_arena', 1.0);
    expect(s1.bodies.length).toBeGreaterThanOrEqual(5);
    expect(s1.bodies[0].rot[1]).toBeCloseTo(s2.bodies[0].rot[1], 5);
    expect(s1.bodies[0].rot[1]).not.toBeCloseTo(s3.bodies[0].rot[1], 2);

    const l1 = simulatePhysicsBodies('seed-lego', 0.8, 'lego_brick_world', 1.0);
    const l2 = simulatePhysicsBodies('seed-lego', 2.1, 'lego_brick_world', 1.0);
    expect(l1.bodies.length).toBe(7);
    expect(l1.bodies.every((b) => b.role === 'brick' && b.pos[1] >= -1.43)).toBe(true);
    expect(l2.bodies.every((b) => b.pos[1] >= -1.43)).toBe(true);
    expect(l1.bodies[0].pos[1]).not.toBeCloseTo(l2.bodies[0].pos[1], 2);
  });

  it('renders all Stickman 3D and LEGO backdrops, templates, and AI-mapped storyboards cleanly', () => {
    const noop = () => {};
    const mockCtx = {
      save: noop,
      restore: noop,
      translate: noop,
      rotate: noop,
      scale: noop,
      beginPath: noop,
      closePath: noop,
      moveTo: noop,
      lineTo: noop,
      quadraticCurveTo: noop,
      bezierCurveTo: noop,
      arc: noop,
      arcTo: noop,
      ellipse: noop,
      rect: noop,
      roundRect: noop,
      fillRect: noop,
      strokeRect: noop,
      clearRect: noop,
      clip: noop,
      setLineDash: noop,
      fillText: noop,
      measureText: () => ({ width: 48 }),
      createLinearGradient: () => ({ addColorStop: noop }),
      createRadialGradient: () => ({ addColorStop: noop }),
      fill: noop,
      stroke: noop,
      fillStyle: '#000',
      strokeStyle: '#000',
      lineWidth: 1,
      lineCap: 'round',
      lineJoin: 'round',
      globalAlpha: 1,
      font: '12px sans-serif',
      textAlign: 'center',
      textBaseline: 'middle',
      direction: 'ltr',
      shadowColor: 'transparent',
      shadowBlur: 0,
      shadowOffsetX: 0,
      shadowOffsetY: 0,
    } as unknown as CanvasRenderingContext2D;

    expect(STICKMAN_3D_TEMPLATES.length).toBe(3);
    expect(LEGO_3D_TEMPLATES.length).toBe(3);
    expect(getTemplatesForStudioMode('stickman_3d').length).toBe(3);
    expect(getTemplatesForStudioMode('lego_3d').length).toBe(3);

    for (const bg of STICKMAN_3D_BACKGROUNDS) {
      const scene = createStarterProjectForMode('stickman_3d').scenes[0];
      expect(() =>
        renderStickmanMotionFrame(mockCtx, { ...scene, backgroundId: bg.id }, 1.0, {
          width: 1280,
          height: 720,
          studioMode: 'stickman_3d',
          enable3DPhysics: false,
        })
      ).not.toThrow();
    }

    for (const bg of LEGO_BACKGROUNDS) {
      const scene = createStarterProjectForMode('lego_3d').scenes[0];
      expect(() =>
        renderStickmanMotionFrame(mockCtx, { ...scene, backgroundId: bg.id }, 1.0, {
          width: 1280,
          height: 720,
          studioMode: 'lego_3d',
          enable3DPhysics: false,
        })
      ).not.toThrow();
    }

    for (const mode of ['stickman_3d', 'lego_3d'] as const) {
      for (const tpl of getTemplatesForStudioMode(mode)) {
        const proj = tpl.build();
        expect(proj.studioMode).toBe(mode);
        for (const sc of proj.scenes) {
          expect(() =>
            renderStickmanMotionFrame(mockCtx, sc, 1.1, {
              width: 1280,
              height: 720,
              studioMode: mode,
              enable3DPhysics: false,
            })
          ).not.toThrow();
        }
      }

      const mapped = mapAiStoryboardToStickmanProject(
        {
          title: `اختبار ${mode}`,
          studioMode: mode,
          bgAudioPresetId: mode === 'stickman_3d' ? 'scifi_synth' : 'playful_adventure',
          narrationScript: 'قصة قصيرة لاختبار الاستوديو الجديد.',
          scenes: [
            {
              title: 'مشهد 1',
              durationSec: 4,
              backgroundId: mode === 'stickman_3d' ? 'stick3d_neon_arena' : 'lego_sunny_city',
              camera: 'zoom_in',
              transition: 'cut',
              headline: 'عنوان',
              subtitle: 'ملخص',
              narration: 'قصة قصيرة لاختبار الاستوديو الجديد.',
              actors: [{ name: 'بطل', action: 'wave', mood: 'happy', prop: 'none', speaking: true }],
            },
          ],
        },
        { aspectRatio: '16:9', language: 'ar', studioMode: mode }
      );
      expect(mapped.studioMode).toBe(mode);
      expect(mapped.scenes[0].showGroundLine).toBe(false);
      expect(mapped.scenes[0].threePreset).toBe(mode === 'stickman_3d' ? 'stick3d_arena' : 'lego_brick_world');
      expect(mapped.enable3DPhysics).toBe(true);
    }
  });

  it('applies Astra 6.3 cinemaGrade mastering pass safely across studios and skips chroma green', () => {
    const noop = () => {};
    const makeGrad = () => ({ addColorStop: noop });
    const mockCtx = {
      save: noop,
      restore: noop,
      translate: noop,
      rotate: noop,
      scale: noop,
      beginPath: noop,
      closePath: noop,
      moveTo: noop,
      lineTo: noop,
      quadraticCurveTo: noop,
      bezierCurveTo: noop,
      arc: noop,
      arcTo: noop,
      ellipse: noop,
      rect: noop,
      roundRect: noop,
      fill: noop,
      stroke: noop,
      clip: noop,
      clearRect: noop,
      fillRect: noop,
      strokeRect: noop,
      fillText: noop,
      strokeText: noop,
      drawImage: noop,
      setLineDash: noop,
      setTransform: noop,
      createLinearGradient: makeGrad,
      createRadialGradient: makeGrad,
      measureText: (txt: string) => ({ width: String(txt).length * 8 }),
      canvas: { width: 1920, height: 1080 },
      globalAlpha: 1,
      globalCompositeOperation: 'source-over',
      fillStyle: '#000',
      strokeStyle: '#000',
      lineWidth: 2,
      lineCap: 'round',
      lineJoin: 'round',
      font: '16px sans-serif',
      textAlign: 'left',
      textBaseline: 'alphabetic',
      shadowColor: 'transparent',
      shadowBlur: 0,
      shadowOffsetX: 0,
      shadowOffsetY: 0,
      imageSmoothingEnabled: true,
      imageSmoothingQuality: 'high',
    } as unknown as CanvasRenderingContext2D;

    const modes = ['stickman', 'pixar_2d', 'ghibli_2d', 'opus_motion', 'stickman_3d', 'lego_3d'] as const;
    for (const mode of modes) {
      const scene = createStarterProjectForMode(mode).scenes[0];
      expect(() =>
        renderStickmanMotionFrame(mockCtx, scene, 1.2, {
          width: 1920,
          height: 1080,
          studioMode: mode,
          enable3DPhysics: false,
          cinemaGrade: true,
        })
      ).not.toThrow();

      expect(() =>
        renderStickmanMotionFrame(mockCtx, { ...scene, backgroundId: 'chroma_green' }, 1.2, {
          width: 1920,
          height: 1080,
          studioMode: mode,
          enable3DPhysics: false,
          cinemaGrade: true,
        })
      ).not.toThrow();
    }
  });

  it('provides 90+ composite Three.js 3D models with exact Box3 grounding and zero floating buildings/trees/cars', () => {
    expect(THREE_OBJECT_CATEGORIES.length).toBe(7);
    expect(THREE_OBJECT_CATALOG.length).toBeGreaterThanOrEqual(90);

    // Every single catalog item builds a real multi-part THREE.Group with finite Box3 bottomOffset and disposes cleanly
    for (const item of THREE_OBJECT_CATALOG) {
      const grp = buildThreeLibraryObject(item.kind, item.defaultColor, false, false);
      expect(grp.children.length).toBeGreaterThanOrEqual(2);
      expect(typeof grp.userData.bottomOffset).toBe('number');
      expect(Number.isFinite(grp.userData.bottomOffset)).toBe(true);
      expect(grp.userData.placement).toBe(item.placement);

      const coords = getPhysicalDefaultCoords(item.kind, 0);
      if (item.placement === 'ground' || item.placement === 'road') {
        expect(coords.y).toBe(THREE_GROUND_Y);
        expect(['hover', 'fly']).not.toContain(coords.animation);
      } else if (item.placement === 'water') {
        expect(coords.y).toBe(THREE_WATER_Y);
      } else if (item.placement === 'sky') {
        expect(coords.y).toBeGreaterThanOrEqual(0.85);
      }

      expect(() => disposeThreeObjectGroup(grp)).not.toThrow();
    }

    // Topic matching picks accurate themes instead of random objects
    expect(inferThreeThemeFromText('انطلق الصاروخ إلى كوكب المريخ في الفضاء')).toBe('space');
    expect(inferThreeThemeFromText('رحلة قارب شراعي في أعماق البحر والمحيط')).toBe('ocean');
    expect(inferThreeThemeFromText('صلاة العيد في ساحة المسجد')).toBe('mosque');
    expect(inferThreeThemeFromText('مباراة كرة قدم للفوز بالكأس والبطولة')).toBe('sports');
    expect(inferThreeThemeFromText('تجربة DNA وذرة داخل المختبر')).toBe('science');
    expect(inferThreeThemeFromText('الأهرامات والنخيل في الصحراء')).toBe('desert');
    expect(inferThreeThemeFromText('الكتب والتخرج في المدرسة والجامعة')).toBe('school');
    expect(inferThreeThemeFromText('قلعة قديمة وتاج ملكي وكنز')).toBe('heritage');
    expect(inferThreeThemeFromText('شركة وأرباح وتقرير الاقتصاد')).toBe('business');
    expect(inferThreeThemeFromText('بناء مدينة', undefined, 'lego_3d')).toBe('lego');

    // Verify NO house, building, tree, or road vehicle ever floats in any suggested theme recipe
    const themePrompts = [
      'رحلة صاروخ في الفضاء',
      'قارب شراعي في البحر والمحيط',
      'نزهة في الغابة والجبل بين الأشجار',
      'الأهرامات والنخيل في الصحراء',
      'مدينة حديثة وسيارة وبرج',
      'تجربة مختبر علمي وذرة',
      'مدرسة وكتب وتخرج',
      'صلاة في المسجد والجامع',
      'قلعة قديمة وكنز',
      'مباراة كرة قدم وكأس',
      'شركة وأعمال واقتصاد',
      'بيت دافئ وعائلة وحديقة',
    ];
    for (const prompt of themePrompts) {
      const rec = suggestThreeObjectsForScene({ text: prompt, studioMode: 'stickman' });
      for (const obj of rec.objects) {
        const meta = THREE_OBJECT_CATALOG.find((c) => c.kind === obj.kind)!;
        if (meta.placement === 'ground' || meta.placement === 'road') {
          expect(obj.y).toBe(THREE_GROUND_Y);
          expect(['hover', 'fly']).not.toContain(obj.animation);
        } else if (meta.placement === 'water') {
          expect(obj.y).toBe(THREE_WATER_Y);
        }
      }
    }

    const spaceRec = suggestThreeObjectsForScene({ text: 'صاروخ فضائي يزور كوكب زحل', studioMode: 'stickman' });
    expect(spaceRec.theme).toBe('space');
    expect(spaceRec.objects.some((o) => o.kind === 'rocket')).toBe(true);
    expect(spaceRec.objects.some((o) => o.kind === 'planet_ring')).toBe(true);

    const natureRec = suggestThreeObjectsForScene({ text: 'نزهة في الغابة والجبل بين الأشجار', studioMode: 'ghibli_2d' });
    expect(natureRec.theme).toBe('nature');
    expect(natureRec.objects.some((o) => o.kind === 'pine_tree' || o.kind === 'oak_tree')).toBe(true);

    // AI story mapping populates topic-matched threeObjects automatically
    const aiProj = mapAiStoryboardToStickmanProject(
      {
        title: 'رحلة الفضاء',
        bgAudioPresetId: 'scifi_synth',
        narrationScript: 'انطلق الصاروخ نحو النجوم.',
        scenes: [
          {
            title: 'الإطلاق',
            durationSec: 4,
            backgroundId: 'spotlight_noir',
            camera: 'zoom_in',
            transition: 'cut',
            headline: 'نحو المريخ',
            subtitle: 'صاروخ ينطلق للفضاء',
            narration: 'انطلق الصاروخ نحو كوكب المريخ.',
            actors: [{ name: 'رائد', action: 'pointing', mood: 'excited', prop: 'none', speaking: true }],
          },
        ],
      },
      { aspectRatio: '16:9', language: 'ar' }
    );
    expect(aiProj.scenes[0].threeObjects?.length).toBeGreaterThanOrEqual(3);
    expect(aiProj.scenes[0].threeObjects?.some((o) => o.kind === 'rocket')).toBe(true);
  });

  it('renders new Opus 5.6 beauty FX presets cleanly without throwing', () => {
    const noop = () => {};
    const makeGrad = () => ({ addColorStop: noop });
    const mockCtx = {
      save: noop,
      restore: noop,
      translate: noop,
      rotate: noop,
      scale: noop,
      beginPath: noop,
      closePath: noop,
      moveTo: noop,
      lineTo: noop,
      quadraticCurveTo: noop,
      bezierCurveTo: noop,
      arc: noop,
      arcTo: noop,
      ellipse: noop,
      rect: noop,
      roundRect: noop,
      fill: noop,
      stroke: noop,
      clip: noop,
      clearRect: noop,
      fillRect: noop,
      strokeRect: noop,
      fillText: noop,
      strokeText: noop,
      drawImage: noop,
      setLineDash: noop,
      setTransform: noop,
      createLinearGradient: makeGrad,
      createRadialGradient: makeGrad,
      measureText: (txt: string) => ({ width: String(txt).length * 8 }),
      canvas: { width: 1280, height: 720 },
      globalAlpha: 1,
      globalCompositeOperation: 'source-over',
      fillStyle: '#000',
      strokeStyle: '#000',
      lineWidth: 2,
      lineCap: 'round',
      lineJoin: 'round',
      font: '16px sans-serif',
      textAlign: 'left',
      textBaseline: 'alphabetic',
      shadowColor: 'transparent',
      shadowBlur: 0,
      shadowOffsetX: 0,
      shadowOffsetY: 0,
      imageSmoothingEnabled: true,
      imageSmoothingQuality: 'high',
    } as unknown as CanvasRenderingContext2D;

    const newFx = ['aurora', 'golden_bokeh', 'floating_petals', 'snowfall', 'cyber_pulse'] as const;
    const baseScene = createStarterProjectForMode('opus_motion').scenes[0];
    for (const fx of newFx) {
      expect(() =>
        renderStickmanMotionFrame(mockCtx, { ...baseScene, cinematicFx: fx }, 1.4, {
          width: 1280,
          height: 720,
          studioMode: 'opus_motion',
          enable3DPhysics: false,
          cinemaGrade: true,
        })
      ).not.toThrow();
    }
  });

  it('enforces Three.js Scenario Director rules: smooth wheel-driven vehicles, rooted swaying trees, grounded static buildings, and auto-repair', () => {
    // 1. Vehicles have rotating 'wheel' sub-groups and can ONLY 'drive' or stay 'still'
    for (const kind of ['car_3d', 'bus_3d', 'train_3d'] as const) {
      const grp = buildThreeLibraryObject(kind, '#EF4444', false, false);
      const wheels: THREE.Object3D[] = [];
      grp.traverse((child) => {
        if (child.name === 'wheel') wheels.push(child);
      });
      expect(wheels.length).toBeGreaterThanOrEqual(2);
      const allowed = getAllowedAnimationsForKind(kind);
      expect(allowed).toEqual(['drive', 'still']);
      expect(allowed).not.toContain('bounce');
      expect(allowed).not.toContain('hover');
      expect(allowed).not.toContain('fly');
      disposeThreeObjectGroup(grp);
    }

    // 2. Houses, skyscrapers, mosques, and castles stay strictly 'still'
    for (const kind of ['house_3d', 'skyscraper', 'mosque_dome', 'castle_tower'] as const) {
      expect(getAllowedAnimationsForKind(kind)).toEqual(['still']);
      const grp = buildThreeLibraryObject(kind, '#E2E8F0', false, false);
      const box = new THREE.Box3().setFromObject(grp);
      expect(box.min.y).toBeCloseTo(0, 3);
      expect(grp.userData.bottomOffset).toBe(0);
      disposeThreeObjectGroup(grp);
    }

    // 3. Trees ONLY sway gently or stay still, and their bottom-center root pivot sits at min.y === 0
    for (const kind of ['oak_tree', 'pine_tree', 'palm_tree', 'cherry_tree'] as const) {
      expect(getAllowedAnimationsForKind(kind)).toEqual(['sway', 'still']);
      const grp = buildThreeLibraryObject(kind, '#16A34A', false, false);
      const box = new THREE.Box3().setFromObject(grp);
      expect(box.min.y).toBeCloseTo(0, 3);
      expect(grp.userData.bottomOffset).toBe(0);
      disposeThreeObjectGroup(grp);
    }

    // 4. Placement validator automatically repairs floating houses, flying trees, and jumping cars
    const repaired = validateThreeScenePlacement([
      {
        id: 'bad_house',
        kind: 'house_3d',
        x: 0,
        y: 1.5,
        z: -1.5,
        scale: 1,
        animation: 'fly',
        placement: 'sky',
      },
      {
        id: 'bad_tree',
        kind: 'oak_tree',
        x: 0.2,
        y: 1.2,
        z: -1.2,
        scale: 1,
        animation: 'hover',
        placement: 'sky',
      },
      {
        id: 'bad_car',
        kind: 'car_3d',
        x: 0,
        y: 0.8,
        z: -3.5,
        scale: 1,
        animation: 'bounce',
        placement: 'ground',
      },
    ]);

    expect(repaired.isClean).toBe(false);
    expect(repaired.fixes.length).toBeGreaterThanOrEqual(3);

    const fixedHouse = repaired.objects.find((o) => o.id === 'bad_house')!;
    expect(fixedHouse.y).toBe(THREE_GROUND_Y);
    expect(fixedHouse.z).toBeLessThanOrEqual(THREE_BUILDING_Z + 0.35);
    expect(fixedHouse.animation).toBe('still');

    const fixedTree = repaired.objects.find((o) => o.id === 'bad_tree')!;
    expect(fixedTree.y).toBe(THREE_GROUND_Y);
    expect(fixedTree.z).toBeCloseTo(THREE_TREE_Z, 1);
    expect(fixedTree.animation).toBe('sway');

    const fixedCar = repaired.objects.find((o) => o.id === 'bad_car')!;
    expect(fixedCar.y).toBe(THREE_GROUND_Y);
    expect(fixedCar.z).toBeCloseTo(THREE_ROAD_Z, 2);
    expect(fixedCar.animation).toBe('drive');

    // 5. Scenario Director builds clean layered story scenes from Arabic narrative text
    const scn = buildThreeScenarioForScene({
      text: 'بيت دافئ وحديقة فيها شجرة وسيارة تسير في الشارع تحت الشمس',
      studioMode: 'pixar_2d',
      seed: 'scenario_test_1',
    });
    expect(scn.validation.isClean).toBe(true);
    const house = scn.objects.find((o) => o.kind === 'house_3d');
    const tree = scn.objects.find((o) => o.kind === 'oak_tree');
    const car = scn.objects.find((o) => o.kind === 'car_3d');
    const sun = scn.objects.find((o) => o.kind === 'sun_orb');
    expect(house).toBeDefined();
    expect(house?.y).toBe(THREE_GROUND_Y);
    expect(house?.animation).toBe('still');
    expect(tree).toBeDefined();
    expect(tree?.y).toBe(THREE_GROUND_Y);
    expect(tree?.animation).toBe('sway');
    expect(car).toBeDefined();
    expect(car?.y).toBe(THREE_GROUND_Y);
    expect(car?.z).toBeCloseTo(THREE_ROAD_Z, 2);
    expect(car?.animation).toBe('drive');
    expect(sun).toBeDefined();
    expect(sun!.y).toBeGreaterThanOrEqual(1.32);

    // 6. Anti-overlap solver prevents clustered buildings/trees/sky props from overlapping or entering center actor lane
    const clustered = validateThreeScenePlacement([
      { id: 'h1', kind: 'house_3d', x: -2.0, y: THREE_GROUND_Y, z: THREE_BUILDING_Z, scale: 1.0, animation: 'still', placement: 'ground' },
      { id: 'h2', kind: 'skyscraper', x: -2.05, y: THREE_GROUND_Y, z: THREE_BUILDING_Z, scale: 1.0, animation: 'still', placement: 'ground' },
      { id: 't1', kind: 'oak_tree', x: 0.1, y: THREE_GROUND_Y, z: THREE_TREE_Z, scale: 1.0, animation: 'sway', placement: 'ground' },
      { id: 't2', kind: 'pine_tree', x: 0.25, y: THREE_GROUND_Y, z: THREE_TREE_Z, scale: 1.0, animation: 'sway', placement: 'ground' },
      { id: 's1', kind: 'sun_orb', x: -1.8, y: 1.48, z: -3.2, scale: 1.0, animation: 'still', placement: 'sky' },
      { id: 's2', kind: 'cloud_puff', x: -1.85, y: 1.48, z: -3.2, scale: 1.0, animation: 'still', placement: 'sky' },
    ]);
    for (const obj of clustered.objects) {
      if (obj.placement !== 'road') {
        expect(Math.abs(obj.x)).toBeGreaterThanOrEqual(1.25);
      }
      if (obj.placement === 'sky') {
        expect(obj.y).toBeGreaterThanOrEqual(1.32);
      }
    }
    const groundObjs = clustered.objects.filter((o) => o.placement === 'ground');
    for (let i = 0; i < groundObjs.length; i++) {
      for (let j = i + 1; j < groundObjs.length; j++) {
        const dist = Math.hypot(groundObjs[i].x - groundObjs[j].x, groundObjs[i].z - groundObjs[j].z);
        const minSum =
          getThreeObjectFootprintRadius(groundObjs[i].kind, groundObjs[i].scale) +
          getThreeObjectFootprintRadius(groundObjs[j].kind, groundObjs[j].scale);
        expect(dist).toBeGreaterThanOrEqual(minSum - 0.15);
      }
    }

    // 7. All major story themes produce clean non-overlapping multi-object scenes
    const themePrompts = [
      { text: 'مدينة حديثة فيها سيارات ومباني عالية ليلاً', studioMode: 'opus_motion' },
      { text: 'قرية جبلية خضراء وشلال وأشجار كثيرة', studioMode: 'ghibli_2d' },
      { text: 'رمضان في المسجد القديم تحت الهلال والفانوس', studioMode: 'pixar_2d' },
      { text: 'رحلة بحرية بسفينة وقارب ومنارة على الشاطئ', studioMode: 'pixar_2d' },
      { text: 'رواد الفضاء في صاروخ نحو المريخ بين النجوم', studioMode: 'stickman_3d' },
      { text: 'مكعبات ليغو ملونة لبناء بيت وبرج', studioMode: 'lego_3d' },
    ];
    for (const tp of themePrompts) {
      const built = buildThreeScenarioForScene({
        text: tp.text,
        studioMode: tp.studioMode,
        seed: `theme_check_${tp.studioMode}`,
      });
      expect(built.objects.length).toBeGreaterThanOrEqual(3);
      for (const o of built.objects) {
        if (o.placement === 'ground') expect(o.y).toBe(THREE_GROUND_Y);
        if (o.placement === 'road') expect(o.y).toBe(THREE_GROUND_Y);
        if (o.placement === 'water') expect(o.y).toBe(THREE_WATER_Y);
        if (o.placement === 'sky') expect(o.y).toBeGreaterThanOrEqual(1.32);
      }
    }
  });

  it('provides TV Journalist Studio with all 5 broadcast formats, multi-speaker turns, news 3D objects, and bounded organic prosody', () => {
    const validMusicIds = new Set(['none', ...STORY_MUSIC_PRESETS.map((m) => m.id)]);
    expect(STUDIO_MODES.journalist).toBeDefined();
    expect(JOURNALIST_FORMAT_OPTIONS).toHaveLength(5);
    expect(JOURNALIST_BACKGROUNDS.length).toBeGreaterThanOrEqual(5);
    expect(JOURNALIST_TEMPLATES).toHaveLength(5);
    expect(getTemplatesForStudioMode('journalist')).toEqual(JOURNALIST_TEMPLATES);
    for (const bg of JOURNALIST_BACKGROUNDS) {
      expect(isJournalistBackground(bg.id)).toBe(true);
    }

    const noop = () => {};
    const makeGrad = () => ({ addColorStop: noop });
    const mockCtx = {
      save: noop,
      restore: noop,
      translate: noop,
      rotate: noop,
      scale: noop,
      beginPath: noop,
      closePath: noop,
      moveTo: noop,
      lineTo: noop,
      quadraticCurveTo: noop,
      bezierCurveTo: noop,
      arc: noop,
      arcTo: noop,
      ellipse: noop,
      rect: noop,
      roundRect: noop,
      fill: noop,
      stroke: noop,
      clip: noop,
      clearRect: noop,
      fillRect: noop,
      strokeRect: noop,
      fillText: noop,
      strokeText: noop,
      drawImage: noop,
      setLineDash: noop,
      setTransform: noop,
      createLinearGradient: makeGrad,
      createRadialGradient: makeGrad,
      measureText: (txt: string) => ({ width: String(txt).length * 8 }),
      canvas: { width: 1280, height: 720 },
      globalAlpha: 1,
      globalCompositeOperation: 'source-over',
      fillStyle: '#000',
      strokeStyle: '#000',
      lineWidth: 2,
      lineCap: 'round',
      lineJoin: 'round',
      font: '16px sans-serif',
      textAlign: 'center',
      textBaseline: 'middle',
      direction: 'rtl',
      shadowColor: 'transparent',
      shadowBlur: 0,
      shadowOffsetX: 0,
      shadowOffsetY: 0,
    } as unknown as CanvasRenderingContext2D;

    for (const tpl of JOURNALIST_TEMPLATES) {
      const proj = tpl.build();
      expect(proj.studioMode).toBe('journalist');
      expect(validMusicIds.has(proj.bgAudioPresetId)).toBe(true);
      expect(proj.scenes.length).toBeGreaterThanOrEqual(1);
      for (const sc of proj.scenes) {
        expect(isJournalistBackground(sc.backgroundId)).toBe(true);
        expect(() =>
          renderStickmanMotionFrame(mockCtx, sc, 1.0, {
            width: 1280,
            height: 720,
            studioMode: 'journalist',
          })
        ).not.toThrow();
      }
    }

    // Dual / multi speaker storyboard mapping
    const newsInterview = mapAiStoryboardToStickmanProject(
      {
        title: 'حوار اقتصادي خاص',
        studioMode: 'journalist',
        journalistFormat: 'interview',
        speakerMode: 'dual',
        bgAudioPresetId: 'calm_lofi',
        primaryBackgroundId: 'news_interview_set',
        speakers: [
          { role: 'A', name: 'المذيعة سارة', voice: 'Aoede' },
          { role: 'B', name: 'الخبير طارق', voice: 'Charon' },
        ],
        narrationScript: '...',
        scenes: [
          {
            title: 'الحوار المباشر',
            durationSec: 6,
            backgroundId: 'news_interview_set',
            setting: 'interview_set',
            camera: 'zoom_in',
            transition: 'cut',
            headline: 'حوار خاص',
            subtitle: 'أسئلة حول المستقبل الاقتصادي',
            narration: 'أهلاً بكم في هذا اللقاء الخاص.',
            turns: [
              { speakerRole: 'A', speakerName: 'المذيعة سارة', text: 'ما تقييمكم لأداء الأسواق هذا العام؟' },
              { speakerRole: 'B', speakerName: 'الخبير طارق', text: 'المؤشرات إيجابية وتدعم النمو المستدام.' },
            ],
            actors: [
              { name: 'سارة', action: 'interview_mic', mood: 'curious', prop: 'microphone', speaking: true },
              { name: 'طارق', action: 'talking_calm', mood: 'happy', prop: 'none', speaking: true },
            ],
          },
        ],
      },
      { aspectRatio: '16:9', language: 'ar', studioMode: 'journalist', journalistFormat: 'interview', speakerMode: 'dual' }
    );
    expect(newsInterview.studioMode).toBe('journalist');
    expect(newsInterview.journalistFormat).toBe('interview');
    expect(newsInterview.voiceSpeakerMode).toBe('dual');
    expect(newsInterview.speakers).toHaveLength(2);
    expect(newsInterview.scenes[0].turns).toHaveLength(2);
    expect(newsInterview.scenes[0].turns?.[1].voice).toBe('Charon');

    // News Three.js scenario stays clean and grounded
    const news3d = buildThreeScenarioForScene({
      text: 'مؤتمر صحفي مباشر ومراسل أخبار أمام الكاميرا والميكروفون في الاستوديو',
      studioMode: 'journalist',
      seed: 'news_scene_1',
    });
    expect(news3d.validation.isClean).toBe(true);
    expect(news3d.objects.some((o) => o.kind === 'camera_3d' || o.kind === 'microphone_3d')).toBe(true);
    for (const o of news3d.objects) {
      if (o.placement === 'ground') expect(o.y).toBe(THREE_GROUND_Y);
    }

    // Journalism emotions stay within organic pitch bounds to avoid robotic timbre
    for (const emo of [
      'news_anchor',
      'field_reporter',
      'interview_host',
      'press_conference',
      'breaking_urgent',
    ] as const) {
      const p = getEdgeProsodyForEmotion(emo);
      expect(Math.abs(p.pitchHz)).toBeLessThanOrEqual(3);
      expect(Math.abs(p.ratePct)).toBeLessThanOrEqual(10);
    }
  });

  it('provides 2,000+ scientists & figures, 16 visual domains, 154+ flags/capitals, auto entity insertion, and CORS-safe canvas rendering', () => {
    // 1. 2,000+ unique famous figures catalog
    expect(FAMOUS_FIGURES_CATALOG.length).toBeGreaterThanOrEqual(2000);
    const uniqueIds = new Set(FAMOUS_FIGURES_CATALOG.map((f) => f.id));
    expect(uniqueIds.size).toBe(FAMOUS_FIGURES_CATALOG.length);

    for (const query of ['ابن سينا', 'Einstein', 'الخوارزمي', 'محمد صلاح', 'ماري كوري', 'أحمد زويل']) {
      expect(searchFamousFigures(query, { limit: 5 }).total).toBeGreaterThanOrEqual(1);
    }

    // 2. All requested domain libraries + 154+ flags & capitals
    expect(WORLD_COUNTRIES_AND_CAPITALS.length).toBeGreaterThanOrEqual(150);
    const expectedDomains = [
      'vegetables',
      'fruits',
      'food',
      'anatomy',
      'professions',
      'tools',
      'places',
      'realestate',
      'vehicles',
      'flags_capitals',
    ] as const;
    for (const dom of expectedDomains) {
      expect(VISUAL_DOMAIN_META[dom]).toBeDefined();
      expect(searchVisualAssets('', dom, 5).total).toBeGreaterThanOrEqual(5);
    }
    expect(VISUAL_ASSETS_CATALOG.length).toBeGreaterThanOrEqual(300);

    // 3. Mention detection finds both figures and domain objects in Arabic/English narratives
    const sampleText = 'تحدّث ابن سينا عن الطب والقلب والدماغ بينما زار القاهرة والأهرامات في مصر.';
    const matchedFigs = findMentionedFiguresInText(sampleText, 4);
    expect(matchedFigs.some((f) => f.nameAr.includes('ابن سينا'))).toBe(true);

    const matchedAssets = findMentionedAssetsInText(sampleText, 6);
    expect(matchedAssets.length).toBeGreaterThanOrEqual(2);

    // 4. Direct automatic insertion into AI story scenes & explicit scene scan helper
    const mapped = mapAiStoryboardToStickmanProject(
      {
        title: 'رحلة الطب والعلم',
        bgAudioPresetId: 'documentary_deep',
        narrationScript: '...',
        scenes: [
          {
            title: 'إنجاز علمي',
            durationSec: 6,
            backgroundId: 'stick_b1_minimal',
            camera: 'zoom_in',
            transition: 'cut',
            headline: 'اكتشاف عظيم',
            subtitle: 'أحمد زويل والليزر في مختبر الفيزياء',
            narration: 'حقق العالم أحمد زويل إنجازاً تاريخياً بدراسة الذرة والمجهر والقلب.',
            actors: [{ name: 'المقدم', action: 'presenting', mood: 'happy', prop: 'none', speaking: true }],
          },
        ],
      },
      { aspectRatio: '16:9', language: 'ar' }
    );
    const visualCards = mapped.scenes[0].layers.filter((l) => l.kind === 'visual_asset_card');
    expect(visualCards.length).toBeGreaterThanOrEqual(1);
    expect(visualCards.some((l) => (l.title || '').includes('أحمد زويل'))).toBe(true);

    const baseScene = createStarterProjectForMode('stickman').scenes[0];
    baseScene.notes = 'في الجزائر واليابان نتأمل التفاح والطماطم وصحة الدماغ.';
    const scannedScene = injectMentionedEntitiesIntoScene(baseScene, '', true);
    expect(scannedScene.layers.filter((l) => l.kind === 'visual_asset_card').length).toBeGreaterThanOrEqual(2);

    // 5. SVG data URLs & canvas rendering without taint/errors
    const figLayer = createFigureAssetLayer(FAMOUS_FIGURES_CATALOG[0], 5);
    expect(figLayer.assetFallbackDataUrl).toMatch(/^data:image\/svg\+xml/);
    expect(getFigureFallbackPortraitDataUrl(FAMOUS_FIGURES_CATALOG[0])).toMatch(/^data:image\/svg\+xml/);
    expect(getCountryFlagDataUrl(WORLD_COUNTRIES_AND_CAPITALS[0])).toMatch(/^data:image\/svg\+xml/);
    expect(renderVisualAssetDataUrl(VISUAL_ASSETS_CATALOG[0])).toMatch(/^data:image\/svg\+xml/);

    const domLayer = createDomainAssetLayer(VISUAL_ASSETS_CATALOG[0], 5);
    const renderScene = { ...baseScene, layers: [...baseScene.layers, figLayer, domLayer] };
    const noop = () => {};
    const makeGrad = () => ({ addColorStop: noop });
    const mockCtx = {
      save: noop,
      restore: noop,
      translate: noop,
      rotate: noop,
      scale: noop,
      beginPath: noop,
      closePath: noop,
      moveTo: noop,
      lineTo: noop,
      quadraticCurveTo: noop,
      bezierCurveTo: noop,
      arc: noop,
      arcTo: noop,
      ellipse: noop,
      rect: noop,
      roundRect: noop,
      fill: noop,
      stroke: noop,
      clip: noop,
      clearRect: noop,
      fillRect: noop,
      strokeRect: noop,
      fillText: noop,
      strokeText: noop,
      drawImage: noop,
      setLineDash: noop,
      setTransform: noop,
      createLinearGradient: makeGrad,
      createRadialGradient: makeGrad,
      measureText: (txt: string) => ({ width: String(txt).length * 8 }),
      canvas: { width: 1280, height: 720 },
      globalAlpha: 1,
      globalCompositeOperation: 'source-over',
      fillStyle: '#000',
      strokeStyle: '#000',
      lineWidth: 2,
      lineCap: 'round',
      lineJoin: 'round',
      font: '16px sans-serif',
      textAlign: 'center',
      textBaseline: 'middle',
      direction: 'rtl',
      shadowColor: 'transparent',
      shadowBlur: 0,
      shadowOffsetX: 0,
      shadowOffsetY: 0,
    } as unknown as CanvasRenderingContext2D;

    expect(() =>
      renderStickmanMotionFrame(mockCtx, renderScene, 1.2, {
        width: 1280,
        height: 720,
        studioMode: 'stickman',
      })
    ).not.toThrow();
  });

  it('provides standalone YouTube 5 Styles Studio (sonnet_styles) with 5 distinct formats, backdrops, layers, templates, and AI mapping', () => {
    expect(STUDIO_MODES.sonnet_styles.storageKey).toBe('alpha_youtube_styles_studio_v1');
    expect(SONNET_STYLE_FORMAT_OPTIONS).toHaveLength(5);
    expect(SONNET_STYLE_BACKGROUNDS).toHaveLength(20);
    expect(SONNET_STYLES_TEMPLATES).toHaveLength(5);
    expect(getTemplatesForStudioMode('sonnet_styles')).toEqual(SONNET_STYLES_TEMPLATES);

    for (const bg of SONNET_STYLE_BACKGROUNDS) {
      expect(isSonnetStyleBackground(bg.id)).toBe(true);
      expect(STICKMAN_BACKGROUNDS.some((b) => b.id === bg.id)).toBe(true);
    }
    expect(isSonnetStyleBackground('opus_parchment')).toBe(false);

    const starter = createStarterProjectForMode('sonnet_styles');
    expect(starter.studioMode).toBe('sonnet_styles');
    expect(starter.sonnetStyleFormat).toBe('motion_collage');

    const noop = () => {};
    const makeGrad = () => ({ addColorStop: noop });
    const mockCtx = {
      save: noop,
      restore: noop,
      translate: noop,
      rotate: noop,
      scale: noop,
      beginPath: noop,
      closePath: noop,
      moveTo: noop,
      lineTo: noop,
      quadraticCurveTo: noop,
      bezierCurveTo: noop,
      arc: noop,
      arcTo: noop,
      ellipse: noop,
      rect: noop,
      roundRect: noop,
      fill: noop,
      stroke: noop,
      clip: noop,
      clearRect: noop,
      fillRect: noop,
      strokeRect: noop,
      fillText: noop,
      strokeText: noop,
      drawImage: noop,
      setLineDash: noop,
      setTransform: noop,
      createLinearGradient: makeGrad,
      createRadialGradient: makeGrad,
      measureText: (txt: string) => ({ width: String(txt).length * 8 }),
      canvas: { width: 1280, height: 720 },
      globalAlpha: 1,
      globalCompositeOperation: 'source-over',
      fillStyle: '#000',
      strokeStyle: '#000',
      lineWidth: 2,
      lineCap: 'round',
      lineJoin: 'round',
      font: '16px sans-serif',
      textAlign: 'center',
      textBaseline: 'middle',
      direction: 'rtl',
      shadowColor: 'transparent',
      shadowBlur: 0,
      shadowOffsetX: 0,
      shadowOffsetY: 0,
    } as unknown as CanvasRenderingContext2D;

    const expectedKinds = [
      'collage_cutout_card',
      'doodle_sketch_note',
      'comic_action_burst',
      'kinetic_word_slam',
      'action_3d_hook_banner',
    ] as const;

    SONNET_STYLES_TEMPLATES.forEach((tpl, idx) => {
      const proj = tpl.build();
      expect(proj.studioMode).toBe('sonnet_styles');
      expect(isSonnetStyleBackground(proj.scenes[0].backgroundId)).toBe(true);
      expect(proj.scenes[0].layers.some((l) => l.kind === expectedKinds[idx])).toBe(true);
      expect(() =>
        renderStickmanMotionFrame(mockCtx, proj.scenes[0], 1.1, {
          width: 1280,
          height: 720,
          studioMode: 'sonnet_styles',
        })
      ).not.toThrow();
    });

    const mapped = mapAiStoryboardToStickmanProject(
      {
        title: 'تحدي الـ 5 ثوانٍ في روبلوكس',
        studioMode: 'sonnet_styles',
        sonnetStyleFormat: 'action_3d_intro',
        bgAudioPresetId: 'epic_orchestral',
        primaryBackgroundId: 'yt_action_3d_grid',
        narrationScript: 'افتتاحية حماسية تجذب المشاهد منذ اللحظة الأولى!',
        scenes: [
          {
            title: 'خطاف البداية السريع',
            durationSec: 5,
            backgroundId: 'yt_action_3d_grid',
            camera: 'zoom_in',
            transition: 'cut',
            headline: 'لا ترمش!',
            subtitle: 'كيف تبني افتتاحية 3D تجذب آلاف المشاهدين',
            narration: 'في أول خمس ثوانٍ يتقرر مصير الفيديو بالكامل!',
            motionKind: 'action_3d_hook_banner',
            motionTitle: 'أقوى افتتاحية 3D',
            fx: 'particles',
            actors: [{ characterId: 'char_1', name: 'البطل', action: 'jumping', mood: 'excited', prop: 'sword', speaking: true }],
          },
        ],
      },
      { aspectRatio: '16:9', language: 'ar', studioMode: 'sonnet_styles', sonnetStyleFormat: 'action_3d_intro' }
    );
    expect(mapped.studioMode).toBe('sonnet_styles');
    expect(mapped.sonnetStyleFormat).toBe('action_3d_intro');
    expect(mapped.scenes[0].backgroundId).toBe('yt_action_3d_grid');
    expect(mapped.scenes[0].showGroundLine).toBe(false);
    expect(mapped.scenes[0].layers.some((l) => l.kind === 'action_3d_hook_banner')).toBe(true);
  });

  it('matches Arabic plurals/prefixes in chronological spoken order and aligns icon startTime to speech position', () => {
    const spoken =
      'في بداية الرحلة ظهرت السيارات في شوارع المدينة ثم توقف الجميع أمام قلب المشفى الكبير قبل زرع الأشجار';
    const hits = findMentionedAssetsWithPositions(spoken, 6);
    expect(hits.length).toBeGreaterThanOrEqual(2);
    for (let i = 1; i < hits.length; i += 1) {
      expect(hits[i].matchIndex).toBeGreaterThanOrEqual(hits[i - 1].matchIndex);
    }

    const baseScene = { ...createStarterProjectForMode('stickman').scenes[0] };
    baseScene.layers = [];
    baseScene.durationSec = 10;
    baseScene.notes = 'تحدث العلماء عن الحاسوب في البداية وبعد وقت طويل ذكروا أهمية الشمس والطاقة';
    baseScene.sceneIcons = ['الحاسوب', 'الشمس'];
    const enriched = injectMentionedEntitiesIntoScene(baseScene, '', true);
    const visuals = enriched.layers.filter((l) => l.kind === 'visual_asset_card');
    expect(visuals.length).toBeGreaterThanOrEqual(2);
    expect(visuals[0].startTime).toBeLessThan(visuals[1].startTime);
  });

  it('matches famous figures with Arabic prefixes and extracts speech stats/contrasts/steps for motion graphics', () => {
    const figs = findMentionedFiguresWithPositions('قاد الخوارزمي ثورة الجبر ثم طور وأينشتاين الفيزياء الحديثة', 4);
    expect(figs.some((f) => f.figure.id.includes('khwarizmi'))).toBe(true);

    const cueStat = extractSpeechMatchedGraphicCue('ارتفع الإنتاج بنسبة 85% خلال شهرين مقارنة بالعام الماضي', true);
    expect(cueStat.stat?.value).toBe(85);
    expect(cueStat.stat?.suffix).toBe('%');

    const cueContrast = extractSpeechMatchedGraphicCue('العمل الجماعي الذكي مقابل الفوضى الفردية يحقق النتائج', true);
    expect(cueContrast.contrast?.sideA).toContain('العمل');
    expect(cueContrast.contrast?.sideB).toContain('الفوضى');

    const scene = { ...createStarterProjectForMode('stickman').scenes[0] };
    scene.durationSec = 9;
    scene.keyConcept = 'تحول رقمي شامل';
    scene.notes = 'نجحت الخطة في رفع الكفاءة بنسبة 78% بفضل التنظيم الجيد في قلب المؤسسة';
    scene.layers = [
      { ...createDefaultMotionLayer('floating_card', 9, true, true), title: 'الكفاءة', subtitle: '' },
    ];
    const aligned = alignSceneMotionGraphicsToSpeech(scene.layers, {
      spokenText: scene.notes,
      headline: scene.title,
      keyConcept: scene.keyConcept,
      studioMode: 'stickman',
      dur: scene.durationSec,
      isRtl: true,
      isDark: true,
      isVertical: false,
      actorCount: scene.actors.length,
      accent: '#38BDF8',
      stroke: '#FFFFFF',
    });
    const floating = aligned.find((l) => l.kind === 'floating_card');
    expect(floating?.subtitle).toBe('تحول رقمي شامل');
    expect(aligned.some((l) => l.kind === 'progress_ring' || l.kind === 'stat_counter')).toBe(true);

    const synced = syncSceneGraphicsAndIconsToSpeech(scene, 'الكفاءة', true);
    expect(synced.layers.some((l) => l.kind === 'visual_asset_card')).toBe(true);
  });

  it('chunks long subtitle_bar scripts cleanly and paces kinetic_word_slam across playhead timestamps', () => {
    const mockCtx = {
      save: () => {},
      restore: () => {},
      translate: () => {},
      rotate: () => {},
      scale: () => {},
      beginPath: () => {},
      closePath: () => {},
      moveTo: () => {},
      lineTo: () => {},
      quadraticCurveTo: () => {},
      bezierCurveTo: () => {},
      arc: () => {},
      arcTo: () => {},
      setTransform: () => {},
      rect: () => {},
      roundRect: () => {},
      fill: () => {},
      stroke: () => {},
      fillRect: () => {},
      strokeRect: () => {},
      clearRect: () => {},
      clip: () => {},
      fillText: () => {},
      strokeText: () => {},
      measureText: (t: string) => ({ width: t.length * 10 }),
      createLinearGradient: () => ({ addColorStop: () => {} }),
      createRadialGradient: () => ({ addColorStop: () => {} }),
      setLineDash: () => {},
      drawImage: () => {},
      ellipse: () => {},
      globalAlpha: 1,
      globalCompositeOperation: 'source-over',
      fillStyle: '#000',
      strokeStyle: '#000',
      lineWidth: 2,
      lineCap: 'round',
      lineJoin: 'round',
      font: '16px sans-serif',
      textAlign: 'center',
      textBaseline: 'middle',
      direction: 'rtl',
      shadowColor: 'transparent',
      shadowBlur: 0,
      shadowOffsetX: 0,
      shadowOffsetY: 0,
    } as unknown as CanvasRenderingContext2D;

    const scene = { ...createStarterProjectForMode('sonnet_styles').scenes[0] };
    scene.durationSec = 10;
    scene.layers = [
      {
        ...createDefaultMotionLayer('subtitle_bar', 10, true, true),
        title: 'كلمة أولى ثانية ثالثة رابعة خامسة سادسة سابعة ثامنة تاسعة عاشرة حادية عشرة ثانية عشرة',
        startTime: 0.2,
        endTime: 10,
      },
      {
        ...createDefaultMotionLayer('kinetic_word_slam', 10, true, true),
        title: 'السر الحقيقي وراء سرعة التعلم العميق',
        subtitle: 'تركيز عميق يومياً',
        startTime: 0.3,
        endTime: 9.8,
      },
    ];
    for (const t of [0.5, 4.5, 8.5]) {
      expect(() => renderStickmanMotionFrame(mockCtx, scene, t, { width: 1280, height: 720, studioMode: 'sonnet_styles' })).not.toThrow();
    }
  });

  it('handles Arabic feminine plural stems (ة->ه->ات), scales TTS layer timings proportionally, and fixes mismatched stats/cameras', () => {
    // 1. Feminine plural matching ("سيارات" / "طائرات" / "شجرات")
    const femHits = findMentionedAssetsWithPositions('مرت السيارات والطائرات قرب الشجرات الخضراء', 6);
    expect(femHits.some((h) => h.item.id === 'veh_car')).toBe(true);
    expect(femHits.some((h) => h.item.id === 'veh_airplane')).toBe(true);
    expect(femHits.some((h) => h.item.id === 'nat_tree')).toBe(true);

    // 2. Proportional audio sync scaling without 1.35x clamping
    const proj = createStarterProjectForMode('stickman');
    proj.scenes = [
      {
        ...proj.scenes[0],
        durationSec: 6,
        layers: [
          { ...createDefaultMotionLayer('visual_asset_card', 6, true, true), startTime: 4, endTime: 6 },
        ],
      },
    ];
    const resynced = syncProjectToSceneTimings(proj, [
      { id: proj.scenes[0].id, startSec: 0, audioDurationSec: 11.4, sceneDurationSec: 12 },
    ]);
    expect(resynced.scenes[0].layers[0].startTime).toBeCloseTo(8, 1);

    // 3. Diversifies repeated camera & promotes speech-matched graphic widget + overrides hallucinated AI number
    const smartProj = mapAiStoryboardToStickmanProject(
      {
        title: 'اقتصاد المستقبل',
        bgAudioPresetId: 'calm_lofi',
        primaryBackgroundId: 'warm_studio',
        narrationScript: 'تحليل ذكي للاقتصاد الحديث',
        scenes: [
          {
            title: 'قفزة الكفاءة',
            durationSec: 7,
            backgroundId: 'warm_studio',
            camera: 'zoom_in',
            transition: 'fade',
            headline: 'قفزة الكفاءة',
            subtitle: 'قفزة الكفاءة',
            narration: 'ارتفعت إنتاجية الشركات بنسبة 42% خلال عام واحد فقط بفضل الأتمتة.',
            motionKind: 'stat_counter',
            motionValue: 70,
            motionSuffix: '%',
            fx: 'particles',
            actors: [{ characterId: 'char_1', name: 'طارق', action: 'talking_calm', mood: 'focused', prop: 'tie', speaking: true }],
          },
          {
            title: 'مقارنة النمو',
            durationSec: 7,
            backgroundId: 'warm_studio',
            camera: 'zoom_in',
            transition: 'fade',
            headline: 'طريقان للمستقبل',
            subtitle: 'مقارنة بين العمل التقليدي والذكي',
            narration: 'التخطيط الذكي مقابل العشوائية الفردية يصنع الفارق الحقيقي.',
            motionKind: 'floating_card',
            fx: 'particles',
            actors: [{ characterId: 'char_1', name: 'طارق', action: 'talking_calm', mood: 'calm', prop: 'tie', speaking: true }],
          },
        ],
      },
      { aspectRatio: '16:9', language: 'ar', studioMode: 'stickman' }
    );
    expect(smartProj.scenes[0].camera).not.toBe(smartProj.scenes[1].camera);
    const statLayer = smartProj.scenes[0].layers.find((l) => l.kind === 'stat_counter' || l.kind === 'progress_ring');
    expect(statLayer?.numericValue).toBe(42);
    const subLayer = smartProj.scenes[0].layers.find((l) => l.kind === 'subtitle_bar');
    expect(subLayer?.title).toContain('42%');
    expect(smartProj.scenes[1].layers.some((l) => l.kind === 'vs_badge')).toBe(true);
  });

  it('enhances Arabic eloquence pauses, rhetoric-aware Edge prosody, and urgent/question/year graphic matching', () => {
    const eloquent = enhanceArabicEloquenceForTts(
      'ظنَّ الجميع أن الطريق قد انتهى ولكن الإرادة صنعت المعجزة عندها تبدلت الموازين',
      'eloquent_literary'
    );
    expect(eloquent).toContain('...');
    expect(eloquent).toContain('ظنَّ');

    const phrases = splitTextIntoEloquentPhrases(
      'في لحظة هادئة من ذلك المساء ... تبدّلت الموازين كلّها ... وبدأت حكاية لا تُنسى.',
      200,
      'eloquent_literary'
    );
    expect(phrases.length).toBeGreaterThanOrEqual(2);
    expect(phrases[0].gapAfterMs).toBeGreaterThanOrEqual(200);

    const naturalProsody = getEdgeProsodyForEmotion('storyteller_warm', 'natural_human');
    const eloquentProsody = getEdgeProsodyForEmotion('storyteller_warm', 'eloquent_literary');
    expect(eloquentProsody.ratePct).toBeLessThanOrEqual(naturalProsody.ratePct);

    const yearCue = extractSpeechMatchedGraphicCue('في عام 1998 انطلقت أول رحلة كبرى نحو الفضاء؟', true);
    expect(yearCue.stat?.value).toBe(1998);
    expect(yearCue.isQuestion).toBe(true);

    const urgentCue = extractSpeechMatchedGraphicCue('تحذير مهم! خطر كبير يهدد المشروع إن لم نتحرك اليوم.', true);
    expect(urgentCue.isUrgent).toBe(true);

    const multCue = extractSpeechMatchedGraphicCue('حققت الشركة ثلاثة أضعاف الأرباح مقارنة بالعام الماضي.', true);
    expect(multCue.stat?.value).toBe(3);
    expect(multCue.stat?.suffix).toBe('x');

    const alignedUrgent = alignSceneMotionGraphicsToSpeech([], {
      spokenText: 'تحذير مهم: خطر كبير يواجه المدينة هذا المساء.',
      headline: 'تحذير عاجل',
      dur: 6,
      isRtl: true,
      isDark: true,
      isVertical: false,
      actorCount: 1,
      accent: '#2563EB',
      stroke: '#FFFFFF',
    });
    expect(alignedUrgent.some((l) => l.kind === 'warning_banner')).toBe(true);
  });

  it('provides lively Arabic neural voices with preserved full i\'rab matching and skeleton verification', () => {
    expect(STICKMAN_TTS_VOICES.length).toBeGreaterThanOrEqual(20);
    expect(STICKMAN_TTS_VOICES.some((v) => v.id.startsWith('ar-JO-TaimNeural'))).toBe(true);
    expect(STICKMAN_TTS_VOICES.some((v) => v.id.startsWith('ar-QA-MoazNeural'))).toBe(true);
    expect(STICKMAN_TTS_VOICES.some((v) => v.id.startsWith('ar-LB-LaylaNeural'))).toBe(true);

    const vocalized = 'فِي لَحْظَةٍ هَادِئَةٍ مِنْ ذَٰلِكَ الصَّبَاحِ وَلَكِنَّ الإِرَادَةَ الصَّادِقَةَ صَنَعَتِ الفَارِقَ';
    const enhanced = enhanceArabicEloquenceForTts(vocalized, 'eloquent_literary');
    expect(enhanced).toContain('...');
    expect(enhanced).toContain('وَلَكِنَّ');
    expect(enhanced).toContain('لَحْظَةٍ');
    expect(enhanced).toContain('الإِرَادَةَ');
    expect(hasSameArabicWordSkeleton(vocalized, enhanced)).toBe(true);

    expect(computeArabicDiacriticRatio(vocalized)).toBeGreaterThan(0.4);
    expect(computeArabicDiacriticRatio('في لحظة هادئة من ذلك الصباح')).toBe(0);
    expect(hasSameArabicWordSkeleton('انطلقت الرحلة الكبرى', 'انْطَلَقَتِ الرِّحْلَةُ الكُبْرَى')).toBe(true);
    expect(hasSameArabicWordSkeleton('انطلقت الرحلة الكبرى', 'انطلقت القصة الكبرى')).toBe(false);

    const taimBoost = getEdgeVoiceVibrancyBoost('ar-JO-TaimNeural - ar-JO (Male)');
    expect(taimBoost.rateDelta).toBeGreaterThan(0);
    expect(taimBoost.pitchDelta).toBeGreaterThanOrEqual(1);
  });

  it('provides documentary and newsroom broadcast voice presets inspired by NatGeo Abu Dhabi, NatGeo America, Al Jazeera, and BBC', () => {
    expect(BROADCAST_VOICE_PRESETS.length).toBe(9);
    const ids = BROADCAST_VOICE_PRESETS.map((p) => p.id);
    expect(ids).toContain('preset:natgeo_abudhabi_m');
    expect(ids).toContain('preset:natgeo_america_m');
    expect(ids).toContain('preset:aljazeera_anchor_m');
    expect(ids).toContain('preset:aljazeera_doc_m');
    expect(ids).toContain('preset:bbc_news_m');
    expect(ids).toContain('preset:bbc_news_f');

    for (const p of BROADCAST_VOICE_PRESETS) {
      expect(STICKMAN_TTS_VOICES.some((v) => v.id === p.id)).toBe(true);
      expect(p.edgeAr).toContain('Neural');
      expect(p.edgeEn).toContain('Neural');
      expect(p.preserveIrab).toBe(true);
      expect(p.pitchOverride).toBeGreaterThanOrEqual(-2);
      expect(p.pitchOverride).toBeLessThanOrEqual(2);
    }

    expect(getBroadcastVoicePreset('preset:natgeo_abudhabi_m')?.defaultEmotion).toBe('natgeo_abudhabi_doc');
    expect(getBroadcastVoicePreset('preset:bbc_news_m')?.edgeEn).toContain('en-GB-OliverNeural');
    expect(getEdgeProsodyForEmotion('natgeo_abudhabi_doc').pitchHz).toBe(-2);
    expect(getEdgeProsodyForEmotion('aljazeera_news').ratePct).toBeGreaterThan(getEdgeProsodyForEmotion('aljazeera_doc').ratePct);
  });

  it('provides massive styled library of scenarios, scenes, backgrounds, objects, characters, and icons for Collage, Doodle, and Motion Comic', () => {
    expect(SONNET_SCENARIOS).toHaveLength(24);
    expect(SONNET_SCENE_PRESETS).toHaveLength(60);
    expect(SONNET_LIBRARY_BACKGROUNDS).toHaveLength(18);
    expect(SONNET_OBJECTS_LIBRARY).toHaveLength(120);
    expect(SONNET_CHARACTERS_LIBRARY).toHaveLength(72);
    expect(SONNET_ICONS_LIBRARY).toHaveLength(90);
    expect(SONNET_LIBRARY_STATS.total).toBe(384);

    for (const style of ['motion_collage', 'doodle_sketch', 'motion_comics'] as const) {
      expect(SONNET_SCENARIOS.filter((s) => s.style === style)).toHaveLength(8);
      expect(SONNET_SCENE_PRESETS.filter((s) => s.style === style)).toHaveLength(20);
      expect(SONNET_LIBRARY_BACKGROUNDS.filter((b) => b.style === style)).toHaveLength(6);
      expect(SONNET_OBJECTS_LIBRARY.filter((a) => a.style === style)).toHaveLength(40);
      expect(SONNET_CHARACTERS_LIBRARY.filter((a) => a.style === style)).toHaveLength(24);
      expect(SONNET_ICONS_LIBRARY.filter((a) => a.style === style)).toHaveLength(30);
    }

    // All library backgrounds must be registered in SONNET_STYLE_BACKGROUNDS
    for (const bg of SONNET_LIBRARY_BACKGROUNDS) {
      expect(isSonnetStyleBackground(bg.id)).toBe(true);
    }

    // All visual assets must be local CORS-safe SVG data URLs (zero external URLs)
    for (const asset of ALL_SONNET_ASSETS) {
      expect(asset.dataUrl.startsWith('data:image/svg+xml;charset=utf-8,')).toBe(true);
      expect(asset.dataUrl).not.toMatch(/https?:\/\//i);
    }

    // Every scenario builds >= 3 valid scenes with styled hero layers and attached visual assets
    for (const scn of SONNET_SCENARIOS) {
      const scenes = scn.buildScenes(true);
      expect(scenes.length).toBeGreaterThanOrEqual(3);
      for (const sc of scenes) {
        expect(isSonnetStyleBackground(sc.backgroundId)).toBe(true);
        expect(sc.layers.length).toBeGreaterThanOrEqual(3);
      }
    }

    // Every single-scene preset builds cleanly
    for (const sp of SONNET_SCENE_PRESETS) {
      const built = sp.buildScene(true);
      expect(isSonnetStyleBackground(built.backgroundId)).toBe(true);
      expect(built.layers.length).toBeGreaterThanOrEqual(3);
    }

    // Helper creates properly typed visual_asset_card layer
    const sampleLayer = buildLayerFromSonnetAsset(SONNET_CHARACTERS_LIBRARY[0], 5, { x: 0.25, y: 0.55 });
    expect(sampleLayer.kind).toBe('visual_asset_card');
    expect(sampleLayer.assetIsPortrait).toBe(true);
    expect(sampleLayer.assetDataUrl?.startsWith('data:image/svg+xml;charset=utf-8,')).toBe(true);
  });

  it('infers expressive Arabic/English vocal emotion and applies dynamic per-phrase prosody contours', () => {
    expect(inferEmotionFromText('خبر عاجل قبل قليل: إنذار خطير!')).toBe('breaking_urgent');
    expect(inferEmotionFromText('هل تصدق ما حدث في تلك الليلة؟')).toBe('curious_intrigued');
    expect(inferEmotionFromText('مأساة حزينة ووداع مؤلم ترك دموعاً')).toBe('sad_emotional');
    expect(inferEmotionFromText('سر غامض اختفى في منتصف الليل')).toBe('suspense_whisper');
    expect(inferEmotionFromText('انتصر الفريق في بطولة مذهلة!')).toBe('excited_epic');

    const q = computePhraseProsody('هل تصدق ذلك حقاً؟', -3, 0, 1, 3, 'storyteller_warm');
    const ex = computePhraseProsody('اكتشفوا سراً مذهلاً!', -3, 0, 1, 3, 'storyteller_warm');
    const pv = computePhraseProsody('ولكن الحقيقة كانت مختلفة تماماً', -3, 0, 1, 3, 'storyteller_warm');
    const end = computePhraseProsody('وهذه هي القصة الكاملة.', -3, 0, 2, 3, 'storyteller_warm');

    // Question lifts pitch, exclamation energizes rate & pitch, pivot slows with gravitas, closing resolves lower
    expect(q.pitchHz).toBeGreaterThan(0);
    expect(ex.ratePct).toBeGreaterThan(pv.ratePct);
    expect(ex.pitchHz).toBeGreaterThan(pv.pitchHz);
    expect(end.ratePct).toBeLessThanOrEqual(-3);
    expect(q.gapAfterMs).toBeGreaterThanOrEqual(240);

    // Even short passages under 145 chars split on Arabic sentence punctuation (؟ / ! / .)
    const splitShort = splitTextIntoEloquentPhrases(
      'هل تصدق ما حدث اليوم؟ اكتشف الخبراء حقيقة مذهلة! ولكن القصة لم تنته هنا.',
      145,
      'eloquent_literary'
    );
    expect(splitShort.length).toBeGreaterThanOrEqual(3);
  });
});



