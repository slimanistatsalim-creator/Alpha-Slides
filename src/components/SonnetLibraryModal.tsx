import React, { useMemo, useState } from 'react';
import {
  Box,
  Film,
  Image as ImageIcon,
  Layers,
  Plus,
  RefreshCw,
  Search,
  Sparkles,
  User,
  X,
} from 'lucide-react';
import {
  SONNET_CHARACTERS_LIBRARY,
  SONNET_ICONS_LIBRARY,
  SONNET_LIBRARY_BACKGROUNDS,
  SONNET_OBJECTS_LIBRARY,
  SONNET_SCENARIOS,
  SONNET_SCENE_PRESETS,
  type SonnetAssetItem,
  type SonnetLibraryStyleId,
  type SonnetScenarioPreset,
  type SonnetScenePreset,
} from '../core/sonnetAssetLibrary';
import type { SonnetStyleBackgroundId } from '../core/studioArtEngines';

export type SonnetLibraryTab =
  | 'scenarios'
  | 'scenes'
  | 'backgrounds'
  | 'objects'
  | 'characters'
  | 'icons';

interface SonnetLibraryModalProps {
  isOpen: boolean;
  isRtl: boolean;
  initialStyle?: 'all' | SonnetLibraryStyleId;
  initialTab?: SonnetLibraryTab;
  onClose: () => void;
  onApplyScenario: (scenario: SonnetScenarioPreset, mode: 'replace' | 'append') => void;
  onApplyScene: (scenePreset: SonnetScenePreset, mode: 'replace' | 'append') => void;
  onApplyBackground: (bgId: SonnetStyleBackgroundId, scope: 'scene' | 'all') => void;
  onInsertAsset: (asset: SonnetAssetItem) => void;
}

const STYLE_LABELS: Record<'all' | SonnetLibraryStyleId, { ar: string; en: string; color: string }> = {
  all: { ar: 'الكل', en: 'All', color: 'bg-slate-800 text-white border-slate-700' },
  motion_collage: { ar: 'موشن كولاج', en: 'Collage', color: 'bg-amber-600 text-white border-amber-600' },
  doodle_sketch: { ar: 'دودل انيميشن', en: 'Doodle', color: 'bg-blue-600 text-white border-blue-600' },
  motion_comics: { ar: 'موشن كوميك', en: 'Motion Comic', color: 'bg-rose-600 text-white border-rose-600' },
};

const STYLE_BADGE_LIGHT: Record<SonnetLibraryStyleId, string> = {
  motion_collage: 'bg-amber-100 text-amber-800 dark:bg-amber-900/40 dark:text-amber-200',
  doodle_sketch: 'bg-blue-100 text-blue-800 dark:bg-blue-900/40 dark:text-blue-200',
  motion_comics: 'bg-rose-100 text-rose-800 dark:bg-rose-900/40 dark:text-rose-200',
};

