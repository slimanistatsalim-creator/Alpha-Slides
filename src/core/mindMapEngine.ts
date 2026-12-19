import { ShapeElement, SlideElement, TextElement } from './types';

export type MindMapLayout = 'radial' | 'horizontal_ltr' | 'horizontal_rtl' | 'vertical';

export interface MindMapNode {
  id: string;
  label: string;
  children: MindMapNode[];
}

export interface MindMapPalette {
  id: string;
  label: string;
  centerBg: string;
  centerText: string;
  branchColors: string[];
  leafBg: string;
  leafBorder: string;
  leafText: string;
  lineColor: string;
}

export interface MindMapTemplate {
  id: string;
  title: string;
  titleAr: string;
  layout: MindMapLayout;
  root: MindMapNode;
}

export const MINDMAP_PALETTES: MindMapPalette[] = [
  {
    id: 'cobalt',
    label: 'Cobalt',
    centerBg: '#0F172A',
    centerText: '#FFFFFF',
    branchColors: ['#0B57D0', '#0284C7', '#059669', '#7C3AED', '#D97706', '#BE123C'],
    leafBg: '#F8FAFC',
    leafBorder: '#CBD5E1',
    leafText: '#1E293B',
    lineColor: '#94A3B8',
  },
  {
    id: 'emerald',
    label: 'Emerald',
    centerBg: '#064E3B',
    centerText: '#FFFFFF',
    branchColors: ['#047857', '#0D9488', '#0284C7', '#65A30D', '#B45309', '#4F46E5'],
    leafBg: '#ECFDF5',
    leafBorder: '#A7F3D0',
    leafText: '#064E3B',
    lineColor: '#6EE7B7',
  },
  {
    id: 'indigo',
    label: 'Royal Indigo',
    centerBg: '#1E1B4B',
    centerText: '#FFFFFF',
    branchColors: ['#4338CA', '#7C3AED', '#0284C7', '#DB2777', '#0F766E', '#D97706'],
    leafBg: '#EEF2FF',
    leafBorder: '#C7D2FE',
    leafText: '#1E1B4B',
    lineColor: '#A5B4FC',
  },
  {
    id: 'coral',
    label: 'Sunset Coral',
    centerBg: '#4C0519',
    centerText: '#FFFFFF',
    branchColors: ['#BE123C', '#EA580C', '#D97706', '#7C3AED', '#0F766E', '#0B57D0'],
    leafBg: '#FFF1F2',
    leafBorder: '#FECDD3',
    leafText: '#4C0519',
    lineColor: '#FDA4AF',
  },
  {
    id: 'slate',
    label: 'Executive Slate',
    centerBg: '#0F172A',
    centerText: '#FFFFFF',
    branchColors: ['#334155', '#475569', '#0B57D0', '#0F766E', '#64748B', '#1E293B'],
    leafBg: '#F1F5F9',
    leafBorder: '#CBD5E1',
    leafText: '#0F172A',
    lineColor: '#94A3B8',
  },
];

let mmCounter = 1;
export function nextMindMapId(prefix = 'mm'): string {
  mmCounter += 1;
  return `${prefix}_${mmCounter}_${Math.random().toString(36).slice(2, 6)}`;
}

function node(label: string, children: MindMapNode[] = []): MindMapNode {
  return { id: nextMindMapId('n'), label, children };
}

