require('./build-content-batch74.cjs');
const fs = require('node:fs');
const path = require('node:path');
const reviews = require('./zh-core-source-reviews-48.json');

const dist = path.join(__dirname, '../dist');
const date = '2026-12-12';
const updatesFile = path.join(dist, 'reading/content-updates.json');
const updates = JSON.parse(fs.readFileSync(updatesFile, 'utf8'));
const entry = {
  id: 'content-batch75-20261212',
  collected: date,
  updated: date,
  timezone: 'Asia/Taipei',
  description: '新增小利大虧的損益兩平練習，以及同樣碰到 101 卻可能未成交的模擬比較。',
  articles: [],
  referencedArticles: ['brooks-scalp-math', 'brooks-order-intent'],
  sources: reviews.map(review => review.url),
  notes: ['曾取得哪些段落、相關課綱及未採用的社群回覆，見 docs/content-batch75.md。'],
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

function addSource(article, review) {
  const index = article.sources.findIndex(source => source.url === review.url);
  if (index !== -1) {
    const source = article.sources[index];
    source.title = review.sourceTitleZh;
    source.originalTitle = review.sourceTitle;
    source.published = review.published;
    return;
  }
  article.sources.push({
    title: review.sourceTitleZh,
    originalTitle: review.sourceTitle,
    url: review.url,
    author: review.authorConfirmed,
    language: '英文',
    published: review.published,
    checked: review.checked,
    access: review.evidence.accessMethod,
    scope: review.readScope,
    license: '繁中摘要與原文連結。',
  });
}

update('brooks-scalp-math', article => {
  const review = reviews.find(item => item.resourceId === 'source-b75-brooks-scalping-rules');
  addSource(article, review);
  article.courseRefs = [
    ...article.courseRefs.filter(ref => !review.courseRefs.some(item => item.unit === ref.unit)),
    ...review.courseRefs,
  ];
  article.sourceSummary = 'Al Brooks 在公開逐字稿以勝率、平均獲利與平均虧損說明交易者方程式，也提醒靜態圖表會掩蓋收線前的變化。下方沿用本站自編的二十筆清單計入成本。';
  addCase(article, {
    heading: '進階｜同一組損益，多少筆獲利才能兩平？',
    paragraphs: [
      '沿用原圖與表的二十筆。每筆獲利 ＋1、每筆虧損 −5，結束一筆的來回成本為 0.1。十六勝四敗時，毛損益 −4、淨損益 −6。',
      '反例｜把一筆虧損改成獲利，勝率從 80% 變成 85%。十七筆獲利加總 ＋17，三筆虧損加總 −15，毛損益為 ＋2。二十筆仍扣 2，淨損益剛好是 0。',
      '在這組固定條件下，十八勝兩敗才會留下正的淨損益。實際的平均獲利、平均虧損和執行成本都可能改變，85% 只適用於這個算例。Brooks 逐字稿的原始教學另附在來源頁。',
    ],
  }, {
    question: '同樣二十筆，每筆成本 0.1，十七筆各賺 1，三筆各虧 5。扣完成本，結果是多少？',
    choices: ['淨獲利 2 單位', '淨虧損 2 單位', '淨損益 0，剛好兩平'],
    answerIndex: 2,
    explanation: '17 − 3 × 5＝2 是毛損益。二十筆各扣 0.1，共扣 2，剩下 0。這個 85% 是合成清單的兩平勝率。',
  });
});

update('brooks-order-intent', article => {
  for (const review of reviews.filter(item => item.courseRefs.length === 0)) {
    addSource(article, review);
  }
  addCase(article, {
    heading: '進階｜同樣看到 101，限價回測為何不同？',
    paragraphs: [
      '回到原圖的 09:12。原帳本用買進停止單，觸發價 101，實際回報 102 一口。以下改做獨立的限價回測情境。假設一張 101 的買進限價單已在送出後生效，後續最低成交價是 101，最小跳動為 1 點。',
      '同一段成交價，在 TradingView 歷史策略模擬的限價驗價設為 0 時，已達驗價門檻。若設為 1 跳，就需要到 100 或更低。只有最低成交價 101 時，這套較嚴的模型仍在等待。',
      '反例｜101 是圖上的最後成交價（Last）。若當時最佳賣價（Ask）仍在 102，在 Sierra Chart 文件所述的基本買進限價模擬中，以賣價核對的買單仍未達 101 的成交條件。商品、資料欄位與模擬模式要一起記下。實際成交須查委託及成交紀錄。',
    ],
  }, {
    question: '101 的買進限價單已生效。一跳為 1 點，之後最低成交價只有 101。若歷史回測要求往有利方向多一跳，最低價要到多少才通過？',
    choices: ['100 或更低', '101，因為碰到限價便通過', '102 或更高'],
    answerIndex: 0,
    explanation: '買進要往更低的方向驗價，所以 101 − 1＝100。這只是指定歷史模擬的門檻，仍須分開保存委託與成交回報。',
  });
});
