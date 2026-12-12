require('./build-content-batch80.cjs');

const fs = require('node:fs');
const path = require('node:path');
const reviews = require('./zh-core-source-reviews-54.json');
const [tradingView, ninjaTrader, sierra] = reviews;
const date = '2026-12-13';
const dist = path.join(__dirname, '../dist');
const read = file => JSON.parse(fs.readFileSync(path.join(dist, file), 'utf8'));
const write = (file, value) => fs.writeFileSync(path.join(dist, file), JSON.stringify(value, null, 2) + '\n');

const xqQuote = {
  title: 'XQ｜最新一筆成交的內外盤標記',
  originalTitle: '內外盤（報價欄位）', author: 'XQ 全球贏家',
  url: 'https://xshelp.xq.com.tw/XSHelp/?HelpName=%E5%85%A7%E5%A4%96%E7%9B%A4&group=QPRICE',
  language: '繁體中文', published: null, checked: date,
  access: '直接讀取公開欄位說明',
  scope: '最後一筆成交的內外盤標記、三種代碼及市場別說明。公開頁未標原發布或修訂日。',
  license: '本站摘要，附原文連結。',
};
function sourceFor(review) {
  return {
    title: review.sourceTitleZh, originalTitle: review.sourceTitle, author: review.authorConfirmed,
    url: review.url, language: '英文', published: review.published, checked: review.checked,
    access: review.evidence.accessMethod, scope: review.readScope,
    license: '繁中選段摘要，附英文原文連結。',
  };
}
function addPractice(article, section, quiz, sources) {
  article.sections = [...article.sections.filter(item => item.heading !== section.heading), section];
  article.caseQuiz = [...article.caseQuiz.filter(item => item.question !== quiz.question), quiz];
  for (const source of sources) {
    if (!article.sources.some(item => item.url === source.url)) article.sources.push(source);
  }
  article.revision = date;
  write('reading/articles/' + article.id + '.json', article);
}

const footprint = read('reading/articles/flow-footprint.json');
const comparison = footprint.sections.find(section => section.heading.includes('同列、對角'));
const thresholdNote = '原題的「至少三倍」和「兩邊都不到五才略過」是本站設定。TradingView 官方失衡公式用嚴格大於：30 等於 10 的三倍，所以設在 300% 時，這一對沒有超過門檻。它的最小量設定也看較大的一側。若是 Sierra Chart 特定版本的顏色標記消失，可先用實際列值與對角標色設定交叉查核。';
if (!comparison.paragraphs.includes(thresholdNote)) comparison.paragraphs.push(thresholdNote);
addPractice(footprint, {
  heading: '進階｜成交量一樣，為何 Delta 從 ＋60 變成 −20？',
  paragraphs: [
    '以原圖的 300 單位成交作變形。先給定同一價位 99.9 的買方主動量 140、賣方主動量 120，另有一筆成交量 40、價格也為 99.9，但缺主動方向。這一筆成交當時的最佳買價 99.6、最佳賣價 100.0。兩張圖此前都把上一筆成交歸為賣方主動。',
    '按 TradingView 逐筆足跡使用報價距離的情況，99.9 離賣價 100.0 較近，40 歸買方。結果與原圖相同，買 180、賣 120，差 ＋60。按 NinjaTrader Volumetric Bars 的 Bid Ask 模式，價差內這筆沿用上一筆的方向，40 歸賣方。結果是買 140、賣 160，差 −20。兩種算法的總量同為 300。',
    '反例｜如果原始資料也缺同時報價，便不能重做上面兩種報價規則。XQ 的即時內外盤欄位提供最近一筆成交的內外盤狀態，也可以回傳無法判定。若只取得該欄某時點的快照，不能由最後一筆的標記還原此前 300 單位的方向。',
  ],
}, {
  question: '量 40 的成交在 99.9，介於買價 99.6、賣價 100.0，前一筆歸賣方。若其餘是買 140、賣 120，兩種方法各得到多少 Delta？',
  choices: ['按報價較近一側 ＋60；按前一筆方向 −20', '按報價較近一側 −20；按前一筆方向 ＋60', '總量都為 300，所以方向差必為 ＋60'],
  answerIndex: 0,
  explanation: '99.9 靠近賣價，按報價距離歸買方，180 − 120＝＋60。延續前一筆的賣方分類時，140 − 160＝−20。兩種方法都保留了那筆量 40。',
}, [sourceFor(ninjaTrader), sourceFor(sierra), xqQuote]);

const absorption = read('reading/articles/flow-absorption.json');
const base = absorption.sections.find(section => section.heading.startsWith('二、自編例子'));
base.heading = '二、自編例子：量差 ＋60，末價仍在阻力下';
base.paragraphs[0] = '事前標出阻力 100。原圖的觀察窗在 99.9 至 100.0，分類成交量差（Delta）為 ＋60，最後一筆成交價為 99.9。圖中價位曾觸及 100，到了觀察窗結束仍留在阻力下。這與買盤未能向上推進相容。賣方掛單也許持續補回，也可能稍後耗盡；要判斷成交以外的變化，需另看同步委託簿。圖與成交量差都是本站自編，下一段走向仍待觀察。';
addPractice(absorption, {
  heading: '進階｜價格完全相同，吸收候選仍可能因分類失效',
  paragraphs: [
    '把前一篇足跡題的兩種分類套到原圖起點。阻力仍是 100，最後一筆成交為 99.9。此處只是把同一組自編成交加到原圖的觀察窗，替代模型的兩個輸出為 ＋60 與 −20。',
    '若事前規格要求「觀察窗 Delta 為正，末價仍低於 100」才列候選，按報價距離會入選，沿用前一筆方向就不入選。這兩個結果可以並列保存。當時依哪一套規則辨識候選，須在未見後續反轉或突破前決定。',
    '反例｜若沒有可驗證的主動分類，而那 40 單位可能都屬買方、也可能都屬賣方，則只知道完整量差介於 −20 與 ＋60。此時將方向記為無法確定；末價 99.9 和觸及 100 的價格紀錄仍可保留。若研究問題還要求 K 棒收盤價，須先確認觀察窗的終點也是該棒的收線時點。',
  ],
}, {
  question: '阻力 100、觀察窗最後一筆成交 99.9。量差按兩種分類是 ＋60 與 −20，但缺原始主動方向。如何作紀錄？',
  choices: ['保留 99.9 與兩套分類結果；主動成交差的正負仍待核對', '挑選後來行情有利的 ＋60 作為原始方向', '一律把 99.9 當作整根 K 棒收盤價'],
  answerIndex: 0,
  explanation: '99.9 是觀察窗末價。候選是否成立取決於事前採用的分類方法；若只有 140 買、120 賣可確認，量 40 的方向未知，完整量差可以為 −20 至 ＋60。',
}, [sourceFor(tradingView), sourceFor(ninjaTrader)]);

const updates = read('reading/content-updates.json');
const entry = {
  id: 'content-batch81-20261213', collected: date, updated: date, timezone: 'Asia/Taipei',
  description: '用同一組 300 單位比較足跡圖分類，校正吸收教材的末價與失衡門檻說明。',
  articles: [], referencedArticles: ['flow-footprint', 'flow-absorption'],
  sources: [...reviews.map(review => review.url), xqQuote.url],
  notes: ['兩筆新英文選段及一筆既有來源複核。XQ 繁中欄位說明保留於教材。原圖與自測校讀見 docs/content-batch81.md。'],
};
updates.batches = [entry, ...updates.batches.filter(item => item.id !== entry.id)];
write('reading/content-updates.json', updates);
