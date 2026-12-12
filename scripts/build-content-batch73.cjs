require('./build-content-batch72.cjs');
const fs = require('node:fs');
const path = require('node:path');
const reviews = require('./zh-core-source-reviews-46.json');

const dist = path.join(__dirname, '../dist');
const date = '2026-12-12';
const updatesFile = path.join(dist, 'reading/content-updates.json');
const updates = JSON.parse(fs.readFileSync(updatesFile, 'utf8'));
const entry = {
  id: 'content-batch73-20261212',
  collected: date,
  updated: date,
  timezone: 'Asia/Taipei',
  description: '補齊 Brooks 問答，增修區間與反轉證據的逐棒例題。',
  articles: [],
  referencedArticles: ['bp2-range-location', 'bp2-reversal-evidence', 'bp2-failed-breakout'],
  sources: reviews.map(review => review.url),
  notes: ['公開問答、論壇回覆及相關課綱分列。詳見 docs/content-batch73.md。'],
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

function addSources(article, resourceIds) {
  for (const resourceId of resourceIds) {
    const review = reviews.find(item => item.resourceId === resourceId);
    article.sources = article.sources.filter(item => item.url !== review.url);
    article.sources.push({
      title: review.sourceTitleZh, originalTitle: review.sourceTitle, author: review.authorConfirmed,
      language: '英文', url: review.url, published: review.published, checked: date,
      access: review.evidence.accessMethod, scope: review.readScope, license: '摘要與原文連結。',
    });
  }
}

function addCase(article, section, quiz) {
  article.sections = [...article.sections.filter(item => item.heading !== section.heading), section];
  article.caseQuiz = [...article.caseQuiz.filter(item => item.question !== quiz.question), quiz];
}

update('bp2-range-location', article => {
  addCase(article, {
    heading: '進階｜回框和維持在外側，要在各棒收線後判定',
    paragraphs: [
      '沿用候選比較圖的 25,000–25,120 區間。補一段自編後續。價格越過 25,120 後，第一根收回 25,110，先記「收回區間內」。只有第一次越線時，還不能寫這項結果。',
      '反例｜若兩根依序收在 25,125、25,130，記為連續兩次外側收盤，原先的區間假說需要重評。這兩個新數只是用來對照收盤位置。舊區間的距離計算仍可保留在原候選紀錄中，不用回頭改。',
      'Brooks 在公開區間日問答也提出類似的判讀分岔。當突破後再出現明顯的強棒跟進，他會評估當天是否已變成趨勢日。相關主題可查 Main／Forex 共用 18A「交易區間」。本站的兩次收盤是教學條件。',
    ],
  }, {
    question: '原上緣是 25,120。兩根依序收 25,125、25,130。這時能先記下哪項新證據？',
    choices: ['價格已收回區間內', '連續兩次收在上緣外，應重評區間假說', '區間中線必定變成下一次成交價'],
    answerIndex: 1,
    explanation: '兩個收盤都高於 25,120，符合例題的外側維持。是否形成趨勢仍需後續走勢及其他交易條件。',
  });
});

update('bp2-reversal-evidence', article => {
  addSources(article, ['source-b73-brooks-forum-37a']);
  addCase(article, {
    heading: '進階｜先留住原判斷，再更新下一根棒',
    paragraphs: [
      '沿用圖例中第五棒低點 109。第七棒最低 108、收回 109，只能記盤中曾跌破。第八棒收 105，才加入收在 109 下方的紀錄。即使你當時已放棄多頭候選，反向候選仍要靠自己的條件。',
      '反例｜第九棒收回 109。它讓空方是否能延續保持未決，也保留第八棒曾收破的事實。若之後站穩上方，可把那項資料加到下一筆觀察。',
      '公開論壇對 37A 的討論也把平掉舊單、等新證據分成兩個決定。這是成員對案例的讀法。官方 Main 及 Forex 的 37A 各有自己的單元連結，可由來源卡前往。',
    ],
  }, {
    question: '第八棒收 105，第九棒收 109。正確的逐棒紀錄是哪一個？',
    choices: ['第八棒的收破已被抹掉', '第八棒收破，第九棒回到參考線；是否延續仍未決', '兩根都在 109 下方收盤'],
    answerIndex: 1,
    explanation: '105 低於 109，仍保留在第八棒的紀錄。第九棒收在線上，還不足以確認向下延續或站穩回升。',
  });
});

update('bp2-failed-breakout', article => {
  addSources(article, ['source-b73-brad-6700', 'source-b73-grimes-failure-test']);
  const note = '延伸選讀｜Brad Wolff 把日線上破後未守住與五分鐘需等待的續跌條件分開寫。Grimes 則對照穿過價位後能否繼續推進。兩筆都可從來源頁查看摘要。圖例的 110 是本站合成價位，和兩位作者的行情個案分開使用。';
  const section = article.sections[5];
  section.paragraphs = [...section.paragraphs.filter(item => item !== note), note];
});
