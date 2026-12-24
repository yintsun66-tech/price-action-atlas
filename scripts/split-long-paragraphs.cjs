/* Splits long lesson paragraphs at sentence ends. No character is added, removed or changed; only the paragraph breaks move.
   Licensed translations keep the paragraphs of their source. `--list` prints the breaks without writing. */
const fs = require('node:fs');
const path = require('node:path');
const folder = path.join(__dirname, '../dist/reading/articles');
const LIMIT = 170, list = process.argv.includes('--list');
// A new paragraph should not open with a word that leans on the sentence before it.
const leaning = /^(但|不過|所以|因此|因為|而|也|它|他|她|這|那|此|其|就|才|若仍|否則|相反|同樣|例如|再|並|又|後者|前者|兩者|兩個|兩種|兩筆|兩天|三|反過來|如果沒有|沒有)/;

function sentences(text) {
  const out = [];
  let from = 0, depth = 0;
  for (let i = 0; i < text.length; i++) {
    if ('「（『('.includes(text[i])) depth++;
    if ('」）』)'.includes(text[i])) depth = Math.max(0, depth - 1);
    if (depth === 0 && /[。？！]/.test(text[i]) && !/[」）』)]/.test(text[i + 1] || '')) { out.push(text.slice(from, i + 1)); from = i + 1; }
  }
  if (from < text.length) out.push(text.slice(from));
  return out;
}
function split(text) {
  if (text.length <= LIMIT) return [text];
  const parts = sentences(text);
  let best = null, before = 0;
  for (let i = 1; i < parts.length; i++) {
    before += parts[i - 1].length;
    const after = text.length - before;
    if (before < 45 || after < 45) continue;
    const score = Math.abs(before - after) + (leaning.test(parts[i]) ? 70 : 0);
    if (!best || score < best.score) best = {score, i};
  }
  if (!best) return [text];
  return [...split(parts.slice(0, best.i).join('')), ...split(parts.slice(best.i).join(''))];
}
let changed = 0;
for (const file of fs.readdirSync(folder)) {
  const target = path.join(folder, file), article = JSON.parse(fs.readFileSync(target, 'utf8'));
  if (article.mode === 'licensed-section') continue;
  let touched = false;
  for (const [index, section] of article.sections.entries()) {
    const next = section.paragraphs.flatMap(split);
    if (next.join('') !== section.paragraphs.join('')) throw new Error('Text changed: ' + file);
    if (next.length === section.paragraphs.length) continue;
    touched = true; changed += next.length - section.paragraphs.length;
    if (list) for (let i = 1; i < next.length; i++) if (!section.paragraphs.includes(next[i]) && !section.paragraphs.some(text => text.startsWith(next[i]))) console.log(article.id + ' [' + index + '] …' + next[i - 1].slice(-16) + ' ¶ ' + next[i].slice(0, 20));
    section.paragraphs = next;
  }
  if (touched && !list) fs.writeFileSync(target, JSON.stringify(article, null, 2) + '\n');
}
console.log(changed + ' paragraph breaks ' + (list ? 'would be added' : 'added'));
