import React, { useEffect, useMemo, useState } from 'react';
import {
  Globe2,
  Grid2x2,
  Loader2,
  Plus,
  ScanSearch,
  Search,
  Sparkles,
  Trash2,
  UserCheck,
  Wand2,
} from 'lucide-react';
import {
  FAMOUS_FIGURES_CATALOG,
  FIGURE_ERAS_META,
  FIGURE_FIELDS_META,
  getCachedFigurePortraitDataUrl,
  getFigureFallbackPortraitDataUrl,
  resolveFigureRealPortraitDataUrl,
  searchFamousFigures,
  type FamousFigureEntry,
  type FigureEraId,
  type FigureFieldId,
} from '../core/famousFiguresCatalog';
import {
  VISUAL_DOMAIN_META,
  renderLucideIconToDataUrl,
  renderVisualAssetDataUrl,
  searchLucideIcons,
  searchVisualAssets,
  type VisualAssetDomainId,
  type VisualAssetItem,
} from '../core/visualAssetLibrary';
import { createDomainAssetLayer, createFigureAssetLayer } from '../core/stickmanAiStory';
import {
  createDefaultMotionLayer,
  type MotionGraphicLayer,
  type StickmanMotionScene,
} from '../core/stickmanMotionEngine';

type LibraryMode = 'domains' | 'figures' | 'lucide';

interface VisualAssetLibraryPanelProps {
  isRtl: boolean;
  activeScene: StickmanMotionScene;
  selectedLayerId: string | null;
  aiGeneratingIcons: boolean;
  onInsertLayer: (layer: MotionGraphicLayer) => void;
  onSelectLayer: (layerId: string) => void;
  onDeleteLayer: (layerId: string) => void;
  onRunSmartAiIcons: () => void;
  onScanActiveScene: () => void;
}

const DOMAIN_ORDER: Array<'all' | VisualAssetDomainId> = [
  'all',
  'flags_capitals',
  'vegetables',
  'fruits',
  'food',
  'anatomy',
  'professions',
  'tools',
  'places',
  'realestate',
  'vehicles',
  'science_tech',
  'nature_animals',
  'business_finance',
  'education_books',
  'sports_health',
  'islamic_heritage',
];

const LUCIDE_ACCENT_SWATCHES = ['#38BDF8', '#FACC15', '#4ADE80', '#F472B6', '#A855F7', '#F97316', '#FFFFFF'];

