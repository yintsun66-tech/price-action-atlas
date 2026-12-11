require('./build-content-batch69.cjs');
const fs = require('node:fs');
const path = require('node:path');
const reviews = require('./zh-core-source-reviews-43.json');

const dist = path.join(__dirname, '../dist');
const taifex = {
  title: '期交所新一代虛擬交易所：行情報價與見價見量撮合',
  url: 'https://sim2.taifex.com.tw/Portal/TutorialGuide.pdf#page=2',
  author: '臺灣期貨交易所',
  language: '繁體中文',
  checked: '2026-12-11',
  access: '公開手冊 PDF，版次標記 202402',
  scope: '實讀手冊簡介的行情、撮合模式與帳務介紹。模擬委託各自比對市場成交價量。',
  license: '重點整理與原文連結。',
};
const updatesFile = path.join(dist, 'reading/content-updates.json');
const updates = JSON.parse(fs.readFileSync(updatesFile, 'utf8'));
const entry = {
  id: 'content-batch70-20261211',
  collected: '2026-12-11',
  updated: '2026-12-11',
  timezone: 'Asia/Taipei',
  description: '區分回放步長、歷史紀錄粒度與撮合方式，補兩篇複盤教材的反例及自測。',
  articles: [],
  referencedArticles: ['louie-replay-audit', 'practice-replay-evidence'],
  sources: [...reviews.map(review => review.url), taifex.url],
  notes: ['來源、實讀範圍與未採用紀錄見 docs/content-batch70.md。'],
};
updates.batches = [entry, ...updates.batches.filter(batch => batch.id !== entry.id)];
fs.writeFileSync(updatesFile, JSON.stringify(updates, null, 2) + '\n');

const englishSource = review => ({
  title: review.sourceTitleZh,
  originalTitle: review.sourceTitle,
  url: review.url,
  author: review.authorConfirmed,
  language: '英文',
  checked: review.checked,
  access: '公開文字',
  scope: review.readScope,
  license: '摘要與原文連結。',
});
const lessons = [
  {
    id: 'louie-replay-audit',
    sources: reviews.slice(0, 2).map(englishSource),
    section: {
      heading: '進階｜回放間隔與原始資料粒度分開記',
      paragraphs: [
        '沿用圖上的進場 102、保護停損 97 和目標 107。回放之前先記三個欄位。第一個是圖表週期，例如十分鐘。第二個是一次回放更新前進多久，例如一分鐘。第三個是底層資料一筆代表什麼，例如一分鐘彙總或一筆成交。',
        '反例｜回放從十分鐘步長改成一分鐘，仍只有一根分鐘棒同時出現低點 96 和高點 108。只憑該棒，退出的先後仍未明。若較細的來源提供可核對的先後，才補記觸價順序。成交欄還需核對委託與成交紀錄。',
      ],
    },
    quiz: {
      question: '十分鐘複盤切到一分鐘步長。這一分鐘棒同時到過 96 和 108，畫面沒有逐筆。停損 97、目標 107，該把退出填成什麼？',
      choices: ['目標先到，填成交 107', '停損先到，填成交 97', '先後未明，等更細資料和成交紀錄'],
      answerIndex: 2,
      explanation: '一分鐘步長只增加畫面更新次數。當兩個價位仍落在同一筆彙總資料內，沒有證據判定誰先到，成交價也仍待查。',
    },
  },
  {
    id: 'practice-replay-evidence',
    sources: [englishSource(reviews[2]), taifex],
    section: {
      heading: '進階｜對帳要記模擬成交的資料來源',
      paragraphs: [
        '沿用圖表中的 09:10 計畫買一口於 100，以及 09:11 顯示成交於 101。核對帳戶前，先記下 101 出自哪種模式。以 Sierra Chart 文件為例，回放可能使用歷史保存的買賣報價，也可能以歷史價格估算。成交紀錄要和報價來源一併保存。',
        '反例｜期交所虛擬交易所的見價見量模式，把各使用者的委託分別與市場成交價量比對。即使模擬報表也列出 09:11 買一口、成交 101，這只能在該模擬帳戶對帳。實盤委託的排隊及成交需有實盤訂單回報。',
      ],
    },
    quiz: {
      question: '09:11 的模擬成交與報表都寫 101。你核對的是哪一項？',
      choices: ['模擬帳戶已記這筆成交', '實盤一定能成交 101', '原本的計畫價應改成 101'],
      answerIndex: 0,
      explanation: '模擬報表支持把 101 記入模擬成交欄。09:10 的計畫欄仍留 100。若需判斷實盤成交，應比對實盤帳戶、同商品與同時間的委託和成交回報。',
    },
  },
];

for (const lesson of lessons) {
  const file = path.join(dist, 'reading/articles', lesson.id + '.json');
  const article = JSON.parse(fs.readFileSync(file, 'utf8'));
  const newUrls = new Set(lesson.sources.map(source => source.url));
  article.sources = [...article.sources.filter(source => !newUrls.has(source.url)), ...lesson.sources];
  // Keep the existing section indexes used by the reader and its figures.
  article.sections = [...article.sections.filter(section => section.heading !== lesson.section.heading), lesson.section];
  article.caseQuiz = [...(article.caseQuiz || []).filter(quiz => quiz.question !== lesson.quiz.question), lesson.quiz];
  article.revision = entry.updated;
  fs.writeFileSync(file, JSON.stringify(article, null, 2) + '\n');
}
