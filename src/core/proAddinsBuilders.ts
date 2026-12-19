import { nextId } from './templates';
import {
  ChartElement,
  ImageElement,
  ShapeElement,
  SlideDimensions,
  SlideElement,
  TableElement,
  TextElement,
  ThemeSpec,
} from './types';

function makeTxt(
  x: number,
  y: number,
  width: number,
  height: number,
  text: string,
  opts: Partial<TextElement> = {}
): TextElement {
  return {
    id: nextId('txt'),
    type: 'text',
    x,
    y,
    width,
    height,
    rotation: 0,
    opacity: 1,
    zIndex: opts.zIndex ?? 3,
    text,
    fontFamily: opts.fontFamily ?? 'Inter',
    fontSize: opts.fontSize ?? 16,
    fontWeight: opts.fontWeight ?? '600',
    italic: opts.italic ?? false,
    underline: opts.underline ?? false,
    color: opts.color ?? '#0F172A',
    backgroundColor: opts.backgroundColor ?? 'transparent',
    align: opts.align ?? 'left',
    listStyle: opts.listStyle ?? 'none',
    lineHeight: opts.lineHeight ?? 1.35,
    ...opts,
  };
}

function makeBox(
  x: number,
  y: number,
  width: number,
  height: number,
  opts: Partial<ShapeElement> = {}
): ShapeElement {
  return {
    id: nextId('shape'),
    type: 'shape',
    shapeKind: opts.shapeKind ?? 'rounded',
    x,
    y,
    width,
    height,
    rotation: opts.rotation ?? 0,
    opacity: opts.opacity ?? 1,
    zIndex: opts.zIndex ?? 1,
    fill: opts.fill ?? '#F8FAFC',
    stroke: opts.stroke ?? '#CBD5E1',
    strokeWidth: opts.strokeWidth ?? 1,
    cornerRadius: opts.cornerRadius ?? 14,
    ...opts,
  };
}

function headerBar(
  title: string,
  subtitle: string,
  accent: string,
  theme: ThemeSpec,
  dims: SlideDimensions,
  baseZ: number,
  isRtl = false
): SlideElement[] {
  const align = isRtl ? 'right' : 'left';
  const dir = isRtl ? 'rtl' : 'ltr';
  const fontH = isRtl ? 'Cairo' : theme.headingFont;
  const fontB = isRtl ? 'Tajawal' : theme.bodyFont;
  return [
    makeBox(isRtl ? dims.width - 196 : 56, 32, 140, 26, {
      shapeKind: 'pill',
      fill: accent,
      stroke: 'transparent',
      strokeWidth: 0,
      label: subtitle.toUpperCase(),
      labelColor: '#FFFFFF',
      labelSize: 10,
      zIndex: baseZ + 2,
    }),
    makeTxt(56, 62, dims.width - 112, 38, title, {
      fontFamily: fontH,
      fontSize: 25,
      fontWeight: '700',
      color: theme.primaryText,
      align,
      textDirection: dir,
      zIndex: baseZ + 2,
    }),
  ];
}

// 1. Finance: P&L Financial Snapshot
export function buildPnLStatementElements(
  theme: ThemeSpec,
  dims: SlideDimensions,
  baseZ: number
): SlideElement[] {
  const w = dims.width - 112;
  const table: TableElement = {
    id: nextId('tbl'),
    type: 'table',
    x: 56,
    y: 178,
    width: w,
    height: 292,
    rotation: 0,
    opacity: 1,
    zIndex: baseZ + 3,
    rows: [
      ['Line Item ($K)', 'FY25 Actual', 'FY26 Plan', 'YoY Δ', '% Margin'],
      ['Total Revenue', '$12,400', '$16,850', '+35.9%', '100.0%'],
      ['Cost of Revenue (COGS)', '$3,100', '$3,875', '+25.0%', '23.0%'],
      ['Gross Profit', '$9,300', '$12,975', '+39.5%', '77.0%'],
      ['Operating Expenses', '$7,150', '$8,920', '+24.8%', '52.9%'],
      ['EBITDA', '$2,150', '$4,055', '+88.6%', '24.1%'],
    ],
    headerRow: true,
    bandedRows: true,
    bandedBg: '#F1F5F9',
    headerBg: '#0F766E',
    headerColor: '#FFFFFF',
    cellBg: '#FFFFFF',
    cellColor: '#0F172A',
    borderColor: '#CBD5E1',
    fontSize: 13,
  };
  const kpis = [
    { label: 'Gross Margin', val: '77.0%', delta: '+2.0 pts YoY', color: '#0F766E' },
    { label: 'EBITDA Margin', val: '24.1%', delta: '+6.8 pts YoY', color: '#0B57D0' },
    { label: 'Net Revenue Growth', val: '+35.9%', delta: 'Ahead of plan', color: '#059669' },
  ];
  const cardGap = 16;
  const cardW = Math.round((w - cardGap * 2) / 3);
  const kpiEls = kpis.flatMap((k, i) => {
    const x = 56 + i * (cardW + cardGap);
    return [
      makeBox(x, 108, cardW, 58, {
        fill: '#F8FAFC',
        stroke: '#CBD5E1',
        cornerRadius: 12,
        zIndex: baseZ + 2,
      }),
      makeTxt(x + 14, 114, cardW - 28, 18, k.label, {
        fontFamily: theme.bodyFont,
        fontSize: 11,
        fontWeight: '600',
        color: '#64748B',
        zIndex: baseZ + 3,
      }),
      makeTxt(x + 14, 132, cardW * 0.5, 28, k.val, {
        fontFamily: theme.headingFont,
        fontSize: 22,
        fontWeight: '700',
        color: k.color,
        zIndex: baseZ + 3,
      }),
      makeTxt(x + cardW * 0.52, 138, cardW * 0.44, 20, k.delta, {
        fontFamily: theme.bodyFont,
        fontSize: 11,
        fontWeight: '500',
        color: '#475569',
        align: 'right',
        zIndex: baseZ + 3,
      }),
    ];
  });
  return [
    ...headerBar('Profit & Loss Financial Snapshot', 'Finance & P&L', '#0F766E', theme, dims, baseZ),
    ...kpiEls,
    table,
  ];
}

