import type { SubtitleItem, SubtitleTrack } from '../types';

const DEFAULT_TRACK = { id: 'KRCC', language: 'ko-KR', name: 'Korean' };
export const SAMI_CLASS_ID = /^[a-z0-9_-]+$/i;
const ENTITIES: Record<string, string> = {
  amp: '&',
  apos: "'",
  gt: '>',
  lt: '<',
  nbsp: ' ',
  quot: '"',
};

export function getSubtitleTrackLabel(track: SubtitleTrack): string {
  const locale = track.language?.split(/[-_]/)[0].toLowerCase();
  if (locale === 'ko' || track.id === 'KRCC' || track.id === 'KOCC') return '한국어';
  if (locale === 'en' || track.id === 'ENCC') return '영어';
  return track.name || track.id;
}

export function compareSubtitleTracks(a?: SubtitleTrack, b?: SubtitleTrack): number {
  const rank = (track?: SubtitleTrack) => {
    if (!track) return 3;
    const label = getSubtitleTrackLabel(track);
    if (label === '한국어') return 0;
    if (label === '영어') return 1;
    return 2;
  };
  return rank(a) - rank(b) || (a?.id ?? '').localeCompare(b?.id ?? '');
}

export function getSubtitleTracks(items: SubtitleItem[]): SubtitleTrack[] {
  const tracks = new Map<string, SubtitleTrack>();
  for (const { track } of items) {
    if (track) tracks.set(track.id, track);
  }
  return [...tracks.values()].sort(compareSubtitleTracks);
}

