/* Shared steps for the batches that move lessons onto real 2330 prices: record the revision, swap the figures
   and add the update entry. Running it again changes nothing. */
const fs = require('node:fs');
const path = require('node:path');
const dist = path.join(__dirname, '../dist');
const read = file => JSON.parse(fs.readFileSync(path.join(dist, file), 'utf8'));
const save = (file, value) => fs.writeFileSync(path.join(dist, file), value);
const write = (file, value) => save(file, JSON.stringify(value, null, 2) + '\n');

/* A reading card borrows a study figure. When that figure is redrawn on real prices, its description on the card
   has to follow, or the card keeps describing the old invented numbers. */
function syncCardFigures() {
  const figures = new Map(read('reading/figures.json').figures.map(figure => [figure.src, figure])), community = read('reading/community.json');
  for (const card of community.items) {
    const figure = card.figure && figures.get(card.figure.src);
    if (figure?.priceData !== 'twse-2330') continue;
    card.figure.alt = figure.alt;
    card.figure.caption = '本站原創練習圖：' + figure.title.replace(/[？。]$/, '') + '。股價是台積電真實日線，假設的部分已在圖上標明；不是這篇來源的原圖、行情或績效。';
  }
  write('reading/community.json', community);
  const page = fs.readFileSync(path.join(dist, 'index.html'), 'utf8');
  save('index.html', page.replace(/<!-- COMMUNITY_LIBRARY_START -->[\s\S]*?<!-- COMMUNITY_LIBRARY_END -->/, () => require('./render-community.cjs')(community, read('reading/index.json'))));
}

function applyRealPriceBatch({batch, date, stamp, figures:drawn, notes, description, updateNotes, titles = {}, sources = [], placements = {}}) {
  // Titles are repeated outside the lesson files; the lesson file itself is already edited.
  for (const file of ['reading/index.json', 'reading/probabilities.js', 'school-titles.js', 'translation/index.json', 'index.html']) {
    let value = fs.readFileSync(path.join(dist, file), 'utf8');
    for (const [before, after] of Object.values(titles)) value = value.split(before).join(after);
    save(file, value);
  }
  const id = 'content-batch' + batch;
  for (const [lesson, note] of Object.entries(notes)) {
    const file = 'reading/articles/' + lesson + '.json', article = read(file);
    if ((article.contentRevisions || []).some(item => item.id === id)) continue;
    article.contentRevisions = [...(article.contentRevisions || []), {id, date, note}];
    article.revision = date;
    write(file, article);
  }
  // The library list repeats each lesson's title, subtitle and summary.
  const manifest = read('reading/index.json');
  for (const lesson of Object.keys(notes)) {
    const article = read('reading/articles/' + lesson + '.json'), entry = manifest.articles.find(item => item.id === lesson);
    for (const key of ['title', 'subtitle', 'summary']) if (entry[key] !== article[key]) throw new Error('Library ' + key + ' differs: ' + lesson);
  }

  const figures = read('reading/figures.json');
  figures.checked = date;
  for (const [figureId, {svg, width, height, title, alt, caption, afterSection, article, basis = 'twse-2330'}] of Object.entries(drawn)) {
    // `article` adds a new figure to that lesson; `basis:'notes'` marks figures drawn from a study, not from 2330 prices;
    // `basis:'assumed'` marks times, counts and trades that were made up for the exercise.
    let figure = figures.figures.find(item => item.id === figureId);
    if (!figure && article) figures.figures.push(figure = {id:figureId, article});
    if (!figure) throw new Error('Missing figure ' + figureId);
    const src = 'images/study/' + figureId + '.svg';
    save(src, svg);
    Object.assign(figure, {title, alt, caption, src, width, height, mobileSrc:src, mobileWidth:width, mobileHeight:height, synthetic:basis === 'assumed', ...(['notes', 'assumed'].includes(basis) ? {} : {priceData:basis})});
    if (Number.isInteger(afterSection)) figure.afterSection = afterSection;
  }
  for (const [figureId, section] of Object.entries(placements)) figures.figures.find(item => item.id === figureId).afterSection = section;
  write('reading/figures.json', figures);
  for (const entry of manifest.articles) entry.figureCount = figures.figures.filter(item => item.article === entry.id).length;
  write('reading/index.json', manifest);
  save('reading/figures.js', '/* Original teaching-image metadata. */\nglobalThis.AtlasFigureData=' + JSON.stringify(figures) + ';\n');

  const updates = read('reading/content-updates.json');
  const entry = {id:id + '-' + stamp, collected:date, updated:date, timezone:'Asia/Taipei', description, articles:[], referencedArticles:Object.keys(notes), sources, notes:updateNotes};
  if (!updates.batches.some(item => item.id === entry.id)) updates.batches.unshift(entry);
  write('reading/content-updates.json', updates);
  syncCardFigures();
  console.log('Batch' + batch + ': ' + Object.keys(notes).length + ' lessons on 2330 daily bars; ' + Object.keys(drawn).length + ' figures redrawn.');
}
module.exports = {applyRealPriceBatch};
