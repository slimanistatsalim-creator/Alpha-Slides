import { jsPDF } from 'jspdf';
import { renderChartSvgContent } from './chartEngine';
import { renderInkStrokeSvg } from './drawEngine';
import { formatLatexToUnicode } from './mathRenderer';
import { buildShapeSvgInner } from './shapeGeometry';
import { Presentation, Slide } from './types';

function esc(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

function wrapLines(text: string, maxCharsPerLine: number): string[] {
  const result: string[] = [];
  for (const paragraph of text.split(/\r?\n/)) {
    if (!paragraph.trim()) {
      result.push('');
      continue;
    }
    const words = paragraph.split(/\s+/);
    let current = '';
    for (const word of words) {
      if ((current + ' ' + word).trim().length > maxCharsPerLine && current) {
        result.push(current);
        current = word;
      } else {
        current = current ? `${current} ${word}` : word;
      }
    }
    if (current) result.push(current);
  }
  return result;
}

function parseLinearGradientForSvg(gradientStr?: string): { c1: string; c2: string } | null {
  if (!gradientStr) return null;
  const matches = gradientStr.match(/#[0-9a-fA-F]{3,8}/g);
  if (matches && matches.length >= 2) {
    return { c1: matches[0], c2: matches[1] };
  }
  return null;
}

/**
 * Renders a complete slide into standalone vector SVG markup.
 */
export function renderSlideToSvg(slide: Slide, presentation: Presentation): string {
  const { width, height } = presentation.dimensions;
  const sorted = [...slide.elements].sort((a, b) => a.zIndex - b.zIndex);
  const gradColors = parseLinearGradientForSvg(slide.backgroundGradient);

  const elementFragments = sorted
    .map((el) => {
      const sx = el.flipX ? -1 : 1;
      const sy = el.flipY ? -1 : 1;
      const flipStr =
        sx !== 1 || sy !== 1
          ? ` translate(${el.width / 2}, ${el.height / 2}) scale(${sx}, ${sy}) translate(${-el.width / 2}, ${-el.height / 2})`
          : '';
      const transform = `translate(${el.x}, ${el.y}) rotate(${el.rotation || 0} ${el.width / 2} ${el.height / 2})${flipStr}`;
      let inner = '';

      if (el.type === 'shape') {
        inner = buildShapeSvgInner(el);
      } else if (el.type === 'text') {
        const rx = el.borderRadius ?? 6;
        const bgRect =
          el.backgroundColor && el.backgroundColor !== 'transparent'
            ? `<rect x="0" y="0" width="${el.width}" height="${el.height}" rx="${rx}" fill="${esc(el.backgroundColor)}"/>`
            : '';
        const sourceText = el.uppercase ? el.text.toUpperCase() : el.text;
        const prefixLines = sourceText.split(/\r?\n/).map((line, idx) => {
          if (!line.trim()) return '';
          if (el.listStyle === 'bullet') return `• ${line}`;
          if (el.listStyle === 'number') return `${idx + 1}. ${line}`;
          return line;
        });
        const charsPerLine = Math.max(14, Math.floor((el.width - 16) / (el.fontSize * 0.56)));
        const lines = wrapLines(prefixLines.join('\n'), charsPerLine);
        const anchor = el.align === 'center' ? 'middle' : el.align === 'right' ? 'end' : 'start';
        const tx = el.align === 'center' ? el.width / 2 : el.align === 'right' ? el.width - 8 : 8;
        const tspans = lines
          .map(
            (l, i) =>
              `<tspan x="${tx}" dy="${i === 0 ? el.fontSize : Math.round(el.fontSize * el.lineHeight)}">${esc(l)}</tspan>`
          )
          .join('');
        const lsAttr = el.letterSpacing ? ` letter-spacing="${el.letterSpacing}"` : '';
        const fillCol = el.textEffect === 'hollow' ? 'none' : esc(el.color);
        const strokeAttr = el.textEffect === 'hollow' ? ` stroke="${esc(el.color)}" stroke-width="1.5"` : '';
        inner = `${bgRect}<text y="4" text-anchor="${anchor}" font-family="${esc(el.fontFamily)}, sans-serif" font-size="${el.fontSize}" font-weight="${el.fontWeight}" font-style="${el.italic ? 'italic' : 'normal'}" text-decoration="${el.underline ? 'underline' : 'none'}" fill="${fillCol}"${strokeAttr}${lsAttr}>${tspans}</text>`;
      } else if (el.type === 'equation') {
        const formatted = formatLatexToUnicode(el.latex);
        inner = `<rect x="0" y="0" width="${el.width}" height="${el.height}" rx="8" fill="${esc(el.backgroundColor || '#F8FAFC')}"/><text x="${el.width / 2}" y="${el.height / 2 + el.fontSize * 0.35}" text-anchor="middle" font-family="Georgia, serif" font-style="italic" font-size="${el.fontSize}" fill="${esc(el.color)}">${esc(formatted)}</text>`;
      } else if (el.type === 'chart') {
        const rawChart = renderChartSvgContent(el, el.width, el.height);
        inner = rawChart.replace(/^<svg[^>]*>/, '').replace(/<\/svg>$/, '');
      } else if (el.type === 'table') {
        const colCount = Math.max(1, el.rows[0]?.length ?? 1);
        const cw = el.width / colCount;
        const rh = el.height / Math.max(1, el.rows.length);
        const cells = el.rows
          .map((row, r) => {
            const isHdr = el.headerRow && r === 0;
            const isOddBand = el.bandedRows && !isHdr && r % 2 === 1;
            const bg = isHdr ? el.headerBg : isOddBand ? el.bandedBg || '#F1F5F9' : el.cellBg;
            const fg = isHdr ? el.headerColor : el.cellColor;
            return row
              .map(
                (val, c) =>
                  `<rect x="${c * cw}" y="${r * rh}" width="${cw}" height="${rh}" fill="${esc(bg)}" stroke="${esc(el.borderColor)}" stroke-width="1"/><text x="${c * cw + 8}" y="${r * rh + rh / 2 + 4}" font-family="DM Sans, sans-serif" font-size="${el.fontSize}" font-weight="${isHdr ? '600' : '400'}" fill="${esc(fg)}">${esc(val)}</text>`
              )
              .join('');
          })
          .join('');
        inner = cells;
      } else if (el.type === 'image') {
        inner = `<image href="${esc(el.src)}" width="${el.width}" height="${el.height}" preserveAspectRatio="${el.objectFit === 'contain' ? 'xMidYMid meet' : 'xMidYMid slice'}"/>`;
      } else if (el.type === 'media') {
        inner = `<rect x="0" y="0" width="${el.width}" height="${el.height}" rx="8" fill="#1E293B"/><text x="${el.width / 2}" y="${el.height / 2}" text-anchor="middle" font-family="DM Sans, sans-serif" font-size="14" fill="#F8FAFC">${esc(el.mediaKind.toUpperCase() + ': ' + el.title)}</text>`;
      }

      const filterAttr = el.shadow ? ' filter="url(#alphaDropShadow)"' : '';
      return `<g transform="${transform}" opacity="${el.opacity ?? 1}"${filterAttr}>${inner}</g>`;
    })
    .join('\n');

  // Header & Footer / Slide Numbers
  const hf = presentation.headerFooter;
  const slideIndex = Math.max(
    0,
    presentation.slides.findIndex((s) => s.id === slide.id)
  );
  const showHf = hf && !(hf.skipTitleSlide && slideIndex === 0);
  const hfFragments: string[] = [];
  if (showHf) {
    const hfColor = presentation.theme.secondaryText || '#64748B';
    if (hf.showDate && hf.dateText) {
      hfFragments.push(
        `<text x="36" y="${height - 16}" font-family="DM Sans, sans-serif" font-size="11" fill="${esc(hfColor)}" opacity="0.82">${esc(hf.dateText)}</text>`
      );
    }
    if (hf.showFooter && hf.footerText) {
      hfFragments.push(
        `<text x="${width / 2}" y="${height - 16}" text-anchor="middle" font-family="DM Sans, sans-serif" font-size="11" fill="${esc(hfColor)}" opacity="0.82">${esc(hf.footerText)}</text>`
      );
    }
    if (hf.showSlideNumber) {
      hfFragments.push(
        `<text x="${width - 36}" y="${height - 16}" text-anchor="end" font-family="JetBrains Mono, monospace" font-size="11" fill="${esc(hfColor)}" opacity="0.85">${slideIndex + 1}</text>`
      );
    }
  }

  const defs = `<defs>
    <filter id="alphaDropShadow" x="-15%" y="-15%" width="135%" height="135%">
      <feDropShadow dx="0" dy="6" stdDeviation="6" flood-color="#0F172A" flood-opacity="0.18"/>
    </filter>
    <linearGradient id="alphaRainbowInkGrad" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#6366F1"/>
      <stop offset="35%" stop-color="#EC4899"/>
      <stop offset="70%" stop-color="#06B6D4"/>
      <stop offset="100%" stop-color="#10B981"/>
    </linearGradient>
    ${
      gradColors
        ? `<linearGradient id="slideBgGrad" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" stop-color="${esc(gradColors.c1)}"/><stop offset="100%" stop-color="${esc(gradColors.c2)}"/></linearGradient>`
        : ''
    }
  </defs>`;

  const bgImageLayer = slide.backgroundImageUrl
    ? `<image href="${esc(slide.backgroundImageUrl)}" x="0" y="0" width="${width}" height="${height}" preserveAspectRatio="xMidYMid slice"/>` +
      (slide.backgroundOverlay && slide.backgroundOverlay > 0
        ? `<rect x="0" y="0" width="${width}" height="${height}" fill="#0F172A" opacity="${Math.min(0.85, slide.backgroundOverlay)}"/>`
        : '')
    : '';

  const inkLayer = (slide.inkStrokes ?? []).map((st) => renderInkStrokeSvg(st)).join('\n  ');

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${width} ${height}" width="${width}" height="${height}">
  ${defs}
  <rect x="0" y="0" width="${width}" height="${height}" fill="${gradColors ? 'url(#slideBgGrad)' : esc(slide.backgroundColor || '#FFFFFF')}"/>
  ${bgImageLayer}
  ${elementFragments}
  ${inkLayer}
  ${hfFragments.join('\n  ')}
</svg>`;
}

function triggerDownload(blob: Blob, filename: string) {
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

async function svgToDataUrl(svgString: string, width: number, height: number, format: 'png' | 'jpeg', scale = 2): Promise<string> {
  const img = new Image();
  const svgBlob = new Blob([svgString], { type: 'image/svg+xml;charset=utf-8' });
  const url = URL.createObjectURL(svgBlob);

  return new Promise((resolve, reject) => {
    img.onload = () => {
      const canvas = document.createElement('canvas');
      canvas.width = width * scale;
      canvas.height = height * scale;
      const ctx = canvas.getContext('2d');
      if (!ctx) {
        URL.revokeObjectURL(url);
        reject(new Error('Canvas 2D context unavailable'));
        return;
      }
      if (format === 'jpeg') {
        ctx.fillStyle = '#FFFFFF';
        ctx.fillRect(0, 0, canvas.width, canvas.height);
      }
      ctx.scale(scale, scale);
      ctx.drawImage(img, 0, 0, width, height);
      URL.revokeObjectURL(url);
      resolve(canvas.toDataURL(format === 'jpeg' ? 'image/jpeg' : 'image/png', 0.94));
    };
    img.onerror = (err) => {
      URL.revokeObjectURL(url);
      reject(err);
    };
    img.src = url;
  });
}

export function exportSlideAsSvg(slide: Slide, presentation: Presentation, filename: string) {
  const svg = renderSlideToSvg(slide, presentation);
  triggerDownload(new Blob([svg], { type: 'image/svg+xml;charset=utf-8' }), filename);
}

export async function exportSlideAsImage(
  slide: Slide,
  presentation: Presentation,
  format: 'png' | 'jpeg',
  filename: string
) {
  const svg = renderSlideToSvg(slide, presentation);
  const dataUrl = await svgToDataUrl(
    svg,
    presentation.dimensions.width,
    presentation.dimensions.height,
    format,
    2
  );
  const res = await fetch(dataUrl);
  const blob = await res.blob();
  triggerDownload(blob, filename);
}

export async function exportPresentationAsPdf(
  presentation: Presentation,
  options: {
    slides: Slide[];
    includeNotes: boolean;
    filename: string;
  }
) {
  const { width, height } = presentation.dimensions;
  const orientation = width >= height ? 'landscape' : 'portrait';
  const doc = new jsPDF({
    orientation,
    unit: 'px',
    format: [width, options.includeNotes ? height + 110 : height],
  });

  for (let i = 0; i < options.slides.length; i++) {
    const slide = options.slides[i];
    if (i > 0) {
      doc.addPage([width, options.includeNotes ? height + 110 : height], orientation);
    }

    const svg = renderSlideToSvg(slide, presentation);
    try {
      const imgData = await svgToDataUrl(svg, width, height, 'png', 2);
      doc.addImage(imgData, 'PNG', 0, 0, width, height);
    } catch {
      doc.setFillColor(slide.backgroundColor || '#FFFFFF');
      doc.rect(0, 0, width, height, 'F');
    }

    if (options.includeNotes) {
      doc.setFillColor('#F8FAFC');
      doc.rect(0, height, width, 110, 'F');
      doc.setDrawColor('#CBD5E1');
      doc.line(0, height, width, height);
      doc.setFontSize(11);
      doc.setTextColor('#475569');
      doc.text(`Slide ${i + 1} Speaker Notes:`, 24, height + 22);
      doc.setTextColor('#0F172A');
      const wrapped = doc.splitTextToSize(slide.notes || 'No speaker notes.', width - 48);
      doc.text(wrapped.slice(0, 4), 24, height + 42);
    }
  }

  doc.save(options.filename);
}

export function downloadBinaryFile(bytes: Uint8Array, mime: string, filename: string) {
  const copy = new Uint8Array(bytes.byteLength);
  copy.set(bytes);
  triggerDownload(new Blob([copy], { type: mime }), filename);
}

/**
 * Generates a self-contained, zero-dependency interactive HTML5 presentation
 * with keyboard/touch navigation, slide grid overview, speaker notes drawer,
 * live progress bar, fullscreen toggle, and crisp vector SVG slides.
 */
export function buildInteractiveHtmlDeck(
  presentation: Presentation,
  slides: Slide[],
  options?: { includeNotes?: boolean; initialSlideIndex?: number }
): string {
  const safeSlides = slides.length > 0 ? slides : presentation.slides;
  const includeNotes = options?.includeNotes ?? true;
  const startIdx = Math.max(0, Math.min(safeSlides.length - 1, options?.initialSlideIndex ?? 0));
  const title = esc(presentation.title || 'Alpha Slides Presentation');
  const { width, height } = presentation.dimensions;

  const serializedSlides = safeSlides.map((slide, idx) => ({
    index: idx + 1,
    notes: includeNotes ? slide.notes || '' : '',
    transition: slide.transition?.kind || 'fade',
    svg: renderSlideToSvg(slide, presentation),
  }));

  // Escape </script> sequences safely inside inline JSON
  const payloadJson = JSON.stringify(serializedSlides).replace(/<\/script/gi, '<\\/script');

  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<title>${title}</title>
<style>
  *, *::before, *::after { box-sizing: border-box; }
  html, body {
    margin: 0; padding: 0; width: 100%; height: 100%;
    background: #0b1120; color: #f8fafc;
    font-family: 'DM Sans', system-ui, -apple-system, sans-serif;
    overflow: hidden; user-select: none;
  }
  .stage {
    position: relative; width: 100vw; height: 100vh;
    display: flex; align-items: center; justify-content: center;
    padding: 20px 20px 64px;
  }
  .frame {
    position: relative; width: 100%; max-width: ${width}px;
    aspect-ratio: ${width} / ${height};
    max-height: calc(100vh - 96px);
    background: #ffffff; border-radius: 12px; overflow: hidden;
    box-shadow: 0 24px 64px rgba(0,0,0,0.55);
    transition: opacity 260ms ease, transform 260ms ease;
  }
  .frame.anim-in { opacity: 0; transform: translateY(10px) scale(0.99); }
  .frame svg { width: 100%; height: 100%; display: block; }
  .progress {
    position: fixed; bottom: 0; left: 0; height: 3px;
    background: #38bdf8; transition: width 220ms ease; z-index: 40;
  }
  .hud {
    position: fixed; bottom: 12px; left: 50%; transform: translateX(-50%);
    display: flex; align-items: center; gap: 6px;
    padding: 6px 10px; border-radius: 999px;
    background: rgba(15, 23, 42, 0.88);
    border: 1px solid rgba(148, 163, 184, 0.22);
    backdrop-filter: blur(12px); z-index: 30;
    font-size: 12px;
  }
  .hud button {
    background: transparent; border: none; color: #e2e8f0;
    height: 30px; min-width: 30px; padding: 0 10px;
    border-radius: 999px; cursor: pointer; font: inherit;
    transition: background 150ms ease;
  }
  .hud button:hover { background: rgba(148, 163, 184, 0.2); }
  .hud button:disabled { opacity: 0.35; cursor: not-allowed; }
  .hud .counter {
    font-variant-numeric: tabular-nums; padding: 0 8px;
    color: #94a3b8; font-weight: 500;
  }
  .notes {
    position: fixed; right: 16px; bottom: 64px; width: min(380px, calc(100vw - 32px));
    max-height: 45vh; overflow-y: auto; padding: 14px 16px;
    border-radius: 16px; background: rgba(15, 23, 42, 0.94);
    border: 1px solid rgba(148, 163, 184, 0.25);
    box-shadow: 0 20px 44px rgba(0,0,0,0.45);
    font-size: 13px; line-height: 1.55; color: #e2e8f0;
    display: none; z-index: 35; user-select: text;
  }
  .notes.open { display: block; }
  .notes h4 { margin: 0 0 8px; font-size: 12px; color: #38bdf8; font-weight: 600; }
  .grid {
    position: fixed; inset: 0; background: rgba(2, 6, 23, 0.94);
    backdrop-filter: blur(8px); padding: 28px; overflow-y: auto;
    display: none; z-index: 50;
  }
  .grid.open { display: block; }
  .grid-inner {
    max-width: 1200px; margin: 0 auto;
    display: grid; grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));
    gap: 16px;
  }
  .thumb {
    border-radius: 10px; overflow: hidden; cursor: pointer;
    border: 2px solid transparent; background: #1e293b;
    transition: border-color 150ms ease, transform 150ms ease;
  }
  .thumb:hover { transform: translateY(-2px); border-color: rgba(56, 189, 248, 0.55); }
  .thumb.active { border-color: #38bdf8; }
  .thumb-svg { aspect-ratio: ${width} / ${height}; background: #ffffff; }
  .thumb-svg svg { width: 100%; height: 100%; display: block; }
  .thumb-label { padding: 6px 10px; font-size: 11px; color: #cbd5e1; font-variant-numeric: tabular-nums; }
</style>
</head>
<body>
  <div class="stage" id="stage">
    <div class="frame" id="frame"></div>
  </div>
  <aside class="notes" id="notes">
    <h4 id="notesTitle">Speaker Notes</h4>
    <div id="notesBody"></div>
  </aside>
  <div class="grid" id="grid">
    <div class="grid-inner" id="gridInner"></div>
  </div>
  <div class="hud">
    <button id="prevBtn" title="Previous (←)">‹</button>
    <span class="counter" id="counter">1 / ${safeSlides.length}</span>
    <button id="nextBtn" title="Next (→)">›</button>
    <button id="gridBtn" title="Slide Overview (G)">Grid</button>
    ${includeNotes ? '<button id="notesBtn" title="Speaker Notes (N)">Notes</button>' : ''}
    <button id="fsBtn" title="Fullscreen (F)">Fullscreen</button>
  </div>
  <div class="progress" id="progress"></div>
<script>
(function(){
  const slides = ${payloadJson};
  let idx = ${startIdx};
  const frame = document.getElementById('frame');
  const counter = document.getElementById('counter');
  const progress = document.getElementById('progress');
  const prevBtn = document.getElementById('prevBtn');
  const nextBtn = document.getElementById('nextBtn');
  const grid = document.getElementById('grid');
  const gridInner = document.getElementById('gridInner');
  const notes = document.getElementById('notes');
  const notesTitle = document.getElementById('notesTitle');
  const notesBody = document.getElementById('notesBody');

  function renderGrid() {
    gridInner.innerHTML = '';
    slides.forEach((s, i) => {
      const card = document.createElement('div');
      card.className = 'thumb' + (i === idx ? ' active' : '');
      card.innerHTML = '<div class="thumb-svg">' + s.svg + '</div><div class="thumb-label">Slide ' + s.index + '</div>';
      card.onclick = () => { goTo(i); grid.classList.remove('open'); };
      gridInner.appendChild(card);
    });
  }

  function goTo(next) {
    const clamped = Math.max(0, Math.min(slides.length - 1, next));
    idx = clamped;
    const s = slides[idx];
    frame.classList.add('anim-in');
    requestAnimationFrame(() => {
      frame.innerHTML = s.svg;
      counter.textContent = s.index + ' / ' + slides.length;
      progress.style.width = ((idx + 1) / slides.length * 100) + '%';
      prevBtn.disabled = idx === 0;
      nextBtn.disabled = idx === slides.length - 1;
      if (notesTitle && notesBody) {
        notesTitle.textContent = 'Speaker Notes · Slide ' + s.index;
        notesBody.textContent = s.notes || 'No speaker notes for this slide.';
      }
      requestAnimationFrame(() => frame.classList.remove('anim-in'));
    });
  }

  prevBtn.onclick = () => goTo(idx - 1);
  nextBtn.onclick = () => goTo(idx + 1);
  document.getElementById('gridBtn').onclick = () => {
    const willOpen = !grid.classList.contains('open');
    if (willOpen) renderGrid();
    grid.classList.toggle('open', willOpen);
  };
  const notesBtn = document.getElementById('notesBtn');
  if (notesBtn) notesBtn.onclick = () => notes.classList.toggle('open');
  document.getElementById('fsBtn').onclick = () => {
    if (!document.fullscreenElement) document.documentElement.requestFullscreen?.();
    else document.exitFullscreen?.();
  };

  let touchStartX = null;
  document.getElementById('stage').addEventListener('touchstart', (e) => {
    touchStartX = e.changedTouches[0]?.clientX ?? null;
  }, { passive: true });
  document.getElementById('stage').addEventListener('touchend', (e) => {
    if (touchStartX === null) return;
    const dx = (e.changedTouches[0]?.clientX ?? touchStartX) - touchStartX;
    if (Math.abs(dx) > 48) goTo(dx < 0 ? idx + 1 : idx - 1);
    touchStartX = null;
  }, { passive: true });

  window.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowRight' || e.key === ' ' || e.key === 'PageDown') { e.preventDefault(); goTo(idx + 1); }
    else if (e.key === 'ArrowLeft' || e.key === 'PageUp') { e.preventDefault(); goTo(idx - 1); }
    else if (e.key === 'Home') { goTo(0); }
    else if (e.key === 'End') { goTo(slides.length - 1); }
    else if (e.key.toLowerCase() === 'g') { document.getElementById('gridBtn').click(); }
    else if (e.key.toLowerCase() === 'n' && notesBtn) { notes.classList.toggle('open'); }
    else if (e.key.toLowerCase() === 'f') { document.getElementById('fsBtn').click(); }
    else if (e.key === 'Escape') { grid.classList.remove('open'); notes.classList.remove('open'); }
  });

  goTo(idx);
})();
</script>
</body>
</html>`;
}

export function exportPresentationAsHtml(
  presentation: Presentation,
  slides: Slide[],
  filename: string,
  options?: { includeNotes?: boolean }
) {
  const html = buildInteractiveHtmlDeck(presentation, slides, options);
  triggerDownload(new Blob([html], { type: 'text/html;charset=utf-8' }), filename);
}

