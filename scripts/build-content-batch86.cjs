require('./build-content-batch85.cjs');

const fs = require('node:fs');
const path = require('node:path');
const [cme, sierra] = require('./zh-core-source-reviews-59.json');
const date = '2026-12-13';
const dist = path.join(__dirname, '../dist');
const read = file => JSON.parse(fs.readFileSync(path.join(dist, file), 'utf8'));
const write = (file, value) => fs.writeFileSync(path.join(dist, file), JSON.stringify(value, null, 2) + '\n');
const taifex = {
  title: '期交所｜期貨商提供的停損功能',
  author: '臺灣期貨交易所', language: '繁體中文',
  url: 'https://www.taifex.com.tw/cht/9/tradersQATrading', checked: date,
  access: '公開問答',
  scope: '複讀「期交所為何無停損委託？」一問。未核實個別期貨商功能及此問發布、修訂日期。',
  license: '繁中摘要與原文連結。',
};
function saveLesson(id, section, quiz, sources, figure) {
  const article = read('reading/articles/' + id + '.json');
  article.sections = [...article.sections.filter(item => item.heading !== section.heading), section];
  article.caseQuiz = [...(article.caseQuiz || []).filter(item => item.question !== quiz.question), quiz];
  for (const source of sources) {
    if (article.sources.some(item => item.url === source.url)) continue;
    article.sources.push(source.author ? source : {
      title: source.sourceTitleZh, originalTitle: source.sourceTitle, author: source.authorConfirmed,
      url: source.url, language: '英文', published: source.published, checked: source.checked,
      access: source.evidence.accessMethod, scope: source.readScope, license: '指定段落繁中摘要，附英文原文。',
    });
  }
  article.revision = date;
  write('reading/articles/' + id + '.json', article);
  return {
    ...figure, article: id, afterSection: article.sections.length - 1, synthetic: true,
    mobileSrc: figure.src, mobileWidth: figure.width, mobileHeight: figure.height,
  };
}

const flow = saveLesson('flow-depth', {
  heading: '進階｜成交後又多出 20，怎麼查是補量還是新掛單？',
  paragraphs: [
    '沿用前面的起始可見賣量 100、最後 40，另給定一段完整的本站合成事件：先成交 20，掛量降至 80；此後顯示量增加 20，掛量回到 100；再成交 60，掛量降至 40。兩條解釋在價格彙總資料上的路徑相同，且本題都確認共成交 80。此處所有數量都是教學單位。',
    '情境甲給定這 20 是交易所代管的冰山單（native iceberg）補量。假設被成交的是原先顯示 20 的委託，更新仍使用原匿名識別碼 R17。情境乙給定這 20 是後來新增、識別碼為 R24 的委託。R24 與前一筆的關係未知，也可能來自同一個外部策略。',
    'CME 的逐單資料（Market by Order，MBO）問答說明，原生冰山的顯示量更新時保留原 OrderID；外部系統管理的冰山，重新送出的顯示量在交易所是新單。若只有加總量與成交，先記「成交後可見量回升」。即使有相符的匿名識別碼，也不能從畫面直接量出未顯示的餘量、確認交易者身分或推定下一棒方向。',
  ],
}, {
  question: '在同一價位，可見量依序為 100、80、100、40，已確認兩筆成交 20、60。若只有價位彙總量，能判定第二次出現的 20 是哪種委託嗎？',
  choices: ['可確認原生冰山補量，且未顯示餘量為 20', '能確認掛量回升 20、合計成交 80；補量來源仍未知', '能確認有兩個不同的交易者'],
  answerIndex: 1,
  explanation: '100 − 20 ＋ 20 − 60＝40，合計成交 80。原單補量與另一筆新單都符合彙總紀錄，R17 和 R24 的差異只在另給的逐單情境中可見。兩種識別碼也無法直接確認身分。',
}, [cme], {
  id: 'flow-depth-replenishment', title: '同樣增加 20，逐單識別碼可能不同',
  src: 'images/study/flow-depth-replenishment.svg', width: 360, height: 393,
  caption: '本站合成資料。在同一價格呈現 100、80、100、40 兩條完全相同的可見量路徑，逐單資訊另列。',
  alt: '起始掛量 100，成交 20 後為 80，增加 20 後回到 100，再成交 60 剩 40。兩筆共成交 80。甲給定 R17 原單補量，乙由 R24 新單加入。',
});