export const MINDMAP_TEMPLATES: MindMapTemplate[] = [
  {
    id: 'product_launch',
    title: 'Product Launch Plan',
    titleAr: 'خطة إطلاق منتج',
    layout: 'radial',
    root: node('Product Launch', [
      node('Research', [node('User Interviews'), node('Market Sizing')]),
      node('Build', [node('Core Features'), node('QA & Testing')]),
      node('Marketing', [node('Landing Page'), node('Launch Campaign')]),
      node('Sales', [node('Pricing Tiers'), node('Partner Enablement')]),
    ]),
  },
  {
    id: 'research_thesis',
    title: 'Academic Thesis Map',
    titleAr: 'خريطة بحث أكاديمي',
    layout: 'horizontal_ltr',
    root: node('Research Thesis', [
      node('Problem', [node('Research Gap'), node('Objectives')]),
      node('Literature', [node('Core Theories'), node('Prior Studies')]),
      node('Methodology', [node('Data Collection'), node('Statistical Model')]),
      node('Results', [node('Key Findings'), node('Implications')]),
    ]),
  },
  {
    id: 'business_strategy',
    title: 'Business Strategy',
    titleAr: 'استراتيجية الأعمال',
    layout: 'radial',
    root: node('2026 Strategy', [
      node('Growth', [node('New Markets'), node('Enterprise Tier')]),
      node('Product', [node('Automation'), node('UX Excellence')]),
      node('Operations', [node('Cost Efficiency'), node('Hiring Plan')]),
      node('Finance', [node('Gross Margin'), node('Runway Target')]),
    ]),
  },
  {
    id: 'software_arch',
    title: 'System Architecture',
    titleAr: 'معمارية الأنظمة',
    layout: 'vertical',
    root: node('Platform Architecture', [
      node('Frontend', [node('React SPA'), node('Design System')]),
      node('Backend', [node('API Gateway'), node('Auth Service')]),
      node('Data', [node('SQL Primary'), node('Cache Layer')]),
      node('DevOps', [node('CI/CD Pipeline'), node('Monitoring')]),
    ]),
  },
  {
    id: 'study_revision',
    title: 'Study & Exam Map',
    titleAr: 'خريطة مراجعة دراسية',
    layout: 'radial',
    root: node('Course Mastery', [
      node('Foundations', [node('Definitions'), node('Key Formulas')]),
      node('Core Topics', [node('Case Studies'), node('Diagrams')]),
      node('Practice', [node('Past Exams'), node('Flashcards')]),
      node('Review', [node('Weak Areas'), node('Summary Sheet')]),
    ]),
  },
  {
    id: 'arabic_strategy',
    title: 'Arabic Strategic Plan',
    titleAr: 'خطة العمل الاستراتيجية',
    layout: 'horizontal_rtl',
    root: node('الخطة الاستراتيجية', [
      node('الأهداف', [node('نمو المبيعات'), node('رضا العملاء')]),
      node('المبادرات', [node('التحول الرقمي'), node('تطوير المنتجات')]),
      node('الموارد', [node('بناء الفريق'), node('الميزانية')]),
      node('المتابعة', [node('مؤشرات الأداء'), node('مراجعة ربع سنوية')]),
    ]),
  },
];

export const MINDMAP_SAMPLE_SOURCES = {
  markdown: `# Digital Transformation
## Strategy
- Clear Vision
- Executive Buy-in
## Technology
- Cloud Migration
- Data Analytics
## People
- Team Training
- Agile Culture
## Governance
- Security Policy
- KPI Tracking`,
  csv: `Product Roadmap > Discovery > User Surveys
Product Roadmap > Discovery > Competitor Audit
Product Roadmap > Design > Wireframes
Product Roadmap > Design > Design Tokens
Product Roadmap > Engineering > API Layer
Product Roadmap > Engineering > QA Automation`,
  arabic: `# إطلاق المنصة الجديدة
## البحث والتخطيط
- دراسة السوق
- تحليل المنافسين
## التصميم والتطوير
- واجهة المستخدم
- اختبار الأداء
## التسويق
- حملة الإطلاق
- الشراكات`,
};

function countNodesRecursive(n: MindMapNode): number {
  return 1 + n.children.reduce((acc, ch) => acc + countNodesRecursive(ch), 0);
}

export function getMindMapStats(root: MindMapNode): { branches: number; totalNodes: number } {
  return {
    branches: root.children.length,
    totalNodes: countNodesRecursive(root),
  };
}

function normalizeJsonNode(obj: unknown): MindMapNode | null {
  if (typeof obj === 'string') return node(obj.trim());
  if (!obj || typeof obj !== 'object') return null;
  const rec = obj as Record<string, unknown>;
  const rawLabel = rec.label ?? rec.title ?? rec.name ?? rec.text ?? 'Topic';
  const label = String(rawLabel).trim() || 'Topic';
  const rawChildren = Array.isArray(rec.children)
    ? rec.children
    : Array.isArray(rec.nodes)
      ? rec.nodes
      : [];
  const children = rawChildren
    .map((c) => normalizeJsonNode(c))
    .filter((c): c is MindMapNode => Boolean(c));
  return node(label, children);
}

