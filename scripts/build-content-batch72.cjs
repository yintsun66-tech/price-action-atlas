require('./build-content-batch71.cjs');
const fs = require('node:fs');
const path = require('node:path');
const reviews = require('./zh-core-source-reviews-45.json');

const dist = path.join(__dirname, '../dist');
const date = '2026-12-11';
const localSource = {
  title: '台指期內外盤、委買委賣、成交明細、分價量表怎麼看？',
  author: '我愛期貨',
  language: '繁體中文',
  url: 'https://ilovefutures.tw/taiex-futures-bid-ask-time-sales-volume-by-price/',
  checked: date,
  published: '2026-11-20',
  access: '公開文章選段',
  scope: '實讀委買委賣、逐筆成交與內外盤分類的段落。屬民間資料解說，未使用部位建議及個案統計。',
  license: '重點整理與原文連結。',
};
const updatesFile = path.join(dist, 'reading/content-updates.json');
const updates = JSON.parse(fs.readFileSync(updatesFile, 'utf8'));
const entry = {
  id: 'content-batch72-20261211',
  collected: date,
  updated: date,
  timezone: 'Asia/Taipei',
  description: '校對條件比例、訂單流與官方訪談選段，補可檢查的反例及答案。',
  articles: [],
  referencedArticles: ['pa3-bayes-evidence', 'flow-absorption', 'pa3-podcast-to-hypothesis'],
  sources: [...reviews.map(review => review.url), localSource.url],
  notes: ['採用及查核範圍見 docs/content-batch72.md。'],
};
updates.batches = [entry, ...updates.batches.filter(batch => batch.id !== entry.id)];
fs.writeFileSync(updatesFile, JSON.stringify(updates, null, 2) + '\n');

function updateArticle(id, edit) {
  const file = path.join(dist, 'reading/articles', id + '.json');
  const article = JSON.parse(fs.readFileSync(file, 'utf8'));
  edit(article);
  article.revision = date;
  fs.writeFileSync(file, JSON.stringify(article, null, 2) + '\n');
}

function addCase(article, section, quiz) {
  article.sections = [...article.sections.filter(item => item.heading !== section.heading), section];
  article.caseQuiz = [...article.caseQuiz.filter(item => item.question !== quiz.question), quiz];
}

updateArticle('pa3-bayes-evidence', article => {
  const stanford = reviews.find(review => review.resourceId === 'source-b72-stanford-conditioning');
  article.sources = article.sources.filter(source => source.url !== stanford.url);
  article.sources.push({
    title: stanford.sourceTitleZh, originalTitle: stanford.sourceTitle, author: stanford.authorConfirmed,
    language: '英文', url: stanford.url, checked: date,
    access: '公開課堂文字', scope: stanford.readScope, license: '摘要與原文連結。',
  });
  addCase(article, {
    heading: '進階｜續行原本較少時，同一項證據怎麼解讀？',
    paragraphs: [
      '先看原圖。在 100 個候選中，續行有 30 個，出現 E 的有 18 個。未續行有 70 個，出現 E 的有 14 個。換算成每組的比例，分別是 60% 和 20%。圖上的 56.25% 是從全部 32 個有 E 的案例算出。',
      '反例｜另造一組 100 個候選。只把原有續行數改為 15，未續行變為 85，暫時保留兩組出現 E 的比例。15 個續行者有 9 個出現 E，85 個未續行者有 17 個出現 E。有 E 後續行變成 9／26，約 34.6%。描述 E 的方式相同，但候選群不同，所以須重算。',
      '這是假設兩組出現 E 的比例不隨背景變動的算術練習。若用在不同商品、時段或行情類型，也要重新查核 60% 與 20% 是否適用。',
    ],
  }, {
    question: '新的一百個候選中有 15 個續行。續行者 60% 有 E，未續行者 20% 有 E。看到 E 後，這組的續行比例約多少？',
    choices: ['56.25%，沿用原圖', '60%，取續行者看到 E 的比例', '34.6%，用 9 除以 26'],
    answerIndex: 2,
    explanation: '15 × 60%＝9，85 × 20%＝17。條件是看到 E，分母合計 9＋17＝26，因此 9／26 約為 34.6%。',
  });
});

updateArticle('flow-absorption', article => {
  article.sources = [...article.sources.filter(source => source.url !== localSource.url), localSource];
  addCase(article, {
    heading: '進階｜同樣是 ＋60，還要看成交總量',
    paragraphs: [
      '沿用圖中的阻力 100、最後成交 99.9 及成交量差（Delta）＋60。另造兩組成交。甲組主動買 80、主動賣 20，總量 100。乙組主動買 130、主動賣 70，總量 200。兩組量差都是 ＋60，量差占已分類成交總量的比例分別是 60% 和 30%。',
      '反例｜若回放只有價、量，沒有可驗證的主動方分類，這兩個比例都算不出來。讀台指期資料時，要分開核對成交明細、同期委買委賣、平台推算的內外盤。只從逐筆成交的價量，不能確定哪邊先送單。',
      '把甲、乙的比例記在成交欄。是否有被動掛單維持或補回，另看同步的委託簿紀錄。這兩組是自編資料，後續仍用原圖的兩種分支判讀。',
    ],
  }, {
    question: '甲、乙都收在 99.9，Delta 都是 ＋60。唯一已知的差別是已分類成交總量為 100 與 200。可以比較哪一項？',
    choices: ['量差占成交總量為 60% 與 30%', '兩組都有 60% 的反轉機率', '乙組有兩倍的被動賣單'],
    answerIndex: 0,
    explanation: '分母是已分類的成交總量，所以 60／100＝60%，60／200＝30%。被動掛單與反轉結果都需要其他證據。',
  });
});

updateArticle('pa3-podcast-to-hypothesis', article => {
  article.sections[3].paragraphs = [
    'Nison 在官方頁逐字稿約 33:59–35:26 的選段說明 Trading Triad。看到棒型後，可再檢查支撐壓力等技術條件是否呼應，最後估計風險與剩餘空間。來賓舉例，強勢多頭吞噬棒若離上方阻力只剩幾個最小跳動，仍須檢查報酬空間。',
    '本站把這個觀點改成十個自編候選的練習。先按區間邊緣與中段分組，再依原圖的同一個觀察期限記結果。十個候選足以練習分類，仍要另取資料評估策略。播放器的時間可能因廣告而與逐字稿標記不同。',
  ];
});
