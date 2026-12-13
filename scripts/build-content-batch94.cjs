require('./build-content-batch93.cjs');

const fs = require('node:fs');
const path = require('node:path');
const [zoneinfo, pep, sierra] = require('./zh-core-source-reviews-67.json');
const date = '2026-12-13';
const dist = path.join(__dirname, '../dist');
const read = file => JSON.parse(fs.readFileSync(path.join(dist, file), 'utf8'));
const write = (file, value) => fs.writeFileSync(path.join(dist, file), JSON.stringify(value, null, 2) + '\n');

const taiwanTime = {
  title: '國家時間與頻率標準實驗室｜UTC 與臺灣的日期換算',
  url: 'https://www.stdtime.gov.tw/chrono/index_1_4.html',
  author: '國家時間與頻率標準實驗室', language: '繁體中文', checked: date,
  access: '實讀公開繁中說明',
  scope: '只採用 UTC 和臺灣標準時間的換算段落。未見正文發布或修訂日期。',
  license: '本站摘要，附官方繁中原文。',
};

function articleSource(review) {
  return {
    title: review.sourceTitleZh, originalTitle: review.sourceTitle, url: review.url,
    author: review.authorConfirmed, language: '英文', published: review.published, checked: review.checked,
    access: review.evidence.accessMethod, scope: review.readScope + review.dateNoteZh,
    license: '本站繁中選段摘要，附英文原文。',
  };
}

function updateLesson(id, {heading, paragraphs, quiz, sources, figure}) {
  const file = 'reading/articles/' + id + '.json';
  const article = read(file);
  article.sections = [...article.sections.filter(section => section.heading !== heading), {heading, paragraphs}];
  article.caseQuiz = [...(article.caseQuiz || []).filter(item => item.question !== quiz.question), quiz];
  for (const source of sources) {
    if (!article.sources.some(item => item.url === source.url)) article.sources.push(source);
  }
  article.revision = date;
  write(file, article);
  return {
    ...figure, article: id, afterSection: article.sections.length - 1, synthetic: true,
    mobileSrc: figure.src, mobileWidth: figure.width, mobileHeight: figure.height,
  };
}

