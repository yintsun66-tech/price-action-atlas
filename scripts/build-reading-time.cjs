/* Reading time is counted from the lesson as it stands, so a new section or a reworded paragraph changes it by itself.
   minutes: the guide, the basic sections and, for licensed lessons, the translated text. minutesAll: the same plus the advanced sections. */
const fs = require('node:fs');
const path = require('node:path');
const dist = path.join(__dirname, '../dist');
const read = file => JSON.parse(fs.readFileSync(path.join(dist, file), 'utf8'));
const write = (file, value) => fs.writeFileSync(path.join(dist, file), JSON.stringify(value, null, 2) + '\n');
const PER_MINUTE = 250, FIGURE = 60; // characters a minute for careful reading; a figure counts as 60 characters

/** Chinese characters, with each number or Latin word counted as two. */
const length = value => typeof value === 'string' ? (value.match(/[\u3400-\u9fff]/g) || []).length + 2 * (value.match(/[A-Za-z0-9][A-Za-z0-9.,:/%’'-]*/g) || []).length
  : value && typeof value === 'object' ? Object.values(value).reduce((sum, item) => sum + length(item), 0) : 0;

function readingTime(article, guide = {}, figures = []) {
  const from = Number.isInteger(guide.advancedFrom) ? guide.advancedFrom : article.sections.length;
  const sections = list => list.reduce((sum, section) => sum + length(section.heading) + length(section.paragraphs), 0);
  const opening = length([article.title, guide.question, guide.takeaway, guide.example, guide.counterexample, guide.check, guide.table?.headers, guide.table?.rows, article.keyPoints, article.exercise?.steps]);
  const translated = (article.translation || []).reduce((sum, block) => sum + length(block.zh ?? block.rows ?? ''), 0);
  const drawn = figures.filter(figure => figure.article === article.id), later = drawn.filter(figure => figure.afterSection >= from).length;
  const basic = opening + sections(article.sections.slice(0, from)) + translated + FIGURE * (drawn.length - later + (guide.figure ? 1 : 0)), advanced = sections(article.sections.slice(from)) + FIGURE * later;
  const minutes = Math.max(2, Math.round(basic / PER_MINUTE));
  return {minutes, minutesAll:Math.max(minutes, Math.round((basic + advanced) / PER_MINUTE))};
}

if (require.main === module) {
  const manifest = read('reading/index.json'), guides = read('reading/reading-guides.json'), figures = read('reading/figures.json').figures, all = [];
  for (const entry of manifest.articles) {
    const file = 'reading/articles/' + entry.id + '.json', article = read(file), time = readingTime(article, guides[entry.id], figures);
    all.push(time);
    if (article.minutes !== time.minutes || article.minutesAll !== time.minutesAll) { Object.assign(article, time); write(file, article); }
    Object.assign(entry, time);
  }
  write('reading/index.json', manifest);
  console.log('Reading time: basic ' + Math.min(...all.map(item => item.minutes)) + '-' + Math.max(...all.map(item => item.minutes)) + ' minutes, with advanced up to ' + Math.max(...all.map(item => item.minutesAll)) + '.');
}
module.exports = {readingTime};
