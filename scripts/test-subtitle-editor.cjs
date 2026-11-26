// Run: node scripts/test-subtitle-editor.cjs
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const ts = require('typescript');

const utilsDir = path.resolve(__dirname, '../src/sections/video-master/utils');

function loadSubtitleUtility(name) {
  const module = { exports: {} };
  const { outputText } = ts.transpileModule(
    fs.readFileSync(path.join(utilsDir, name + '.ts'), 'utf8'),
    {
      compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022 },
    }
  );
  new Function('module', 'exports', 'require', outputText)(module, module.exports, (specifier) =>
    loadSubtitleUtility(specifier)
  );
  return module.exports;
}

const {
  parseSubtitleFile,
  parseSubtitleContent,
  subtitlesToSmi,
  subtitlesToJson,
  splitSubtitleItem,
  validateAndFixSubtitles,
  drawSubtitleToCanvas,
  DEFAULT_SUBTITLE_STYLE,
} = loadSubtitleUtility('subtitle-processor');

const smi = [
  '<SAMI><HEAD><STYLE><!--',
  '.KOR { Name: Korean; lang: ko-KR; SAMIType: CC; }',
  '.ENCC { Name: English; lang: en-US; SAMIType: CC; }',
  '--></STYLE></HEAD><BODY>',
  '<SYNC Start="1000"><P Class=KOR>한글<br>둘째 줄<P Class=ENCC>English &amp; text',
  "<SYNC Start='4000'><P Class=ENCC>&nbsp;",
  '<SYNC Start=3000><P Class=ENCC>Next in English',
  '<SYNC Start=5000><P Class=KOR>&#160;',
  '</BODY></SAMI>',
].join('\n');

const cp949 = Buffer.concat([
  Buffer.from('<SAMI><BODY><SYNC Start=0><P Class=KRCC>'),
  Buffer.from([0xc7, 0xd1, 0xb1, 0xdb]),
  Buffer.from('<SYNC Start=500><P Class=KRCC>&nbsp;</BODY></SAMI>'),
]);
const buffer = (bytes) => bytes.buffer.slice(bytes.byteOffset, bytes.byteOffset + bytes.byteLength);
const shape = (cues) =>
  cues.map(({ startTime, endTime, text, track }) => [startTime, endTime, text, track?.id]);

assert.deepEqual(shape(parseSubtitleFile('legacy.smi', buffer(cp949))), [[0, 0.5, '한글', 'KRCC']]);
const cues = parseSubtitleFile('bilingual.smi', buffer(Buffer.from(smi)));
assert.deepEqual(shape(cues), [
  [1, 5, '한글\n둘째 줄', 'KOR'],
  [1, 3, 'English & text', 'ENCC'],
  [3, 4, 'Next in English', 'ENCC'],
]);

assert.deepEqual(shape(parseSubtitleContent(subtitlesToSmi(cues))), shape(cues));
assert.deepEqual(shape(parseSubtitleContent(subtitlesToJson(cues))), shape(cues));
assert.equal(validateAndFixSubtitles(cues).issuesFixedCount, 0, 'different tracks can overlap');
assert.ok(splitSubtitleItem(cues[0], 3).every((cue) => cue.track.id === 'KOR'));

const drawnLines = [];
const context = {
  save() {},
  restore() {},
  measureText: (text) => ({ width: text.length }),
  fillText: (text) => drawnLines.push(text),
};
drawSubtitleToCanvas(context, cues, 3, 1280, 720, {
  ...DEFAULT_SUBTITLE_STYLE,
  backgroundEnabled: false,
  strokeWidth: 0,
});
assert.deepEqual(drawnLines, ['한글', '둘째 줄', 'Next in English']);
console.log(
  'PASS: legacy Korean decoding, bilingual timing, SMI/JSON round trips, split, and preview'
);