const additions = [
  updateLesson('ict-liquidity', {
    heading: '進階｜紐約 01:30 出現兩次，如何辨認？',
    paragraphs: [
      '沿用前文的 2026 年切換日。11 月 1 日紐約時鐘從夏令時間回到標準時間，01:30 會發生兩次。第一次是 01:30（UTC−4），對應 UTC 05:30、台北 13:30。第二次是 01:30（UTC−5），對應 UTC 06:30、台北 14:30。這些是時鐘練習，未指定任何開盤或 ICT 入場時點。',
      '原始紀錄若含 UTC、確定的 UTC 偏移或能核對實際切換點的來源序號，就按來源證據區分兩筆。若匯出只剩下同一日期的 01:30，連紐約時區名稱也只能告訴你有兩種可能。先保留未能定時的紀錄並找原始欄位，不根據相同鐘面值去重，也不挑任一筆補上偏移。',
      'Python 稱這段重複為時鐘折返（fold），在重複時段以 0、1 標記較早與較晚的兩次出現。Sierra Chart 公開文件也用週日比特幣圖說明，時鐘折返可使圖表顯示的先後順序看起來顛倒。若改用 UTC 顯示，仍須檢查實際資料的唯一鍵及是否缺漏。',
    ],
    quiz: {
      question: '2026-11-01 紐約 01:30 有兩筆，分別附 UTC−4 和 UTC−5。它們應該怎麼對應台北時間？',
      choices: ['13:30 與 14:30，保留為相隔一小時的兩筆', '都換成 13:30，用同一個當地標籤去重', '一筆是 13:30，另一筆隔到隔日同一時間'],
      answerIndex: 0,
      explanation: '兩個偏移先換成 UTC 05:30 與 06:30，再換成同日台北 13:30 與 14:30。只保留 01:30 會丟掉辨認先後所需的資訊。',
    },
    sources: [articleSource(zoneinfo), articleSource(sierra), taiwanTime],
    figure: {
      id: 'new-york-fall-back-twice', title: '同一個 01:30，對應兩個瞬間',
      src: 'images/study/new-york-fall-back-twice.svg', width: 360, height: 280,
      caption: '2026-11-01 的教學換算。紐約時間字面相同，UTC 與台北時間相差一小時。',
      alt: '紐約 01:30 UTC 負四為 UTC 05:30、台北 13:30；01:30 UTC 負五為 UTC 06:30、台北 14:30。',
    },
  }),
  updateLesson('pa3-session-contract', {
    heading: '進階｜紐約 02:10 沒出現，BTC 線漏了嗎？',
    paragraphs: [
      '沿用本專案 BTC 以 UTC 整十分鐘切棒規則。拿 2026-03-08 作合成時鐘例：UTC 06:50、07:00 相隔十分鐘，換成台北是 14:50、15:00，紐約鐘面則是 01:50、03:00。這兩筆都是該十分鐘區間的時間標記，不假設每一分鐘都有真實成交。',
      '切換當天紐約從 01:59:59 跳到 03:00:00，所以當地 02:10 沒有合法的對應瞬間。若 CSV 給了紐約 02:10，欄位需查原始時區或時間戳。若 UTC 原始一分鐘應有的紀錄確實缺少，才按資料規則記為缺漏。檢查 BTC 資料完整性時，以 UTC 預期序列驗證。',
      'PEP 495 指出，一些建構方式即使接納落在跳時範圍的值，也未自動替你驗證。研究中應先確認輸入時間的有效性；將本地時間轉成 UTC 再換回原時區是一項檢查。遇到無法還原原值或同時有兩種有效結果，保留待核對。本例只比較時間邊界，未改微台日盤或交易日規則。',
    ],
    quiz: {
      question: '紐約切換當日，UTC 06:50 與 07:00 分別顯示為 01:50 與 03:00。僅由這兩個紐約標籤，可以判定漏了一小時 BTC 行情嗎？',
      choices: ['可以，要先補六根十分鐘平棒', '不能；UTC 只過十分鐘，實際缺漏需另查 UTC 預期序列', '可以；將所有取得的資料全部往前移一小時'],
      answerIndex: 1,
      explanation: 'UTC 06:50 至 07:00 仍是連續的十分鐘邊界。紐約時鐘跳過的是當地 02:00–02:59 的標籤；若要驗證棒內的一分鐘有沒有缺，仍需逐分鐘核對 UTC 序列。',
    },
    sources: [articleSource(pep)],
    figure: {
      id: 'new-york-spring-gap-utc', title: '當地時鐘跳一格，UTC 邊界仍只隔十分鐘',
      src: 'images/study/new-york-spring-gap-utc.svg', width: 360, height: 293,
      caption: '2026-03-08 的教學換算。這兩個時間標記相隔十分鐘；完整性仍須另驗 UTC 資料。',
      alt: 'UTC 06:50 對應紐約 01:50、台北 14:50；UTC 07:00 對應紐約 03:00、台北 15:00。',
    },
  }),
];

const figures = read('reading/figures.json');
const ids = new Set(additions.map(figure => figure.id));
figures.checked = date;
figures.figures = [...figures.figures.filter(figure => !ids.has(figure.id)), ...additions];
write('reading/figures.json', figures);
fs.writeFileSync(path.join(dist, 'reading/figures.js'),
  '/* Original teaching-image metadata. No market data. */\nglobalThis.AtlasFigureData=' + JSON.stringify(figures) + ';\n');

const manifest = read('reading/index.json');
const articleIds = new Set(additions.map(figure => figure.article));
for (const article of manifest.articles.filter(item => articleIds.has(item.id))) {
  article.figureCount = figures.figures.filter(figure => figure.article === article.id).length;
  article.hasCases = true;
}
write('reading/index.json', manifest);

const updates = read('reading/content-updates.json');
const entry = {
  id: 'content-batch94-20261213', collected: date, updated: date, timezone: 'Asia/Taipei',
  description: '補紐約折返時刻、受跳時影響的本地標記與 BTC 的 UTC 切棒。',
  articles: [], referencedArticles: [...articleIds],
  sources: [zoneinfo.url, pep.url, sierra.url, taiwanTime.url],
  notes: ['新增兩張原創圖、三筆英文選段與一筆繁中補讀。詳見 docs/content-batch94.md。'],
};
updates.batches = [entry, ...updates.batches.filter(item => item.id !== entry.id)];
write('reading/content-updates.json', updates);
