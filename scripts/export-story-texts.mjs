// Xuất truyện đồng hành (storyTitle + storyParagraphs) ra .tmp-audio/story-texts.json cho VieNeu-TTS.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const src = fs.readFileSync(path.join(root, 'src/data/coLearningLessons.ts'), 'utf8');

const items = [];
const idRe = /^\s{4}id:\s*'(bai-[^']+)'/gm;
const starts = [...src.matchAll(idRe)].map((m) => ({ id: m[1], index: m.index }));
starts.forEach((s, i) => {
  const block = src.slice(s.index, i + 1 < starts.length ? starts[i + 1].index : src.length);
  const title = block.match(/storyTitle:\s*'((?:[^'\\]|\\.)*)'/)?.[1];
  const arrStart = block.indexOf('storyParagraphs:');
  if (!title || arrStart < 0) throw new Error(`Thiếu truyện cho ${s.id}`);
  const open = block.indexOf('[', arrStart);
  let depth = 0;
  let end = open;
  for (; end < block.length; end++) {
    if (block[end] === '[') depth++;
    else if (block[end] === ']' && --depth === 0) break;
  }
  const paragraphs = Function(`"use strict"; return ${block.slice(open, end + 1)};`)();
  const clean = (t) => String(t).replace(/\s+/g, ' ').trim();
  items.push({ key: s.id, text: [clean(title), ...paragraphs.map(clean)].join('. ').replace(/\.\./g, '.') });
});

const outDir = path.join(root, '.tmp-audio');
fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(path.join(outDir, 'story-texts.json'), JSON.stringify(items, null, 2), 'utf8');
console.log(`Exported ${items.length} stories`);
