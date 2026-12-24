// Pages that need a membership or a payment, and videos nobody here has watched, stop counting as unread articles. Four sections from Ali Moin-Afshari's public pages.
require('./build-content-batch141.cjs');

const fs = require('node:fs');
const path = require('node:path');
const renderCommunity = require('./render-community.cjs');
const {applyRealPriceBatch} = require('./real-price-batch.cjs');
const reviews = require('./zh-core-source-reviews-105.json');
const cards = require('./community-batch142.json');
const dist = path.join(__dirname, '../dist');
const read = file => JSON.parse(fs.readFileSync(path.join(dist, file), 'utf8'));
const write = (file, value) => fs.writeFileSync(path.join(dist, file), JSON.stringify(value, null, 2) + '\n');
const date = '2026-12-24';

const of = id => {
  const review = reviews.find(item => item.resourceId === id);
  return {
    title:review.sourceTitleZh, originalTitle:review.sourceTitle, url:review.url, author:review.authorConfirmed,
    language:'英文', published:review.published || '', checked:review.checked, access:review.evidence.accessMethod,
    scope:review.readScope + ' ' + review.dateNoteZh, license:'本站繁中摘要及原文連結。',
  };
};
const daily = read('reading/articles/wyckoff-spring.json').sources.find(source => source.url === 'https://data.gov.tw/dataset/11549');
const uses = {
  'practice-tick-time-transfer':[of('qs-chart-archive'), daily],
  'practice-pattern-laboratory':[of('qs-chart-archive'), of('qs-ptm-202409'), daily],
  'practice-context-hypothesis':[of('qs-view-log-2022'), of('qs-workshop-2024'), daily],
  'brooks-psychology-audit':[of('qs-live-audience-2024')],
};
for (const [id, list] of Object.entries(uses)) {
  const file = 'reading/articles/' + id + '.json', article = read(file);
  for (const source of list) {
    const index = article.sources.findIndex(item => item.url === source.url);
    if (index < 0) article.sources.push(source); else if (source !== daily) article.sources[index] = source;
  }
  write(file, article);
}

const community = read('reading/community.json');
for (const card of cards) {
  const item = {...card, batch:142, collected:date, checked:date};
  const index = community.items.findIndex(existing => existing.id === card.id);
  if (index < 0) community.items.unshift(item); else community.items[index] = item;
}
community.checked = date;
if (!community.batches.some(batch => batch.batch === 142)) community.batches.unshift({batch:142, title:'第一百四十二批｜2026-12-24 門檻搬移、圖的命名與看法紀錄'});
community.intro = {
  heading:'搬別人的規則之前，先用自己的資料算一次',
  text:'2026-12-24 加入 Ali Moin-Afshari 的三篇公開頁面：缺口怎麼分大小、逐棒記下看法怎麼改，以及在觀眾面前當沖的經驗。其中兩頁是招生或銷售頁，限制寫在各張卡片裡。',
  links:[{id:'practice-tick-time-transfer', label:'小缺口的門檻能不能搬'}, {id:'practice-pattern-laboratory', label:'把圖存成查得到的檔名'}, {id:'practice-context-hypothesis', label:'盤型和偏向分開記'}],
};
write('reading/community.json', community);
const home = path.join(dist, 'index.html');
fs.writeFileSync(home, fs.readFileSync(home, 'utf8').replace(/<!-- COMMUNITY_LIBRARY_START -->[\s\S]*?<!-- COMMUNITY_LIBRARY_END -->/, () => renderCommunity(community, read('reading/index.json'))));

applyRealPriceBatch({
  batch:142, date, stamp:'20261224',
  figures:require('./tsmc-figures-batch142.cjs').figures,
  sources:reviews.map(review => review.url),
  notes:{
    'practice-tick-time-transfer':'新增一節：別人的「小缺口」門檻搬到台積電只剩一檔多，七天都分不出大小。',
    'practice-pattern-laboratory':'新增一節：把每天的圖存成查得到的檔名，搜尋出來的比例要和全部日子比。',
    'practice-context-hypothesis':'新增一節：盤型和偏向分成兩欄，修改時留下時間與證據。',
    'brooks-psychology-audit':'新增一節：一天的前幾筆是不是特別容易虧，要和同一個時段的其他單比。',
    'brooks-scalp-math':'用詞校正：「原圖」「原題」改成讀者看得懂的說法；內容不變。',
    'brooks-workspace-routine':'用詞校正：「原圖」「原題」改成讀者看得懂的說法；內容不變。',
    'pa3-bayes-evidence':'用詞校正：「原圖」「原題」改成讀者看得懂的說法；內容不變。',
    'pa3-podcast-to-hypothesis':'用詞校正：「原圖」「原題」改成讀者看得懂的說法；內容不變。',
    'pa3-winrate-uncertainty':'用詞校正：「原圖」「原題」改成讀者看得懂的說法；內容不變。',
    'practice-discretion-audit':'用詞校正：「原圖」「原題」改成讀者看得懂的說法；內容不變。',
    'wyckoff-effort':'開頭自測的答案補回：成交量來源沒核對時，另外記成資料待驗證。',
    'wyckoff-spring':'開頭自測的答案補回：先寫好觀察期限、失效與未決條件；例子沒有提供勝率。',
  },
  description:'英文來源清單把「需要會員或付費」和「影片，沒有看」從待讀分出來；新增四節：門檻搬移、圖的命名、看法怎麼改、一天的前幾筆。',
  updateNotes:[
    '數量更正：原本的待讀數字包含讀不到的頁面。逐頁開過之後，Brooks 課程 191 個單元頁都要會員登入，Quant Systems 的課程模組頁要付費，YouTube 影片沒有看過；三者和待讀的文章分開計數。',
    '測驗、練習與開頭導讀也和換股價之前的版本對照過，補回兩處限制。',
    '採用：Ali Moin-Afshari 的工作坊文章兩篇、當沖經驗一篇、圖庫說明一頁、指導課主題清單一頁。',
    '略過：Quant Systems 的字卡、指標與輔導方案等銷售頁，沒有教學內容。',
  ],
});
