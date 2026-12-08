import type { LectureObject } from './deck';

export type SlideAnimation = {
  object: LectureObject;
  shapeId: string;
  highlightId?: string;
};

export function slideTiming(animations: SlideAnimation[]) {
  if (!animations.length) return '';

  let id = 2;
  const nextId = () => ++id;
  const start = (delay: number | 'indefinite' = 0) =>
    `<p:stCondLst><p:cond delay="${delay}"/></p:stCondLst>`;
  const group = (body: string, delay: number | 'indefinite' = 0) =>
    `<p:par><p:cTn id="${nextId()}" fill="hold">${start(delay)}<p:childTnLst>${body}</p:childTnLst></p:cTn></p:par>`;
  const behavior = (
    shapeId: string,
    duration: number,
    attribute?: string,
    delay?: number,
    hold = false
  ) =>
    `<p:cBhvr><p:cTn id="${nextId()}" dur="${duration}"${hold ? ' fill="hold"' : ''}>` +
    `${delay === undefined ? '' : start(delay)}</p:cTn><p:tgtEl><p:spTgt spid="${shapeId}"/></p:tgtEl>` +
    `${attribute ? `<p:attrNameLst><p:attrName>${attribute}</p:attrName></p:attrNameLst>` : ''}</p:cBhvr>`;
  const visibility = (shapeId: string, value: 'visible' | 'hidden', delay: number) =>
    `<p:set>${behavior(shapeId, 1, 'style.visibility', delay, true)}<p:to><p:strVal val="${value}"/></p:to></p:set>`;
  const fade = (shapeId: string, duration: number, direction: 'in' | 'out' = 'in') =>
    `<p:animEffect transition="${direction}" filter="fade">${behavior(shapeId, duration)}</p:animEffect>`;
  const effect = (preset: number, kind: string, children: string, node = 'clickEffect') =>
    `<p:par><p:cTn id="${nextId()}" presetID="${preset}" presetClass="${kind}" presetSubtype="0" fill="hold" grpId="0" nodeType="${node}">` +
    `${start()}<p:childTnLst>${children}</p:childTnLst></p:cTn></p:par>`;

  const sequence = animations
    .map(({ object, shapeId, highlightId }) => {
      const duration = object.duration;
      let click;
      switch (object.effect) {
        case 'move': {
          const path = `M 0 0 L ${(object.moveX / 100).toFixed(5)} ${(object.moveY / 100).toFixed(5)} E`;
          const motion = `<p:animMotion origin="layout" path="${path}" pathEditMode="relative">${behavior(shapeId, duration, undefined, undefined, true)}</p:animMotion>`;
          click = effect(0, 'path', motion);
          break;
        }
        case 'zoom': {
          const scale = `<p:animScale>${behavior(shapeId, duration, undefined, undefined, true)}<p:from x="35000" y="35000"/><p:to x="100000" y="100000"/></p:animScale>`;
          click = effect(
            23,
            'entr',
            visibility(shapeId, 'visible', 0) + fade(shapeId, duration) + scale
          );
          break;
        }
        case 'color': {
          if (!highlightId) throw new Error('강조 이미지가 누락되었습니다.');
          click = effect(
            10,
            'entr',
            visibility(highlightId, 'visible', 0) + fade(highlightId, duration)
          );
          click += effect(
            10,
            'exit',
            fade(shapeId, duration, 'out') + visibility(shapeId, 'hidden', duration - 1),
            'withEffect'
          );
          break;
        }
        default:
          click = effect(10, 'entr', visibility(shapeId, 'visible', 0) + fade(shapeId, duration));
      }
      return group(group(click), 'indefinite');
    })
    .join('');

  const condition = (name: 'prev' | 'next', event: 'onPrev' | 'onNext') =>
    `<p:${name}CondLst><p:cond evt="${event}" delay="0"><p:tgtEl><p:sldTgt/></p:tgtEl></p:cond></p:${name}CondLst>`;
  const builds = animations
    .flatMap(({ shapeId, highlightId }) => (highlightId ? [shapeId, highlightId] : [shapeId]))
    .map((shapeId) => `<p:bldP spid="${shapeId}" grpId="0"/>`)
    .join('');

  return (
    '<p:timing><p:tnLst><p:par><p:cTn id="1" dur="indefinite" restart="never" nodeType="tmRoot">' +
    '<p:childTnLst><p:seq concurrent="1" nextAc="seek">' +
    `<p:cTn id="2" dur="indefinite" nodeType="mainSeq"><p:childTnLst>${sequence}</p:childTnLst></p:cTn>` +
    `${condition('prev', 'onPrev')}${condition('next', 'onNext')}</p:seq></p:childTnLst></p:cTn></p:par></p:tnLst>` +
    `<p:bldLst>${builds}</p:bldLst></p:timing>`
  );
}