function parseOpml(xml: string): MindMapNode | null {
  if (!/<outline\b/i.test(xml)) return null;
  try {
    if (typeof DOMParser !== 'undefined') {
      const doc = new DOMParser().parseFromString(xml, 'text/xml');
      const convert = (el: Element): MindMapNode => {
        const text = el.getAttribute('text') || el.getAttribute('title') || 'Topic';
        const children = Array.from(el.children)
          .filter((c) => c.tagName.toLowerCase() === 'outline')
          .map(convert);
        return node(text.trim(), children);
      };
      const body = doc.querySelector('body');
      const tops = body
        ? Array.from(body.children).filter((c) => c.tagName.toLowerCase() === 'outline')
        : [];
      if (tops.length === 1) return convert(tops[0]);
      if (tops.length > 1) {
        const title = doc.querySelector('title')?.textContent?.trim() || 'Mind Map';
        return node(title, tops.map(convert));
      }
    }
  } catch {
    return null;
  }
  return null;
}

/**
 * Deterministically parses external text/outline formats into a MindMapNode tree:
 * - JSON ({ label/name/title, children })
 * - OPML XML (<outline text="...">)
 * - Markdown headings (#, ##, ###) and bullets (-, *, •)
 * - Indented outlines (spaces or tabs)
 * - Path / CSV lines (Root > Branch > Leaf or Root, Branch, Leaf)
 */
