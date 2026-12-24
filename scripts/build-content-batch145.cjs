// When is simulated profit enough to trade real money? Forum answers, and how often luck alone shows a profit.
require('./build-content-batch144.cjs');

const fs = require('node:fs');
const path = require('node:path');
const renderCommunity = require('./render-community.cjs');
const {applyRealPriceBatch} = require('./real-price-batch.cjs');
const reviews = require('./zh-core-source-reviews-107.json');
const cards = require('./community-batch145.json');
const dist = path.join(__dirname, '../dist');
const read = file => JSON.parse(fs.readFileSync(path.join(dist, file), 'utf8'));
const write = (file, value) => fs.writeFileSync(path.join(dist, file), JSON.stringify(value, null, 2) + '\n');
const date = '2026-12-24';

const file = 'reading/articles/pa3-winrate-uncertainty.json', article = read(file);
for (const review of reviews) {
  const source = {title:review.sourceTitleZh, originalTitle:review.sourceTitle, url:review.url, author:review.authorConfirmed, language:'英文', published:review.published, checked:review.checked, access:review.evidence.accessMethod, scope:review.readScope + ' ' + review.dateNoteZh, license:'本站繁中摘要及原文連結。'};
  const index = article.sources.findIndex(item => item.url === source.url);
  if (index < 0) article.sources.push(source); else article.sources[index] = source;
}
write(file, article);

const community = read('reading/community.json');
for (const card of cards) {
  const item = {...card, batch:145, collected:date, checked:date};
  const index = community.items.findIndex(existing => existing.id === card.id);
  if (index < 0) community.items.unshift(item); else community.items[index] = item;
}
community.checked = date;
if (!community.batches.some(batch => batch.batch === 145)) community.batches.unshift({batch:145, title:'第一百四十五批｜2026-12-24 模擬做到什麼程度才用真錢'});
community.intro = {
  heading:'模擬賺錢，可能只是運氣',
  text:'2026-12-24 加入 Brooks 公開討論區的兩串：什麼時候可以用真錢，以及上完課之後怎麼練。都是會員的個人經驗，沒有附統計。',
  links:[{id:'pa3-winrate-uncertainty', label:'模擬賺錢了，可以換真錢嗎'}, {id:'practice-replay-evidence', label:'回放和真實成交的差別'}, {id:'practice-risk-in-r', label:'先算每筆風險'}],
};
write('reading/community.json', community);
const home = path.join(dist, 'index.html');
fs.writeFileSync(home, fs.readFileSync(home, 'utf8').replace(/<!-- COMMUNITY_LIBRARY_START -->[\s\S]*?<!-- COMMUNITY_LIBRARY_END -->/, () => renderCommunity(community, read('reading/index.json'))));

applyRealPriceBatch({
  batch:145, date, stamp:'20261224',
  figures:require('./study-figures-batch145.cjs').figures,
  sources:reviews.map(item => item.url),
  notes:{'pa3-winrate-uncertainty':'新增一節：模擬賺錢了可以換真錢嗎？對照討論區的說法，並算出會虧錢的做法在 20 筆後仍有約 25% 的機會帳面賺錢。'},
  description:'主線「十四勝六敗代表什麼」新增一節：模擬做到什麼程度，才適合用真錢。',
  updateNotes:[
    '採用：Brooks 公開討論區四串，共約 45 則。會員給的標準互相不同，也都沒有附統計，文中照原樣列出。',
    '讀過沒有採用：同一討論區介紹免費回放工具的一串，主要是推薦第三方程式。',
    '機率由本站用假設的勝率與成本計算，不是論壇或市場的統計。',
  ],
});
