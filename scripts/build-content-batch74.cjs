require('./build-content-batch73.cjs');
const fs = require('node:fs');
const path = require('node:path');
const reviews = require('./zh-core-source-reviews-47.json');

const dist = path.join(__dirname, '../dist');
const date = '2026-12-12';
const localSource = {
  title: '台股 K 線筆記第 2 章：OHLC、實體、影線與顏色',
  author: '台股 K 線筆記（本章未列個人署名）',
  language: '繁體中文',
  url: 'https://huangchiyu.com/taiwan-stock-candlestick-guide/chapters/02-ohlc-body-wicks-colors',
  checked: date,
  access: '公開文字',
  scope: '實讀畫法及配色定義與限制。原頁列出的資料查核日另見原頁，章節發布日未核實。',
  license: '重點整理與原文連結。',
};
const updatesFile = path.join(dist, 'reading/content-updates.json');
const updates = JSON.parse(fs.readFileSync(updatesFile, 'utf8'));
const entry = {
  id: 'content-batch74-20261212', collected: date, updated: date, timezone: 'Asia/Taipei',
  description: '修正英文來源索引日期，補 K 棒比較基準及行情與帳戶狀態練習。',
  articles: [],
  referencedArticles: ['brooks-candle-evidence', 'brooks-psychology-audit', 'brooks-workspace-routine'],
  sources: [...reviews.map(review => review.url), localSource.url],
  notes: ['已讀範圍、歷史日期與取捨見 docs/content-batch74.md。'],
};
updates.batches = [entry, ...updates.batches.filter(batch => batch.id !== entry.id)];
fs.writeFileSync(updatesFile, JSON.stringify(updates, null, 2) + '\n');

function update(id, edit) {
  const file = path.join(dist, 'reading/articles', id + '.json');
  const article = JSON.parse(fs.readFileSync(file, 'utf8'));
  edit(article);
  article.revision = date;
  fs.writeFileSync(file, JSON.stringify(article, null, 2) + '\n');
}

function addCase(article, section, quiz) {
  article.sections = [...article.sections.filter(item => item.heading !== section.heading), section];
  article.caseQuiz = [...(article.caseQuiz || []).filter(item => item.question !== quiz.question), quiz];
}

update('brooks-candle-evidence', article => {
  const cme = reviews.find(review => review.resourceId === 'source-b74-cme-chart-types');
  article.sources = [...article.sources.filter(source => ![cme.url, localSource.url].includes(source.url)), {
    title: cme.sourceTitleZh, originalTitle: cme.sourceTitle, url: cme.url, author: cme.authorConfirmed,
    language: '英文', checked: date, access: '公開文字', scope: cme.readScope, license: '摘要與原文連結。',
  }, localSource];
  addCase(article, {
    heading: '進階｜本棒收高與較前一棒上漲，各用一個比較基準',
    paragraphs: [
      '原圖的 K 棒開 100、高 110、低 98、收 108。收盤比本棒開盤高 8 點，所以按常見配色可畫成陽線。改換配色或用開高低收條形圖（OHLC bar），這四個數字仍然相同。',
      '反例｜另假設前一棒收 111。收盤線會從 111 連到 108，往下 3 點。這根 K 棒依然收高於開盤。前一棒收盤 111 是附加的合成資料，原圖只畫本棒。',
      '讀圖時先寫出比較的兩個價格。若只有收盤線，還需取得同一週期的開、高、低，才能重畫這根 K 棒。',
    ],
  }, {
    question: '本棒開 100、收 108，前一棒收 111。用開盤及前一棒收盤作基準，各變動幾點？',
    choices: ['相對兩個基準都上漲 8 點', '相對本棒開盤 ＋8，較前一棒收盤 −3', '取決於畫面配色'],
    answerIndex: 1,
    explanation: '108 − 100＝＋8，108 − 111＝−3。兩個問題的基準不同，任何配色都不改變結果。',
  });
});

update('brooks-psychology-audit', article => {
  const paragraph = '補充｜Brooks 的公開手冊將部位能否承受落到行為觀察。沿用原表，丙在 10:17 追入後賺 3，仍記為不符合原計畫。乙在 10:02 依計畫進場並設保護，雖虧 1，仍記為符合。要判斷部位是否影響執行，需另留當時的理由，單靠四筆的結果無法歸因。';
  article.sections[0].paragraphs = [...article.sections[0].paragraphs.filter(item => item !== paragraph), paragraph];
});

update('brooks-workspace-routine', article => {
  addCase(article, {
    heading: '進階｜價格先恢復，持倉仍需對帳',
    paragraphs: [
      '原表的檢查時間為 10:06:00。前一筆行情為 10:05:10，已過 50 秒，超過範例的 30 秒上限。原圖另示範 10:07:05 才恢復，此時 10:07:00 的候選已到期。',
      '反例｜若改成 10:06:20 收到標記 10:06:19 的行情，報價只差 1 秒，候選也尚未到期。但若期貨商持倉回報仍待查，就把行情欄恢復、持倉欄保留待查。先確認現有部位與保護，再依當時可得資料重評候選。',
      '這是本站的工作流程練習。Brooks 文章說明他如何配置價格圖表，資料新鮮度與帳戶核對須依各自的紀錄。',
    ],
  }, {
    question: '10:06:20 收到 10:06:19 的報價，候選到 10:07:00 有效。帳戶回報尚未核對。可以先恢復哪一欄？',
    choices: ['行情欄；持倉欄仍待查', '持倉欄，直接依本機零口', '兩欄都因候選尚未到期而恢復'],
    answerIndex: 0,
    explanation: '行情延遲只有 1 秒，符合例題的時間門檻。帳戶回報有不同來源，行情恢復不會代替持倉與保護的確認。',
  });
});
