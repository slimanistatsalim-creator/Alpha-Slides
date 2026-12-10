import { Presentation, Slide, ThemeSpec } from './types';

export interface DesignColorScheme {
  id: string;
  name: string;
  background: string;
  surface: string;
  primaryText: string;
  secondaryText: string;
  accent: string;
  chartPalette: string[];
}

export interface DesignFontPair {
  id: string;
  name: string;
  headingFont: string;
  bodyFont: string;
  tag?: string;
}

export interface DesignEffectStyle {
  id: 'flat' | 'soft_elevated' | 'crisp_outline' | 'pill_glass' | 'editorial_sharp' | 'bold_impact';
  name: string;
  description: string;
  shadow: boolean;
  strokeWidth: number;
  cornerRadius: number;
}

export interface DesignBackgroundStyle {
  id: string;
  name: string;
  backgroundColor: string;
  backgroundGradient?: string;
  isDark?: boolean;
}

export const DESIGN_COLOR_SCHEMES: DesignColorScheme[] = [
  {
    id: 'office-classic',
    name: 'Office Classic',
    background: '#FFFFFF',
    surface: '#F1F5F9',
    primaryText: '#0F172A',
    secondaryText: '#475569',
    accent: '#2563EB',
    chartPalette: ['#2563EB', '#EA580C', '#64748B', '#D97706', '#0EA5E9'],
  },
  {
    id: 'gemini-sky',
    name: 'Gemini Sky',
    background: '#FAF9F9',
    surface: '#FFFFFF',
    primaryText: '#1F1F1F',
    secondaryText: '#444746',
    accent: '#0B57D0',
    chartPalette: ['#0B57D0', '#5FA8FF', '#0D9488', '#444746', '#6366F1'],
  },
  {
    id: 'midnight-violet',
    name: 'Midnight Violet',
    background: '#090D16',
    surface: '#131A2B',
    primaryText: '#F8FAFC',
    secondaryText: '#94A3B8',
    accent: '#8B5CF6',
    chartPalette: ['#8B5CF6', '#38BDF8', '#EC4899', '#10B981', '#F59E0B'],
  },
  {
    id: 'emerald-esg',
    name: 'Emerald Forest',
    background: '#F5FAF7',
    surface: '#FFFFFF',
    primaryText: '#0F291E',
    secondaryText: '#3B5E4F',
    accent: '#0D9488',
    chartPalette: ['#0D9488', '#16A34A', '#0284C7', '#D97706', '#475569'],
  },
  {
    id: 'terracotta-warm',
    name: 'Warm Terracotta',
    background: '#FFFBF7',
    surface: '#F6EDE4',
    primaryText: '#1C1917',
    secondaryText: '#57534E',
    accent: '#C2410C',
    chartPalette: ['#C2410C', '#0F766E', '#B45309', '#44403C', '#6D28D9'],
  },
  {
    id: 'royal-amber',
    name: 'Royal Gold',
    background: '#FBF8F3',
    surface: '#F3ECE1',
    primaryText: '#1C1917',
    secondaryText: '#57534E',
    accent: '#B45309',
    chartPalette: ['#B45309', '#0F766E', '#1E3A8A', '#78716C', '#D97706'],
  },
  {
    id: 'obsidian-cyan',
    name: 'Obsidian Cyan',
    background: '#0F172A',
    surface: '#1E293B',
    primaryText: '#F8FAFC',
    secondaryText: '#94A3B8',
    accent: '#38BDF8',
    chartPalette: ['#38BDF8', '#2DD4BF', '#F59E0B', '#A78BFA', '#F43F5E'],
  },
  {
    id: 'nordic-graphite',
    name: 'Nordic Graphite',
    background: '#F8FAFC',
    surface: '#E2E8F0',
    primaryText: '#0F172A',
    secondaryText: '#475569',
    accent: '#0F766E',
    chartPalette: ['#0F766E', '#1E40AF', '#D97706', '#64748B', '#059669'],
  },
];

