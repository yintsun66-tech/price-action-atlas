/* Whole-book guides. Each file in scripts/books holds one book, chapter by chapter in our own words, with its guide,
   questions and exercise; this turns it into a lesson and lists it in the library. */
const fs = require('node:fs');
const path = require('node:path');
const assert = require('node:assert/strict');
const dist = path.join(__dirname, '../dist');
const read = file => JSON.parse(fs.readFileSync(path.join(dist, file), 'utf8'));
const write = (file, value) => fs.writeFileSync(path.join(dist, file), JSON.stringify(value, null, 2) + '\n');
const names = () => fs.readdirSync(path.join(__dirname, 'books')).filter(file => file.endsWith('.json')).sort();
const books = () => names().map(file => JSON.parse(fs.readFileSync(path.join(__dirname, 'books', file), 'utf8')));

/** Writes the lesson of one book. The revision history already in the lesson is kept. */
function applyBookGuide(id, {batch, date, sources, note}) {
  const content = books().find(item => item.id === id);
  assert.ok(content && /^book-[a-z0-9-]+$/.test(id), 'No such book: ' + id);
  assert.match(content.book.isbn, /^[\d-]{10,17}[\dX]$/); assert.match(content.book.pages, /^第 \d+ 到 \d+ 頁$/);
  for (const section of content.article.sections) for (const text of section.paragraphs) assert.ok(text.length <= 230, section.heading + '：' + text.length);
  const file = 'reading/articles/' + id + '.json', before = fs.existsSync(path.join(dist, file)) ? read(file) : {};
  const mark = 'content-batch' + batch, history = before.contentRevisions || [];
  const article = {id, ...content.article, sources, revision:date, minutes:before.minutes ?? 1, minutesAll:before.minutesAll ?? 1,
    contentRevisions:history.some(item => item.id === mark) ? history : [...history, {id:mark, date, note}]};
  write(file, article);
  const manifest = read('reading/index.json'), {category, title, subtitle, summary, level, mode} = article;
  const entry = {id, category, title, subtitle, summary, level, minutes:article.minutes, mode, tags:[...content.tags, ...article.keyPoints], batch, topic:content.topic, figureCount:0, hasCases:true, minutesAll:article.minutesAll};
  const index = manifest.articles.findIndex(item => item.id === id);
  if (index < 0) manifest.articles.push(entry); else manifest.articles[index] = {...entry, figureCount:manifest.articles[index].figureCount};
  write('reading/index.json', manifest);
  return article;
}
module.exports = {books, applyBookGuide};
