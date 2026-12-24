// Two TradingView studies that publish their own baselines: order blocks, and how far outside a range price closed.
require('./build-content-batch151.cjs');

const fs = require('node:fs');
const path = require('node:path');
const renderCommunity = require('./render-community.cjs');
const {applyRealPriceBatch} = require('./real-price-batch.cjs');
const reviews = require('./zh-core-source-reviews-112.json');
const cards = require('./community-batch152.json');
const dist = path.join(__dirname, '../dist');
const read = file => JSON.parse(fs.readFileSync(path.join(dist, file), 'utf8'));
const write = (file, value) => fs.writeFileSync(path.join(dist, file), JSON.stringify(value, null, 2) + '\n');
const date = '2026-12-24';

const sourcesFor = {
  'ict-event-rates':['tv-order-block-baseline'],
  'bp2-failed-breakout':['tv-range-break-distance'],
  'wyckoff-spring':['tv-range-break-distance'],
};
for (const [id, wanted] of Object.entries(sourcesFor)) {
  const file = 'reading/articles/' + id + '.json', article = read(file);
  for (const key of wanted) {
    const review = reviews.find(item => item.resourceId === key);
    const source = {title:review.sourceTitleZh, originalTitle:review.sourceTitle, url:review.url, author:review.authorConfirmed, language:'英文', published:review.published, checked:review.checked, access:review.evidence.accessMethod, scope:review.readScope + ' ' + review.dateNoteZh, license:'本站繁中摘要及原文連結。'};
    const index = article.sources.findIndex(item => item.url === source.url);
    if (index < 0) article.sources.push(source); else article.sources[index] = source;
  }
  write(file, article);
}

const community = read('reading/community.json');
for (const card of cards) {
  const item = {...card, batch:152, collected:date, checked:date};
  const index = community.items.findIndex(existing => existing.id === card.id);
  if (index < 0) community.items.unshift(item); else community.items[index] = item;
}
community.checked = date;
if (!community.batches.some(batch => batch.batch === 152)) community.batches.unshift({batch:152, title:'第一百五十二批｜2026-12-24 TradingView 的兩份對照統計'});
community.intro = {
  heading:'基準不一定是 50%',
  text:'2026-12-24 加入兩篇 TradingView 的公開統計。作者都附了對照組：一篇看訂單區塊，一篇看區間突破與彈簧。',
  links:[{id:'ict-event-rates', label:'勝率 54%，為什麼可能比隨便進場差'}, {id:'bp2-failed-breakout', label:'剛收在區間外，和收得很遠，哪個容易跌回來'}, {id:'practice-context-hypothesis', label:'大跌的那個月，他每天怎麼改看法'}],
};
write('reading/community.json', community);
const home = path.join(dist, 'index.html');
fs.writeFileSync(home, fs.readFileSync(home, 'utf8').replace(/<!-- COMMUNITY_LIBRARY_START -->[\s\S]*?<!-- COMMUNITY_LIBRARY_END -->/, () => renderCommunity(community, read('reading/index.json'))));

applyRealPriceBatch({
  batch:152, date, stamp:'20261224',
  figures:require('./study-figures-batch152.cjs').figures,
  sources:reviews.map(item => item.url),
  notes:{
    'ict-event-rates':'新增一節：命中率要和同方向、同距離的普通價位比，不是和 50% 比。',
    'bp2-failed-breakout':'新增一節：收盤離區間多遠，和會不會收回的關係；用台積電量兩次。',
    'wyckoff-spring':'補上一份統計：彈簧走到區間另一邊的比例，和對照一樣是 21%。',
  },
  description:'讀了兩篇附對照組的 TradingView 公開統計，新增兩節：基準不一定是 50%，以及收在區間外多遠比較容易跌回來。',
  updateNotes:[
    'TradingView 先前沒有取得開啟的許可，使用者允許之後才讀。只讀公開說明文字，沒有登入，也沒有執行指標。',
    'v1.112.0 記為還沒讀的訂單區塊統計，這次讀完。',
  ],
});
