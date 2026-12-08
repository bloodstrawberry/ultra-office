import type { SlideAnimation } from './pptx-timing';
import type { LectureDeck, LectureObject } from './deck';

import JSZip from 'jszip';
import { toPng } from 'html-to-image';
import { flushSync } from 'react-dom';
import { createRoot } from 'react-dom/client';

import { loadPptxGenJs } from 'src/sections/doc-master/utils/pptx-generator';

import { SLIDE_SIZES } from './deck';
import { slideTiming } from './pptx-timing';
import { LectureObjectContent } from '../components/lecture-object-content';

const PX_PER_INCH = 72;
const PML_NS = 'http://schemas.openxmlformats.org/presentationml/2006/main';

type ExportedAnimation = { object: LectureObject; name: string; highlightName?: string };

export async function exportLecturePptx(deck: LectureDeck) {
  await loadPptxGenJs();
  if (!window.PptxGenJS) throw new Error('PPTX 라이브러리를 불러오지 못했습니다.');

  const { width, height } = SLIDE_SIZES[deck.ratio];
  const pptx = new window.PptxGenJS();
  pptx.defineLayout({ name: 'LECTURE', width: width / PX_PER_INCH, height: height / PX_PER_INCH });
  pptx.layout = 'LECTURE';
  pptx.title = deck.title;

  const host = document.createElement('div');
  host.style.cssText = 'position:fixed; left:-100000px; top:0; pointer-events:none';
  host.setAttribute('aria-hidden', 'true');
  document.body.append(host);
  const root = createRoot(host);
  let fontEmbedCSS: string | undefined;

  async function snapshot(object: LectureObject, w: number, h: number, color: string) {
    flushSync(() =>
      root.render(<LectureObjectContent object={object} width={w} height={h} color={color} />)
    );
    const node = host.firstElementChild as HTMLElement;
    node.getBoundingClientRect();
    if (object.kind === 'equation') {
      await document.fonts.ready;
      fontEmbedCSS ??= await embedKatexFonts();
    }
    return toPng(node, {
      width: w,
      height: h,
      pixelRatio: 2,
      fontEmbedCSS: object.kind === 'equation' ? fontEmbedCSS : '',
    });
  }

  const effects: ExportedAnimation[][] = [];
  try {
    for (const slide of deck.slides) {
      const pptSlide = pptx.addSlide();
      pptSlide.background = { color: slide.background.slice(1) };
      const slideEffects: ExportedAnimation[] = [];
      for (const [index, object] of slide.objects.entries()) {
        if (!object.content.trim()) continue;
        const name = `lecture-object-${index}`;
        const w = (object.w * width) / 100;
        const h = (object.h * height) / 100;
        const bounds = {
          x: (object.x * width) / (100 * PX_PER_INCH),
          y: (object.y * height) / (100 * PX_PER_INCH),
          w: w / PX_PER_INCH,
          h: h / PX_PER_INCH,
        };
        const addObject = async (objectName: string, color: string) => {
          if (object.kind === 'text') {
            pptSlide.addText(object.content, {
              ...bounds,
              objectName,
              color: color.slice(1),
              fontSize: object.fontSize,
              fontFace: 'Arial',
              margin: 0,
              align: 'center',
              valign: 'mid',
              wrap: true,
            });
          } else {
            pptSlide.addImage({
              ...bounds,
              objectName,
              altText: object.content,
              data: await snapshot(object, w, h, color),
            });
          }
        };
        await addObject(name, object.color);
        if (object.effect === 'color') {
          const highlightName = `${name}-highlight`;
          await addObject(highlightName, object.highlight);
          slideEffects.push({ object, name, highlightName });
        } else if (object.effect !== 'none') {
          slideEffects.push({ object, name });
        }
      }
      effects.push(slideEffects);
    }
  } finally {
    root.unmount();
    host.remove();
  }

  const zip = await JSZip.loadAsync(await pptx.write({ outputType: 'arraybuffer' }));
  for (const [index, slideEffects] of effects.entries()) {
    if (!slideEffects.length) continue;
    const path = `ppt/slides/slide${index + 1}.xml`;
    const xml = await zip.file(path)?.async('string');
    if (!xml) throw new Error('슬라이드 XML이 누락되었습니다.');
    zip.file(path, addTiming(xml, slideEffects));
  }

  const blob = await zip.generateAsync({
    type: 'blob',
    compression: 'DEFLATE',
    mimeType: 'application/vnd.openxmlformats-officedocument.presentationml.presentation',
  });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `${deck.title.trim().replace(/[\\/:*?"<>|]/g, '_') || '강의 자료'}.pptx`;
  link.click();
  window.setTimeout(() => URL.revokeObjectURL(url), 30000);
}

function addTiming(xml: string, effects: ExportedAnimation[]) {
  const parser = new DOMParser();
  const documentXml = parser.parseFromString(xml, 'application/xml');
  const names = new Map(
    Array.from(documentXml.getElementsByTagNameNS(PML_NS, 'cNvPr'), (node) => [
      node.getAttribute('name'),
      node.getAttribute('id'),
    ])
  );
  const animations: SlideAnimation[] = effects.map(({ object, name, highlightName }) => {
    const shapeId = names.get(name);
    const highlightId = highlightName ? names.get(highlightName) : undefined;
    if (!shapeId || (highlightName && !highlightId))
      throw new Error('애니메이션 대상을 찾지 못했습니다.');
    return { object, shapeId, highlightId: highlightId ?? undefined };
  });

  const timing = parser.parseFromString(
    `<p:sld xmlns:p="${PML_NS}">${slideTiming(animations)}</p:sld>`,
    'application/xml'
  ).documentElement.firstElementChild;
  if (!timing) throw new Error('애니메이션 XML이 비어 있습니다.');
  const slide = documentXml.documentElement;
  const extension = Array.from(slide.children).find((node) => node.localName === 'extLst') ?? null;
  slide.insertBefore(documentXml.importNode(timing, true), extension);
  return new XMLSerializer().serializeToString(documentXml);
}

async function embedKatexFonts() {
  const fonts: { rule: CSSFontFaceRule; url: string }[] = [];
  for (const sheet of Array.from(document.styleSheets)) {
    let rules: CSSRuleList;
    try {
      rules = sheet.cssRules;
    } catch {
      continue;
    }
    for (const rule of Array.from(rules)) {
      if (!(rule instanceof CSSFontFaceRule) || !rule.style.fontFamily.includes('KaTeX_')) continue;
      const source = rule.style
        .getPropertyValue('src')
        .match(/url\(["']?([^"')]+)["']?\)\s*format\(["']?woff2["']?\)/i);
      if (source)
        fonts.push({ rule, url: new URL(source[1], sheet.href ?? document.baseURI).href });
    }
  }
  if (!fonts.length) throw new Error('수식 글꼴을 찾지 못했습니다.');
  return (
    await Promise.all(
      fonts.map(async ({ rule, url }) => {
        const response = await fetch(url);
        if (!response.ok) throw new Error('수식 글꼴을 읽지 못했습니다.');
        const blob = new Blob([await response.arrayBuffer()], { type: 'font/woff2' });
        const encoded = await new Promise<string>((resolve, reject) => {
          const reader = new FileReader();
          reader.onload = () => resolve(String(reader.result));
          reader.onerror = reject;
          reader.readAsDataURL(blob);
        });
        return `@font-face{font-family:${rule.style.fontFamily};font-style:${rule.style.fontStyle};font-weight:${rule.style.fontWeight};src:url("${encoded}") format("woff2");}`;
      })
    )
  ).join('\n');
}