export const DESIGN_FONT_PAIRS: DesignFontPair[] = [
  {
    id: 'google-sans',
    name: 'Google Sans Modern',
    headingFont: 'Google Sans Flex',
    bodyFont: 'DM Sans',
    tag: 'UI',
  },
  {
    id: 'jakarta-dm',
    name: 'Executive Clean',
    headingFont: 'Plus Jakarta Sans',
    bodyFont: 'DM Sans',
    tag: 'Pro',
  },
  {
    id: 'playfair-lora',
    name: 'Editorial Serif',
    headingFont: 'Playfair Display',
    bodyFont: 'Lora',
    tag: 'Serif',
  },
  {
    id: 'cairo-tajawal',
    name: 'Arabic Royal (RTL)',
    headingFont: 'Cairo',
    bodyFont: 'Tajawal',
    tag: 'عربي',
  },
  {
    id: 'outfit-inter',
    name: 'Geometric Product',
    headingFont: 'Outfit',
    bodyFont: 'Inter',
    tag: 'SaaS',
  },
  {
    id: 'space-inter',
    name: 'Tech Futurist',
    headingFont: 'Space Grotesk',
    bodyFont: 'Inter',
    tag: 'Tech',
  },
  {
    id: 'montserrat-open',
    name: 'Startup Pitch',
    headingFont: 'Montserrat',
    bodyFont: 'Open Sans',
    tag: 'Pitch',
  },
  {
    id: 'merriweather-source',
    name: 'Academic Classic',
    headingFont: 'Merriweather',
    bodyFont: 'Source Sans 3',
    tag: 'Edu',
  },
];

export const DESIGN_EFFECT_STYLES: DesignEffectStyle[] = [
  {
    id: 'flat',
    name: 'Minimal Flat',
    description: 'Clean borders without drop shadows',
    shadow: false,
    strokeWidth: 1,
    cornerRadius: 8,
  },
  {
    id: 'soft_elevated',
    name: 'Soft Elevation',
    description: 'Smooth floating cards with rounded corners',
    shadow: true,
    strokeWidth: 0,
    cornerRadius: 16,
  },
  {
    id: 'crisp_outline',
    name: 'Crisp Outline',
    description: 'Sharp 2px structural borders',
    shadow: false,
    strokeWidth: 2,
    cornerRadius: 10,
  },
  {
    id: 'pill_glass',
    name: 'Modern Pill',
    description: 'Soft shadow with 22px pill curvature',
    shadow: true,
    strokeWidth: 1,
    cornerRadius: 22,
  },
  {
    id: 'editorial_sharp',
    name: 'Architectural Sharp',
    description: 'Zero corner radius with hairline frame',
    shadow: false,
    strokeWidth: 1.5,
    cornerRadius: 0,
  },
  {
    id: 'bold_impact',
    name: 'Bold Impact',
    description: 'Strong shadow and high-contrast borders',
    shadow: true,
    strokeWidth: 2.5,
    cornerRadius: 14,
  },
];

function isDarkHex(hex: string): boolean {
  const clean = hex.replace('#', '');
  if (clean.length !== 6) return false;
  const r = parseInt(clean.slice(0, 2), 16);
  const g = parseInt(clean.slice(2, 4), 16);
  const b = parseInt(clean.slice(4, 6), 16);
  return 0.2126 * r + 0.7152 * g + 0.0722 * b < 130;
}

export function buildThemeVariants(base: ThemeSpec): ThemeSpec[] {
  const accent2 = base.chartPalette[1] ?? base.accent;
  const accent3 = base.chartPalette[2] ?? base.accent;

  return [
    {
      ...base,
      id: `${base.id}-v1`,
      name: `${base.name} (Original)`,
    },
    {
      ...base,
      id: `${base.id}-dark`,
      name: `${base.name} · Midnight`,
      background: '#0F172A',
      surface: '#1E293B',
      primaryText: '#F8FAFC',
      secondaryText: '#94A3B8',
      accent: accent2,
    },
    {
      ...base,
      id: `${base.id}-tint`,
      name: `${base.name} · Soft Tint`,
      background: '#F4F7FB',
      surface: '#FFFFFF',
      primaryText: '#0F172A',
      secondaryText: '#475569',
      accent: base.accent,
    },
    {
      ...base,
      id: `${base.id}-bold`,
      name: `${base.name} · Warm Contrast`,
      background: '#FFFDF9',
      surface: '#F3EFE6',
      primaryText: '#1C1917',
      secondaryText: '#57534E',
      accent: accent3,
    },
  ];
}