// 2. Finance: SaaS Unit Economics & Runway
export function buildUnitEconomicsElements(
  theme: ThemeSpec,
  dims: SlideDimensions,
  baseZ: number
): SlideElement[] {
  const totalW = dims.width - 112;
  const kpis = [
    { label: 'LTV : CAC Ratio', value: '4.8x', sub: 'Target ≥ 3.0x', accent: '#059669' },
    { label: 'CAC Payback', value: '11.2 mo', sub: 'Down 2.4 mo', accent: '#0284C7' },
    { label: 'Net Dollar Retention', value: '118%', sub: 'Enterprise tier', accent: '#4F46E5' },
    { label: 'Cash Runway', value: '26 mo', sub: '$180K net burn', accent: '#D97706' },
  ];
  const gap = 14;
  const cw = Math.round((totalW - gap * 3) / 4);
  const cards = kpis.flatMap((k, i) => {
    const x = 56 + i * (cw + gap);
    return [
      makeBox(x, 110, cw, 92, {
        fill: '#FFFFFF',
        stroke: '#CBD5E1',
        cornerRadius: 14,
        zIndex: baseZ + 2,
      }),
      makeTxt(x + 14, 122, cw - 28, 18, k.label, {
        fontFamily: theme.bodyFont,
        fontSize: 11,
        fontWeight: '600',
        color: '#64748B',
        zIndex: baseZ + 3,
      }),
      makeTxt(x + 14, 144, cw - 28, 32, k.value, {
        fontFamily: theme.headingFont,
        fontSize: 27,
        fontWeight: '700',
        color: k.accent,
        zIndex: baseZ + 3,
      }),
      makeTxt(x + 14, 178, cw - 28, 18, k.sub, {
        fontFamily: theme.bodyFont,
        fontSize: 11,
        fontWeight: '400',
        color: '#475569',
        zIndex: baseZ + 3,
      }),
    ];
  });
  const chart: ChartElement = {
    id: nextId('chart'),
    type: 'chart',
    chartType: 'bar',
    x: 56,
    y: 222,
    width: totalW,
    height: 254,
    rotation: 0,
    opacity: 1,
    zIndex: baseZ + 3,
    title: 'Monthly ARR Growth vs Net Burn ($K)',
    labels: ['Q1', 'Q2', 'Q3', 'Q4', 'Q1+1', 'Q2+1'],
    series: [
      { name: 'MRR ($K)', color: '#059669', values: [240, 310, 395, 480, 575, 680] },
      { name: 'Net Burn ($K)', color: '#DC2626', values: [220, 205, 180, 145, 95, 40] },
    ],
    showLegend: true,
    showGrid: true,
    backgroundColor: '#FFFFFF',
    textColor: '#0F172A',
  };
  return [
    ...headerBar('SaaS Unit Economics & Runway', 'CFO Metrics', '#059669', theme, dims, baseZ),
    ...cards,
    chart,
  ];
}

// 3. Finance: Budget vs Actual Variance
export function buildBudgetVarianceElements(
  theme: ThemeSpec,
  dims: SlideDimensions,
  baseZ: number
): SlideElement[] {
  const totalW = dims.width - 112;
  const table: TableElement = {
    id: nextId('tbl'),
    type: 'table',
    x: 56,
    y: 116,
    width: Math.round(totalW * 0.56),
    height: 344,
    rotation: 0,
    opacity: 1,
    zIndex: baseZ + 3,
    rows: [
      ['Department', 'Budget', 'Actual', 'Variance'],
      ['Engineering', '$620K', '$598K', '-$22K (Fav)'],
      ['Sales & GTM', '$480K', '$515K', '+$35K (Over)'],
      ['Marketing', '$310K', '$296K', '-$14K (Fav)'],
      ['People & HR', '$190K', '$188K', '-$2K (Fav)'],
      ['G&A / Legal', '$140K', '$134K', '-$6K (Fav)'],
    ],
    headerRow: true,
    bandedRows: true,
    bandedBg: '#F8FAFC',
    headerBg: '#1E3A8A',
    headerColor: '#FFFFFF',
    cellBg: '#FFFFFF',
    cellColor: '#0F172A',
    borderColor: '#CBD5E1',
    fontSize: 12,
  };
  const chart: ChartElement = {
    id: nextId('chart'),
    type: 'chart',
    chartType: 'bar',
    x: 56 + Math.round(totalW * 0.56) + 20,
    y: 116,
    width: Math.round(totalW * 0.44) - 20,
    height: 344,
    rotation: 0,
    opacity: 1,
    zIndex: baseZ + 3,
    title: 'Budget vs Actual ($K)',
    labels: ['Eng', 'Sales', 'Mktg', 'HR', 'G&A'],
    series: [
      { name: 'Budget', color: '#94A3B8', values: [620, 480, 310, 190, 140] },
      { name: 'Actual', color: '#1E3A8A', values: [598, 515, 296, 188, 134] },
    ],
    showLegend: true,
    showGrid: true,
    backgroundColor: '#FFFFFF',
    textColor: '#0F172A',
  };
  return [
    ...headerBar('Budget vs Actual Variance Review', 'FP&A Audit', '#1E3A8A', theme, dims, baseZ),
    table,
    chart,
  ];
}

// 4. Marketing & Sales: Sales Pipeline & Forecast
export function buildSalesPipelineElements(
  theme: ThemeSpec,
  dims: SlideDimensions,
  baseZ: number
): SlideElement[] {
  const stages = [
    { name: 'MQL Leads', count: '1,420', val: '$8.5M', wPct: 1, color: '#1D4ED8' },
    { name: 'SQL Qualified', count: '485', val: '$5.2M', wPct: 0.84, color: '#2563EB' },
    { name: 'Demo / Proposal', count: '164', val: '$3.4M', wPct: 0.68, color: '#0284C7' },
    { name: 'Negotiation', count: '58', val: '$1.85M', wPct: 0.54, color: '#0D9488' },
    { name: 'Closed Won', count: '29', val: '$960K', wPct: 0.4, color: '#059669' },
  ];
  const maxW = Math.round((dims.width - 112) * 0.54);
  const startY = 122;
  const rowH = 58;
  const funnelEls = stages.flatMap((s, i) => {
    const bw = Math.round(maxW * s.wPct);
    const x = 56 + Math.round((maxW - bw) / 2);
    const y = startY + i * (rowH + 10);
    return [
      makeBox(x, y, bw, rowH, {
        fill: s.color,
        stroke: 'transparent',
        strokeWidth: 0,
        cornerRadius: 12,
        zIndex: baseZ + 2,
      }),
      makeTxt(x + 14, y + 10, bw - 28, 20, s.name, {
        fontFamily: theme.headingFont,
        fontSize: 13,
        fontWeight: '700',
        color: '#FFFFFF',
        align: 'center',
        zIndex: baseZ + 3,
      }),
      makeTxt(x + 14, y + 30, bw - 28, 20, `${s.count} deals · ${s.val}`, {
        fontFamily: theme.bodyFont,
        fontSize: 12,
        fontWeight: '500',
        color: '#F1F5F9',
        align: 'center',
        zIndex: baseZ + 3,
      }),
    ];
  });
  const rightX = 56 + maxW + 24;
  const rightW = dims.width - 56 - rightX;
  const table: TableElement = {
    id: nextId('tbl'),
    type: 'table',
    x: rightX,
    y: 122,
    width: rightW,
    height: 332,
    rotation: 0,
    opacity: 1,
    zIndex: baseZ + 3,
    rows: [
      ['Sales Metric', 'Current', 'Target'],
      ['Quarterly Quota', '$960K', '$1.1M'],
      ['Win Rate (SQL→Won)', '24.6%', '25.0%'],
      ['Avg Deal Size (ACV)', '$33.1K', '$30.0K'],
      ['Sales Cycle Length', '38 days', '42 days'],
      ['Pipeline Coverage', '3.5x', '3.0x'],
    ],
    headerRow: true,
    bandedRows: true,
    bandedBg: '#F0F9FF',
    headerBg: '#0284C7',
    headerColor: '#FFFFFF',
    cellBg: '#FFFFFF',
    cellColor: '#0F172A',
    borderColor: '#CBD5E1',
    fontSize: 12,
  };
  return [
    ...headerBar('Sales Pipeline & Revenue Forecast', 'CRM Funnel', '#2563EB', theme, dims, baseZ),
    ...funnelEls,
    table,
  ];
}

