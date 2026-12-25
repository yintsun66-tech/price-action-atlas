// Plain-language pass over all 62 lessons, 2026-12-22 (Asia/Taipei).
// The wording was edited directly in dist/reading/articles/*.json, dist/reading/community.json,
// dist/reading/figures.json, dist/reading/index.json and scripts/reading-guides*.json, so those files
// are the baseline from here on. This batch does not require batch 124: the older generators rewrite
// whole paragraphs with their original wording and would undo the edits. Batch 39 starts the previous
// chain the same way. Later batches require this file.
const fs = require('node:fs');
const path = require('node:path');
const titles = require('./title-changes-batch125.json');
const renderCommunity = require('./render-community.cjs');
const dist = path.join(__dirname, '../dist');
const text = file => fs.readFileSync(path.join(dist, file), 'utf8');
const read = file => JSON.parse(text(file));
const save = (file, value) => fs.writeFileSync(path.join(dist, file), value);
const write = (file, value) => save(file, JSON.stringify(value, null, 2) + '\n');
const date = '2026-12-22';
// The book guides came later (scripts/books) and are not part of this pass.
const ids = fs.readdirSync(path.join(dist, 'reading/articles')).map(file => file.replace(/\.json$/, '')).filter(id => !id.startsWith('book-'));
if (ids.length !== 62) throw new Error('Expected 62 lessons, got ' + ids.length);

// Every lesson changed; the revision date says so. Source check dates are not touched.
const note = '文字校讀：小標、摘要與正文裡刻意修辭的句子（口號、比喻、對仗、段尾格言）改寫成平鋪直敘的說法；數字、例題、來源與範圍不變。';
for (const id of ids) {
  const file = 'reading/articles/' + id + '.json';
  const article = read(file);
  if ((article.contentRevisions || []).some(item => item.id === 'content-batch125')) continue;
  article.contentRevisions = [...(article.contentRevisions || []), {id:'content-batch125', date, note}];
  article.revision = date;
  write(file, article);
}

// A lesson title is copied into several generated files; keep them all on the new one.
for (const file of ['reading/index.json', 'reading/probabilities.js', 'school-titles.js', 'translation/index.json', 'index.html']) {
  let value = text(file);
  for (const [before, after] of Object.values(titles)) value = value.split(before).join(after);
  save(file, value);
}

const figures = read('reading/figures.json');
save('reading/figures.js', '/* Original teaching-image metadata. No market data. */\nglobalThis.AtlasFigureData=' + JSON.stringify(figures) + ';\n');

const community = read('reading/community.json');
save('index.html', text('index.html').replace(/<!-- COMMUNITY_LIBRARY_START -->[\s\S]*?<!-- COMMUNITY_LIBRARY_END -->/, () => renderCommunity(community, read('reading/index.json'))));

const updates = read('reading/content-updates.json');
const entry = {
  id:'content-batch125-20261222', collected:date, updated:date, timezone:'Asia/Taipei',
  description:'全部 62 篇教材與導讀校讀一輪，把口號式標題、比喻、對仗句與段尾格言改成平鋪直敘的說法；數字、例題、答案與來源不變。',
  articles:[], referencedArticles:['brooks-context-first', 'practice-risk-in-r', 'practice-journal-before-after'],
  sources:[],
  notes:[
    '44 篇教材換了標題，文章 ID、網址、筆記與已讀紀錄都不變；新舊標題對照見 scripts/title-changes-batch125.json。',
    '授權節譯的英文原文與中文譯文沒有改動；只改本站自己寫的導讀、校註與練習。',
    '社群選讀、圖說與首頁區塊標題裡同類的寫法一併改掉。沒有新增或重新查核來源，來源查核日不變。',
  ],
};
if (!updates.batches.some(item => item.id === entry.id)) updates.batches.unshift(entry);
write('reading/content-updates.json', updates);

console.log('Batch125: plain-language pass on 62 lessons; ' + Object.keys(titles).length + ' titles synced.');