function decodeText(raw: string): string {
  return raw
    .replace(/<br\b[^>]*>/gi, '\n')
    .replace(/<[^>]+>/g, '')
    .replace(/&(#x[\da-f]+|#\d+|amp|apos|gt|lt|nbsp|quot);/gi, (entity, code: string) => {
      if (!code.startsWith('#')) return ENTITIES[code.toLowerCase()];
      const value = Number(code.replace(/^#x/i, '0x').replace(/^#/, ''));
      return value <= 0x10ffff ? String.fromCodePoint(value) : entity;
    })
    .replace(/\r\n?/g, '\n')
    .trim();
}

function escapeText(text: string): string {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/\r\n?|\n/g, '<br>');
}

export function parseSmi(content: string): SubtitleItem[] {
  const bodyStart = content.search(/<BODY\b[^>]*>/i);
  const body = (bodyStart < 0 ? content : content.slice(bodyStart)).replace(/<!--[\s\S]*?-->/g, '');
  const header = bodyStart < 0 ? content : content.slice(0, bodyStart);
  const tracks = new Map<string, SubtitleTrack>();

  for (const style of header.matchAll(/<style\b[^>]*>([\s\S]*?)<\/style\s*>/gi)) {
    for (const [, className, rules] of style[1].matchAll(/\.([\w-]+)\s*\{([^}]*)\}/g)) {
      const id = className.toUpperCase();
      const name = /(?:^|;)\s*name\s*:\s*([^;]+)/i
        .exec(rules)?.[1]
        .trim()
        .replace(/^["']|["']$/g, '');
      const language = /(?:^|;)\s*lang\s*:\s*["']?([\w-]+)/i.exec(rules)?.[1];
      tracks.set(id, { id, name, language });
    }
  }

  const eventsByTrack = new Map<string, Map<number, string>>();
  const addEvent = (time: number, raw: string, className = DEFAULT_TRACK.id) => {
    const id = className.toUpperCase();
    let events = eventsByTrack.get(id);
    if (!events) {
      events = new Map();
      eventsByTrack.set(id, events);
    }
    events.set(time, decodeText(raw));
  };

  let previousSync: RegExpMatchArray | undefined;
  const addSync = (sync: RegExpMatchArray, end: number) => {
    const time = Number(sync[1]) / 1000;
    const block = body.slice(sync.index! + sync[0].length, end);
    const paragraphs = block.matchAll(/<P\b([^>]*)>([\s\S]*?)(?=<P\b|$)/gi);
    let hasParagraph = false;
    for (const [, attributes, raw] of paragraphs) {
      hasParagraph = true;
      const className = /\bclass\s*=\s*["']?([\w-]+)/i.exec(attributes)?.[1];
      addEvent(time, raw, className);
    }
    if (!hasParagraph) addEvent(time, block);
  };

  for (const sync of body.matchAll(/<SYNC\b[^>]*\sStart\s*=\s*["']?(\d+)["']?[^>]*>/gi)) {
    if (previousSync) addSync(previousSync, sync.index!);
    previousSync = sync;
  }
  if (previousSync) addSync(previousSync, body.length);

  const items: SubtitleItem[] = [];
  const idSuffix = Date.now();
  for (const [id, events] of eventsByTrack) {
    const track = tracks.get(id) ?? { id };
    const sorted = [...events].sort(([a], [b]) => a - b);
    sorted.forEach(([startTime, text], index) => {
      if (text) {
        items.push({
          id: 'smi-' + (items.length + 1) + '-' + idSuffix,
          startTime,
          endTime: sorted[index + 1]?.[0] ?? startTime + 3,
          text,
          track,
        });
      }
    });
  }
  return items.sort((a, b) => a.startTime - b.startTime || compareSubtitleTracks(a.track, b.track));
}

export function subtitlesToSmi(items: SubtitleItem[], title = 'Subtitles'): string {
  const tracks = getSubtitleTracks(items);
  if (tracks.length === 0) tracks.push(DEFAULT_TRACK);
  const defaultLanguages: Record<string, string> = { KRCC: 'ko-KR', KOCC: 'ko-KR', ENCC: 'en-US' };
  const style = tracks.map(({ id, name, language }) => {
    const label = (name || getSubtitleTrackLabel({ id, language })).replace(/[;{}<>\r\n]/g, '');
    const locale = (language || defaultLanguages[id] || 'und').replace(/[^\w-]/g, '');
    return '.' + id + ' { Name: ' + label + '; lang: ' + locale + '; SAMIType: CC; }';
  });
  const events = new Map<number, string[]>();
  const addEvent = (ms: number, id: string, text: string) => {
    const paragraphs = events.get(ms) ?? [];
    paragraphs.push('<P Class=' + id + '>' + text);
    events.set(ms, paragraphs);
  };
  const byTrack = new Map<string, SubtitleItem[]>();
  for (const item of items) {
    if (!item.text.trim()) continue;
    const id = item.track?.id ?? tracks[0].id;
    const cues = byTrack.get(id) ?? [];
    cues.push(item);
    byTrack.set(id, cues);
  }

  for (const { id } of tracks) {
    const cues = byTrack.get(id)?.sort((a, b) => a.startTime - b.startTime) ?? [];
    cues.forEach((cue, index) => {
      const start = Math.round(cue.startTime * 1000);
      const nextStart = Math.round((cues[index + 1]?.startTime ?? Infinity) * 1000);
      if (start === nextStart) return;
      const end = Math.max(start + 1, Math.round(cue.endTime * 1000));
      addEvent(start, id, escapeText(cue.text));
      if (end < nextStart) addEvent(end, id, '&nbsp;');
    });
  }

  const body = [...events]
    .sort(([a], [b]) => a - b)
    .map(([ms, paragraphs]) => '<SYNC Start=' + ms + '>' + paragraphs.join('\n'));

  return [
    '<SAMI>',
    '<HEAD>',
    '<TITLE>' + escapeText(title) + '</TITLE>',
    '<STYLE TYPE="text/css">',
    '<!--',
    'P { font-family: Pretendard, sans-serif; font-size: 20pt; text-align: center; color: white; background-color: black; }',
    ...style,
    '-->',
    '</STYLE>',
    '</HEAD>',
    '<BODY>',
    ...body,
    '</BODY>',
    '</SAMI>',
  ].join('\n');
}