// 5. Marketing: Buyer Persona & ICP Card
export function buildCustomerPersonaElements(
  theme: ThemeSpec,
  dims: SlideDimensions,
  baseZ: number
): SlideElement[] {
  const avatarSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120">
    <rect width="120" height="120" rx="28" fill="#EFF6FF"/>
    <circle cx="60" cy="46" r="22" fill="#2563EB"/>
    <path d="M24 108 C24 84 40 74 60 74 C80 74 96 84 96 108 Z" fill="#1E40AF"/>
  </svg>`;
  const avatarImg: ImageElement = {
    id: nextId('img'),
    type: 'image',
    x: 80,
    y: 138,
    width: 96,
    height: 96,
    rotation: 0,
    opacity: 1,
    zIndex: baseZ + 3,
    src: `data:image/svg+xml;charset=utf-8,${encodeURIComponent(avatarSvg)}`,
    alt: 'Buyer Persona Avatar',
    objectFit: 'contain',
    borderRadius: 20,
  };
  const leftW = 290;
  const rightX = 56 + leftW + 20;
  const rightW = dims.width - 56 - rightX;
  const halfH = 166;
  const quadrants = [
    { x: rightX, y: 116, title: 'Core Goals', body: '• Cut reporting turnaround by 50%\n• Standardize executive board decks\n• Empower cross-team adoption', color: '#059669' },
    { x: rightX + Math.round((rightW - 14) / 2) + 14, y: 116, title: 'Key Pain Points', body: '• Slow manual slide formatting\n• Inconsistent brand typography\n• Fragmented chart & spreadsheet tools', color: '#DC2626' },
    { x: rightX, y: 116 + halfH + 14, title: 'Buying Triggers', body: '• Quarterly board or investor cycle\n• Team expansion past 25 seats\n• Compliance & audit mandates', color: '#2563EB' },
    { x: rightX + Math.round((rightW - 14) / 2) + 14, y: 116 + halfH + 14, title: 'Preferred Channels', body: '• Peer referrals & LinkedIn briefs\n• Interactive product sandboxes\n• Live ROI executive workshops', color: '#7C3AED' },
  ];
  const qw = Math.round((rightW - 14) / 2);
  return [
    ...headerBar('Target Buyer Persona & ICP Profile', 'Marketing ICP', '#7C3AED', theme, dims, baseZ),
    makeBox(56, 116, leftW, 346, {
      fill: '#FFFFFF',
      stroke: '#CBD5E1',
      cornerRadius: 16,
      zIndex: baseZ + 2,
    }),
    avatarImg,
    makeTxt(76, 250, leftW - 40, 28, 'Nadia Mansouri', {
      fontFamily: theme.headingFont,
      fontSize: 20,
      fontWeight: '700',
      color: '#0F172A',
      zIndex: baseZ + 3,
    }),
    makeTxt(76, 278, leftW - 40, 22, 'VP of Operations & Strategy', {
      fontFamily: theme.bodyFont,
      fontSize: 13,
      fontWeight: '600',
      color: '#2563EB',
      zIndex: baseZ + 3,
    }),
    makeTxt(76, 314, leftW - 40, 128, 'Company: 200–1,000 staff\nBudget Owner: Yes ($25K–$80K)\nLocation: EMEA & GCC\nQuote: "Give my team speed without sacrificing polish."', {
      fontFamily: theme.bodyFont,
      fontSize: 12.5,
      fontWeight: '400',
      color: '#475569',
      lineHeight: 1.55,
      zIndex: baseZ + 3,
    }),
    ...quadrants.flatMap((q) => [
      makeBox(q.x, q.y, qw, halfH, {
        fill: '#F8FAFC',
        stroke: '#CBD5E1',
        cornerRadius: 14,
        zIndex: baseZ + 2,
      }),
      makeTxt(q.x + 16, q.y + 14, qw - 32, 24, q.title, {
        fontFamily: theme.headingFont,
        fontSize: 14,
        fontWeight: '700',
        color: q.color,
        zIndex: baseZ + 3,
      }),
      makeTxt(q.x + 16, q.y + 44, qw - 32, halfH - 56, q.body, {
        fontFamily: theme.bodyFont,
        fontSize: 12.5,
        fontWeight: '400',
        color: '#334155',
        lineHeight: 1.5,
        zIndex: baseZ + 3,
      }),
    ]),
  ];
}

// 6. Marketing: Multi-Channel Campaign ROI
export function buildCampaignRoiElements(
  theme: ThemeSpec,
  dims: SlideDimensions,
  baseZ: number
): SlideElement[] {
  const totalW = dims.width - 112;
  const chart: ChartElement = {
    id: nextId('chart'),
    type: 'chart',
    chartType: 'bar',
    x: 56,
    y: 116,
    width: Math.round(totalW * 0.52),
    height: 342,
    rotation: 0,
    opacity: 1,
    zIndex: baseZ + 3,
    title: 'Channel Spend vs Attributed Revenue ($K)',
    labels: ['Search', 'Social', 'Email', 'Events', 'Content'],
    series: [
      { name: 'Spend', color: '#94A3B8', values: [48, 36, 12, 42, 22] },
      { name: 'Revenue', color: '#DB2777', values: [184, 118, 96, 145, 132] },
    ],
    showLegend: true,
    showGrid: true,
    backgroundColor: '#FFFFFF',
    textColor: '#0F172A',
  };
  const table: TableElement = {
    id: nextId('tbl'),
    type: 'table',
    x: 56 + Math.round(totalW * 0.52) + 18,
    y: 116,
    width: Math.round(totalW * 0.48) - 18,
    height: 342,
    rotation: 0,
    opacity: 1,
    zIndex: baseZ + 3,
    rows: [
      ['Channel', 'ROAS', 'CPA', 'Leads'],
      ['Email Lifecycle', '8.0x', '$42', '285'],
      ['Organic Content', '6.0x', '$68', '320'],
      ['Paid Search', '3.8x', '$112', '428'],
      ['Executive Events', '3.5x', '$240', '175'],
      ['Paid Social', '3.3x', '$138', '260'],
    ],
    headerRow: true,
    bandedRows: true,
    bandedBg: '#FDF2F8',
    headerBg: '#DB2777',
    headerColor: '#FFFFFF',
    cellBg: '#FFFFFF',
    cellColor: '#0F172A',
    borderColor: '#FBCFE8',
    fontSize: 12,
  };
  return [
    ...headerBar('Multi-Channel Campaign ROI Matrix', 'Growth & Ads', '#DB2777', theme, dims, baseZ),
    chart,
    table,
  ];
}

// 7. HR & Operations: RACI Accountability Matrix
export function buildRaciMatrixElements(
  theme: ThemeSpec,
  dims: SlideDimensions,
  baseZ: number
): SlideElement[] {
  const table: TableElement = {
    id: nextId('tbl'),
    type: 'table',
    x: 56,
    y: 120,
    width: dims.width - 112,
    height: 300,
    rotation: 0,
    opacity: 1,
    zIndex: baseZ + 3,
    rows: [
      ['Deliverable / Decision', 'Sponsor', 'PM Lead', 'Engineering', 'Design', 'Legal'],
      ['Scope & Requirements', 'A', 'R', 'C', 'C', 'I'],
      ['Technical Architecture', 'I', 'C', 'R / A', 'I', 'C'],
      ['UX & Brand Sign-Off', 'C', 'A', 'I', 'R', 'I'],
      ['Security & Privacy Audit', 'I', 'C', 'R', 'I', 'A'],
      ['Go-Live Launch Approval', 'A', 'R', 'C', 'I', 'C'],
    ],
    headerRow: true,
    bandedRows: true,
    bandedBg: '#F8FAFC',
    headerBg: '#334155',
    headerColor: '#FFFFFF',
    cellBg: '#FFFFFF',
    cellColor: '#0F172A',
    borderColor: '#CBD5E1',
    fontSize: 13,
  };
  return [
    ...headerBar('RACI Accountability Matrix', 'Operations', '#334155', theme, dims, baseZ),
    table,
    makeTxt(56, 434, dims.width - 112, 30, 'Legend:  R = Responsible (Executes)   ·   A = Accountable (Approves)   ·   C = Consulted   ·   I = Informed', {
      fontFamily: theme.bodyFont,
      fontSize: 12.5,
      fontWeight: '600',
      color: '#475569',
      align: 'center',
      zIndex: baseZ + 3,
    }),
  ];
}

// 8. HR: Talent & Hiring Scorecard
export function buildHiringScorecardElements(
  theme: ThemeSpec,
  dims: SlideDimensions,
  baseZ: number
): SlideElement[] {
  const totalW = dims.width - 112;
  const table: TableElement = {
    id: nextId('tbl'),
    type: 'table',
    x: 56,
    y: 120,
    width: Math.round(totalW * 0.6),
    height: 332,
    rotation: 0,
    opacity: 1,
    zIndex: baseZ + 3,
    rows: [
      ['Competency Dimension', 'Weight', 'Score', 'Notes'],
      ['Domain Expertise', '30%', '4.5 / 5', 'Strong track record'],
      ['System Execution', '25%', '4.0 / 5', 'Clear trade-off thinking'],
      ['Cross-Team Comm.', '25%', '4.8 / 5', 'Concise & structured'],
      ['Values & Leadership', '20%', '4.5 / 5', 'Coaches junior peers'],
    ],
    headerRow: true,
    bandedRows: true,
    bandedBg: '#F5F3FF',
    headerBg: '#6D28D9',
    headerColor: '#FFFFFF',
    cellBg: '#FFFFFF',
    cellColor: '#0F172A',
    borderColor: '#DDD6FE',
    fontSize: 12.5,
  };
  const rightX = 56 + Math.round(totalW * 0.6) + 20;
  const rightW = dims.width - 56 - rightX;
  return [
    ...headerBar('Talent Calibration & Hiring Scorecard', 'People & HR', '#6D28D9', theme, dims, baseZ),
    table,
    makeBox(rightX, 120, rightW, 332, {
      fill: '#F8FAFC',
      stroke: '#CBD5E1',
      cornerRadius: 16,
      zIndex: baseZ + 2,
    }),
    makeTxt(rightX + 20, 140, rightW - 40, 24, '30–60–90 Day Ramp Plan', {
      fontFamily: theme.headingFont,
      fontSize: 16,
      fontWeight: '700',
      color: '#6D28D9',
      zIndex: baseZ + 3,
    }),
    makeTxt(
      rightX + 20,
      178,
      rightW - 40,
      250,
      'Days 1–30 · Learn\nComplete onboarding, meet stakeholders, map core workflows.\n\nDays 31–60 · Deliver\nOwn first high-priority deliverable and ship measurable win.\n\nDays 61–90 · Scale\nLead planning rituals and propose quarterly efficiency roadmap.',
      {
        fontFamily: theme.bodyFont,
        fontSize: 12.5,
        fontWeight: '400',
        color: '#334155',
        lineHeight: 1.5,
        zIndex: baseZ + 3,
      }
    ),
  ];
}

// 9. Operations: SOP & Incident Playbook
export function buildSopChecklistElements(
  theme: ThemeSpec,
  dims: SlideDimensions,
  baseZ: number
): SlideElement[] {
  const steps = [
    { num: '01', title: 'Detect & Log', sla: 'SLA < 5m', desc: 'Confirm alert scope & open ticket', color: '#DC2626' },
    { num: '02', title: 'Triage Severity', sla: 'SLA < 10m', desc: 'Assign Sev-1 / Sev-2 & commander', color: '#EA580C' },
    { num: '03', title: 'Mitigate Impact', sla: 'SLA < 30m', desc: 'Rollback or isolate fault zone', color: '#0284C7' },
    { num: '04', title: 'Verify Health', sla: 'SLA < 45m', desc: 'Validate SLIs & notify stakeholders', color: '#059669' },
    { num: '05', title: 'Postmortem', sla: 'Within 48h', desc: 'Document root cause & preventions', color: '#4F46E5' },
  ];
  const gap = 12;
  const startX = 56;
  const cardW = Math.round((dims.width - 112 - gap * 4) / 5);
  return [
    ...headerBar('SOP & Incident Response Playbook', 'Ops Runbook', '#EA580C', theme, dims, baseZ),
    ...steps.flatMap((st, i) => {
      const x = startX + i * (cardW + gap);
      return [
        makeBox(x, 128, cardW, 250, {
          fill: '#FFFFFF',
          stroke: '#CBD5E1',
          cornerRadius: 16,
          zIndex: baseZ + 2,
        }),
        makeBox(x + 14, 146, 42, 32, {
          fill: st.color,
          stroke: 'transparent',
          strokeWidth: 0,
          cornerRadius: 8,
          label: st.num,
          labelColor: '#FFFFFF',
          labelSize: 13,
          zIndex: baseZ + 3,
        }),
        makeTxt(x + 14, 192, cardW - 28, 30, st.title, {
          fontFamily: theme.headingFont,
          fontSize: 15,
          fontWeight: '700',
          color: '#0F172A',
          zIndex: baseZ + 3,
        }),
        makeTxt(x + 14, 224, cardW - 28, 22, st.sla, {
          fontFamily: theme.bodyFont,
          fontSize: 11,
          fontWeight: '700',
          color: st.color,
          zIndex: baseZ + 3,
        }),
        makeTxt(x + 14, 258, cardW - 28, 92, st.desc, {
          fontFamily: theme.bodyFont,
          fontSize: 12.5,
          fontWeight: '400',
          color: '#475569',
          lineHeight: 1.45,
          zIndex: baseZ + 3,
        }),
      ];
    }),
    makeBox(56, 404, dims.width - 112, 54, {
      fill: '#F1F5F9',
      stroke: '#CBD5E1',
      cornerRadius: 12,
      zIndex: baseZ + 2,
    }),
    makeTxt(76, 420, dims.width - 152, 24, 'Escalation Desk: On-Call Lead → Engineering Director → Status Page Broadcast  ·  Zero Blame Review Culture', {
      fontFamily: theme.bodyFont,
      fontSize: 12.5,
      fontWeight: '600',
      color: '#334155',
      align: 'center',
      zIndex: baseZ + 3,
    }),
  ];
}

// 10. Healthcare: Clinical Case & SOAP Summary
export function buildClinicalSoapElements(
  theme: ThemeSpec,
  dims: SlideDimensions,
  baseZ: number
): SlideElement[] {
  const totalW = dims.width - 112;
  const gap = 14;
  const qw = Math.round((totalW - gap) / 2);
  const qh = 132;
  const vitals = [
    { k: 'BP', v: '124 / 78 mmHg' },
    { k: 'HR', v: '72 bpm' },
    { k: 'SpO₂', v: '98% RA' },
    { k: 'Temp', v: '36.8 °C' },
  ];
  const vw = Math.round((totalW - gap * 3) / 4);
  const blocks = [
    { title: 'S · Subjective', body: '• Chief complaint & onset timeline\n• Relevant history & medications\n• Allergies: NKDA confirmed', color: '#0284C7', x: 56, y: 186 },
    { title: 'O · Objective', body: '• Physical exam findings summary\n• Labs: CBC & CMP within range\n• Imaging: Pending baseline review', color: '#0F766E', x: 56 + qw + gap, y: 186 },
    { title: 'A · Assessment', body: '• Primary working diagnosis\n• Key differentials ruled out\n• Severity stratification: Low–Mod', color: '#4F46E5', x: 56, y: 186 + qh + gap },
    { title: 'P · Plan', body: '• Targeted therapy & dosage\n• Follow-up check in 14 days\n• Patient red-flag return precautions', color: '#059669', x: 56 + qw + gap, y: 186 + qh + gap },
  ];
  return [
    ...headerBar('Clinical Case Briefing · SOAP Format', 'Healthcare', '#0284C7', theme, dims, baseZ),
    ...vitals.flatMap((v, i) => {
      const x = 56 + i * (vw + gap);
      return [
        makeBox(x, 112, vw, 58, {
          fill: '#F0F9FF',
          stroke: '#BAE6FD',
          cornerRadius: 12,
          zIndex: baseZ + 2,
        }),
        makeTxt(x + 12, 120, vw - 24, 16, v.k, {
          fontFamily: theme.bodyFont,
          fontSize: 11,
          fontWeight: '700',
          color: '#0369A1',
          zIndex: baseZ + 3,
        }),
        makeTxt(x + 12, 138, vw - 24, 24, v.v, {
          fontFamily: theme.headingFont,
          fontSize: 16,
          fontWeight: '700',
          color: '#0F172A',
          zIndex: baseZ + 3,
        }),
      ];
    }),
    ...blocks.flatMap((b) => [
      makeBox(b.x, b.y, qw, qh, {
        fill: '#FFFFFF',
        stroke: '#CBD5E1',
        cornerRadius: 14,
        zIndex: baseZ + 2,
      }),
      makeTxt(b.x + 16, b.y + 14, qw - 32, 24, b.title, {
        fontFamily: theme.headingFont,
        fontSize: 15,
        fontWeight: '700',
        color: b.color,
        zIndex: baseZ + 3,
      }),
      makeTxt(b.x + 16, b.y + 44, qw - 32, qh - 54, b.body, {
        fontFamily: theme.bodyFont,
        fontSize: 12.5,
        fontWeight: '400',
        color: '#334155',
        lineHeight: 1.5,
        zIndex: baseZ + 3,
      }),
    ]),
  ];
}

// 11. Healthcare: Patient Care Pathway
export function buildPatientPathwayElements(
  theme: ThemeSpec,
  dims: SlideDimensions,
  baseZ: number
): SlideElement[] {
  const phases = [
    { name: '1. Intake', detail: 'Triage & consent\nTarget: < 15 min', fill: '#0284C7' },
    { name: '2. Diagnostics', detail: 'Labs & imaging\nTarget: < 2 hrs', fill: '#0F766E' },
    { name: '3. Care Plan', detail: 'Specialist review\nMDT aligned', fill: '#4F46E5' },
    { name: '4. Monitoring', detail: 'Vitals & adherence\nDaily check', fill: '#059669' },
    { name: '5. Discharge', detail: 'Home instructions\n7-day follow-up', fill: '#334155' },
  ];
  const nodeW = 148;
  const arrowW = 24;
  const totalW = phases.length * nodeW + (phases.length - 1) * arrowW;
  const startX = Math.round((dims.width - totalW) / 2);
  const els: SlideElement[] = [
    ...headerBar('Patient Care Pathway & SLA Milestones', 'Clinical Ops', '#0F766E', theme, dims, baseZ),
  ];
  phases.forEach((p, idx) => {
    const x = startX + idx * (nodeW + arrowW);
    els.push(
      makeBox(x, 148, nodeW, 180, {
        fill: p.fill,
        stroke: 'transparent',
        strokeWidth: 0,
        cornerRadius: 16,
        zIndex: baseZ + 2,
      }),
      makeTxt(x + 12, 174, nodeW - 24, 34, p.name, {
        fontFamily: theme.headingFont,
        fontSize: 15,
        fontWeight: '700',
        color: '#FFFFFF',
        align: 'center',
        zIndex: baseZ + 3,
      }),
      makeTxt(x + 12, 224, nodeW - 24, 78, p.detail, {
        fontFamily: theme.bodyFont,
        fontSize: 12.5,
        fontWeight: '400',
        color: '#F1F5F9',
        align: 'center',
        lineHeight: 1.5,
        zIndex: baseZ + 3,
      })
    );
    if (idx < phases.length - 1) {
      els.push(
        makeBox(x + nodeW + 3, 224, arrowW - 6, 26, {
          shapeKind: 'arrow_right',
          fill: '#94A3B8',
          stroke: 'transparent',
          strokeWidth: 0,
          zIndex: baseZ + 2,
        })
      );
    }
  });
  els.push(
    makeTxt(56, 370, dims.width - 112, 54, 'Quality Outcomes Target:  Patient Satisfaction ≥ 94%   ·   30-Day Readmission < 4.5%   ·   Protocol Compliance 100%', {
      fontFamily: theme.bodyFont,
      fontSize: 13.5,
      fontWeight: '600',
      color: '#334155',
      align: 'center',
      zIndex: baseZ + 3,
    })
  );
  return els;
}

// 12. Legal & Compliance: Risk Register Matrix
export function buildRiskComplianceElements(
  theme: ThemeSpec,
  dims: SlideDimensions,
  baseZ: number
): SlideElement[] {
  const table: TableElement = {
    id: nextId('tbl'),
    type: 'table',
    x: 56,
    y: 122,
    width: dims.width - 112,
    height: 318,
    rotation: 0,
    opacity: 1,
    zIndex: baseZ + 3,
    rows: [
      ['Risk Domain', 'Rating', 'Regulation', 'Mitigation Control', 'Owner', 'Status'],
      ['Data Privacy Breach', 'High', 'GDPR / CCPA', 'AES-256 + RBAC + DLP', 'CISO', 'Active'],
      ['Vendor Outage', 'Medium', 'ISO 27001', 'Multi-region failover', 'VP Infra', 'Verified'],
      ['Contract Drift', 'Low', 'SOC2 Type II', 'Clause approval gate', 'Legal Counsel', 'Active'],
      ['IP Licensing Gap', 'Medium', 'Copyright', 'Quarterly SBOM scan', 'Platform Lead', 'In Review'],
      ['Access Creep', 'High', 'Zero Trust', '90-day recertification', 'IT Security', 'On Track'],
    ],
    headerRow: true,
    bandedRows: true,
    bandedBg: '#FEF2F2',
    headerBg: '#991B1B',
    headerColor: '#FFFFFF',
    cellBg: '#FFFFFF',
    cellColor: '#0F172A',
    borderColor: '#FECACA',
    fontSize: 12.5,
  };
  return [
    ...headerBar('Enterprise Risk & Compliance Register', 'Legal & GRC', '#991B1B', theme, dims, baseZ),
    table,
  ];
}

// 13. Legal: Executive Contract Summary Card
export function buildContractSummaryElements(
  theme: ThemeSpec,
  dims: SlideDimensions,
  baseZ: number
): SlideElement[] {
  const fields = [
    { label: 'Parties', val: 'Alpha Corp × Enterprise Client' },
    { label: 'Agreement Type', val: 'Master Services Agreement (MSA)' },
    { label: 'Annual Value (ACV)', val: '$185,000 / year' },
    { label: 'Term & Renewal', val: '36 months · 60-day notice' },
    { label: 'Liability Cap', val: '12× trailing monthly fees' },
    { label: 'Data Residency', val: 'EU-West (GDPR Compliant)' },
  ];
  const totalW = dims.width - 112;
  const gap = 14;
  const cw = Math.round((totalW - gap * 2) / 3);
  return [
    ...headerBar('Executive Contract Brief & Key Terms', 'Legal Counsel', '#475569', theme, dims, baseZ),
    ...fields.flatMap((f, i) => {
      const col = i % 3;
      const row = Math.floor(i / 3);
      const x = 56 + col * (cw + gap);
      const y = 122 + row * 102;
      return [
        makeBox(x, y, cw, 88, {
          fill: '#F8FAFC',
          stroke: '#CBD5E1',
          cornerRadius: 14,
          zIndex: baseZ + 2,
        }),
        makeTxt(x + 16, y + 16, cw - 32, 18, f.label, {
          fontFamily: theme.bodyFont,
          fontSize: 11.5,
          fontWeight: '600',
          color: '#64748B',
          zIndex: baseZ + 3,
        }),
        makeTxt(x + 16, y + 38, cw - 32, 34, f.val, {
          fontFamily: theme.headingFont,
          fontSize: 15,
          fontWeight: '700',
          color: '#0F172A',
          zIndex: baseZ + 3,
        }),
      ];
    }),
    makeBox(56, 336, totalW, 118, {
      fill: '#FFFFFF',
      stroke: '#CBD5E1',
      cornerRadius: 14,
      zIndex: baseZ + 2,
    }),
    makeTxt(76, 352, totalW - 40, 22, 'Sign-Off Conditions & Special Clauses', {
      fontFamily: theme.headingFont,
      fontSize: 14,
      fontWeight: '700',
      color: '#0F172A',
      zIndex: baseZ + 3,
    }),
    makeTxt(76, 380, totalW - 40, 62, '• SLA Uptime Commitment: 99.95% monthly availability with service credits.\n• Confidentiality survives termination for 5 years.  ·  Governing Law: Agreed Mutual Jurisdiction.\n• Legal Review Status: Approved subject to final CFO signature.', {
      fontFamily: theme.bodyFont,
      fontSize: 12.5,
      fontWeight: '400',
      color: '#334155',
      lineHeight: 1.5,
      zIndex: baseZ + 3,
    }),
  ];
}

// 14. Engineering & IT: Cloud System Architecture
export function buildSystemArchElements(
  theme: ThemeSpec,
  dims: SlideDimensions,
  baseZ: number
): SlideElement[] {
  const tiers = [
    {
      title: '1. Edge & Clients',
      color: '#0284C7',
      items: ['Web SPA / PWA', 'Mobile Apps', 'Global CDN & WAF'],
    },
    {
      title: '2. Core Services',
      color: '#4F46E5',
      items: ['API Gateway + Auth', 'Compute Workers', 'Event Queue Bus'],
    },
    {
      title: '3. Data & Observability',
      color: '#0F766E',
      items: ['Primary SQL Cluster', 'Redis Cache Layer', 'Metrics & Audit Logs'],
    },
  ];
  const gap = 36;
  const colW = Math.round((dims.width - 112 - gap * 2) / 3);
  const els: SlideElement[] = [
    ...headerBar('Cloud System Architecture · 3-Tier Blueprint', 'Engineering', '#4F46E5', theme, dims, baseZ),
  ];
  tiers.forEach((tier, tIdx) => {
    const x = 56 + tIdx * (colW + gap);
    els.push(
      makeBox(x, 122, colW, 300, {
        fill: '#F8FAFC',
        stroke: tier.color,
        strokeWidth: 1.5,
        cornerRadius: 16,
        zIndex: baseZ + 2,
      }),
      makeBox(x + 14, 138, colW - 28, 34, {
        fill: tier.color,
        stroke: 'transparent',
        strokeWidth: 0,
        cornerRadius: 10,
        label: tier.title,
        labelColor: '#FFFFFF',
        labelSize: 13,
        zIndex: baseZ + 3,
      })
    );
    tier.items.forEach((it, iIdx) => {
      const y = 190 + iIdx * 72;
      els.push(
        makeBox(x + 16, y, colW - 32, 54, {
          fill: '#FFFFFF',
          stroke: '#CBD5E1',
          cornerRadius: 10,
          label: it,
          labelColor: '#0F172A',
          labelSize: 13,
          zIndex: baseZ + 3,
        })
      );
    });
    if (tIdx < 2) {
      els.push(
        makeBox(x + colW + 4, 256, gap - 8, 28, {
          shapeKind: 'arrow_right',
          fill: '#64748B',
          stroke: 'transparent',
          strokeWidth: 0,
          zIndex: baseZ + 2,
        })
      );
    }
  });
  els.push(
    makeTxt(56, 438, dims.width - 112, 26, 'Target SLO:  99.95% Availability   ·   P95 Latency < 140 ms   ·   RPO < 5 min   ·   RTO < 30 min', {
      fontFamily: theme.bodyFont,
      fontSize: 12.5,
      fontWeight: '600',
      color: '#334155',
      align: 'center',
      zIndex: baseZ + 3,
    })
  );
  return els;
}

// 15. Engineering / Agile: Sprint Retrospective Board
export function buildSprintRetroElements(
  theme: ThemeSpec,
  dims: SlideDimensions,
  baseZ: number
): SlideElement[] {
  const cols = [
    {
      title: 'Went Well',
      color: '#059669',
      bg: '#ECFDF5',
      stroke: '#A7F3D0',
      body: '• Zero regressions on release day\n• Automated tests cut QA by 40%\n• Strong design-to-dev handoff\n• Completed 42 / 44 story points',
    },
    {
      title: 'Needs Improvement',
      color: '#D97706',
      bg: '#FFFBEB',
      stroke: '#FDE68A',
      body: '• PR review queue slowed Tuesday\n• Unclear specs on edge-case exports\n• Late scope additions mid-sprint\n• Flaky CI cache on Windows runner',
    },
    {
      title: 'Action Items',
      color: '#2563EB',
      bg: '#EFF6FF',
      stroke: '#BFDBFE',
      body: '• Enforce 4-hour PR review SLA (@Tech)\n• Freeze sprint scope after Day 2 (@PM)\n• Add visual regression smoke check (@QA)\n• Upgrade CI caching layer (@DevOps)',
    },
  ];
  const gap = 16;
  const cw = Math.round((dims.width - 112 - gap * 2) / 3);
  return [
    ...headerBar('Agile Sprint Retrospective · Velocity 42 pts', 'Scrum Board', '#059669', theme, dims, baseZ),
    ...cols.flatMap((c, i) => {
      const x = 56 + i * (cw + gap);
      return [
        makeBox(x, 122, cw, 336, {
          fill: c.bg,
          stroke: c.stroke,
          strokeWidth: 1.5,
          cornerRadius: 16,
          zIndex: baseZ + 2,
        }),
        makeTxt(x + 18, 140, cw - 36, 28, c.title, {
          fontFamily: theme.headingFont,
          fontSize: 17,
          fontWeight: '700',
          color: c.color,
          zIndex: baseZ + 3,
        }),
        makeTxt(x + 18, 182, cw - 36, 250, c.body, {
          fontFamily: theme.bodyFont,
          fontSize: 13.5,
          fontWeight: '500',
          color: '#1E293B',
          lineHeight: 1.65,
          zIndex: baseZ + 3,
        }),
      ];
    }),
  ];
}

// 16. Education: Assessment Rubric & Learning Objectives
export function buildRubricGridElements(
  theme: ThemeSpec,
  dims: SlideDimensions,
  baseZ: number
): SlideElement[] {
  const table: TableElement = {
    id: nextId('tbl'),
    type: 'table',
    x: 56,
    y: 128,
    width: dims.width - 112,
    height: 318,
    rotation: 0,
    opacity: 1,
    zIndex: baseZ + 3,
    rows: [
      ['Criterion', 'Exemplary (4)', 'Proficient (3)', 'Developing (2)', 'Beginning (1)'],
      ['Clarity & Thesis', 'Compelling & focused', 'Clear central argument', 'Partially stated idea', 'Unclear thesis'],
      ['Evidence & Data', 'Verified multi-source', 'Relevant citations', 'Limited support', 'No citations'],
      ['Visual Design', 'Balanced & accessible', 'Clean slide hierarchy', 'Cluttered spacing', 'Hard to read'],
      ['Delivery & Q&A', 'Confident & precise', 'Answers most prompts', 'Reads from notes', 'Unprepared'],
    ],
    headerRow: true,
    bandedRows: true,
    bandedBg: '#F0F9FF',
    headerBg: '#0369A1',
    headerColor: '#FFFFFF',
    cellBg: '#FFFFFF',
    cellColor: '#0F172A',
    borderColor: '#BAE6FD',
    fontSize: 12,
  };
  return [
    ...headerBar('Academic Assessment Rubric & Grading Matrix', 'Education', '#0369A1', theme, dims, baseZ),
    table,
  ];
}

// 17. Governance / ESG: Sustainability & Impact Report
export function buildEsgImpactElements(
  theme: ThemeSpec,
  dims: SlideDimensions,
  baseZ: number
): SlideElement[] {
  const totalW = dims.width - 112;
  const gap = 14;
  const cw = Math.round((totalW - gap * 2) / 3);
  const pillars = [
    { label: 'Environmental (E)', metric: '-38% CO₂e', sub: 'vs 2022 baseline · Net-Zero 2030', color: '#059669' },
    { label: 'Social (S)', metric: '46% Women', sub: 'In leadership · 91% engagement', color: '#0284C7' },
    { label: 'Governance (G)', metric: '100% Audit', sub: 'Independent board oversight', color: '#4F46E5' },
  ];
  const chart: ChartElement = {
    id: nextId('chart'),
    type: 'chart',
    chartType: 'line',
    x: 56,
    y: 230,
    width: totalW,
    height: 242,
    rotation: 0,
    opacity: 1,
    zIndex: baseZ + 3,
    title: 'Scope 1 & 2 Carbon Emissions Trajectory (tCO₂e)',
    labels: ['2022', '2023', '2024', '2025', '2026', '2028 Target'],
    series: [{ name: 'tCO₂e', color: '#059669', values: [1420, 1280, 1110, 960, 880, 520] }],
    showLegend: false,
    showGrid: true,
    backgroundColor: '#FFFFFF',
    textColor: '#0F172A',
  };
  return [
    ...headerBar('ESG & Sustainability Impact Scorecard', 'ESG Report', '#059669', theme, dims, baseZ),
    ...pillars.flatMap((p, i) => {
      const x = 56 + i * (cw + gap);
      return [
        makeBox(x, 114, cw, 98, {
          fill: '#F8FAFC',
          stroke: '#CBD5E1',
          cornerRadius: 14,
          zIndex: baseZ + 2,
        }),
        makeTxt(x + 16, 128, cw - 32, 20, p.label, {
          fontFamily: theme.bodyFont,
          fontSize: 12,
          fontWeight: '700',
          color: p.color,
          zIndex: baseZ + 3,
        }),
        makeTxt(x + 16, 150, cw - 32, 34, p.metric, {
          fontFamily: theme.headingFont,
          fontSize: 26,
          fontWeight: '700',
          color: '#0F172A',
          zIndex: baseZ + 3,
        }),
        makeTxt(x + 16, 185, cw - 32, 20, p.sub, {
          fontFamily: theme.bodyFont,
          fontSize: 11,
          fontWeight: '400',
          color: '#475569',
          zIndex: baseZ + 3,
        }),
      ];
    }),
    chart,
  ];
}

// 18. Localization: Arabic Executive Summary Slide (RTL)
export function buildArabicExecutiveBriefElements(
  theme: ThemeSpec,
  dims: SlideDimensions,
  baseZ: number
): SlideElement[] {
  const totalW = dims.width - 112;
  const gap = 16;
  const cw = Math.round((totalW - gap * 2) / 3);
  const kpis = [
    { label: 'نمو الإيرادات السنوي', val: '+42%', note: 'تجاوز المستهدف الربعي', color: '#059669' },
    { label: 'رضا العملاء', val: '94.5%', note: 'ارتفاع 6 نقاط مئوية', color: '#0284C7' },
    { label: 'كفاءة التنفيذ', val: '3.2x', note: 'تحسن زمن الإنجاز', color: '#7C3AED' },
  ];
  return [
    ...headerBar('الملخص التنفيذي والمؤشرات الاستراتيجية', 'ملخص عربي', '#059669', theme, dims, baseZ, true),
    ...kpis.flatMap((k, i) => {
      const x = 56 + i * (cw + gap);
      return [
        makeBox(x, 124, cw, 114, {
          fill: '#F8FAFC',
          stroke: '#CBD5E1',
          cornerRadius: 16,
          zIndex: baseZ + 2,
        }),
        makeTxt(x + 16, 140, cw - 32, 22, k.label, {
          fontFamily: 'Tajawal',
          fontSize: 13,
          fontWeight: '700',
          color: '#475569',
          align: 'right',
          textDirection: 'rtl',
          zIndex: baseZ + 3,
        }),
        makeTxt(x + 16, 166, cw - 32, 38, k.val, {
          fontFamily: 'Cairo',
          fontSize: 30,
          fontWeight: '700',
          color: k.color,
          align: 'right',
          zIndex: baseZ + 3,
        }),
        makeTxt(x + 16, 206, cw - 32, 22, k.note, {
          fontFamily: 'Tajawal',
          fontSize: 12,
          fontWeight: '500',
          color: '#64748B',
          align: 'right',
          textDirection: 'rtl',
          zIndex: baseZ + 3,
        }),
      ];
    }),
    makeBox(56, 260, totalW, 196, {
      fill: '#FFFFFF',
      stroke: '#CBD5E1',
      cornerRadius: 16,
      zIndex: baseZ + 2,
    }),
    makeTxt(78, 280, totalW - 44, 28, 'أهم التوصيات والقرارات المقترحة للربع القادم', {
      fontFamily: 'Cairo',
      fontSize: 17,
      fontWeight: '700',
      color: '#0F172A',
      align: 'right',
      textDirection: 'rtl',
      zIndex: baseZ + 3,
    }),
    makeTxt(
      78,
      318,
      totalW - 44,
      120,
      '• توسيع الاستثمار في القنوات الرقمية الأعلى عائداً بنسبة 25٪.\n• توحيد قوالب التقارير التنفيذية ولوحات المتابعة عبر جميع الإدارات.\n• اعتماد خطة التحول السريع خلال 90 يوماً بمؤشرات قياس أسبوعية.',
      {
        fontFamily: 'Tajawal',
        fontSize: 14.5,
        fontWeight: '500',
        color: '#334155',
        align: 'right',
        textDirection: 'rtl',
        lineHeight: 1.85,
        zIndex: baseZ + 3,
      }
    ),
  ];
}