const ict = saveLesson('ict-liquidity', {
  heading: '進階｜穿過前高又收回，能標成停損被掃嗎？',
  paragraphs: [
    '另給一組與時間換算圖分開的合成行情。前高已固定在 100，事件棒開 100、最高 102、最低 98、收 99。同一交易場所的逐筆分類另顯示，在 101 有 80 單位歸為主動買入。先分開記下價格曾越過前高、收盤回到其下，以及 101 的已分類成交量。',
    '來源可能是追價買單、空方停損買回，或兩者混合。若資料只給主動方向、成交價格和數量，「來自停損的量」仍填未知。本題可用同一批紀錄測試「穿過 100 後收回」是否容易重現；若要驗證有幾筆停損觸發，則須另有能對應到觸發及送單的資料。',
    '期交所公開問答把停損功能列為期貨商可提供的服務。Sierra Chart 支援串中，客服於 2025-09-24 回覆當時沒有原生研究工具能辨識提問所指的隱藏量與停損驅動活動。這是當時的平台答覆。即使其他工具顯示「掃單」標籤，仍要先核對它顯示的是原始欄位、事件推定，還是事後標記。',
  ],
}, {
  question: '前高 100，本棒最高 102、收 99，且在 101 分類出主動買量 80。這時「被觸發的停損量」該怎麼記？',
  choices: ['80，因為主動買入就是空方停損', '0，因為收盤回到 100 下方', '未知；保留穿越與收回，另記 101 的主動買量 80'],
  answerIndex: 2,
  explanation: '102 高於 100、99 低於 100，穿越與收回都能核對。主動買量 80 只能證明本題資料把該量歸為買方主動，這些成交的委託來源仍未知。',
}, [sierra, taifex], {
  id: 'ict-prior-high-evidence', title: '前高穿越可確認，停損來源待查',
  src: 'images/study/ict-prior-high-evidence.svg', width: 360, height: 360,
  caption: '本站合成單棒與額外成交分類，無真實交易紀錄。101 的 80 單位無委託來源標記。',
  alt: '前高 100。事件棒開 100、最高 102、最低 98、收盤 99。在 101 的主動買量為 80，停損來源未知。',
});

const addedFigures = [flow, ict];
const figures = read('reading/figures.json');
figures.checked = date;
figures.figures = [...figures.figures.filter(item => !addedFigures.some(next => next.id === item.id)), ...addedFigures];
write('reading/figures.json', figures);
fs.writeFileSync(path.join(dist, 'reading/figures.js'),
  '/* Original teaching-image metadata. No market data. */\nglobalThis.AtlasFigureData=' + JSON.stringify(figures) + ';\n');

const manifest = read('reading/index.json');
for (const entry of manifest.articles) {
  if (addedFigures.some(figure => figure.article === entry.id)) {
    entry.hasCases = true;
    entry.figureCount = figures.figures.filter(figure => figure.article === entry.id).length;
  }
}
write('reading/index.json', manifest);

const updates = read('reading/content-updates.json');
const entry = {
  id: 'content-batch86-20261213', collected: date, updated: date, timezone: 'Asia/Taipei',
  description: '補掛量回升與前高穿越兩篇圖解，分清逐單證據和停損推論。',
  articles: [], referencedArticles: ['flow-depth', 'ict-liquidity'],
  sources: [cme.url, sierra.url, taifex.url],
  notes: ['新增兩幅本站合成圖及兩筆英文指定段落摘要，複讀 CME 逐單與期交所問答。詳見 docs/content-batch86.md。'],
};
updates.batches = [entry, ...updates.batches.filter(item => item.id !== entry.id)];
write('reading/content-updates.json', updates);
