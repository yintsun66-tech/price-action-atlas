require('./build-content-batch99.cjs');

const fs = require('node:fs');
const path = require('node:path');
const reviews = require('./zh-core-source-reviews-73.json');
const dist = path.join(__dirname, '../dist');
const read = file => JSON.parse(fs.readFileSync(path.join(dist, file), 'utf8'));
const write = (file, value) => fs.writeFileSync(path.join(dist, file), JSON.stringify(value, null, 2) + '\n');
const date = '2026-12-13';

const bars = [
  {o: 97.8, h: 98.6, l: 96.2, c: 97.6},
  {o: 97.6, h: 100.4, l: 97.6, c: 100},
  {o: 100.2, h: 101, l: 99.6, c: 100.4},
  {o: 95.4, h: 96.2, l: 95.2, c: 96},
];
const priceRange = [94, 102];
const levels = [{price: 96, label: '保護價 96.0', afterBar: 2}];

const chapters = [
  {
    id: 'pp2-structural-stop',
    heading: '進階｜同一停損，為什麼兩口變成一口？',
    paragraphs: [
      '先打開「先做逐步練習」。這組行情沿用前面的合成取整例。每跳 0.2 點，低點外的原始保護參考是 96.13，原始進場參考是 100.1。兩個數值都是研究用參考，本題分別向下、向上取整到 96.0 和 100.2。',
      '反例｜將原始差額 3.97 點直接乘每點 10 元再加來回成本 20 元，得到 59.70 元。120 元能容許兩口，但那是用無法按題目價格格線下達的參考價計算。依題目取整後，一口需 62 元，只容許一口。兩口的估計是 124 元。',
      '第 3 棒另給一口的模擬進場回報，價格為 100.2。即使該棒收 100.4，初始風險也要依進場回報加上事前設定的保護價重算。CME Group 的教學以停損距離與每跳金額推算價格風險。TradingView 的繪圖工具另列風險與槓桿限制。本站把費用及模擬成交分列，練習沒有實際市場或帳戶。',
    ],
    sources: reviews.slice(0, 2),
    chartCase: {
      title: '先算取整，再看成交回報',
      context: '合成商品每跳 0.2 點、每點 10 元。一口來回成本 20 元，整筆預算 120 元。',
      startAt: 1, bars, yDomain: priceRange, levels,
      notes: [
        '第 1 棒低 96.2。本例低點外的原始保護參考另給 96.13，尚未送出委託。',
        '原始進場參考另給 100.1。先依題目將進場向上、保護價向下放到合法格線，再算口數。',
        '模擬進場回報：一口成交 100.2。這個數字由題目另給，圖上的收盤是 100.4。',
        '模擬退出回報已收到。可接著到 R 的教材，用這筆回報重算偏差。',
      ],
    },
    questions: [
      {
        afterBar: 2,
        question: '進場向上取整到 100.2，保護價向下取整到 96.0。含成本後，120 元預算最多幾口？',
        choices: ['一口，每口 62 元','兩口，每口 59.70 元','兩口，每口 62 元'],
        answerIndex: 0,
        explanation: '每口 (100.2 − 96.0) × 10 ＋ 20＝62 元。兩口要 124 元，超過 120 元。',
      },
      {
        afterBar: 3,
        question: '第 3 棒收 100.4，但模擬回報是一口成交 100.2。按回報與保護價重算，每口計畫風險是多少？',
        choices: ['64 元，使用第 3 棒收盤','62 元，使用模擬進場回報','42 元，費用已包含在價格差'],
        answerIndex: 1,
        explanation: '回報進場 100.2 至保護價 96.0 差 4.2 點，乘 10 為 42 元，再加預估成本 20 元共 62 元。',
      },
    ],
  },
  {
    id: 'practice-risk-in-r',
    heading: '進階｜收到退出回報後，R 的分母會變嗎？',
    paragraphs: [
      '這組逐步練習與結構停損教材共用合成行情。前面的 24,000 例仍是原先的預算練習。這裡用第 3 棒另外收到的模擬進場 100.2、保護價 96.0 和每點 10 元。此時一口的初始價格風險是 4.2 點或 42 元，以 20 元為預估來回成本，計畫風險是 62 元。',
      '第 4 棒另外給一口在 95.4 退出，來回費用實際為 20 元。以成交計算的毛損是 48 元，淨損是 68 元，比原計畫多 6 元。反例｜把原始保護價改成 95.4，就會把多損失的 6 元藏進計畫。題目明列回報，不能僅用 K 棒畫面推定成交。',
      'Van Tharp 公開教材以初始風險為 R 的分母。本站這一筆以毛結果除以價格風險，得到 −48 ÷ 42，約 −1.14R。另列淨結果除以含成本原計畫，−68 ÷ 62 約 −1.10 倍。兩個比例要具名，後者是本站在這個例題中的含成本比較口徑。',
    ],
    sources: reviews.slice(2),
    chartCase: {
      title: '保留初始風險，再對帳退出',
      context: '同一組合成例。保護價為 96.0，每點 10 元，來回成本先估 20 元。模擬成交另給。',
      startAt: 3, bars, yDomain: priceRange, levels,
      notes: [
        '這是與結構停損教材共用的第 1 棒。',
        '保護價按題意取整至 96.0。',
        '模擬進場回報：一口成交 100.2。先固定價格與含成本兩種分母。',
        '模擬退出回報：整口成交 95.4，實際來回費用 20 元。先核對毛損與淨損。',
      ],
    },
    questions: [
      {
        afterBar: 3,
        question: '成交回報 100.2、保護價 96.0。現在要保存哪兩種初始基準？',
        choices: ['價格風險 4.2 點與含成本風險 62 元','價格風險 6 點與含成本風險 120 元','只等最後成交才決定分母'],
        answerIndex: 0,
        explanation: '兩價相差 4.2 點。一口換算 42 元，另加來回成本估計 20 元，共 62 元。',
      },
      {
        afterBar: 4,
        question: '退出回報 95.4，實際來回成本仍為 20 元。淨損及原計畫如何記？',
        choices: ['淨損 62 元，因為帳上有 96.0 的保護價','淨損 68 元，保留原計畫 62 元並記 6 元偏差','淨損 48 元，將計畫風險改成 68 元'],
        answerIndex: 1,
        explanation: '毛損 (100.2 − 95.4) × 10＝48，另加成本 20 後，淨損 68 元。原計畫維持 62 元，偏差 6 元。',
      },
    ],
  },
];