export function parseExternalSourceToMindMap(rawInput: string, fallbackTitle = 'Mind Map'): MindMapNode {
  const raw = rawInput.trim();
  if (!raw) {
    return node(fallbackTitle, [node('Branch 1', [node('Idea A')]), node('Branch 2', [node('Idea B')])]);
  }

  // 1. Try JSON
  if (raw.startsWith('{') || raw.startsWith('[')) {
    try {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) {
        const kids = parsed.map(normalizeJsonNode).filter((x): x is MindMapNode => Boolean(x));
        if (kids.length > 0) return node(fallbackTitle, kids);
      } else {
        const root = normalizeJsonNode(parsed);
        if (root) return root;
      }
    } catch {
      // fall through to text parsers
    }
  }

  // 2. Try OPML
  if (raw.includes('<outline')) {
    const opml = parseOpml(raw);
    if (opml) return opml;
  }

  const lines = raw
    .split(/\r?\n/)
    .map((l) => l.replace(/\t/g, '  '))
    .filter((l) => l.trim().length > 0);

  // 3. Try path format (A > B > C or A -> B -> C or CSV with >=2 commas)
  const pathCount = lines.filter((l) => /\s*(?:>|->|→|;)\s*/.test(l) || l.split(',').length >= 2).length;
  const hasMarkdownHeadings = lines.some((l) => /^#{1,4}\s+/.test(l.trim()));
  if (!hasMarkdownHeadings && pathCount >= Math.max(1, Math.floor(lines.length * 0.6))) {
    const rootMap = new Map<string, MindMapNode>();
    let firstRoot: string | null = null;
    for (const line of lines) {
      const sep = line.includes('>')
        ? /\s*>\s*/
        : line.includes('→')
          ? /\s*→\s*/
          : line.includes('->')
            ? /\s*->\s*/
            : line.includes(';')
              ? /\s*;\s*/
              : /\s*,\s*/;
      const parts = line
        .split(sep)
        .map((p) => p.replace(/^["']|["']$/g, '').trim())
        .filter(Boolean);
      if (parts.length === 0) continue;
      if (!firstRoot) firstRoot = parts[0];
      let parent: MindMapNode | undefined;
      for (let i = 0; i < parts.length; i++) {
        const part = parts[i];
        if (i === 0) {
          if (!rootMap.has(part)) rootMap.set(part, node(part));
          parent = rootMap.get(part);
        } else if (parent) {
          let child = parent.children.find((c) => c.label.toLowerCase() === part.toLowerCase());
          if (!child) {
            child = node(part);
            parent.children.push(child);
          }
          parent = child;
        }
      }
    }
    const roots = Array.from(rootMap.values());
    if (roots.length === 1) return roots[0];
    if (roots.length > 1) return node(fallbackTitle, roots);
  }

  // 4. Parse Markdown headings / numbered / bullets / indentation
  const entries: { depth: number; label: string }[] = [];
  for (const line of lines) {
    const headingMatch = line.match(/^(#{1,6})\s+(.*)$/);
    if (headingMatch) {
      entries.push({ depth: headingMatch[1].length - 1, label: headingMatch[2].trim() });
      continue;
    }
    const leadingSpaces = (line.match(/^(\s*)/)?.[1] ?? '').length;
    const cleaned = line
      .trim()
      .replace(/^[-*•+]\s+/, '')
      .replace(/^\d+(?:\.\d+)*[.)]\s+/, '')
      .trim();
    if (!cleaned) continue;
    const baseDepth = hasMarkdownHeadings ? 2 : 0;
    const isBullet = /^[-*•+]\s+/.test(line.trim()) || /^\d+[.)]\s+/.test(line.trim());
    const depth = baseDepth + Math.floor(leadingSpaces / 2) + (isBullet && !hasMarkdownHeadings && leadingSpaces === 0 ? 1 : 0);
    entries.push({ depth, label: cleaned });
  }

  if (entries.length === 0) return node(fallbackTitle);

  const rootLabel = entries[0].depth === 0 ? entries[0].label : fallbackTitle;
  const startIdx = entries[0].depth === 0 ? 1 : 0;
  const rootNode = node(rootLabel);
  const stack: { depth: number; node: MindMapNode }[] = [{ depth: -1, node: rootNode }];

  for (let i = startIdx; i < entries.length; i++) {
    const entry = entries[i];
    const newNode = node(entry.label);
    while (stack.length > 1 && stack[stack.length - 1].depth >= entry.depth) {
      stack.pop();
    }
    stack[stack.length - 1].node.children.push(newNode);
    stack.push({ depth: entry.depth, node: newNode });
  }

  return rootNode;
}

function makeShape(opts: Partial<ShapeElement> & Pick<ShapeElement, 'x' | 'y' | 'width' | 'height' | 'fill' | 'stroke'>): ShapeElement {
  return {
    id: nextMindMapId('mms'),
    type: 'shape',
    shapeKind: opts.shapeKind ?? 'rounded',
    rotation: 0,
    opacity: 1,
    zIndex: opts.zIndex ?? 2,
    strokeWidth: opts.strokeWidth ?? 1.5,
    cornerRadius: opts.cornerRadius ?? 12,
    ...opts,
  };
}

function makeText(opts: Partial<TextElement> & Pick<TextElement, 'x' | 'y' | 'width' | 'height' | 'text' | 'color'>): TextElement {
  const isArabic = /[\u0600-\u06FF]/.test(opts.text);
  return {
    id: nextMindMapId('mmt'),
    type: 'text',
    rotation: 0,
    opacity: 1,
    zIndex: opts.zIndex ?? 4,
    fontFamily: isArabic ? 'Cairo' : opts.fontFamily ?? 'DM Sans',
    fontSize: opts.fontSize ?? 13,
    fontWeight: opts.fontWeight ?? '600',
    italic: false,
    underline: false,
    backgroundColor: 'transparent',
    align: opts.align ?? 'center',
    listStyle: 'none',
    lineHeight: 1.2,
    textDirection: isArabic ? 'rtl' : opts.textDirection ?? 'ltr',
    ...opts,
  };
}

function makeConnector(x1: number, y1: number, x2: number, y2: number, color: string, groupId: string, zIndex: number): ShapeElement {
  const dx = x2 - x1;
  const dy = y2 - y1;
  const len = Math.max(8, Math.hypot(dx, dy));
  const angleDeg = (Math.atan2(dy, dx) * 180) / Math.PI;
  const cx = (x1 + x2) / 2;
  const cy = (y1 + y2) / 2;
  return {
    id: nextMindMapId('mmc'),
    type: 'shape',
    groupId,
    shapeKind: 'line',
    x: Math.round(cx - len / 2),
    y: Math.round(cy - 1),
    width: Math.round(len),
    height: 2,
    rotation: Number(angleDeg.toFixed(2)),
    opacity: 0.9,
    zIndex,
    fill: color,
    stroke: color,
    strokeWidth: 2,
    cornerRadius: 0,
  };
}

/**
 * Generates editable native-vector Shape + Line Connector + Text elements
 * representing the Mind Map, calibrated cleanly to slide dimensions.
 */
export function buildMindMapElements(opts: {
  root: MindMapNode;
  layout: MindMapLayout;
  paletteId: string;
  canvasWidth: number;
  canvasHeight: number;
  baseZ: number;
}): SlideElement[] {
  const pal = MINDMAP_PALETTES.find((p) => p.id === opts.paletteId) ?? MINDMAP_PALETTES[0];
  const { canvasWidth: cw, canvasHeight: ch, baseZ, root, layout } = opts;
  const groupId = nextMindMapId('mmgrp');
  const els: SlideElement[] = [];

  const branches = root.children.slice(0, 6);
  const centerW = 190;
  const centerH = 68;
  const branchW = 148;
  const branchH = 44;
  const leafW = 132;
  const leafH = 30;

  const addNodeBox = (
    cx: number,
    cy: number,
    w: number,
    h: number,
    text: string,
    fill: string,
    stroke: string,
    textColor: string,
    fontSize: number,
    fontWeight: '400' | '500' | '600' | '700',
    radius: number,
    z: number
  ) => {
    els.push(
      makeShape({
        groupId,
        x: Math.round(cx - w / 2),
        y: Math.round(cy - h / 2),
        width: w,
        height: h,
        fill,
        stroke,
        strokeWidth: fill === pal.leafBg ? 1.2 : 0,
        cornerRadius: radius,
        shadow: z >= baseZ + 2,
        zIndex: z,
      }),
      makeText({
        groupId,
        x: Math.round(cx - w / 2 + 8),
        y: Math.round(cy - h / 2 + 4),
        width: w - 16,
        height: h - 8,
        text,
        color: textColor,
        fontSize,
        fontWeight,
        align: 'center',
        zIndex: z + 1,
      })
    );
  };

  if (layout === 'vertical') {
    const rootX = cw / 2;
    const rootY = 82;
    const branchY = 224;
    const usableW = cw - 80;
    const stepX = branches.length > 0 ? usableW / branches.length : usableW;

    branches.forEach((br, bi) => {
      const bx = 40 + stepX * bi + stepX / 2;
      const bColor = pal.branchColors[bi % pal.branchColors.length];
      els.push(makeConnector(rootX, rootY + centerH / 2 - 4, bx, branchY - branchH / 2 + 4, bColor, groupId, baseZ));

      const kids = br.children.slice(0, 4);
      kids.forEach((leaf, li) => {
        const ly = 310 + li * 48;
        els.push(makeConnector(bx, branchY + branchH / 2, bx, ly - leafH / 2, pal.lineColor, groupId, baseZ));
        addNodeBox(bx, ly, Math.min(leafW, Math.max(96, stepX - 18)), leafH, leaf.label, pal.leafBg, pal.leafBorder, pal.leafText, 11, '500', 8, baseZ + 2);
      });

      addNodeBox(bx, branchY, Math.min(branchW, Math.max(106, stepX - 14)), branchH, br.label, bColor, 'transparent', '#FFFFFF', 12.5, '700', 12, baseZ + 3);
    });

    addNodeBox(rootX, rootY, centerW + 24, centerH, root.label, pal.centerBg, 'transparent', pal.centerText, 17, '700', 16, baseZ + 4);
    return els;
  }

  if (layout === 'horizontal_ltr' || layout === 'horizontal_rtl') {
    const rtl = layout === 'horizontal_rtl';
    const rootX = rtl ? cw - 135 : 135;
    const rootY = ch / 2;
    const branchX = rtl ? cw - 390 : 390;
    const leafX = rtl ? 150 : cw - 150;
    const usableH = ch - 90;
    const stepY = branches.length > 0 ? usableH / branches.length : usableH;

    branches.forEach((br, bi) => {
      const by = 45 + stepY * bi + stepY / 2;
      const bColor = pal.branchColors[bi % pal.branchColors.length];
      els.push(
        makeConnector(
          rtl ? rootX - centerW / 2 : rootX + centerW / 2,
          rootY,
          rtl ? branchX + branchW / 2 : branchX - branchW / 2,
          by,
          bColor,
          groupId,
          baseZ
        )
      );

      const kids = br.children.slice(0, 3);
      const spread = Math.min(stepY * 0.8, Math.max(38, kids.length * 34));
      kids.forEach((leaf, li) => {
        const ly = kids.length === 1 ? by : by - spread / 2 + (li / (kids.length - 1)) * spread;
        els.push(
          makeConnector(
            rtl ? branchX - branchW / 2 : branchX + branchW / 2,
            by,
            rtl ? leafX + leafW / 2 + 8 : leafX - leafW / 2 - 8,
            ly,
            pal.lineColor,
            groupId,
            baseZ
          )
        );
        addNodeBox(leafX, ly, leafW + 32, 28, leaf.label, pal.leafBg, pal.leafBorder, pal.leafText, 11, '500', 8, baseZ + 2);
      });

      addNodeBox(branchX, by, branchW, Math.min(branchH, Math.max(34, stepY - 12)), br.label, bColor, 'transparent', '#FFFFFF', 12.5, '700', 12, baseZ + 3);
    });

    addNodeBox(rootX, rootY, centerW, centerH, root.label, pal.centerBg, 'transparent', pal.centerText, 16, '700', 16, baseZ + 4);
    return els;
  }

  // Default: radial balanced (branches split left & right)
  const rootX = cw / 2;
  const rootY = ch / 2;
  const leftBranches = branches.filter((_, i) => i % 2 === 1);
  const rightBranches = branches.filter((_, i) => i % 2 === 0);

  const layoutSide = (sideBranches: MindMapNode[], side: 'left' | 'right', offsetColor: number) => {
    const isLeft = side === 'left';
    const bx = isLeft ? cw * 0.255 : cw * 0.745;
    const lx = isLeft ? 88 : cw - 88;
    const usableH = ch - 88;
    const stepY = sideBranches.length > 0 ? usableH / sideBranches.length : usableH;

    sideBranches.forEach((br, idx) => {
      const by = 44 + stepY * idx + stepY / 2;
      const bColor = pal.branchColors[(idx * 2 + offsetColor) % pal.branchColors.length];
      els.push(makeConnector(rootX, rootY, bx, by, bColor, groupId, baseZ));

      const kids = br.children.slice(0, 3);
      const spread = Math.min(stepY * 0.68, Math.max(36, kids.length * 36));
      kids.forEach((leaf, li) => {
        const ly = kids.length === 1 ? by : by - spread / 2 + (li / (kids.length - 1)) * spread;
        els.push(
          makeConnector(
            isLeft ? bx - branchW / 2 : bx + branchW / 2,
            by,
            isLeft ? lx + leafW / 2 - 4 : lx - leafW / 2 + 4,
            ly,
            pal.lineColor,
            groupId,
            baseZ
          )
        );
        addNodeBox(lx, ly, leafW - 6, 28, leaf.label, pal.leafBg, pal.leafBorder, pal.leafText, 11, '500', 8, baseZ + 2);
      });

      addNodeBox(bx, by, branchW - 8, 42, br.label, bColor, 'transparent', '#FFFFFF', 12.5, '700', 12, baseZ + 3);
    });
  };

  layoutSide(rightBranches, 'right', 0);
  layoutSide(leftBranches, 'left', 1);
  addNodeBox(rootX, rootY, centerW, centerH, root.label, pal.centerBg, 'transparent', pal.centerText, 16, '700', 999, baseZ + 4);
  return els;
}