export const SonnetLibraryModal: React.FC<SonnetLibraryModalProps> = ({
  isOpen,
  isRtl,
  initialStyle = 'all',
  initialTab = 'scenarios',
  onClose,
  onApplyScenario,
  onApplyScene,
  onApplyBackground,
  onInsertAsset,
}) => {
  const [activeTab, setActiveTab] = useState<SonnetLibraryTab>(initialTab);
  const [styleFilter, setStyleFilter] = useState<'all' | SonnetLibraryStyleId>(initialStyle);
  const [search, setSearch] = useState('');

  const t = (ar: string, en: string) => (isRtl ? ar : en);

  React.useEffect(() => {
    if (isOpen) {
      setStyleFilter(initialStyle);
      setActiveTab(initialTab);
    }
  }, [isOpen, initialStyle, initialTab]);

  const query = search.trim().toLowerCase();

  const filteredScenarios = useMemo(
    () =>
      SONNET_SCENARIOS.filter((s) => {
        if (styleFilter !== 'all' && s.style !== styleFilter) return false;
        if (!query) return true;
        return (
          s.titleAr.toLowerCase().includes(query) ||
          s.titleEn.toLowerCase().includes(query) ||
          s.descAr.toLowerCase().includes(query) ||
          s.descEn.toLowerCase().includes(query) ||
          s.tags.some((tg) => tg.toLowerCase().includes(query))
        );
      }),
    [styleFilter, query]
  );

  const filteredScenes = useMemo(
    () =>
      SONNET_SCENE_PRESETS.filter((s) => {
        if (styleFilter !== 'all' && s.style !== styleFilter) return false;
        if (!query) return true;
        return (
          s.titleAr.toLowerCase().includes(query) ||
          s.titleEn.toLowerCase().includes(query) ||
          s.descAr.toLowerCase().includes(query) ||
          s.descEn.toLowerCase().includes(query) ||
          s.tags.some((tg) => tg.toLowerCase().includes(query))
        );
      }),
    [styleFilter, query]
  );

  const filteredBackgrounds = useMemo(
    () =>
      SONNET_LIBRARY_BACKGROUNDS.filter((b) => {
        if (styleFilter !== 'all' && b.style !== styleFilter) return false;
        if (!query) return true;
        return (
          b.titleAr.toLowerCase().includes(query) ||
          b.titleEn.toLowerCase().includes(query) ||
          b.id.toLowerCase().includes(query)
        );
      }),
    [styleFilter, query]
  );

  const filteredObjects = useMemo(
    () =>
      SONNET_OBJECTS_LIBRARY.filter((a) => {
        if (styleFilter !== 'all' && a.style !== styleFilter) return false;
        if (!query) return true;
        return (
          a.titleAr.toLowerCase().includes(query) ||
          a.titleEn.toLowerCase().includes(query) ||
          a.categoryAr.toLowerCase().includes(query) ||
          a.categoryEn.toLowerCase().includes(query) ||
          a.tags.some((tg) => tg.toLowerCase().includes(query))
        );
      }),
    [styleFilter, query]
  );

  const filteredCharacters = useMemo(
    () =>
      SONNET_CHARACTERS_LIBRARY.filter((a) => {
        if (styleFilter !== 'all' && a.style !== styleFilter) return false;
        if (!query) return true;
        return (
          a.titleAr.toLowerCase().includes(query) ||
          a.titleEn.toLowerCase().includes(query) ||
          a.categoryAr.toLowerCase().includes(query) ||
          a.categoryEn.toLowerCase().includes(query) ||
          a.tags.some((tg) => tg.toLowerCase().includes(query))
        );
      }),
    [styleFilter, query]
  );

  const filteredIcons = useMemo(
    () =>
      SONNET_ICONS_LIBRARY.filter((a) => {
        if (styleFilter !== 'all' && a.style !== styleFilter) return false;
        if (!query) return true;
        return (
          a.titleAr.toLowerCase().includes(query) ||
          a.titleEn.toLowerCase().includes(query) ||
          a.categoryAr.toLowerCase().includes(query) ||
          a.categoryEn.toLowerCase().includes(query) ||
          a.tags.some((tg) => tg.toLowerCase().includes(query))
        );
      }),
    [styleFilter, query]
  );

  if (!isOpen) return null;

  const tabs: Array<{ id: SonnetLibraryTab; labelAr: string; labelEn: string; count: number; icon: React.ReactNode }> = [
    { id: 'scenarios', labelAr: 'السيناريوهات', labelEn: 'Scenarios', count: filteredScenarios.length, icon: <Film className="w-3.5 h-3.5" /> },
    { id: 'scenes', labelAr: 'المشاهد', labelEn: 'Scenes', count: filteredScenes.length, icon: <Layers className="w-3.5 h-3.5" /> },
    { id: 'backgrounds', labelAr: 'الخلفيات', labelEn: 'Backgrounds', count: filteredBackgrounds.length, icon: <ImageIcon className="w-3.5 h-3.5" /> },
    { id: 'objects', labelAr: 'الأشياء', labelEn: 'Objects', count: filteredObjects.length, icon: <Box className="w-3.5 h-3.5" /> },
    { id: 'characters', labelAr: 'الشخصيات', labelEn: 'Characters', count: filteredCharacters.length, icon: <User className="w-3.5 h-3.5" /> },
    { id: 'icons', labelAr: 'الأيقونات', labelEn: 'Icons', count: filteredIcons.length, icon: <Sparkles className="w-3.5 h-3.5" /> },
  ];

  return (
    <div
      dir={isRtl ? 'rtl' : 'ltr'}
      className="fixed inset-0 z-[140] flex items-center justify-center bg-slate-950/75 backdrop-blur-sm p-3 sm:p-5"
      onClick={onClose}
    >
      <div
        className="w-full max-w-6xl max-h-[90vh] flex flex-col rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between gap-3 px-4 py-3 border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950/60">
          <div>
            <h2 className="text-sm sm:text-base font-extrabold text-slate-900 dark:text-white flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-sky-500" />
              {t('مكتبة الكولاج والدودل والموشن كوميك', 'Collage, Doodle & Motion Comic Library')}
            </h2>
            <p className="text-[11px] text-slate-500 dark:text-slate-400">
              {t(
                '24 سيناريو متعدد المشاهد · 60 مشهداً جاهزاً · 18 خلفية · 120 شيئاً · 72 شخصية · 90 أيقونة',
                '24 multi-scene scenarios · 60 scenes · 18 backgrounds · 120 objects · 72 characters · 90 icons'
              )}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-lg hover:bg-slate-200 dark:hover:bg-slate-800 text-slate-500"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Filters + Search */}
        <div className="px-4 py-2.5 border-b border-slate-200 dark:border-slate-800 flex flex-wrap items-center justify-between gap-2 bg-white dark:bg-slate-900">
          <div className="flex flex-wrap items-center gap-1.5">
            {(['all', 'motion_collage', 'doodle_sketch', 'motion_comics'] as const).map((st) => {
              const active = styleFilter === st;
              const meta = STYLE_LABELS[st];
              return (
                <button
                  key={st}
                  type="button"
                  onClick={() => setStyleFilter(st)}
                  className={`px-2.5 py-1 rounded-lg text-[11px] font-bold border transition-colors ${
                    active
                      ? meta.color
                      : 'border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:border-sky-400'
                  }`}
                >
                  {t(meta.ar, meta.en)}
                </button>
              );
            })}
          </div>
          <div className="relative flex-1 min-w-[200px] max-w-xs">
            <Search className={`w-3.5 h-3.5 absolute top-1/2 -translate-y-1/2 text-slate-400 ${isRtl ? 'right-2.5' : 'left-2.5'}`} />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder={t('ابحث عن سيناريو أو شخصية أو أيقونة...', 'Search scenarios, characters, icons...')}
              className={`w-full py-1.5 text-[11px] rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-800 dark:text-slate-100 ${
                isRtl ? 'pr-8 pl-3' : 'pl-8 pr-3'
              }`}
            />
          </div>
        </div>

        {/* Tabs */}
        <div className="px-4 pt-2 border-b border-slate-200 dark:border-slate-800 flex items-center gap-1 overflow-x-auto bg-slate-50/50 dark:bg-slate-900">
          {tabs.map((tab) => {
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-1.5 px-3 py-2 text-[11px] font-bold whitespace-nowrap border-b-2 transition-colors ${
                  active
                    ? 'border-sky-600 text-sky-700 dark:text-sky-300 bg-white dark:bg-slate-900 rounded-t-lg'
                    : 'border-transparent text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                {tab.icon}
                <span>{t(tab.labelAr, tab.labelEn)}</span>
                <span className="px-1.5 py-0.5 rounded bg-slate-200/80 dark:bg-slate-800 text-[10px]">
                  {tab.count}
                </span>
              </button>
            );
          })}
        </div>

        {/* Content Grid */}
        <div className="flex-1 overflow-y-auto p-4 bg-slate-50/40 dark:bg-slate-950/30">
          {activeTab === 'scenarios' && (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
              {filteredScenarios.map((scn) => (
                <div
                  key={scn.id}
                  className="flex flex-col rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 p-3 shadow-sm hover:border-sky-400 transition-colors"
                >
                  <div className="flex items-start justify-between gap-2 mb-1.5">
                    <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${STYLE_BADGE_LIGHT[scn.style]}`}>
                      {t(STYLE_LABELS[scn.style].ar, STYLE_LABELS[scn.style].en)}
                    </span>
                    <span className="text-[10px] font-semibold text-slate-500 dark:text-slate-400">
                      {scn.sceneCount} {t('مشاهد', 'scenes')}
                    </span>
                  </div>
                  <div className="text-xs font-extrabold text-slate-900 dark:text-white">
                    {t(scn.titleAr, scn.titleEn)}
                  </div>
                  <div className="text-[11px] text-slate-600 dark:text-slate-400 mt-1 line-clamp-2 flex-1">
                    {t(scn.descAr, scn.descEn)}
                  </div>
                  <div className="flex items-center gap-1.5 mt-3 pt-2 border-t border-slate-100 dark:border-slate-800">
                    <button
                      type="button"
                      onClick={() => onApplyScenario(scn, 'replace')}
                      className="flex-1 flex items-center justify-center gap-1 px-2 py-1.5 rounded-lg bg-sky-600 hover:bg-sky-700 text-white text-[10px] font-bold"
                    >
                      <RefreshCw className="w-3 h-3" />
                      {t('تغيير المشاهد', 'Replace Scenes')}
                    </button>
                    <button
                      type="button"
                      onClick={() => onApplyScenario(scn, 'append')}
                      className="flex items-center justify-center gap-1 px-2 py-1.5 rounded-lg border border-slate-300 dark:border-slate-600 hover:border-sky-500 text-slate-700 dark:text-slate-200 text-[10px] font-bold"
                    >
                      <Plus className="w-3 h-3" />
                      {t('إلحاق', 'Append')}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}

          {activeTab === 'scenes' && (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {filteredScenes.map((sp) => (
                <div
                  key={sp.id}
                  className="flex flex-col rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 p-3 shadow-sm hover:border-sky-400 transition-colors"
                >
                  <div className="flex items-center justify-between gap-2 mb-1.5">
                    <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${STYLE_BADGE_LIGHT[sp.style]}`}>
                      {t(STYLE_LABELS[sp.style].ar, STYLE_LABELS[sp.style].en)}
                    </span>
                    <span
                      className="w-4 h-4 rounded-full border border-slate-300 dark:border-slate-600"
                      style={{ backgroundColor: sp.accentColor }}
                    />
                  </div>
                  <div className="text-xs font-extrabold text-slate-900 dark:text-white">
                    {t(sp.titleAr, sp.titleEn)}
                  </div>
                  <div className="text-[11px] text-slate-500 dark:text-slate-400 mt-1 line-clamp-2 flex-1">
                    {t(sp.descAr, sp.descEn)}
                  </div>
                  <div className="flex items-center gap-1.5 mt-3 pt-2 border-t border-slate-100 dark:border-slate-800">
                    <button
                      type="button"
                      onClick={() => onApplyScene(sp, 'replace')}
                      className="flex-1 flex items-center justify-center gap-1 px-2 py-1.5 rounded-lg bg-sky-600 hover:bg-sky-700 text-white text-[10px] font-bold"
                    >
                      <RefreshCw className="w-3 h-3" />
                      {t('تطبيق على المشهد', 'Replace Current')}
                    </button>
                    <button
                      type="button"
                      onClick={() => onApplyScene(sp, 'append')}
                      className="flex items-center justify-center gap-1 px-2 py-1.5 rounded-lg border border-slate-300 dark:border-slate-600 hover:border-sky-500 text-slate-700 dark:text-slate-200 text-[10px] font-bold"
                    >
                      <Plus className="w-3 h-3" />
                      {t('إضافة', 'Add')}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}

          {activeTab === 'backgrounds' && (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {filteredBackgrounds.map((bg) => (
                <div
                  key={bg.id}
                  className="flex flex-col rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 overflow-hidden shadow-sm hover:border-sky-400 transition-colors"
                >
                  <div
                    className="h-24 w-full relative flex items-end p-2"
                    style={{
                      background: `linear-gradient(135deg, ${bg.swatch} 0%, ${bg.defaultAccent}55 100%)`,
                    }}
                  >
                    <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${STYLE_BADGE_LIGHT[bg.style]}`}>
                      {t(STYLE_LABELS[bg.style].ar, STYLE_LABELS[bg.style].en)}
                    </span>
                  </div>
                  <div className="p-2.5 flex flex-col gap-2">
                    <div className="text-[11px] font-bold text-slate-800 dark:text-slate-100">
                      {t(bg.titleAr, bg.titleEn)}
                    </div>
                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => onApplyBackground(bg.id, 'scene')}
                        className="flex-1 px-2 py-1.5 rounded-lg bg-sky-600 hover:bg-sky-700 text-white text-[10px] font-bold"
                      >
                        {t('للمشهد الحالي', 'Current Scene')}
                      </button>
                      <button
                        type="button"
                        onClick={() => onApplyBackground(bg.id, 'all')}
                        className="px-2 py-1.5 rounded-lg border border-slate-300 dark:border-slate-600 hover:border-sky-500 text-slate-700 dark:text-slate-200 text-[10px] font-bold"
                      >
                        {t('لكل المشاهد', 'All Scenes')}
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {(activeTab === 'objects' || activeTab === 'characters' || activeTab === 'icons') && (
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-2.5">
              {(activeTab === 'objects'
                ? filteredObjects
                : activeTab === 'characters'
                  ? filteredCharacters
                  : filteredIcons
              ).map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onInsertAsset(item)}
                  className="group flex flex-col items-center rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 p-2 hover:border-sky-500 hover:shadow-md transition-all text-center"
                >
                  <div className="w-full aspect-square rounded-lg bg-slate-100 dark:bg-slate-800/70 flex items-center justify-center overflow-hidden p-1.5">
                    <img
                      src={item.dataUrl}
                      alt={t(item.titleAr, item.titleEn)}
                      className="w-full h-full object-contain group-hover:scale-105 transition-transform"
                      loading="lazy"
                    />
                  </div>
                  <div className="text-[10px] font-bold text-slate-800 dark:text-slate-100 mt-1.5 line-clamp-1 w-full">
                    {t(item.titleAr, item.titleEn)}
                  </div>
                  <div className="text-[9px] text-slate-500 dark:text-slate-400">
                    {t(item.categoryAr, item.categoryEn)}
                  </div>
                </button>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