for (const chapter of chapters) {
  const file = 'reading/articles/' + chapter.id + '.json';
  const article = read(file);
  article.sections = [...article.sections.filter(section=>section.heading!==chapter.heading), {heading:chapter.heading, paragraphs:chapter.paragraphs}];
  article.chartCase = chapter.chartCase;
  const existing = (article.caseQuiz || []).filter(question=>!chapter.questions.some(item=>item.question===question.question));
  article.caseQuiz = [...chapter.questions, ...existing];
  for (const source of chapter.sources) {
    if (article.sources.some(item=>item.url===source.url)) continue;
    article.sources.push({
      title: source.sourceTitleZh, originalTitle: source.sourceTitle, url: source.url, author: source.authorConfirmed,
      language: '英文', checked: source.checked, access: source.evidence.accessMethod, scope: source.readScope + source.dateNoteZh,
      license: '本站繁中選段摘要及原文連結。',
    });
  }
  article.revision = date;
  write(file,article);
}

const ids = chapters.map(chapter=>chapter.id);
const manifest = read('reading/index.json');
for (const article of manifest.articles.filter(item=>ids.includes(item.id))) {
  article.hasChart = true;
  article.hasCases = true;
}
write('reading/index.json',manifest);

const log = read('reading/content-updates.json');
const entry = {
  id: 'content-batch100-20261213', collected: date, updated: date, timezone: 'Asia/Taipei',
  description: '結構停損與 R 教材共用逐步模擬回放，依取整及回報核對一口風險。',
  articles: [], referencedArticles: ids, sources: reviews.map(source=>source.url),
  notes: ['新增三份英文原始教材的選段摘要，採否範圍見 docs/content-batch100.md。'],
};
log.batches = [entry,...log.batches.filter(item=>item.id!==entry.id)];
write('reading/content-updates.json',log);