export function getThemeBackgroundStyles(theme: ThemeSpec): DesignBackgroundStyle[] {
  const secondary = theme.chartPalette[1] ?? theme.accent;
  return [
    {
      id: 'bg-theme-solid',
      name: 'Theme Canvas',
      backgroundColor: theme.background,
      backgroundGradient: undefined,
      isDark: isDarkHex(theme.background),
    },
    {
      id: 'bg-theme-surface',
      name: 'Soft Surface',
      backgroundColor: theme.surface,
      backgroundGradient: undefined,
      isDark: isDarkHex(theme.surface),
    },
    {
      id: 'bg-sky-glow',
      name: 'Accent Glow',
      backgroundColor: theme.background,
      backgroundGradient: `radial-gradient(circle at 82% 18%, ${theme.accent}24 0%, ${theme.background} 65%)`,
      isDark: isDarkHex(theme.background),
    },
    {
      id: 'bg-diagonal-tint',
      name: 'Diagonal Wash',
      backgroundColor: theme.background,
      backgroundGradient: `linear-gradient(135deg, ${theme.background} 0%, ${theme.surface} 55%, ${theme.accent}1C 100%)`,
      isDark: isDarkHex(theme.background),
    },
    {
      id: 'bg-spotlight-dark',
      name: 'Executive Night',
      backgroundColor: '#0F172A',
      backgroundGradient: `radial-gradient(circle at 20% 15%, ${theme.accent}38 0%, #0F172A 68%)`,
      isDark: true,
    },
    {
      id: 'bg-rich-gradient',
      name: 'Bold Accent',
      backgroundColor: theme.accent,
      backgroundGradient: `linear-gradient(135deg, ${theme.accent} 0%, ${secondary} 100%)`,
      isDark: true,
    },
  ];
}

export function applyColorSchemeToPresentation(
  pres: Presentation,
  scheme: DesignColorScheme
): Presentation {
  const nextTheme: ThemeSpec = {
    ...pres.theme,
    name: `${pres.theme.name.split(' · ')[0]} · ${scheme.name}`,
    background: scheme.background,
    surface: scheme.surface,
    primaryText: scheme.primaryText,
    secondaryText: scheme.secondaryText,
    accent: scheme.accent,
    chartPalette: scheme.chartPalette,
  };

  return {
    ...pres,
    theme: nextTheme,
    slides: pres.slides.map((s) => applyThemeColorsToSlide(s, nextTheme)),
  };
}

export function applyThemeColorsToSlide(slide: Slide, theme: ThemeSpec): Slide {
  return {
    ...slide,
    backgroundColor: theme.background,
    backgroundGradient: undefined,
    elements: slide.elements.map((el) => {
      if (el.type === 'text') {
        return {
          ...el,
          color: theme.primaryText,
          backgroundColor: el.backgroundColor !== 'transparent' ? theme.surface : 'transparent',
        };
      }
      if (el.type === 'shape') {
        const isLine = el.shapeKind === 'line';
        const hasFill = el.fill !== 'transparent';
        return {
          ...el,
          fill: hasFill ? (el.width < 32 || el.height < 16 ? theme.accent : theme.surface) : 'transparent',
          stroke: isLine || el.strokeWidth > 0 ? theme.accent : el.stroke,
          labelColor: theme.primaryText,
        };
      }
      if (el.type === 'chart') {
        return {
          ...el,
          backgroundColor: theme.surface,
          textColor: theme.primaryText,
          series: el.series.map((sr, i) => ({
            ...sr,
            color: theme.chartPalette[i % theme.chartPalette.length],
          })),
        };
      }
      if (el.type === 'table') {
        return {
          ...el,
          headerBg: theme.accent,
          headerColor: '#FFFFFF',
          cellBg: theme.background,
          bandedBg: theme.surface,
          cellColor: theme.primaryText,
        };
      }
      return el;
    }),
  };
}

export function applyFontPairToPresentation(pres: Presentation, pair: DesignFontPair): Presentation {
  const nextTheme: ThemeSpec = {
    ...pres.theme,
    headingFont: pair.headingFont,
    bodyFont: pair.bodyFont,
  };

  return {
    ...pres,
    theme: nextTheme,
    slides: pres.slides.map((s) => ({
      ...s,
      elements: s.elements.map((el) =>
        el.type === 'text'
          ? {
              ...el,
              fontFamily: el.fontSize >= 22 ? pair.headingFont : pair.bodyFont,
            }
          : el
      ),
    })),
  };
}

export function applyEffectStyleToPresentation(
  pres: Presentation,
  effect: DesignEffectStyle
): Presentation {
  return {
    ...pres,
    slides: pres.slides.map((s) => ({
      ...s,
      elements: s.elements.map((el) => {
        if (el.type === 'shape') {
          const isAccentBar = el.width <= 20 || el.height <= 12;
          return {
            ...el,
            shadow: isAccentBar ? false : effect.shadow,
            strokeWidth: isAccentBar ? 0 : effect.strokeWidth,
            stroke:
              !isAccentBar && effect.strokeWidth > 0 && el.stroke === 'transparent'
                ? pres.theme.accent
                : el.stroke,
            cornerRadius: el.shapeKind === 'rounded' ? effect.cornerRadius : el.cornerRadius,
          };
        }
        if (el.type === 'image' || el.type === 'chart') {
          return {
            ...el,
            shadow: effect.shadow,
          };
        }
        return el;
      }),
    })),
  };
}
