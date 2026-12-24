// One writer's nineteen daily notes from April 2025, and two main lessons in shorter sentences.
require('./build-content-batch149.cjs');

const fs = require('node:fs');
const path = require('node:path');
const renderCommunity = require('./render-community.cjs');
const {applyRealPriceBatch} = require('./real-price-batch.cjs');
const reviews = require('./zh-core-source-reviews-111.json');
const cards = require('./community-batch150.json');
const dist = path.join(__dirname, '../dist');
const read = file => JSON.parse(fs.readFileSync(path.join(dist, file), 'utf8'));
const write = (file, value) => fs.writeFileSync(path.join(dist, file), JSON.stringify(value, null, 2) + '\n');
const date = '2026-12-24';

// The dates whose wording the lesson repeats.
const sourcesFor = {'practice-context-hypothesis':['2025-04-01', '2025-04-03', '2025-04-04', '2025-04-07', '2025-04-09', '2025-04-10', '2025-04-11', '2025-04-14', '2025-04-17', '2025-04-22', '2025-04-23', '2025-04-25']};
for (const [id, wanted] of Object.entries(sourcesFor)) {
  const file = 'reading/articles/' + id + '.json', article = read(file);
  for (const key of wanted) {
    const review = reviews.find(item => item.published === key);
    const source = {title:review.sourceTitleZh, originalTitle:review.sourceTitle, url:review.url, author:review.authorConfirmed, language:'英文', published:review.published, checked:review.checked, access:review.evidence.accessMethod, scope:review.readScope + ' ' + review.dateNoteZh, license:'本站繁中摘要及原文連結。'};
    const index = article.sources.findIndex(item => item.url === source.url);
    if (index < 0) article.sources.push(source); else article.sources[index] = source;
  }
  write(file, article);
}

const community = read('reading/community.json');
for (const card of cards) {
  const item = {...card, batch:150, collected:date, checked:date};
  const index = community.items.findIndex(existing => existing.id === card.id);
  if (index < 0) community.items.unshift(item); else community.items[index] = item;
}
community.checked = date;
if (!community.batches.some(batch => batch.batch === 150)) community.batches.unshift({batch:150, title:'第一百五十批｜2026-12-24 大跌那個月的盤勢'});
community.intro = {
  heading:'一個月裡，看法怎麼改？',
  text:'2026-12-24 加入 Brad Wolff 2025 年 4 月的盤勢。四天跌 800 點、隔天又大漲，每次改看法都寫了理由。',
  links:[{id:'practice-context-hypothesis', label:'大跌的那個月，他每天怎麼改看法'}, {id:'ict-liquidity', label:'掃過前高再收回，比隨便進場好嗎'}, {id:'pa3-research-register', label:'加到第三個條件，隔天全漲，可以用了嗎'}],
};
write('reading/community.json', community);
const home = path.join(dist, 'index.html');
fs.writeFileSync(home, fs.readFileSync(home, 'utf8').replace(/<!-- COMMUNITY_LIBRARY_START -->[\s\S]*?<!-- COMMUNITY_LIBRARY_END -->/, () => renderCommunity(community, read('reading/index.json'))));

applyRealPriceBatch({
  batch:150, date, stamp:'20261224',
  figures:require('./study-figures-batch150.cjs').figures,
  sources:reviews.map(item => item.url),
  notes:{
    'practice-context-hypothesis':'五節正文改寫成較短的句子；新增一節：2025 年 4 月大跌又大漲，作者每天怎麼改看法。',
    'pa3-bayes-evidence':'五節正文改寫成較短的句子，數字與條件不變。',
  },
  description:'讀完 Brad Wolff 2025 年 4 月收錄的 19 篇盤勢，寫成「怎麼改看法」的案例；另改寫兩篇主線與機率教材。',
  updateNotes:[
    '讀法：先訂規則，整個月每一篇都讀，不挑看對的。其中 18 篇原本沒有讀，4/3 那篇原本只讀了部分。',
    '每日盤勢還有 1,025 篇沒有逐篇讀。',
    '沒有另外核對行情，也沒有看影片；4/8 與 4/30 沒有收錄在索引裡。',
  ],
});
