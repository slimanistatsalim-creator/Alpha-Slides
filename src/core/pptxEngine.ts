import JSZip from 'jszip';
import { formatLatexToUnicode } from './mathRenderer';
import { nextId, THEMES } from './templates';
import { Presentation, ShapeElement, ShapeKind, Slide, SlideElement, TableElement, TextElement } from './types';

const EMU_PER_PX = 9525;

function xmlEscape(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

function xmlUnescape(str: string): string {
  return str
    .replace(/&apos;/g, "'")
    .replace(/&quot;/g, '"')
    .replace(/&gt;/g, '>')
    .replace(/&lt;/g, '<')
    .replace(/&amp;/g, '&');
}

function hexColorClean(hex: string | undefined, fallback = '0F172A'): string {
  if (!hex || hex === 'transparent') return fallback;
  const cleaned = hex.replace('#', '').trim().toUpperCase();
  if (/^[0-9A-F]{6}$/.test(cleaned)) return cleaned;
  if (/^[0-9A-F]{3}$/.test(cleaned)) {
    return cleaned
      .split('')
      .map((c) => c + c)
      .join('');
  }
  return fallback;
}

function mapShapeKindToPrst(kind: ShapeKind): string {
  switch (kind) {
    case 'rounded':
      return 'roundRect';
    case 'pill':
      return 'flowChartTerminator';
    case 'ellipse':
      return 'ellipse';
    case 'triangle':
      return 'triangle';
    case 'diamond':
      return 'diamond';
    case 'star':
      return 'star5';
    case 'badge_star':
      return 'star8';
    case 'arrow_right':
      return 'rightArrow';
    case 'arrow_up':
      return 'upArrow';
    case 'arrow_down':
      return 'downArrow';
    case 'double_arrow':
      return 'leftRightArrow';
    case 'pentagon':
      return 'homePlate';
    case 'chevron_right':
      return 'chevron';
    case 'hexagon':
      return 'hexagon';
    case 'octagon':
      return 'octagon';
    case 'parallelogram':
      return 'parallelogram';
    case 'trapezoid':
      return 'trapezoid';
    case 'cylinder':
      return 'can';
    case 'cross':
      return 'plus';
    case 'heart':
      return 'heart';
    case 'cloud':
      return 'cloud';
    case 'line':
      return 'line';
    case 'callout':
      return 'wedgeRoundRectCallout';
    default:
      return 'rect';
  }
}

function mapPrstToShapeKind(prst: string): ShapeKind {
  switch (prst) {
    case 'roundRect':
      return 'rounded';
    case 'flowChartTerminator':
      return 'pill';
    case 'ellipse':
      return 'ellipse';
    case 'triangle':
      return 'triangle';
    case 'diamond':
      return 'diamond';
    case 'star5':
      return 'star';
    case 'star8':
      return 'badge_star';
    case 'rightArrow':
      return 'arrow_right';
    case 'upArrow':
      return 'arrow_up';
    case 'downArrow':
      return 'arrow_down';
    case 'leftRightArrow':
      return 'double_arrow';
    case 'homePlate':
      return 'pentagon';
    case 'chevron':
      return 'chevron_right';
    case 'hexagon':
      return 'hexagon';
    case 'octagon':
      return 'octagon';
    case 'parallelogram':
      return 'parallelogram';
    case 'trapezoid':
      return 'trapezoid';
    case 'can':
      return 'cylinder';
    case 'plus':
      return 'cross';
    case 'heart':
      return 'heart';
    case 'cloud':
      return 'cloud';
    case 'line':
      return 'line';
    case 'wedgeRoundRectCallout':
      return 'callout';
    default:
      return 'rect';
  }
}

function buildTextParagraphsXml(text: string, fontSizePx: number, colorHex: string, bold: boolean, italic: boolean, align: string, fontFamily: string): string {
  const sz = Math.max(800, Math.round(fontSizePx * 75));
  const algn = align === 'center' ? 'ctr' : align === 'right' ? 'r' : 'l';
  const lines = text.split(/\r?\n/);
  return lines
    .map(
      (line) =>
        `<a:p><a:pPr algn="${algn}"/><a:r><a:rPr lang="en-US" sz="${sz}" b="${bold ? '1' : '0'}" i="${italic ? '1' : '0'}"><a:solidFill><a:srgbClr val="${colorHex}"/></a:solidFill><a:latin typeface="${xmlEscape(fontFamily)}"/></a:rPr><a:t>${xmlEscape(line)}</a:t></a:r></a:p>`
    )
    .join('');
}

function buildTableXml(el: TableElement, shapeId: number): string {
  const x = Math.round(el.x * EMU_PER_PX);
  const y = Math.round(el.y * EMU_PER_PX);
  const cx = Math.max(EMU_PER_PX, Math.round(el.width * EMU_PER_PX));
  const cy = Math.max(EMU_PER_PX, Math.round(el.height * EMU_PER_PX));
  const colCount = Math.max(1, el.rows[0]?.length ?? 1);
  const colW = Math.round(cx / colCount);
  const rowH = Math.round(cy / Math.max(1, el.rows.length));

  const gridCols = Array.from({ length: colCount }, () => `<a:gridCol w="${colW}"/>`).join('');
  const rowsXml = el.rows
    .map((row, rIdx) => {
      const isHeader = el.headerRow && rIdx === 0;
      const bg = hexColorClean(isHeader ? el.headerBg : el.cellBg, 'F8FAFC');
      const fg = hexColorClean(isHeader ? el.headerColor : el.cellColor, '0F172A');
      const cells = row
        .map(
          (cell) =>
            `<a:tc><a:txBody><a:bodyPr/><a:lstStyle/>${buildTextParagraphsXml(
              cell,
              el.fontSize,
              fg,
              isHeader,
              false,
              'left',
              'DM Sans'
            )}</a:txBody><a:tcPr><a:solidFill><a:srgbClr val="${bg}"/></a:solidFill></a:tcPr></a:tc>`
        )
        .join('');
      return `<a:tr h="${rowH}">${cells}</a:tr>`;
    })
    .join('');

  return `<p:graphicFrame>
    <p:nvGraphicFramePr>
      <p:cNvPr id="${shapeId}" name="Table ${shapeId}"/>
      <p:cNvGraphicFramePr><a:graphicFrameLocks noGrp="1"/></p:cNvGraphicFramePr>
      <p:nvPr/>
    </p:nvGraphicFramePr>
    <p:xfrm><a:off x="${x}" y="${y}"/><a:ext cx="${cx}" cy="${cy}"/></p:xfrm>
    <a:graphic><a:graphicData uri="http://schemas.openxmlformats.org/drawingml/2006/table">
      <a:tbl><a:tblPr firstRow="${el.headerRow ? '1' : '0'}" bandRow="1"/><a:tblGrid>${gridCols}</a:tblGrid>${rowsXml}</a:tbl>
    </a:graphicData></a:graphic>
  </p:graphicFrame>`;
}

/**
 * Exports a Presentation object into a standards-compliant Open XML (.pptx) archive.
 */
export async function exportToPptx(presentation: Presentation): Promise<Uint8Array> {
  const zip = new JSZip();
  const cx = Math.round(presentation.dimensions.width * EMU_PER_PX);
  const cy = Math.round(presentation.dimensions.height * EMU_PER_PX);

  const slideOverrides: string[] = [];
  const presRels: string[] = [
    `<Relationship Id="rIdMaster1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/slideMaster" Target="slideMasters/slideMaster1.xml"/>`,
    `<Relationship Id="rIdTheme1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/theme" Target="theme/theme1.xml"/>`,
  ];
  const slideIdList: string[] = [];

  for (let idx = 0; idx < presentation.slides.length; idx++) {
    const slide = presentation.slides[idx];
    const slideNum = idx + 1;
    const relId = `rIdSlide${slideNum}`;
    const sldId = 256 + idx;

    slideOverrides.push(
      `<Override PartName="/ppt/slides/slide${slideNum}.xml" ContentType="application/vnd.openxmlformats-officedocument.presentationml.slide+xml"/>`
    );
    presRels.push(
      `<Relationship Id="${relId}" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/slide" Target="slides/slide${slideNum}.xml"/>`
    );
    slideIdList.push(`<p:sldId id="${sldId}" r:id="${relId}"/>`);

    const slideRels: string[] = [
      `<Relationship Id="rIdLayout1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/slideLayout" Target="../slideLayouts/slideLayout1.xml"/>`,
    ];

    if (slide.notes.trim()) {
      slideOverrides.push(
        `<Override PartName="/ppt/notesSlides/notesSlide${slideNum}.xml" ContentType="application/vnd.openxmlformats-officedocument.presentationml.notesSlide+xml"/>`
      );
      slideRels.push(
        `<Relationship Id="rIdNotes1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/notesSlide" Target="../notesSlides/notesSlide${slideNum}.xml"/>`
      );
      zip.file(
        `ppt/notesSlides/notesSlide${slideNum}.xml`,
        `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<p:notes xmlns:a="http://schemas.openxmlformats.org/drawingml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships" xmlns:p="http://schemas.openxmlformats.org/presentationml/2006/main">
  <p:cSld><p:spTree><p:nvGrpSpPr><p:cNvPr id="1" name=""/><p:cNvGrpSpPr/><p:nvPr/></p:nvGrpSpPr><p:grpSpPr/><p:sp>
    <p:nvSpPr><p:cNvPr id="2" name="Notes"/><p:cNvSpPr><a:spLocks noGrp="1"/></p:cNvSpPr><p:nvPr><p:ph type="body" idx="1"/></p:nvPr></p:nvSpPr>
    <p:spPr/><p:txBody><a:bodyPr/><a:lstStyle/>${buildTextParagraphsXml(slide.notes, 14, '0F172A', false, false, 'left', 'DM Sans')}</p:txBody>
  </p:sp></p:spTree></p:cSld>
</p:notes>`
      );
      zip.file(
        `ppt/notesSlides/_rels/notesSlide${slideNum}.xml.rels`,
        `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">
  <Relationship Id="rIdSlide1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/slide" Target="../slides/slide${slideNum}.xml"/>
</Relationships>`
      );
    }

    const shapesXml: string[] = [];
    let shapeCounter = 2;
    let mediaCounter = 1;

    const sorted = [...slide.elements].sort((a, b) => a.zIndex - b.zIndex);

    for (const el of sorted) {
      const sid = shapeCounter++;
      const x = Math.round(el.x * EMU_PER_PX);
      const y = Math.round(el.y * EMU_PER_PX);
      const w = Math.max(EMU_PER_PX, Math.round(el.width * EMU_PER_PX));
      const h = Math.max(EMU_PER_PX, Math.round(el.height * EMU_PER_PX));
      const rot = Math.round((el.rotation || 0) * 60000);

      if (el.type === 'text') {
        const bgXml =
          el.backgroundColor && el.backgroundColor !== 'transparent'
            ? `<a:solidFill><a:srgbClr val="${hexColorClean(el.backgroundColor, 'FFFFFF')}"/></a:solidFill>`
            : '<a:noFill/>';
        const formattedText =
          el.listStyle === 'bullet'
            ? el.text
                .split(/\r?\n/)
                .map((l) => (l.trim() ? `• ${l}` : l))
                .join('\n')
            : el.listStyle === 'number'
              ? el.text
                  .split(/\r?\n/)
                  .map((l, i) => (l.trim() ? `${i + 1}. ${l}` : l))
                  .join('\n')
              : el.text;
        shapesXml.push(`<p:sp>
          <p:nvSpPr><p:cNvPr id="${sid}" name="TextBox ${sid}"/><p:cNvSpPr txBox="1"/><p:nvPr/></p:nvSpPr>
          <p:spPr>
            <a:xfrm rot="${rot}"><a:off x="${x}" y="${y}"/><a:ext cx="${w}" cy="${h}"/></a:xfrm>
            <a:prstGeom prst="rect"><a:avLst/></a:prstGeom>
            ${bgXml}
          </p:spPr>
          <p:txBody><a:bodyPr wrap="square"/><a:lstStyle/>${buildTextParagraphsXml(
            formattedText,
            el.fontSize,
            hexColorClean(el.color, '0F172A'),
            el.fontWeight === '600' || el.fontWeight === '700',
            el.italic,
            el.align,
            el.fontFamily
          )}</p:txBody>
        </p:sp>`);
      } else if (el.type === 'shape') {
        const fillXml =
          el.fill && el.fill !== 'transparent'
            ? `<a:solidFill><a:srgbClr val="${hexColorClean(el.fill, '2563EB')}"/></a:solidFill>`
            : '<a:noFill/>';
        const lnXml =
          el.strokeWidth > 0 && el.stroke !== 'transparent'
            ? `<a:ln w="${Math.round(el.strokeWidth * 12700)}"><a:solidFill><a:srgbClr val="${hexColorClean(el.stroke, '0F172A')}"/></a:solidFill></a:ln>`
            : '';
        const labelBody = el.label
          ? `<p:txBody><a:bodyPr anchor="ctr"/><a:lstStyle/>${buildTextParagraphsXml(
              el.label,
              el.labelSize ?? 14,
              hexColorClean(el.labelColor, 'FFFFFF'),
              true,
              false,
              'center',
              'DM Sans'
            )}</p:txBody>`
          : '<p:txBody><a:bodyPr/><a:lstStyle/><a:p/></p:txBody>';
        shapesXml.push(`<p:sp>
          <p:nvSpPr><p:cNvPr id="${sid}" name="Shape ${sid}"/><p:cNvSpPr/><p:nvPr/></p:nvSpPr>
          <p:spPr>
            <a:xfrm rot="${rot}"><a:off x="${x}" y="${y}"/><a:ext cx="${w}" cy="${h}"/></a:xfrm>
            <a:prstGeom prst="${mapShapeKindToPrst(el.shapeKind)}"><a:avLst/></a:prstGeom>
            ${fillXml}${lnXml}
          </p:spPr>
          ${labelBody}
        </p:sp>`);
      } else if (el.type === 'table') {
        shapesXml.push(buildTableXml(el, sid));
      } else if (el.type === 'equation') {
        const unicodeEq = formatLatexToUnicode(el.latex);
        shapesXml.push(`<p:sp>
          <p:nvSpPr><p:cNvPr id="${sid}" name="Equation ${sid}"/><p:cNvSpPr txBox="1"/><p:nvPr/></p:nvSpPr>
          <p:spPr>
            <a:xfrm rot="${rot}"><a:off x="${x}" y="${y}"/><a:ext cx="${w}" cy="${h}"/></a:xfrm>
            <a:prstGeom prst="roundRect"><a:avLst/></a:prstGeom>
            <a:solidFill><a:srgbClr val="${hexColorClean(el.backgroundColor, 'F1F5F9')}"/></a:solidFill>
          </p:spPr>
          <p:txBody><a:bodyPr anchor="ctr"/><a:lstStyle/>${buildTextParagraphsXml(
            unicodeEq,
            el.fontSize,
            hexColorClean(el.color, '0F172A'),
            false,
            true,
            'center',
            'Cambria Math'
          )}</p:txBody>
        </p:sp>`);
      } else if (el.type === 'chart') {
        const summary = [
          `[Chart: ${el.title || el.chartType.toUpperCase()}]`,
          ...el.series.map(
            (s) => `${s.name}: ${el.labels.map((l, i) => `${l}=${s.values[i] ?? 0}`).join(', ')}`
          ),
        ].join('\n');
        shapesXml.push(`<p:sp>
          <p:nvSpPr><p:cNvPr id="${sid}" name="Chart ${sid}"/><p:cNvSpPr/><p:nvPr/></p:nvSpPr>
          <p:spPr>
            <a:xfrm rot="${rot}"><a:off x="${x}" y="${y}"/><a:ext cx="${w}" cy="${h}"/></a:xfrm>
            <a:prstGeom prst="roundRect"><a:avLst/></a:prstGeom>
            <a:solidFill><a:srgbClr val="${hexColorClean(el.backgroundColor, 'F8FAFC')}"/></a:solidFill>
            <a:ln w="12700"><a:solidFill><a:srgbClr val="CBD5E1"/></a:solidFill></a:ln>
          </p:spPr>
          <p:txBody><a:bodyPr wrap="square" anchor="t"/><a:lstStyle/>${buildTextParagraphsXml(
            summary,
            13,
            hexColorClean(el.textColor, '0F172A'),
            false,
            false,
            'left',
            'JetBrains Mono'
          )}</p:txBody>
        </p:sp>`);
      } else if (el.type === 'image') {
        const dataMatch = el.src.match(/^data:image\/(png|jpeg|jpg);base64,(.+)$/i);
        if (dataMatch) {
          const ext = dataMatch[1].toLowerCase() === 'png' ? 'png' : 'jpeg';
          const mediaName = `image_s${slideNum}_${mediaCounter++}.${ext}`;
          const rId = `rIdMedia${mediaCounter}`;
          zip.file(`ppt/media/${mediaName}`, dataMatch[2], { base64: true });
          slideRels.push(
            `<Relationship Id="${rId}" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/image" Target="../media/${mediaName}"/>`
          );
          shapesXml.push(`<p:pic>
            <p:nvPicPr><p:cNvPr id="${sid}" name="${xmlEscape(el.alt || 'Image')}"/><p:cNvPicPr/><p:nvPr/></p:nvPicPr>
            <p:blipFill><a:blip r:embed="${rId}"/><a:stretch><a:fillRect/></a:stretch></p:blipFill>
            <p:spPr><a:xfrm rot="${rot}"><a:off x="${x}" y="${y}"/><a:ext cx="${w}" cy="${h}"/></a:xfrm><a:prstGeom prst="rect"><a:avLst/></a:prstGeom></p:spPr>
          </p:pic>`);
        } else {
          shapesXml.push(`<p:sp>
            <p:nvSpPr><p:cNvPr id="${sid}" name="Image Placeholder ${sid}"/><p:cNvSpPr/><p:nvPr/></p:nvSpPr>
            <p:spPr><a:xfrm><a:off x="${x}" y="${y}"/><a:ext cx="${w}" cy="${h}"/></a:xfrm><a:prstGeom prst="rect"><a:avLst/></a:prstGeom><a:solidFill><a:srgbClr val="E2E8F0"/></a:solidFill></p:spPr>
            <p:txBody><a:bodyPr anchor="ctr"/><a:lstStyle/>${buildTextParagraphsXml(
              el.alt || el.src,
              13,
              '475569',
              false,
              false,
              'center',
              'DM Sans'
            )}</p:txBody>
          </p:sp>`);
        }
      }
    }

    const bgHex = hexColorClean(slide.backgroundColor, 'FFFFFF');
    zip.file(
      `ppt/slides/slide${slideNum}.xml`,
      `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<p:sld xmlns:a="http://schemas.openxmlformats.org/drawingml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships" xmlns:p="http://schemas.openxmlformats.org/presentationml/2006/main">
  <p:cSld>
    <p:bg><p:bgPr><a:solidFill><a:srgbClr val="${bgHex}"/></a:solidFill><a:effectLst/></p:bgPr></p:bg>
    <p:spTree>
      <p:nvGrpSpPr><p:cNvPr id="1" name=""/><p:cNvGrpSpPr/><p:nvPr/></p:nvGrpSpPr>
      <p:grpSpPr><a:xfrm><a:off x="0" y="0"/><a:ext cx="0" cy="0"/><a:chOff x="0" y="0"/><a:chExt cx="0" cy="0"/></a:xfrm></p:grpSpPr>
      ${shapesXml.join('\n')}
    </p:spTree>
  </p:cSld>
</p:sld>`
    );

    zip.file(
      `ppt/slides/_rels/slide${slideNum}.xml.rels`,
      `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">
  ${slideRels.join('\n  ')}
</Relationships>`
    );
  }

  zip.file(
    '[Content_Types].xml',
    `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types">
  <Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/>
  <Default Extension="xml" ContentType="application/xml"/>
  <Default Extension="png" ContentType="image/png"/>
  <Default Extension="jpeg" ContentType="image/jpeg"/>
  <Default Extension="jpg" ContentType="image/jpeg"/>
  <Override PartName="/ppt/presentation.xml" ContentType="application/vnd.openxmlformats-officedocument.presentationml.presentation.main+xml"/>
  <Override PartName="/ppt/slideMasters/slideMaster1.xml" ContentType="application/vnd.openxmlformats-officedocument.presentationml.slideMaster+xml"/>
  <Override PartName="/ppt/slideLayouts/slideLayout1.xml" ContentType="application/vnd.openxmlformats-officedocument.presentationml.slideLayout+xml"/>
  <Override PartName="/ppt/theme/theme1.xml" ContentType="application/vnd.openxmlformats-officedocument.theme+xml"/>
  ${slideOverrides.join('\n  ')}
</Types>`
  );

  zip.file(
    '_rels/.rels',
    `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">
  <Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="ppt/presentation.xml"/>
</Relationships>`
  );

  zip.file(
    'ppt/presentation.xml',
    `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<p:presentation xmlns:a="http://schemas.openxmlformats.org/drawingml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships" xmlns:p="http://schemas.openxmlformats.org/presentationml/2006/main">
  <p:sldMasterIdLst><p:sldMasterId id="2147483648" r:id="rIdMaster1"/></p:sldMasterIdLst>
  <p:sldIdLst>${slideIdList.join('')}</p:sldIdLst>
  <p:sldSz cx="${cx}" cy="${cy}"/>
  <p:notesSz cx="6858000" cy="9144000"/>
</p:presentation>`
  );

  zip.file(
    'ppt/_rels/presentation.xml.rels',
    `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">
  ${presRels.join('\n  ')}
</Relationships>`
  );

  zip.file(
    'ppt/slideMasters/slideMaster1.xml',
    `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<p:sldMaster xmlns:a="http://schemas.openxmlformats.org/drawingml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships" xmlns:p="http://schemas.openxmlformats.org/presentationml/2006/main">
  <p:cSld><p:spTree><p:nvGrpSpPr><p:cNvPr id="1" name=""/><p:cNvGrpSpPr/><p:nvPr/></p:nvGrpSpPr><p:grpSpPr/></p:spTree></p:cSld>
  <p:clrMap bg1="lt1" tx1="dk1" bg2="lt2" tx2="dk2" accent1="accent1" accent2="accent2" accent3="accent3" accent4="accent4" accent5="accent5" accent6="accent6" hlink="hlink" folHlink="folHlink"/>
  <p:sldLayoutIdLst><p:sldLayoutId id="2147483649" r:id="rIdLayout1"/></p:sldLayoutIdLst>
</p:sldMaster>`
  );

  zip.file(
    'ppt/slideMasters/_rels/slideMaster1.xml.rels',
    `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">
  <Relationship Id="rIdLayout1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/slideLayout" Target="../slideLayouts/slideLayout1.xml"/>
  <Relationship Id="rIdTheme1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/theme" Target="../theme/theme1.xml"/>
</Relationships>`
  );

  zip.file(
    'ppt/slideLayouts/slideLayout1.xml',
    `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<p:sldLayout xmlns:a="http://schemas.openxmlformats.org/drawingml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships" xmlns:p="http://schemas.openxmlformats.org/presentationml/2006/main" type="blank">
  <p:cSld name="Blank"><p:spTree><p:nvGrpSpPr><p:cNvPr id="1" name=""/><p:cNvGrpSpPr/><p:nvPr/></p:nvGrpSpPr><p:grpSpPr/></p:spTree></p:cSld>
</p:sldLayout>`
  );

  zip.file(
    'ppt/slideLayouts/_rels/slideLayout1.xml.rels',
    `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">
  <Relationship Id="rIdMaster1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/slideMaster" Target="../slideMasters/slideMaster1.xml"/>
</Relationships>`
  );

  const accentHex = hexColorClean(presentation.theme.accent, '2563EB');
  zip.file(
    'ppt/theme/theme1.xml',
    `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<a:theme xmlns:a="http://schemas.openxmlformats.org/drawingml/2006/main" name="${xmlEscape(presentation.theme.name)}">
  <a:themeElements>
    <a:clrScheme name="${xmlEscape(presentation.theme.name)}">
      <a:dk1><a:srgbClr val="0F172A"/></a:dk1><a:lt1><a:srgbClr val="FFFFFF"/></a:lt1>
      <a:dk2><a:srgbClr val="334155"/></a:dk2><a:lt2><a:srgbClr val="F8FAFC"/></a:lt2>
      <a:accent1><a:srgbClr val="${accentHex}"/></a:accent1><a:accent2><a:srgbClr val="0D9488"/></a:accent2>
      <a:accent3><a:srgbClr val="D97706"/></a:accent3><a:accent4><a:srgbClr val="6366F1"/></a:accent4>
      <a:accent5><a:srgbClr val="EC4899"/></a:accent5><a:accent6><a:srgbClr val="14B8A6"/></a:accent6>
      <a:hlink><a:srgbClr val="${accentHex}"/></a:hlink><a:folHlink><a:srgbClr val="6366F1"/></a:folHlink>
    </a:clrScheme>
    <a:fontScheme name="StudioFonts">
      <a:majorFont><a:latin typeface="${xmlEscape(presentation.theme.headingFont)}"/></a:majorFont>
      <a:minorFont><a:latin typeface="${xmlEscape(presentation.theme.bodyFont)}"/></a:minorFont>
    </a:fontScheme>
    <a:fmtScheme name="StudioFormat"><a:fillStyleLst><a:solidFill><a:schemeClr val="phClr"/></a:solidFill></a:fillStyleLst><a:lnStyleLst><a:ln w="9525"><a:solidFill><a:schemeClr val="phClr"/></a:solidFill></a:ln></a:lnStyleLst><a:effectStyleLst><a:effectStyle><a:effectLst/></a:effectStyle></a:effectStyleLst><a:bgFillStyleLst><a:solidFill><a:schemeClr val="phClr"/></a:solidFill></a:bgFillStyleLst></a:fmtScheme>
  </a:themeElements>
</a:theme>`
  );

  return zip.generateAsync({ type: 'uint8array' });
}

function getAttr(tag: string, attr: string): string | undefined {
  const re = new RegExp(`\\b${attr}="([^"]*)"`, 'i');
  const m = tag.match(re);
  return m ? xmlUnescape(m[1]) : undefined;
}

function extractBlocks(xml: string, tagName: string): string[] {
  const results: string[] = [];
  const openRe = new RegExp(`<${tagName}\\b[^>]*>`, 'g');
  const closeTag = `</${tagName}>`;
  let match: RegExpExecArray | null;
  while ((match = openRe.exec(xml)) !== null) {
    if (match[0].endsWith('/>')) continue;
    const start = match.index;
    const end = xml.indexOf(closeTag, start);
    if (end !== -1) {
      results.push(xml.slice(start, end + closeTag.length));
      openRe.lastIndex = end + closeTag.length;
    }
  }
  return results;
}

export interface PptxImportResult {
  presentation: Presentation;
  warnings: string[];
}

/**
 * Parses a real Open XML (.pptx) file into a Presentation model, preserving
 * slide dimensions, background colors, text runs/formatting, shapes, tables,
 * embedded images, and speaker notes.
 */
export async function importFromPptx(buffer: ArrayBuffer | Uint8Array, fileName = 'Imported Presentation.pptx'): Promise<PptxImportResult> {
  const zip = await JSZip.loadAsync(buffer);
  const warnings: string[] = [];

  const presXmlFile = zip.file('ppt/presentation.xml');
  if (!presXmlFile) {
    throw new Error('Invalid PPTX archive: missing ppt/presentation.xml');
  }
  const presXml = await presXmlFile.async('string');

  let width = 960;
  let height = 540;
  let aspectRatio: '16:9' | '4:3' | 'custom' = '16:9';

  const sldSzMatch = presXml.match(/<p:sldSz\b[^>]*>/);
  if (sldSzMatch) {
    const cx = Number(getAttr(sldSzMatch[0], 'cx'));
    const cy = Number(getAttr(sldSzMatch[0], 'cy'));
    if (cx > 0 && cy > 0) {
      const ratio = cx / cy;
      if (Math.abs(ratio - 16 / 9) < 0.04) {
        aspectRatio = '16:9';
        width = 960;
        height = 540;
      } else if (Math.abs(ratio - 4 / 3) < 0.04) {
        aspectRatio = '4:3';
        width = 960;
        height = 720;
      } else {
        aspectRatio = 'custom';
        width = 960;
        height = Math.round(960 / ratio);
      }
    }
  }

  // Scale factor from EMU to 960-wide logical canvas
  const rawCx = sldSzMatch ? Number(getAttr(sldSzMatch[0], 'cx')) || 9144000 : 9144000;
  const emuScale = width / rawCx;

  // Discover ordered slide paths
  const relsFile = zip.file('ppt/_rels/presentation.xml.rels');
  const relMap: Record<string, string> = {};
  if (relsFile) {
    const relsXml = await relsFile.async('string');
    const relTags = relsXml.match(/<Relationship\b[^>]*>/g) ?? [];
    for (const tag of relTags) {
      const id = getAttr(tag, 'Id');
      const target = getAttr(tag, 'Target');
      if (id && target) {
        relMap[id] = target.startsWith('ppt/') ? target : `ppt/${target.replace(/^\/+/, '')}`;
      }
    }
  }

  const orderedSlidePaths: string[] = [];
  const sldIdTags = presXml.match(/<p:sldId\b[^>]*>/g) ?? [];
  for (const tag of sldIdTags) {
    const rId = getAttr(tag, 'r:id');
    if (rId && relMap[rId]) {
      orderedSlidePaths.push(relMap[rId]);
    }
  }

  if (orderedSlidePaths.length === 0) {
    Object.keys(zip.files)
      .filter((p) => /^ppt\/slides\/slide\d+\.xml$/i.test(p))
      .sort()
      .forEach((p) => orderedSlidePaths.push(p));
  }

  const slides: Slide[] = [];

  for (let sIdx = 0; sIdx < orderedSlidePaths.length; sIdx++) {
    const slidePath = orderedSlidePaths[sIdx];
    const slideFile = zip.file(slidePath);
    if (!slideFile) continue;
    const slideXml = await slideFile.async('string');

    // Parse slide relationships for media and notes
    const slideBase = slidePath.split('/').pop() ?? '';
    const slideRelsPath = `ppt/slides/_rels/${slideBase}.rels`;
    const slideRelTargets: Record<string, string> = {};
    let notesText = '';

    const slideRelsFile = zip.file(slideRelsPath);
    if (slideRelsFile) {
      const sRelsXml = await slideRelsFile.async('string');
      const relTags = sRelsXml.match(/<Relationship\b[^>]*>/g) ?? [];
      for (const tag of relTags) {
        const id = getAttr(tag, 'Id');
        const target = getAttr(tag, 'Target');
        const type = getAttr(tag, 'Type') ?? '';
        if (id && target) {
          const normalized = target.startsWith('../')
            ? `ppt/${target.slice(3)}`
            : target.startsWith('ppt/')
              ? target
              : `ppt/slides/${target}`;
          slideRelTargets[id] = normalized;
          if (type.includes('notesSlide')) {
            const notesFile = zip.file(normalized);
            if (notesFile) {
              const notesXml = await notesFile.async('string');
              const noteMatches = [...notesXml.matchAll(/<a:t>([\s\S]*?)<\/a:t>/g)];
              notesText = noteMatches.map((m) => xmlUnescape(m[1])).join(' ').trim();
            }
          }
        }
      }
    }

    // Background color
    let backgroundColor = '#FFFFFF';
    const bgBlock = extractBlocks(slideXml, 'p:bg')[0];
    if (bgBlock) {
      const clrMatch = bgBlock.match(/<a:srgbClr\s+val="([0-9A-Fa-f]{6})"/);
      if (clrMatch) backgroundColor = `#${clrMatch[1].toUpperCase()}`;
    }

    const elements: SlideElement[] = [];
    let z = 1;

    // Parse shapes and text boxes (<p:sp>)
    const spBlocks = extractBlocks(slideXml, 'p:sp');
    for (const sp of spBlocks) {
      const offMatch = sp.match(/<a:off\b[^>]*>/);
      const extMatch = sp.match(/<a:ext\b[^>]*>/);
      const x = offMatch ? Math.round((Number(getAttr(offMatch[0], 'x')) || 0) * emuScale) : 60;
      const y = offMatch ? Math.round((Number(getAttr(offMatch[0], 'y')) || 0) * emuScale) : 60;
      const w = extMatch ? Math.max(24, Math.round((Number(getAttr(extMatch[0], 'cx')) || 1200000) * emuScale)) : 280;
      const h = extMatch ? Math.max(20, Math.round((Number(getAttr(extMatch[0], 'cy')) || 600000) * emuScale)) : 64;

      const paragraphs = extractBlocks(sp, 'a:p');
      const lines: string[] = [];
      let fontSize = 18;
      let bold = false;
      let italic = false;
      let textColor = '#0F172A';
      let align: 'left' | 'center' | 'right' = 'left';

      for (const p of paragraphs) {
        const pPr = p.match(/<a:pPr\b[^>]*>/);
        if (pPr) {
          const algn = getAttr(pPr[0], 'algn');
          if (algn === 'ctr') align = 'center';
          else if (algn === 'r') align = 'right';
        }
        const rPr = p.match(/<a:rPr\b[^>]*>/);
        if (rPr) {
          const sz = Number(getAttr(rPr[0], 'sz'));
          if (sz > 0) fontSize = Math.max(10, Math.round(sz / 75));
          if (getAttr(rPr[0], 'b') === '1') bold = true;
          if (getAttr(rPr[0], 'i') === '1') italic = true;
        }
        const rClr = p.match(/<a:rPr[\s\S]*?<a:srgbClr\s+val="([0-9A-Fa-f]{6})"/);
        if (rClr) textColor = `#${rClr[1].toUpperCase()}`;

        const tRuns = [...p.matchAll(/<a:t>([\s\S]*?)<\/a:t>/g)].map((m) => xmlUnescape(m[1]));
        lines.push(tRuns.join(''));
      }

      const fullText = lines.join('\n').trim();
      const prstMatch = sp.match(/<a:prstGeom\s+prst="([^"]+)"/);
      const prst = prstMatch ? prstMatch[1] : 'rect';
      const spPrBlock = extractBlocks(sp, 'p:spPr')[0] ?? '';
      const fillClr = spPrBlock.match(/<a:solidFill>\s*<a:srgbClr\s+val="([0-9A-Fa-f]{6})"/);
      const isTxBox = /txBox="1"/.test(sp);

      if ((isTxBox || (!fillClr && prst === 'rect')) && fullText) {
        const el: TextElement = {
          id: nextId('txt'),
          type: 'text',
          x,
          y,
          width: w,
          height: h,
          rotation: 0,
          opacity: 1,
          zIndex: z++,
          text: fullText,
          fontFamily: 'DM Sans',
          fontSize,
          fontWeight: bold ? '700' : '400',
          italic,
          underline: false,
          color: textColor,
          backgroundColor: fillClr ? `#${fillClr[1].toUpperCase()}` : 'transparent',
          align,
          listStyle: 'none',
          lineHeight: 1.3,
        };
        elements.push(el);
      } else {
        const el: ShapeElement = {
          id: nextId('shp'),
          type: 'shape',
          shapeKind: mapPrstToShapeKind(prst),
          x,
          y,
          width: w,
          height: h,
          rotation: 0,
          opacity: 1,
          zIndex: z++,
          fill: fillClr ? `#${fillClr[1].toUpperCase()}` : '#2563EB',
          stroke: 'transparent',
          strokeWidth: 0,
          cornerRadius: prst === 'roundRect' ? 8 : 0,
          label: fullText || undefined,
          labelColor: textColor,
          labelSize: fontSize,
        };
        elements.push(el);
      }
    }

    // Parse Tables (<p:graphicFrame> containing <a:tbl>)
    const gFrames = extractBlocks(slideXml, 'p:graphicFrame');
    for (const gf of gFrames) {
      const tbl = extractBlocks(gf, 'a:tbl')[0];
      if (!tbl) {
        warnings.push(`Slide ${sIdx + 1}: Unsupported graphic frame imported as skipped object.`);
        continue;
      }
      const offMatch = gf.match(/<a:off\b[^>]*>/);
      const extMatch = gf.match(/<a:ext\b[^>]*>/);
      const x = offMatch ? Math.round((Number(getAttr(offMatch[0], 'x')) || 0) * emuScale) : 60;
      const y = offMatch ? Math.round((Number(getAttr(offMatch[0], 'y')) || 0) * emuScale) : 80;
      const w = extMatch ? Math.max(120, Math.round((Number(getAttr(extMatch[0], 'cx')) || 4000000) * emuScale)) : 480;
      const h = extMatch ? Math.max(60, Math.round((Number(getAttr(extMatch[0], 'cy')) || 2000000) * emuScale)) : 200;

      const trBlocks = extractBlocks(tbl, 'a:tr');
      const rows: string[][] = trBlocks.map((tr) =>
        extractBlocks(tr, 'a:tc').map((tc) =>
          [...tc.matchAll(/<a:t>([\s\S]*?)<\/a:t>/g)].map((m) => xmlUnescape(m[1])).join(' ').trim()
        )
      );

      if (rows.length > 0) {
        elements.push({
          id: nextId('tbl'),
          type: 'table',
          x,
          y,
          width: w,
          height: h,
          rotation: 0,
          opacity: 1,
          zIndex: z++,
          rows,
          headerRow: true,
          headerBg: '#0F172A',
          headerColor: '#FFFFFF',
          cellBg: '#F8FAFC',
          cellColor: '#0F172A',
          borderColor: '#CBD5E1',
          fontSize: 13,
        });
      }
    }

    // Parse Pictures (<p:pic>)
    const picBlocks = extractBlocks(slideXml, 'p:pic');
    for (const pic of picBlocks) {
      const offMatch = pic.match(/<a:off\b[^>]*>/);
      const extMatch = pic.match(/<a:ext\b[^>]*>/);
      const x = offMatch ? Math.round((Number(getAttr(offMatch[0], 'x')) || 0) * emuScale) : 80;
      const y = offMatch ? Math.round((Number(getAttr(offMatch[0], 'y')) || 0) * emuScale) : 80;
      const w = extMatch ? Math.max(40, Math.round((Number(getAttr(extMatch[0], 'cx')) || 2400000) * emuScale)) : 320;
      const h = extMatch ? Math.max(40, Math.round((Number(getAttr(extMatch[0], 'cy')) || 1800000) * emuScale)) : 220;

      const blipMatch = pic.match(/<a:blip\b[^>]*>/);
      const rEmbed = blipMatch ? getAttr(blipMatch[0], 'r:embed') : undefined;
      if (rEmbed && slideRelTargets[rEmbed]) {
        const mediaFile = zip.file(slideRelTargets[rEmbed]);
        if (mediaFile) {
          const base64 = await mediaFile.async('base64');
          const ext = slideRelTargets[rEmbed].split('.').pop()?.toLowerCase() ?? 'png';
          const mime = ext === 'jpg' || ext === 'jpeg' ? 'image/jpeg' : ext === 'svg' ? 'image/svg+xml' : 'image/png';
          elements.push({
            id: nextId('img'),
            type: 'image',
            x,
            y,
            width: w,
            height: h,
            rotation: 0,
            opacity: 1,
            zIndex: z++,
            src: `data:${mime};base64,${base64}`,
            alt: slideRelTargets[rEmbed].split('/').pop() ?? 'Imported Image',
            objectFit: 'contain',
            borderRadius: 4,
          });
        }
      }
    }

    slides.push({
      id: nextId('slide'),
      title: `Slide ${sIdx + 1}`,
      backgroundColor,
      transition: { kind: 'fade', durationMs: 400 },
      notes: notesText,
      elements,
    });
  }

  if (slides.length === 0) {
    throw new Error('No slides could be extracted from the PPTX archive.');
  }

  return {
    presentation: {
      id: nextId('pres'),
      title: fileName.replace(/\.pptx$/i, ''),
      author: 'Imported Deck',
      dimensions: { aspectRatio, width, height },
      theme: THEMES[0],
      slides,
      updatedAt: new Date().toISOString(),
    },
    warnings,
  };
}
