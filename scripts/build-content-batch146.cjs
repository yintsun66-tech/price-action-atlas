// Review questions for each stage, three reworded main-path lessons, and what back-adjusted prices can and cannot tell.
require('./build-content-batch145.cjs');

const fs = require('node:fs');
const path = require('node:path');
const renderCommunity = require('./render-community.cjs');
const {applyRealPriceBatch} = require('./real-price-batch.cjs');
const reviews = require('./zh-core-source-reviews-108.json');
const cards = require('./community-batch146.json');
const dist = path.join(__dirname, '../dist');
const read = file => JSON.parse(fs.readFileSync(path.join(dist, file), 'utf8'));
const write = (file, value) => fs.writeFileSync(path.join(dist, file), JSON.stringify(value, null, 2) + '\n');
const date = '2026-12-24';

const file = 'reading/articles/pa3-session-contract.json', article = read(file);
for (const review of reviews) {
  const source = {title:review.sourceTitleZh, originalTitle:review.sourceTitle, url:review.url, author:review.authorConfirmed, language:'英文', published:review.published, checked:review.checked, access:review.evidence.accessMethod, scope:review.readScope + ' ' + review.dateNoteZh, license:'本站繁中摘要及原文連結。'};
  const index = article.sources.findIndex(item => item.url === source.url);
  if (index < 0) article.sources.push(source); else article.sources[index] = source;
}
const blog = cards.find(card => card.id === 'ilovefutures-txf-rollover');
if (!article.sources.some(item => item.url === blog.url)) article.sources.push({title:blog.title, originalTitle:blog.originalTitle, url:blog.url, author:blog.author, language:'繁體中文', published:blog.published, checked:date, access:'公開頁面實讀中文原文', scope:blog.access + ' ' + blog.dateNote, license:'本站摘要及原文連結。'});
write(file, article);

const community = read('reading/community.json');
for (const card of cards) {
  const item = {...card, batch:146, collected:date, checked:date};
  const index = community.items.findIndex(existing => existing.id === card.id);
  if (index < 0) community.items.unshift(item); else community.items[index] = item;
}
community.checked = date;
if (!community.batches.some(batch => batch.batch === 146)) community.batches.unshift({batch:146, title:'第一百四十六批｜2026-12-24 換月與調整後的歷史價格'});
community.intro = {
  heading:'同一天的價格，調整前後可能差一倍',
  text:'2026-12-24 加入 Sierra Chart 支援板的一串討論與一篇台指期換月的說明。看歷史圖之前，先確認圖有沒有調整過。',
  links:[{id:'pa3-session-contract', label:'調整過的價格能不能算漲跌幅'}, {id:'pa3-winrate-uncertainty', label:'模擬賺錢了，可以換真錢嗎'}, {id:'practice-tick-time-transfer', label:'搬別人的門檻之前'}],
};
write('reading/community.json', community);
const home = path.join(dist, 'index.html');
fs.writeFileSync(home, fs.readFileSync(home, 'utf8').replace(/<!-- COMMUNITY_LIBRARY_START -->[\s\S]*?<!-- COMMUNITY_LIBRARY_END -->/, () => renderCommunity(community, read('reading/index.json'))));

applyRealPriceBatch({
  batch:146, date, stamp:'20261224',
  figures:require('./study-figures-batch146.cjs').figures,
  sources:reviews.map(item => item.url),
  notes:{
    'pa3-session-contract':'正文與開頭導讀改寫成較短的句子，並和改寫前逐節對照；新增一節：向後調整的歷史價格可以比點數，不能直接算漲跌幅。',
    'practice-journal-before-after':'正文改寫成較短的句子，條件與限制都和改寫前逐節對照過。',
    'bp2-second-entry':'三節改寫成較短的句子，數字與條件不變。',
  },
  description:'六個階段各加上複習題：三篇各出兩題，混在一起作答；改寫主線三篇；新增一節說明換月後的歷史價格。',
  updateNotes:[
    '複習題共 58 題，直接取自主線十八篇的測驗。文章的題目修改後，複習題會一起改。答案只留在頁面上，不會存下來，也不會把文章標成已讀。',
    '採用：Sierra Chart 支援板三串、「我愛期貨」部落格一篇。',
    '第四階段的名稱「讓風險先說話」改為「先算風險」。',
  ],
});