export const VisualAssetLibraryPanel: React.FC<VisualAssetLibraryPanelProps> = ({
  isRtl,
  activeScene,
  selectedLayerId,
  aiGeneratingIcons,
  onInsertLayer,
  onSelectLayer,
  onDeleteLayer,
  onRunSmartAiIcons,
  onScanActiveScene,
}) => {
  const t = (ar: string, en: string) => (isRtl ? ar : en);

  const [mode, setMode] = useState<LibraryMode>('domains');

  // 1. Domain icons & flags state
  const [domainFilter, setDomainFilter] = useState<'all' | VisualAssetDomainId>('all');
  const [domainQuery, setDomainQuery] = useState('');
  const [domainLimit, setDomainLimit] = useState(24);

  // 2. 2,035+ Famous Figures state
  const [figureField, setFigureField] = useState<'all' | FigureFieldId>('all');
  const [figureEra, setFigureEra] = useState<'all' | FigureEraId>('all');
  const [figureQuery, setFigureQuery] = useState('');
  const [figureLimit, setFigureLimit] = useState(18);
  const [realPortraitMap, setRealPortraitMap] = useState<Record<string, string>>({});
  const [loadingRealPortraits, setLoadingRealPortraits] = useState(false);

  // 3. Lucide 1,638+ icons state
  const [lucideQuery, setLucideQuery] = useState('');
  const [lucideLimit, setLucideLimit] = useState(24);
  const [lucideAccent, setLucideAccent] = useState('#38BDF8');
  const [lucideTotal, setLucideTotal] = useState(1638);
  const [lucideNames, setLucideNames] = useState<string[]>([]);
  const [lucidePreviews, setLucidePreviews] = useState<Record<string, string>>({});

  // Filtered domain results
  const domainResults = useMemo(
    () => searchVisualAssets(domainQuery, domainFilter, domainLimit, 0),
    [domainQuery, domainFilter, domainLimit]
  );

  // Filtered figure results (2,035+ catalog)
  const figureResults = useMemo(
    () =>
      searchFamousFigures(figureQuery, {
        field: figureField,
        era: figureEra,
        limit: figureLimit,
        offset: 0,
      }),
    [figureQuery, figureField, figureEra, figureLimit]
  );

  // Load paginated Lucide icon names & SVG data URLs lazily when mode === 'lucide'
  useEffect(() => {
    if (mode !== 'lucide') return;
    let cancelled = false;
    (async () => {
      const res = await searchLucideIcons(lucideQuery, lucideLimit, 0);
      if (cancelled) return;
      setLucideTotal(res.total);
      setLucideNames(res.names);

      const renderedEntries: Array<[string, string]> = [];
      for (const name of res.names) {
        const url = await renderLucideIconToDataUrl(name, lucideAccent, '#0f172a');
        if (cancelled) return;
        if (url) renderedEntries.push([`${name}:${lucideAccent}`, url]);
      }
      if (!cancelled && renderedEntries.length > 0) {
        setLucidePreviews((prev) => {
          const next = { ...prev };
          for (const [k, v] of renderedEntries) next[k] = v;
          return next;
        });
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [mode, lucideQuery, lucideLimit, lucideAccent]);

  const visualCardLayers = useMemo(
    () => activeScene.layers.filter((l) => l.kind === 'visual_asset_card'),
    [activeScene.layers]
  );

  const nextWingSlot = useMemo(() => {
    const slots = [
      { x: 0.85, y: 0.34 },
      { x: 0.15, y: 0.34 },
      { x: 0.85, y: 0.58 },
      { x: 0.15, y: 0.58 },
    ];
    for (const s of slots) {
      if (!visualCardLayers.some((l) => Math.abs(l.x - s.x) < 0.13 && Math.abs(l.y - s.y) < 0.13)) {
        return s;
      }
    }
    return slots[visualCardLayers.length % slots.length];
  }, [visualCardLayers]);

  const handleLoadVisibleRealPortraits = async () => {
    if (loadingRealPortraits) return;
    setLoadingRealPortraits(true);
    try {
      const batch = figureResults.items.slice(0, 12);
      const updates: Record<string, string> = {};
      await Promise.all(
        batch.map(async (fig) => {
          const url = await resolveFigureRealPortraitDataUrl(fig);
          if (url) updates[fig.id] = url;
        })
      );
      if (Object.keys(updates).length > 0) {
        setRealPortraitMap((prev) => ({ ...prev, ...updates }));
      }
    } finally {
      setLoadingRealPortraits(false);
    }
  };

  const handleInsertAssetItem = (item: VisualAssetItem) => {
    const layer = createDomainAssetLayer(item, activeScene.durationSec, {
      x: nextWingSlot.x,
      y: nextWingSlot.y,
      isRtl,
    });
    onInsertLayer(layer);
  };

  const handleInsertFigure = (fig: FamousFigureEntry) => {
    const layer = createFigureAssetLayer(fig, activeScene.durationSec, {
      x: nextWingSlot.x,
      y: nextWingSlot.y,
      isRtl,
    });
    const realUrl = realPortraitMap[fig.id] || getCachedFigurePortraitDataUrl(fig.id);
    if (realUrl) {
      layer.assetDataUrl = realUrl;
    }
    onInsertLayer(layer);
  };

  const handleInsertLucideIcon = async (iconName: string) => {
    const dataUrl = await renderLucideIconToDataUrl(iconName, lucideAccent, '#0f172a');
    if (!dataUrl) return;
    const prettyName = iconName
      .split('-')
      .map((w) => (w ? w[0].toUpperCase() + w.slice(1) : ''))
      .join(' ');
    const layer: MotionGraphicLayer = {
      ...createDefaultMotionLayer('visual_asset_card', activeScene.durationSec, isRtl, true),
      title: prettyName,
      subtitle: 'Vector Icon',
      x: nextWingSlot.x,
      y: nextWingSlot.y,
      scale: 0.84,
      accentColor: lucideAccent,
      bgColor: 'rgba(15, 23, 42, 0.92)',
      startTime: 0.35,
      endTime: Math.max(2, activeScene.durationSec),
      enterAnim: 'pop',
      zLayer: 2,
      assetId: `lucide_${iconName}`,
      assetDomain: 'lucide_icons',
      assetDataUrl: dataUrl,
      assetIsPortrait: false,
    };
    onInsertLayer(layer);
  };

  return (
    <div className="space-y-2.5">
      {/* AI Topic Icon Generator & Auto Entity Scanner */}
      <div className="p-2 rounded-xl border border-indigo-200 dark:border-indigo-900/70 bg-indigo-50/70 dark:bg-indigo-950/30 space-y-1.5">
        <button
          type="button"
          onClick={onRunSmartAiIcons}
          disabled={aiGeneratingIcons}
          className="w-full py-2 px-2.5 rounded-lg bg-indigo-600 hover:bg-indigo-700 disabled:opacity-60 text-white text-[11px] font-bold flex items-center justify-center gap-1.5 transition-colors whitespace-nowrap"
        >
          {aiGeneratingIcons ? (
            <Loader2 className="w-3.5 h-3.5 animate-spin shrink-0" />
          ) : (
            <Wand2 className="w-3.5 h-3.5 shrink-0" />
          )}
          <span className="truncate">
            {aiGeneratingIcons
              ? t('جارٍ توليد أيقونات للموضوع…', 'Generating topic icons…')
              : t('توليد أيقونات ذكية لموضوع الفيديو', 'AI Smart Topic Icons')}
          </span>
        </button>

        <button
          type="button"
          onClick={onScanActiveScene}
          className="w-full py-1.5 px-2.5 rounded-lg border border-indigo-200 dark:border-indigo-800 bg-white dark:bg-slate-900 hover:bg-indigo-50 dark:hover:bg-indigo-950/50 text-indigo-700 dark:text-indigo-300 text-[10px] font-semibold flex items-center justify-center gap-1.5 transition-colors whitespace-nowrap"
        >
          <ScanSearch className="w-3.5 h-3.5 shrink-0" />
          <span className="truncate">
            {t('مسح نص المشهد وإدراج الشخصيات والأشياء', 'Auto-Insert Mentioned Figures & Items')}
          </span>
        </button>
      </div>

      {/* Mode Switcher */}
      <div className="grid grid-cols-3 gap-1 p-0.5 rounded-lg bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-[10px] font-bold">
        <button
          type="button"
          onClick={() => setMode('domains')}
          className={`py-1.5 px-1 rounded-md flex items-center justify-center gap-1 whitespace-nowrap transition-colors ${
            mode === 'domains'
              ? 'bg-white dark:bg-slate-900 text-blue-600 dark:text-blue-400 shadow-xs'
              : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
          }`}
        >
          <Globe2 className="w-3 h-3 shrink-0" />
          <span>{t('المجالات والأعلام', 'Domains')}</span>
        </button>
        <button
          type="button"
          onClick={() => setMode('figures')}
          className={`py-1.5 px-1 rounded-md flex items-center justify-center gap-1 whitespace-nowrap transition-colors ${
            mode === 'figures'
              ? 'bg-white dark:bg-slate-900 text-blue-600 dark:text-blue-400 shadow-xs'
              : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
          }`}
        >
          <UserCheck className="w-3 h-3 shrink-0" />
          <span>{t(`${FAMOUS_FIGURES_CATALOG.length}+ عالم`, `${FAMOUS_FIGURES_CATALOG.length}+ Figures`)}</span>
        </button>
        <button
          type="button"
          onClick={() => setMode('lucide')}
          className={`py-1.5 px-1 rounded-md flex items-center justify-center gap-1 whitespace-nowrap transition-colors ${
            mode === 'lucide'
              ? 'bg-white dark:bg-slate-900 text-blue-600 dark:text-blue-400 shadow-xs'
              : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
          }`}
        >
          <Grid2x2 className="w-3 h-3 shrink-0" />
          <span>{t('أيقونات', 'Vectors')}</span>
        </button>
      </div>

      {/* MODE 1: 16 Domains + 154+ Flags & Capitals */}
      {mode === 'domains' && (
        <div className="space-y-2">
          <div className="relative">
            <Search className="w-3.5 h-3.5 text-slate-400 absolute top-1/2 -translate-y-1/2 start-2.5 pointer-events-none" />
            <input
              value={domainQuery}
              onChange={(e) => {
                setDomainQuery(e.target.value);
                setDomainLimit(24);
              }}
              placeholder={t('ابحث: خضر، فواكه، قلب، علم، سيارة، برج…', 'Search: food, flag, organ, car, house…')}
              className="w-full ps-8 pe-2.5 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-[11px]"
            />
          </div>

          <div className="flex gap-1 overflow-x-auto pb-1">
            {DOMAIN_ORDER.map((domId) => {
              const active = domainFilter === domId;
              const label =
                domId === 'all'
                  ? t('الكل', 'All')
                  : t(VISUAL_DOMAIN_META[domId].labelAr, VISUAL_DOMAIN_META[domId].labelEn);
              return (
                <button
                  key={domId}
                  type="button"
                  onClick={() => {
                    setDomainFilter(domId);
                    setDomainLimit(24);
                  }}
                  className={`px-2 py-1 rounded-md text-[10px] font-semibold whitespace-nowrap border shrink-0 transition-colors ${
                    active
                      ? 'border-blue-600 bg-blue-600 text-white'
                      : 'border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-300 hover:border-blue-400'
                  }`}
                >
                  {label}
                </button>
              );
            })}
          </div>

          <div className="flex items-center justify-between text-[10px] text-slate-500 dark:text-slate-400">
            <span>{t(`${domainResults.total} عنصر متاح`, `${domainResults.total} assets`)}</span>
            <span>{t('انقر للإدراج في المشهد', 'Click to insert')}</span>
          </div>

          <div className="grid grid-cols-2 gap-1.5">
            {domainResults.items.map((item) => {
              const thumbUrl = renderVisualAssetDataUrl(item);
              const metaSub = item.subLabelAr || t(VISUAL_DOMAIN_META[item.domain].labelAr, VISUAL_DOMAIN_META[item.domain].labelEn);
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleInsertAssetItem(item)}
                  className="p-1.5 rounded-lg border border-slate-200 dark:border-slate-800 hover:border-blue-500 hover:bg-blue-50/40 dark:hover:bg-blue-950/30 flex items-center gap-2 text-start transition-colors min-w-0"
                >
                  <img
                    src={thumbUrl}
                    alt={isRtl ? item.labelAr : item.labelEn}
                    referrerPolicy="no-referrer"
                    className="w-9 h-9 rounded-md shrink-0 bg-slate-900 object-contain"
                  />
                  <div className="min-w-0 flex-1">
                    <div className="text-[11px] font-bold truncate text-slate-900 dark:text-slate-100">
                      {t(item.labelAr, item.labelEn)}
                    </div>
                    <div className="text-[9px] text-slate-500 dark:text-slate-400 truncate">
                      {metaSub}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>

          {domainResults.items.length < domainResults.total && (
            <button
              type="button"
              onClick={() => setDomainLimit((n) => n + 24)}
              className="w-full py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 text-[11px] font-semibold hover:bg-slate-50 dark:hover:bg-slate-800"
            >
              {t(
                `عرض المزيد (${domainResults.total - domainResults.items.length})`,
                `Load more (${domainResults.total - domainResults.items.length})`
              )}
            </button>
          )}
        </div>
      )}

      {/* MODE 2: 2,035+ Scientists & Famous Figures */}
      {mode === 'figures' && (
        <div className="space-y-2">
          <div className="relative">
            <Search className="w-3.5 h-3.5 text-slate-400 absolute top-1/2 -translate-y-1/2 start-2.5 pointer-events-none" />
            <input
              value={figureQuery}
              onChange={(e) => {
                setFigureQuery(e.target.value);
                setFigureLimit(18);
              }}
              placeholder={t('ابحث: ابن سينا، أينشتاين، زويل، صلاح…', 'Search: Ibn Sina, Einstein, Zewail…')}
              className="w-full ps-8 pe-2.5 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-[11px]"
            />
          </div>

          <div className="grid grid-cols-2 gap-1.5">
            <select
              value={figureField}
              onChange={(e) => {
                setFigureField(e.target.value as 'all' | FigureFieldId);
                setFigureLimit(18);
              }}
              className="px-2 py-1 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-[10px] font-semibold"
            >
              <option value="all">{t('كل المجالات', 'All Fields')}</option>
              {(Object.keys(FIGURE_FIELDS_META) as FigureFieldId[]).map((fid) => (
                <option key={fid} value={fid}>
                  {t(FIGURE_FIELDS_META[fid].labelAr, FIGURE_FIELDS_META[fid].labelEn)}
                </option>
              ))}
            </select>

            <select
              value={figureEra}
              onChange={(e) => {
                setFigureEra(e.target.value as 'all' | FigureEraId);
                setFigureLimit(18);
              }}
              className="px-2 py-1 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-[10px] font-semibold"
            >
              <option value="all">{t('كل العصور', 'All Eras')}</option>
              {(Object.keys(FIGURE_ERAS_META) as FigureEraId[]).map((eid) => (
                <option key={eid} value={eid}>
                  {t(FIGURE_ERAS_META[eid].labelAr, FIGURE_ERAS_META[eid].labelEn)}
                </option>
              ))}
            </select>
          </div>

          <div className="flex items-center justify-between gap-2 text-[10px]">
            <span className="text-slate-500 dark:text-slate-400 tabular-nums">
              {t(`${figureResults.total} شخصية`, `${figureResults.total} figures`)}
            </span>
            <button
              type="button"
              onClick={handleLoadVisibleRealPortraits}
              disabled={loadingRealPortraits}
              className="text-blue-600 dark:text-blue-400 hover:underline font-semibold flex items-center gap-1 disabled:opacity-50"
            >
              {loadingRealPortraits && <Loader2 className="w-3 h-3 animate-spin" />}
              {t('تحديث بصور ويكيبيديا الحقيقية', 'Load Real Photos')}
            </button>
          </div>

          <div className="space-y-1.5">
            {figureResults.items.map((fig) => {
              const portraitUrl =
                realPortraitMap[fig.id] ||
                getCachedFigurePortraitDataUrl(fig.id) ||
                getFigureFallbackPortraitDataUrl(fig);
              const fieldLabel = t(FIGURE_FIELDS_META[fig.field].labelAr, FIGURE_FIELDS_META[fig.field].labelEn);
              return (
                <button
                  key={fig.id}
                  type="button"
                  onClick={() => handleInsertFigure(fig)}
                  className="w-full p-1.5 rounded-lg border border-slate-200 dark:border-slate-800 hover:border-blue-500 hover:bg-blue-50/40 dark:hover:bg-blue-950/30 flex items-center gap-2 text-start transition-colors"
                >
                  <img
                    src={portraitUrl}
                    alt={isRtl ? fig.nameAr : fig.nameEn}
                    referrerPolicy="no-referrer"
                    className="w-10 h-10 rounded-full shrink-0 object-cover border border-slate-300 dark:border-slate-700 bg-slate-900"
                  />
                  <div className="min-w-0 flex-1">
                    <div className="text-[11px] font-bold truncate text-slate-900 dark:text-slate-100">
                      {t(fig.nameAr, fig.nameEn)}
                    </div>
                    <div className="text-[9px] text-slate-500 dark:text-slate-400 truncate">
                      {fieldLabel} · {fig.countryAr} · {fig.years}
                    </div>
                  </div>
                  <Plus className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                </button>
              );
            })}
          </div>

          {figureResults.items.length < figureResults.total && (
            <button
              type="button"
              onClick={() => setFigureLimit((n) => n + 18)}
              className="w-full py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 text-[11px] font-semibold hover:bg-slate-50 dark:hover:bg-slate-800"
            >
              {t(
                `عرض المزيد (${figureResults.total - figureResults.items.length})`,
                `Load more (${figureResults.total - figureResults.items.length})`
              )}
            </button>
          )}
        </div>
      )}

      {/* MODE 3: 1,638+ Lucide Vector Icons */}
      {mode === 'lucide' && (
        <div className="space-y-2">
          <div className="relative">
            <Search className="w-3.5 h-3.5 text-slate-400 absolute top-1/2 -translate-y-1/2 start-2.5 pointer-events-none" />
            <input
              value={lucideQuery}
              onChange={(e) => {
                setLucideQuery(e.target.value);
                setLucideLimit(24);
              }}
              placeholder={t('ابحث بالإنجليزية: rocket, heart, atom, globe…', 'Search vectors: rocket, heart, atom…')}
              className="w-full ps-8 pe-2.5 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-[11px]"
            />
          </div>

          <div className="flex items-center justify-between gap-2">
            <span className="text-[10px] text-slate-500 tabular-nums">
              {t(`${lucideTotal} أيقونة متجهة`, `${lucideTotal} vector icons`)}
            </span>
            <div className="flex items-center gap-1">
              {LUCIDE_ACCENT_SWATCHES.map((col) => (
                <button
                  key={col}
                  type="button"
                  onClick={() => setLucideAccent(col)}
                  aria-label={col}
                  className={`w-4 h-4 rounded-full border ${
                    lucideAccent === col
                      ? 'border-blue-600 scale-110 ring-1 ring-blue-400'
                      : 'border-slate-300 dark:border-slate-600'
                  }`}
                  style={{ backgroundColor: col }}
                />
              ))}
            </div>
          </div>

          <div className="grid grid-cols-4 gap-1.5">
            {lucideNames.map((name) => {
              const url = lucidePreviews[`${name}:${lucideAccent}`];
              return (
                <button
                  key={name}
                  type="button"
                  onClick={() => handleInsertLucideIcon(name)}
                  title={name}
                  className="p-1.5 rounded-lg border border-slate-200 dark:border-slate-800 hover:border-blue-500 flex flex-col items-center gap-1 transition-colors"
                >
                  {url ? (
                    <img
                      src={url}
                      alt={name}
                      referrerPolicy="no-referrer"
                      className="w-9 h-9 rounded-md object-contain"
                    />
                  ) : (
                    <div className="w-9 h-9 rounded-md bg-slate-900/80 flex items-center justify-center">
                      <Sparkles className="w-3.5 h-3.5 text-slate-500" />
                    </div>
                  )}
                  <span className="text-[8px] text-slate-500 dark:text-slate-400 truncate w-full text-center">
                    {name}
                  </span>
                </button>
              );
            })}
          </div>

          {lucideNames.length < lucideTotal && (
            <button
              type="button"
              onClick={() => setLucideLimit((n) => n + 24)}
              className="w-full py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 text-[11px] font-semibold hover:bg-slate-50 dark:hover:bg-slate-800"
            >
              {t(`عرض المزيد (${lucideTotal - lucideNames.length})`, `Load more (${lucideTotal - lucideNames.length})`)}
            </button>
          )}
        </div>
      )}

      {/* Inserted Visual Cards in Active Scene */}
      {visualCardLayers.length > 0 && (
        <div className="pt-2 border-t border-slate-200 dark:border-slate-800 space-y-1.5">
          <div className="text-[10px] font-bold text-slate-500 dark:text-slate-400">
            {t(`البطاقات والصور المدرجة بالمشهد (${visualCardLayers.length})`, `Scene Visual Assets (${visualCardLayers.length})`)}
          </div>
          {visualCardLayers.map((layer) => {
            const selected = layer.id === selectedLayerId;
            const thumb = layer.assetDataUrl || layer.assetFallbackDataUrl;
            return (
              <div
                key={layer.id}
                onClick={() => onSelectLayer(layer.id)}
                className={`p-1.5 rounded-lg border cursor-pointer flex items-center justify-between gap-2 text-[11px] ${
                  selected
                    ? 'border-blue-600 bg-blue-50/60 dark:bg-blue-950/30'
                    : 'border-slate-200 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800/60'
                }`}
              >
                <div className="flex items-center gap-2 min-w-0">
                  {thumb && (
                    <img
                      src={thumb}
                      alt={layer.title || 'asset'}
                      referrerPolicy="no-referrer"
                      className={`w-7 h-7 shrink-0 object-cover bg-slate-900 ${
                        layer.assetIsPortrait ? 'rounded-full' : 'rounded-md'
                      }`}
                    />
                  )}
                  <div className="min-w-0">
                    <div className="font-bold truncate">{layer.title || t('بطاقة بصرية', 'Visual Asset')}</div>
                    {layer.subtitle && (
                      <div className="text-[9px] text-slate-500 truncate">{layer.subtitle}</div>
                    )}
                  </div>
                </div>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    onDeleteLayer(layer.id);
                  }}
                  className="p-1 rounded hover:bg-red-100 dark:hover:bg-red-900/40 text-red-600 shrink-0"
                >
                  <Trash2 className="w-3 h-3" />
                </button>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};
