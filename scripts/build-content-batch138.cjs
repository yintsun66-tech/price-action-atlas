// A month of public market notes read as a forecast log, five articles by Ali Moin-Afshari, and an official report on day trading.
require('./build-content-batch137.cjs');

const fs = require('node:fs');
const path = require('node:path');
const renderCommunity = require('./render-community.cjs');
const {applyRealPriceBatch} = require('./real-price-batch.cjs');
const reviews = require('./zh-core-source-reviews-102.json');
const cards = require('./community-batch138.json');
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
const september = reviews.filter(review => review.authorConfirmed === 'Brad Wolff');
const fsc = {
  title:'金管會｜現股當沖降稅實施成效評估報告（2025 年）', url:cards.find(card => card.id === 'fsc-day-trading-tax-2025').url, author:'金融監督管理委員會',
  language:'繁體中文', published:'', checked:date, access:'公開 PDF 抽出文字後實讀全文。', scope:'五頁全文：減稅期間、成交值、當沖占比、問卷與風險管控。文件沒有標示發布日。', license:'本站摘要及原文連結。',
};
const stockfeel = {
  title:'股感｜內盤、外盤與內外盤比', url:'https://www.stockfeel.com.tw/%e5%85%a7%e7%9b%a4-%e5%a4%96%e7%9b%a4-%e5%85%a7%e5%a4%96%e7%9b%a4%e6%af%94-%e4%bd%bf%e7%94%a8%e6%b3%a8%e6%84%8f%e4%ba%8b%e9%a0%85/', author:'StockFeel 股感',
  language:'繁體中文', published:'', checked:date, access:'以瀏覽器開啟公開頁面實讀全文文字。', scope:'內外盤的定義、內外盤比與使用限制。頁面文字沒有顯示發布日。', license:'本站摘要及原文連結。',
};
const daily = read('reading/articles/wyckoff-spring.json').sources.find(source => source.url === 'https://data.gov.tw/dataset/11549');
const uses = {
  'pa3-podcast-to-hypothesis':[...september.map(of), daily],
  'pp2-time-exit':[pick('strong-reversal-up-after-wedge-bull-flag'), pick('e-mini-bulls-trying-for-strong-reversal-up'), pick('finding-support-at-7600'), pick('pullback-after-test-of-7900')],
  'pp2-target-trailing':[pick('band-trading-part-1')],
  'practice-plan-not-stop-only':[pick('band-trading-part-4')],
  'practice-pattern-laboratory':[pick('becoming-a-professional')],
  'brooks-scalp-math':[fsc],
  'flow-footprint':[stockfeel],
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
  const item = {...card, batch:138, collected:date, checked:date};
  const index = community.items.findIndex(existing => existing.id === card.id);
  if (index < 0) community.items.unshift(item); else community.items[index] = item;
}
community.checked = date;
if (!community.batches.some(batch => batch.batch === 138)) community.batches.unshift({batch:138, title:'第一百三十八批｜2026-12-24 預測紀錄、回檔進場與決策樹'});
community.intro = {
  heading:'看到一個預測，先寫下期限和核對方法',
  text:'2026-12-24 讀完 Brad Wolff 一整個月的盤勢文章與 Ali Moin-Afshari 的五篇公開文章，另加一份金管會的當沖報告。作者的看法、官方數字與本站的練習分開標示。',
  links:[{id:'pa3-podcast-to-hypothesis', label:'一個月的預測紀錄'}, {id:'practice-plan-not-stop-only', label:'等回檔漏掉哪幾筆'}, {id:'practice-pattern-laboratory', label:'三個問題的決策樹'}],
};
write('reading/community.json', community);
const home = path.join(dist, 'index.html');
fs.writeFileSync(home, fs.readFileSync(home, 'utf8').replace(/<!-- COMMUNITY_LIBRARY_START -->[\s\S]*?<!-- COMMUNITY_LIBRARY_END -->/, () => renderCommunity(community, read('reading/index.json'))));

applyRealPriceBatch({
  batch:138, date, stamp:'20261224',
  figures:require('./tsmc-figures-batch138.cjs').figures,
  sources:[...reviews.map(review => review.url), fsc.url, stockfeel.url],
  notes:{
    'pa3-podcast-to-hypothesis':'新增一節：把 2026 年 9 月 21 篇 E-mini 盤勢記成可核對的預測，5 篇符合、4 篇沒有發生、4 篇附條件、8 篇沒有能核對的說法。',
    'pp2-time-exit':'新增一節：方向後來對了，原本的單已經出場；用台積電 11/18 到 12/01 的日線算。',
    'pp2-target-trailing':'新增一節：勝率三成時平均要賺多少才兩平，並更正來源文章的比例。',
    'practice-plan-not-stop-only':'新增一節：等回檔才買會漏掉哪幾筆；台積電五次突破，成交兩筆、漏掉三筆。',
    'practice-pattern-laboratory':'新增一節：把判斷寫成三個是非題，用台積電 11/30 與 12/21 各走一遍。',
    'brooks-scalp-math':'當沖那一節補上金管會 2025 年的當沖占比與問卷，並說明報告沒有列出賺賠。',
    'flow-footprint':'第一節補充：成交量不是買方量加賣方量，每張成交都同時有買賣雙方。',
  },
  description:'讀完 26 篇 Brad Wolff 盤勢與 5 篇 Ali Moin-Afshari 文章，新增五節：預測怎麼記、方向對了卻已出場、三成勝率的兩平、等回檔漏掉的單、三個是非題的決策樹。',
  updateNotes:[
    '採用：Brad Wolff 2026-09-01 至 10-07 的 26 篇盤勢、Ali Moin-Afshari 五篇公開文章、金管會 2025 年當沖報告、股感內外盤教學。這 31 篇英文原本都在待讀清單。',
    '9 月 21 篇全部納入，10 月五篇只用來看後續。判定規則是讀完才寫定的，只判定一次，沒有另外查行情。',
    '更正：Ali 文章寫三成勝率要 10：3 才兩平，照算式是 7：3；加上成本才接近 3.2 倍。股感文章把成交量說成買方量加賣方量，每張成交其實同時有買賣雙方。',
    '略過：方格子一篇 K 線文章只有前段公開，沒有足夠內容。取得失敗：中時旺得富一篇引用當沖損益統計的報導拒絕讀取。',
    '後半段與展開的進階章節也用眼睛看過手機與桌面畫面。',
  ],
});

// v1.103.1: the lesson said the scoring rules were fixed before reading; only the sample was.
const corrected = read('reading/articles/pa3-podcast-to-hypothesis.json');
if (!corrected.contentRevisions.some(item => item.id === 'content-batch138-correction')) {
  corrected.contentRevisions.push({id:'content-batch138-correction', date, note:'更正：判定規則是讀完文章才寫定的，先前誤寫成讀之前先訂。只有「9 月全部都讀」是事先決定的。'});
  write('reading/articles/pa3-podcast-to-hypothesis.json', corrected);
}
