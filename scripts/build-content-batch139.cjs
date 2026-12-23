// A second forecast log whose rules were published first, plus exercises on manual additions, replaying daily bars and selling winners.
require('./build-content-batch138.cjs');

const fs = require('node:fs');
const path = require('node:path');
const renderCommunity = require('./render-community.cjs');
const {applyRealPriceBatch} = require('./real-price-batch.cjs');
const reviews = require('./zh-core-source-reviews-103.json');
const cards = require('./community-batch139.json');
const dist = path.join(__dirname, '../dist');
const read = file => JSON.parse(fs.readFileSync(path.join(dist, file), 'utf8'));
const write = (file, value) => fs.writeFileSync(path.join(dist, file), JSON.stringify(value, null, 2) + '\n');
const date = '2026-12-24';

const of = review => ({
  title:review.sourceTitleZh, originalTitle:review.sourceTitle, url:review.url, author:review.authorConfirmed,
  language:'英文', published:review.published || '', checked:review.checked, access:review.evidence.accessMethod,
  scope:review.readScope + ' ' + review.dateNoteZh, license:'本站繁中摘要及原文連結。',
});
const pick = part => of(reviews.find(review => review.url.includes(part)));
const daily = read('reading/articles/wyckoff-spring.json').sources.find(source => source.url === 'https://data.gov.tw/dataset/11549');
const uses = {
  'pa3-podcast-to-hypothesis':reviews.filter(review => review.authorConfirmed === 'Brad Wolff').map(of),
  'practice-replay-evidence':[pick('ThreadID=16153'), pick('ThreadID=43739'), pick('ThreadID=106716'), daily],
  'brooks-psychology-audit':[pick('scholars.lib.ntu'), daily],
  'practice-discretion-audit':[daily],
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
  const item = {...card, batch:139, collected:date, checked:date};
  const index = community.items.findIndex(existing => existing.id === card.id);
  if (index < 0) community.items.unshift(item); else community.items[index] = item;
}
community.checked = date;
if (!community.batches.some(batch => batch.batch === 139)) community.batches.unshift({batch:139, title:'第一百三十九批｜2026-12-24 先寫規則、處分效果與回放'});
community.intro = {
  heading:'先把規則寫下來，再看結果',
  text:'2026-12-24 先公開判定規則，再讀完一個隨機抽到的月份；另加一篇台灣散戶的研究與 Sierra Chart 的回放討論。作者的看法、研究與使用者經驗分開標示。',
  links:[{id:'pa3-podcast-to-hypothesis', label:'先寫規則的預測紀錄'}, {id:'practice-discretion-audit', label:'手動補一筆的影響'}, {id:'brooks-psychology-audit', label:'先賣賺的、留下賠的'}],
};
write('reading/community.json', community);
const home = path.join(dist, 'index.html');
fs.writeFileSync(home, fs.readFileSync(home, 'utf8').replace(/<!-- COMMUNITY_LIBRARY_START -->[\s\S]*?<!-- COMMUNITY_LIBRARY_END -->/, () => renderCommunity(community, read('reading/index.json'))));

applyRealPriceBatch({
  batch:139, date, stamp:'20261224',
  figures:require('./tsmc-figures-batch139.cjs').figures,
  sources:reviews.map(review => review.url),
  notes:{
    'pa3-podcast-to-hypothesis':'新增一節：先公開規則再讀 2025 年 6 月的 20 篇盤勢，能判定的只有 5 篇；同一件事因為寫的日期不同，判定不同。',
    'practice-discretion-audit':'新增一節：規則漏掉的一筆手動補進去，平均由 −5 元變成 ＋7.5 元，說明為什麼要分開列。',
    'practice-replay-evidence':'新增一節：用日線回放時分兩步揭開，先看開盤，再看整根棒。',
    'brooks-psychology-audit':'新增一節：台灣散戶賣掉賺錢與賠錢部位的比例，以及怎麼遮住買進價檢查。',
    'wyckoff-cycle':'用詞校正：移除站內用語；內容不變。',
    'pp2-intrabar-path':'用詞校正：移除站內用語；內容不變。',
    'flow-depth':'用詞校正：查核說明移除站內用語。',
    'school-market-fit':'用詞校正：自測答案移除站內用語。',
  },
  description:'先公開判定規則，再讀完隨機抽到的 2025 年 6 月盤勢；新增四節：先寫規則的預測紀錄、手動補一筆的影響、日線分兩步回放、先賣賺的留下賠的。',
  updateNotes:[
    '採用：Brad Wolff 2025 年 6 月 20 篇與 7 月 5 篇、台灣散戶處分效果研究一篇、Sierra Chart 支援板三串。盤勢 25 篇原本都在待讀清單。',
    '規則與挑句子的程式在 2026-12-24 07:34 先推上 GitHub，之後才讀文章。結果：符合 4、沒有發生 1、無法核對 7、附條件 1、沒有句子 7。',
    '規則的缺點照實列出：原文漏句點時會跳過一句；「越弱越可能」這種比較句會被當成預測。沒有回頭修改規則。',
    '取得失敗：政大典藏的同主題論文連線中斷；人工判斷與公式比較的統合分析，三個來源都拒絕讀取。',
    '首頁與四篇文章裡還留著的站內用語（既有專案、共同驗收、本引擎等）改成一般說法。',
  ],
});
