require('./build-content-batch84.cjs');

const fs = require('node:fs');
const path = require('node:path');
const [binance, execution] = require('./zh-core-source-reviews-58.json');
const date = '2026-12-13';
const dist = path.join(__dirname, '../dist');
const read = file => JSON.parse(fs.readFileSync(path.join(dist, file), 'utf8'));
const write = (file, value) => fs.writeFileSync(path.join(dist, file), JSON.stringify(value, null, 2) + '\n');

const taifex = {
  title: '期交所｜停損委託與成交查詢',
  author: '臺灣期貨交易所', language: '繁體中文',
  url: 'https://www.taifex.com.tw/cht/9/tradersQATrading', published: null, checked: date,
  access: '直接讀取公開問題與解答',
  scope: '停損委託、限價到價與尚未收到成交回報三問；頁未標個別發布、修訂日。',
  license: '本站摘要，附繁中原文連結。',
};
function fromReview(review) {
  return {
    title: review.sourceTitleZh, originalTitle: review.sourceTitle, author: review.authorConfirmed,
    url: review.url, language: '英文', published: review.published, checked: review.checked,
    access: review.evidence.accessMethod, scope: review.readScope, license: '繁中選段摘要，附英文原文連結。',
  };
}
function addPractice(article, section, quiz, sources) {
  article.sections = [...article.sections.filter(item => item.heading !== section.heading), section];
  article.caseQuiz = [...(article.caseQuiz || []).filter(item => item.question !== quiz.question), quiz];
  for (const source of sources) {
    if (!article.sources.some(item => item.url === source.url)) article.sources.push(source);
  }
  article.revision = date;
  write('reading/articles/' + article.id + '.json', article);
}

const stop = read('reading/articles/pa3-stop-execution.json');
const terms = '期交所公開問答把停損功能列為期貨商可提供的服務。應依所用期貨商核對觸發和送出條件；原生停止單或其他市場的設定不宜直接套用。';
if (!stop.sections[0].paragraphs.includes(terms)) stop.sections[0].paragraphs.push(terms);
addPractice(stop, {
  heading: '進階｜圖上跌到 94，停損監看的價格也跌破 96 嗎？',
  paragraphs: [
    '沿用圖中進場價 100、賣出停損觸發價 96，改作獨立的判定分支。假設當前合約最新成交價為 94，標記價格（mark price）為 96.2。兩個價格屬同一時點，自編題已給有效委託，且不考慮額外價格保護。',
    '若條件監看合約最新成交價，94 低於 96，價格條件已達。若改看標記價格，96.2 仍高於 96，尚未達條件。只知道最新成交價跌到 94 時，標記價格的觸發情況應留待核對。',
    'Binance 的 USDⓈ-M 條件單文件分開寫明這兩種價格與適用的價差保護條件。若啟用了該保護，還須查兩種價格之間的差異是否超過商品門檻。本題只判斷價格條件。原圖的 94 整筆成交是另一個給定情境，本題沒有成交回報。',
  ],
}, {
  question: '賣出停損線為 96。最新成交價 94、標記價格 96.2，且未啟用額外價格保護。哪一種價格達到條件？',
  choices: ['最新成交價達條件；標記價格未達；成交仍待核對', '兩種都達條件，並已在 94 成交', '只有標記價格達條件'],
  answerIndex: 0,
  explanation: '94 低於 96，當觸發依據為最新成交價時符合價格條件。標記價格 96.2 高於 96，因此在該口徑未達。持倉仍需依實際成交回報確認。',
}, [fromReview(binance), taifex]);

const structure = read('reading/articles/pp2-structural-stop.json');
structure.sections[1].paragraphs[0] = structure.sections[1].paragraphs[0]
  .replace('預估來回費用與一般滑價合計每口 20 元', '預估來回費用每口 20 元');
structure.sections[4].paragraphs[0] = structure.sections[4].paragraphs[0]
  .replace('若停損觸發後下一可用成交是 95.4', '若停損觸發後兩口都以 95.4 成交');
const costNote = '本例的 20 元一律用作來回費用。發生成交偏差時，用成交價直接計入，費用與價差各算一次。';
if (!structure.sections[1].paragraphs.includes(costNote)) structure.sections[1].paragraphs.push(costNote);
structure.exercise.steps = structure.exercise.steps.map(step => step.replace('另外加入停損成交 95.4', '另假設兩口都以 95.4 退出'));
structure.exercise.review = structure.exercise.review.map(item => item.replace('滑價是否只計算一次，且清楚區分一般估計與額外跳空？', '是否只扣一次來回費用，並把跳空的影響放進成交價？'));
addPractice(structure, {
  heading: '進階｜兩口分兩次成交，怎麼對剩餘部位與損失？',
  paragraphs: [
    '沿用原圖進場 100、兩口、保護價 96、乘數 10、每口來回費用 20 與原預算 120。另給一則退出成交回報：只有一口以 95.4 成交。先記剩一口，已完成的一口按題目費用計算，損失為 66。',
    '若再看見同一筆成交回報，仍只減去一口。之後若第二口另有一筆在 94 的成交，該口損失為（100 − 94）×10＋20＝80。這時兩口才全數退出，共損失 146，比原預算多 26。原文的 132 則來自兩口都成交在 95.4 的另一個給定情境。',
    'IBKR 的公開欄位文件將每筆成交、累計量、成交價與費用分列。此例借用對帳思路：保留上一筆的辨識資訊，收到重複回報時只計一次；若是正式更正，回到同一筆成交核對修訂。此處的價格、數量及費用全為教學假設。',
  ],
}, {
  question: '原持倉兩口，先收到一口在 95.4 的成交，又收到同一筆回報。後來另一口在 94 成交。初始 100、乘數 10、每口費用 20，最後損失多少？',
  choices: ['146；第一筆重複回報時仍剩一口', '132；只要先看到 95.4，兩口都以 95.4 記錄', '212；重複回報也要增加一筆已成交'],
  answerIndex: 0,
  explanation: '第一口損失 66，第二口損失 80，合計 146。重複回報未增加成交量，也不能先把剩餘一口寫成已平倉。',
}, [fromReview(execution)]);

const manifest = read('reading/index.json');
manifest.articles.find(article => article.id === structure.id).hasCases = true;
write('reading/index.json', manifest);

const updates = read('reading/content-updates.json');
const entry = {
  id: 'content-batch85-20261213', collected: date, updated: date, timezone: 'Asia/Taipei',
  description: '補停損觸發價格與分批成交對帳兩題，釐清來回費用與成交偏差。',
  articles: [], referencedArticles: ['pa3-stop-execution', 'pp2-structural-stop'],
  sources: [binance.url, execution.url, taifex.url],
  notes: ['兩筆新英文選段及期交所繁中複讀。原圖和原例題價位保留，詳見 docs/content-batch85.md。'],
};
updates.batches = [entry, ...updates.batches.filter(item => item.id !== entry.id)];
write('reading/content-updates.json', updates);
