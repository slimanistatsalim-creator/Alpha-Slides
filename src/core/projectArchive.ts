import { Presentation } from './types';

export interface ArchivedProjectEntry {
  id: string;
  title: string;
  aspectRatio: string;
  themeId: string;
  slideCount: number;
  dataJson: string;
  createdAt?: string;
  updatedAt?: string;
}

export interface ProjectArchiveBundle {
  format: 'alpha-slides-archive';
  version: 1;
  exportedAt: string;
  count: number;
  projects: ArchivedProjectEntry[];
}

export function buildSafeProjectFilename(title: string, extension: string): string {
  const ext = String(extension || 'json').replace(/^\.+/, '');
  const clean = String(title || 'presentation')
    .trim()
    .replace(/[<>:"/\\|?*\x00-\x1F]+/g, '_')
    .replace(/\s+/g, '_')
    .slice(0, 80)
    .replace(/^_+|_+$/g, '');
  return `${clean || 'presentation'}.${ext}`;
}

export function makeSafeProjectId(prefix = 'pres'): string {
  const safePrefix = prefix.replace(/[^a-zA-Z0-9_-]/g, '') || 'pres';
  const rand = Math.random().toString(36).slice(2, 8);
  return `${safePrefix}_${Date.now().toString(36)}_${rand}`.slice(0, 72);
}

export function isValidPresentationObject(value: unknown): value is Presentation {
  if (!value || typeof value !== 'object') return false;
  const p = value as Record<string, unknown>;
  return (
    typeof p.title === 'string' &&
    Array.isArray(p.slides) &&
    p.slides.length > 0 &&
    Boolean(p.dimensions && typeof p.dimensions === 'object') &&
    Boolean(p.theme && typeof p.theme === 'object')
  );
}

export function createProjectArchiveBundle(
  projects: ArchivedProjectEntry[]
): ProjectArchiveBundle {
  return {
    format: 'alpha-slides-archive',
    version: 1,
    exportedAt: new Date().toISOString(),
    count: projects.length,
    projects,
  };
}

/**
 * Parses either a single Presentation (.rps.json) file OR an Alpha Slides
 * multi-project archive bundle containing multiple previous projects.
 */
export function parseProjectImportFile(rawText: string): Presentation[] {
  const parsed = JSON.parse(rawText) as unknown;
  if (!parsed || typeof parsed !== 'object') {
    throw new Error('Invalid project file format.');
  }

  const record = parsed as Record<string, unknown>;

  if (record.format === 'alpha-slides-archive' && Array.isArray(record.projects)) {
    const out: Presentation[] = [];
    for (const entry of record.projects) {
      if (!entry || typeof entry !== 'object') continue;
      const e = entry as Record<string, unknown>;
      const rawJson = typeof e.dataJson === 'string' ? e.dataJson : null;
      const pres = rawJson ? (JSON.parse(rawJson) as unknown) : e;
      if (isValidPresentationObject(pres)) {
        out.push({
          ...pres,
          id:
            typeof pres.id === 'string' && /^[a-zA-Z0-9_-]{1,80}$/.test(pres.id)
              ? pres.id
              : makeSafeProjectId('imp'),
        });
      }
    }
    if (out.length === 0) {
      throw new Error('Archive file contains no valid presentations.');
    }
    return out;
  }

  if (isValidPresentationObject(parsed)) {
    return [
      {
        ...parsed,
        id:
          typeof parsed.id === 'string' && /^[a-zA-Z0-9_-]{1,80}$/.test(parsed.id)
            ? parsed.id
            : makeSafeProjectId('imp'),
      },
    ];
  }

  throw new Error('Unsupported file. Choose a .rps.json presentation or archive backup.');
}

export function triggerJsonDownload(payload: unknown, filename: string): void {
  const json = typeof payload === 'string' ? payload : JSON.stringify(payload, null, 2);
  const blob = new Blob([json], { type: 'application/json;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1500);
}
