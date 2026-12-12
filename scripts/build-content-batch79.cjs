require('./build-content-batch78.cjs');

const fs = require('node:fs');
const path = require('node:path');
const reviews = require('./zh-core-source-reviews-52.json');
const date = '2026-12-12';
const dist = path.join(__dirname, '../dist');
const read = file => JSON.parse(fs.readFileSync(path.join(dist, file), 'utf8'));
const write = (file, value) => fs.writeFileSync(path.join(dist, file), JSON.stringify(value, null, 2) + '\n');
const [sideways, sellingPressure, priorLow] = reviews;

function addPractice(id, section, quiz, sources) {
  const file = 'reading/articles/' + id + '.json';
  const article = read(file);
  article.sections = [...article.sections.filter(item => item.heading !== section.heading), section];
  article.caseQuiz = [...(article.caseQuiz || []).filter(item => item.question !== quiz.question), quiz];
  for (const review of sources) {
    if (!article.sources.some(source => source.url === review.url)) {
      article.sources.push({
        title: review.sourceTitleZh, originalTitle: review.sourceTitle, author: review.authorConfirmed,
        url: review.url, language: '英文', published: review.published, checked: review.checked,
        access: review.evidence.accessMethod, scope: review.readScope, license: '繁中選段摘要與英文原文連結。',
      });
    }
    for (const ref of review.courseRefs) {
      if (article.courseRefs.some(item => item.url === ref.url)) {
        article.courseRefs = article.courseRefs.map(item => item.url === ref.url ? ref : item);
      } else {
        article.courseRefs.push(ref);
      }
    }
  }
  article.revision = date;
  write(file, article);
}

addPractice('bp2-second-entry', {
  heading: '進階｜候選直到期限仍未觸發，帳本怎麼填？',
  paragraphs: [
    '沿用原圖的 E 高點 25,024。本站另設有效期，只看下一棒 F。本例的原路徑中，F 高 25,025，已越過 E，寫下價格觸發。成交仍以回報為準。',
    '反例｜若 F 高改為 25,024，兩個高點相等，未達嚴格越過條件。F 收線後候選過期。再下一棒若到 25,030，也保留原候選的未觸發紀錄。若要研究它，需要另先定義新候選。',
    'Brad 的年末日線分析也分開記第二次多頭候選及其後未觸發的情況。本站的 F 棒期限、兩個價位與價格觸發規格皆為自編。歷史報告可用來練習讀懂候選的狀態，實際成交仍須另一份證據。',
  ],
}, {
  question: 'E 與 F 都高 25,024，本題候選只在 F 有效。再下一棒到 25,030，原候選如何記錄？',
  choices: ['第二次觸發，成交 25,030', '候選過期，未觸發', 'F 的高點相同，立即記一筆成交'],
  answerIndex: 1,
  explanation: 'F 高 25,024 沒有嚴格超過 E 高 25,024。F 收線時期限已到，再下一棒越過原價位也不能回填舊候選或成交。',
}, [sideways]);

addPractice('bp2-breakout-followthrough', {
  heading: '進階｜同收 25,050，回測邊界的路徑仍可不同',
  paragraphs: [
    '沿用上緣 25,000 及圖上路徑 A 的 B2：高 25,056、低 25,025、收 25,050。若關心後續延續，可以先分欄記「收在線外」及「整棒留在線外」。路徑 A 的 B2 兩項都符合。',
    '反例｜保留 A 的最高及收盤，只把低點改成 24,998。收盤仍在上緣外 50 點，但盤中低點比線低 2 點，所以只能確認收在線外。低點與收盤可在同一張圖共存，仍看不出高點與低點先後。',
    'Brad 的兩份歷史報告把高低週期、接近的參考價和後續反應分開。一份討論日線前高與五分鐘的回撤，另一份在五分鐘急跌到前一日低點後，繼續觀察有沒有橫向發展。本站兩個可觀察欄位和價格皆為自編。研究前先寫清楚用哪個欄位判定，並保留兩者不同的紀錄。',
  ],
}, {
  question: '若 B2 高 25,056、低 24,998、收 25,050，事前上緣為 25,000，兩個欄位怎麼填？',
  choices: ['收在線外；整棒也在線外', '收回線內；整棒也在線內', '收在線外；整棒未留在線外'],
  answerIndex: 2,
  explanation: '25,050 大於 25,000，收在線外。24,998 低於 25,000，表示盤中曾回到界線內側，整棒留在線外的條件未達。',
}, [sellingPressure, priorLow]);

const updates = read('reading/content-updates.json');
const entry = {
  id: 'content-batch79-20261212', collected: date, updated: date, timezone: 'Asia/Taipei',
  description: '補第二次候選未觸發、收盤與棒內路徑的例題，讓英文來源與引用教材可互相查找。',
  articles: [], referencedArticles: ['bp2-second-entry', 'bp2-breakout-followthrough'],
  sources: reviews.map(review => review.url),
  notes: ['三筆既有英文來源改為選段摘要，未更動原來源 ID。詳見 docs/content-batch79.md。'],
};
updates.batches = [entry, ...updates.batches.filter(item => item.id !== entry.id)];
write('reading/content-updates.json', updates);
