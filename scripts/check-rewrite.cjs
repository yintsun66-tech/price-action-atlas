/* Compares rewritten lessons with the committed version, section by section, and lists what disappeared:
   numbers, dates, English names and terms, and how often a limit is stated. It cannot judge meaning; every line
   it prints has to be read against the original.
   node scripts/check-rewrite.cjs [git ref, default HEAD] [lesson id ...]
   A range such as v1.90.0..v1.90.1 compares two committed versions instead of the working files. */
const fs = require('node:fs');
const path = require('node:path');
const {execFileSync} = require('node:child_process');
const root = path.join(__dirname, '..');
const [range = 'HEAD', ...only] = process.argv.slice(2), [ref, until] = range.split('..');
const git = (...args) => execFileSync('git', ['-c', 'safe.directory=*', ...args], {cwd:root, encoding:'utf8', maxBuffer:1 << 28});
const at = (version, file) => { try { return JSON.parse(git('show', version + ':' + file)); } catch { return null; } };
const before = file => at(ref, file);
const after = file => until ? at(until, file) : JSON.parse(fs.readFileSync(path.join(root, file), 'utf8'));

const numbers = text => new Set((text.match(/\d[\d,]*(?:[.:/-]\d+)*%?/g) || []));
const names = text => new Set((text.match(/[A-Za-z][A-Za-z0-9_.’'-]{1,}/g) || []));
const limits = text => (text.match(/不能|不代表|不表示|不等於|不是|沒有|未|假設|自編|只|無法|看不出/g) || []).length;
const gone = (old, now) => [...old].filter(item => !now.has(item));

function compare(label, oldText, newText) {
  const lost = [...gone(numbers(oldText), numbers(newText)), ...gone(names(oldText), names(newText))];
  const from = limits(oldText), to = limits(newText), notes = [];
  if (lost.length) notes.push('missing: ' + lost.join('、'));
  if (to < from) notes.push('limits stated ' + from + ' → ' + to);
  if (newText.length < oldText.length * 0.7) notes.push('length ' + oldText.length + ' → ' + newText.length);
  if (notes.length) console.log('  ' + label + '｜' + notes.join('；'));
  return notes.length;
}

let lessons = 0, flagged = 0;
const changed = git('diff', '--name-only', ...(until ? [ref, until] : [ref]), '--', 'dist/reading/articles').split('\n').filter(Boolean);
const guidesFile = 'dist/reading/reading-guides.json', oldGuides = before(guidesFile) || {}, newGuides = after(guidesFile);
const flat = value => typeof value === 'string' ? value : value && typeof value === 'object' ? Object.values(value).map(flat).join(' ') : '';
for (const file of changed) {
  const id = path.basename(file, '.json');
  if (only.length && !only.includes(id)) continue;
  const old = before(file), now = after(file);
  if (!old) continue;
  // A lesson whose file changed only in its dates, sources or reading time has nothing to compare.
  const text = article => flat([article.sections, article.keyPoints, article.exercise, article.caseQuiz, article.glossary]);
  if (text(old) === text(now) && flat(oldGuides[id]) === flat(newGuides[id])) continue;
  lessons++;
  console.log(id);
  old.sections.forEach((section, index) => {
    const match = now.sections.find(item => item.heading === section.heading) || now.sections[index];
    if (!match) { console.log('  [' + index + '] section removed: ' + section.heading); flagged++; return; }
    flagged += compare('[' + index + '] ' + section.heading, section.paragraphs.join(''), match.paragraphs.join(''));
  });
  const pick = article => flat([article.keyPoints, article.exercise, article.caseQuiz, article.glossary]);
  flagged += compare('重點、練習、測驗', pick(old), pick(now));
  const guide = item => flat([item?.question, item?.takeaway, item?.example, item?.table, item?.counterexample, item?.check]);
  if (oldGuides[id]) flagged += compare('開頭導讀', guide(oldGuides[id]), guide(newGuides[id]));
}
for (const id of Object.keys(newGuides)) {
  // Lessons whose opening guide changed while the lesson file did not.
  if (changed.some(file => path.basename(file, '.json') === id) || (only.length && !only.includes(id)) || !oldGuides[id]) continue;
  const guide = item => flat([item?.question, item?.takeaway, item?.example, item?.table, item?.counterexample, item?.check]);
  if (guide(oldGuides[id]) === guide(newGuides[id])) continue;
  lessons++;
  console.log(id + ' (guide only)');
  flagged += compare('開頭導讀', guide(oldGuides[id]), guide(newGuides[id]));
}
console.log(lessons + ' lessons compared, ' + range + '; ' + flagged + ' places to read again.');
