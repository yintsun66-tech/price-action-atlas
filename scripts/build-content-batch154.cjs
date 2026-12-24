// Which side of the market each order sits on, and what classification errors do to a volume delta.
require('./build-content-batch153.cjs');

const fs = require('node:fs');
const path = require('node:path');
const renderCommunity = require('./render-community.cjs');
const {applyRealPriceBatch} = require('./real-price-batch.cjs');
const reviews = require('./zh-core-source-reviews-113.json');
const cards = require('./community-batch154.json');
const dist = path.join(__dirname, '../dist');
const read = file => JSON.parse(fs.readFileSync(path.join(dist, file), 'utf8'));
const write = (file, value) => fs.writeFileSync(path.join(dist, file), JSON.stringify(value, null, 2) + '\n');
const date = '2026-12-24';

const sourcesFor = {
  'brooks-order-intent':['brooks-forum-stop-versus-limit'],
  'flow-footprint':['ellis-trade-classification-2000'],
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
  const item = {...card, batch:154, collected:date, checked:date};
  const index = community.items.findIndex(existing => existing.id === card.id);
  if (index < 0) community.items.unshift(item); else community.items[index] = item;
}
community.checked = date;
if (!community.batches.some(batch => batch.batch === 154)) community.batches.unshift({batch:154, title:'第一百五十四批｜2026-12-24 停止單與限價單'});
community.intro = {
  heading:'想在更高的價位買，該用哪種單？',
  text:'2026-12-24 加入 Brooks 討論區第 32 單元分區的一串問答：停止單和限價單，各掛在現價的哪一邊。',
  links:[{id:'brooks-order-intent', label:'想等突破才買，掛更高的限價單可以嗎'}, {id:'flow-footprint', label:'分類有八成是對的，量差會差多少'}, {id:'ict-event-rates', label:'勝率 54%，為什麼可能比隨便進場差'}],
};
write('reading/community.json', community);
const home = path.join(dist, 'index.html');
fs.writeFileSync(home, fs.readFileSync(home, 'utf8').replace(/<!-- COMMUNITY_LIBRARY_START -->[\s\S]*?<!-- COMMUNITY_LIBRARY_END -->/, () => renderCommunity(community, read('reading/index.json'))));

applyRealPriceBatch({
  batch:154, date, stamp:'20261224',
  figures:require('./study-figures-batch154.cjs').figures,
  sources:reviews.map(item => item.url),
  notes:{
    'brooks-order-intent':'新增一節：停止單和限價單各在現價的哪一邊，誤掛成限價單會怎樣；補上官方課綱 32A 作為相關補讀。',
    'flow-footprint':'新增一節：主動買賣的分類如果錯兩成，量差會差多少。',
  },
  description:'新增兩節：想等突破才買時該掛哪種單，以及主動買賣分類的誤差對量差的影響。',
  updateNotes:[
    '採用：Brooks 討論區第 32 單元分區一串、Ellis 等人 2000 年論文的公開摘要。',
    '略過：Brooks 討論區另外三串談區間與限價單的討論，回覆太少，沒有可以核對的內容。',
    '沒有找到：台指期開盤區間突破的中文回測，搜尋結果只有新聞與單日盤勢。',
  ],
});
