require('./build-content-batch107.cjs');

const fs = require('node:fs');
const path = require('node:path');
const reviews = require('./zh-core-source-reviews-81.json');
const dist = path.join(__dirname, '../dist');
const read = file => JSON.parse(fs.readFileSync(path.join(dist, file), 'utf8'));
const write = (file, value) => fs.writeFileSync(path.join(dist, file), JSON.stringify(value, null, 2) + '\n');
const date = '2026-12-14';
const sourceTw = {
  title:'臺灣期貨交易所｜盤中逐筆撮合與當盤有效委託',
  url:'https://www.taifex.com.tw/cht/4/oamPrinciple',
  author:'臺灣期貨交易所', language:'繁體中文', published:'', checked:date,
  scope:'核對逐筆撮合段落的價格、時間順位，以及減量與改價的差異。未核對頁面首次發布日。',
  access:'官方公開說明', license:'本站摘要及原文連結。',
};
const shared = '本站另設合成情境。買進限價 101 已生效，同價依進入時間排序。起初前方 4 口、自己 3 口、後方 5 口，共 12 口。接著別人的掛單撤掉 2 口，然後有主動賣單在 101 成交 4 口。期間無其他掛單變動、隱藏量或跨市場成交。';
const paths = '甲的撤單在前方。前方剩 2 口，4 口成交依序分給前方 2 口、自己 2 口；自己還掛 1 口。乙的撤單在後方，前方仍有 4 口，成交全分給前方；自己仍掛 3 口。兩案可見總掛量都由 12 降至 10，再降至 6。';
const lessons = [
  {
    id:'brooks-order-intent', heading:'進階｜碰到限價後，只成交一部分怎麼記？',
    paragraphs:[shared,paths,'如果只拿到按價掛量與市場逐筆，當時個別委託欄應標「成交尚未核實」。即使模擬器在甲推算成交 2 口，實際帳務仍以該委託編號的回報核對成交量與未成交量。甲在收到回報時可更新為「累計成交 2 口、剩餘 1 口」；市場成交 4 口另保留。'],
    quiz:{
      question:'甲收到這張 3 口委託的首筆 2 口成交回報，且未取消。帳本要怎麼更新？',
      choices:['市場成交 4 口，自己也成交 4 口','已成交 2 口，剩餘 1 口','價格到了 101，已成交 3 口'],
      answerIndex:1,explanation:'這張委託的回報只成交 2 口，所以 3 − 2＝1 口仍掛著。市場成交量 4 口要留在市場欄。',
    }, sourceReviews:[reviews[0],reviews[2]],
  },
  {
    id:'flow-depth', heading:'進階｜同樣少了 2 口，能看出撤單排在哪裡嗎？',
    paragraphs:[shared,paths,'兩案在按價彙總欄完全相同。缺少可辨認的逐單前後順序時，撤的位置仍未知，不能只從總量推算個別成交。Sierra Chart 歷史支援帖把 EP 稱為位置估計。讀平台欄位時，另外確認它使用的資料及適用版本。'],
    quiz:{
      question:'若你只有掛量 12 → 10 → 6、已知撤單 2 口與成交 4 口，可以分出甲、乙嗎？',
      choices:['可以，掛量少 2 口必定是自己前方','可以，已成交 4 口一定有輪到自己的 3 口','不行，按價彙總沒有標明是哪張委託撤掉'],
      answerIndex:2,explanation:'甲、乙最後的掛量都是 6 口，市場成交都為 4 口。兩案的自己成交分別是 2 口、0 口；需另查逐單順位或個別委託回報才能確認。',
    }, sourceReviews:[reviews[0],reviews[1]],
  },
];
for (const lesson of lessons) {
  const file = 'reading/articles/' + lesson.id + '.json';
  const article = read(file);
  article.sections = [...article.sections.filter(section => section.heading !== lesson.heading), {
    heading:lesson.heading, paragraphs:lesson.paragraphs,
  }];
  article.caseQuiz = [...(article.caseQuiz || []).filter(item => item.question !== lesson.quiz.question), lesson.quiz];
  const additions = [sourceTw, ...lesson.sourceReviews.map(review => ({
    title:review.sourceTitleZh, originalTitle:review.sourceTitle, url:review.url, author:review.authorConfirmed,
    language:'英文', published:review.published, checked:review.checked, access:review.evidence.accessMethod,
    scope:review.readScope + review.dateNoteZh, license:'本站繁中選段摘要及原文連結。',
  }))];
  for (const source of additions) if (!article.sources.some(item => item.url === source.url)) article.sources.push(source);
  article.revision = date;
  write(file, article);
}

const figureArticle = 'flow-depth';
const figure = {
  id:'queue-cancel-order-priority', article:figureArticle,
  src:'images/study/queue-cancel-order-priority.png', mobileSrc:'images/study/queue-cancel-order-priority.png',
  width:720, height:760, mobileWidth:720, mobileHeight:760, synthetic:true,
  title:'撤單在前或在後，成交分配會改變',
  alt:'兩案起初前方 4 口、自己 3 口、後方 5 口，都先撤 2 口，再在 101 成交 4 口。撤前方時自己成交 2 口、剩 1 口；撤後方時自己成交 0 口、剩 3 口；總掛量皆剩 6 口。',
  caption:'本站合成圖。色塊按同價口數及先後順序排列，圖表之外仍要核對個別成交回報。',
  afterSection:read('reading/articles/' + figureArticle + '.json').sections.length - 1,
};
const images = read('reading/figures.json');
images.checked = date;
images.figures = [...images.figures.filter(item => item.id !== figure.id), figure];
write('reading/figures.json', images);
fs.writeFileSync(path.join(dist,'reading/figures.js'), '/* Original teaching-image metadata. No market data. */\nglobalThis.AtlasFigureData=' + JSON.stringify(images) + ';\n');
const manifest = read('reading/index.json');
const ids = lessons.map(lesson => lesson.id);
for (const article of manifest.articles.filter(item => ids.includes(item.id))) {
  article.hasCases = true;
  article.figureCount = images.figures.filter(item => item.article === article.id).length;
}
write('reading/index.json', manifest);

const log = read('reading/content-updates.json');
const entry = {
  id:'content-batch108-20261214', collected:date, updated:date, timezone:'Asia/Taipei',
  description:'依撤單位置比較相同掛量與成交資料下的限價委託部分成交。',
  articles:[], referencedArticles:ids, sources:[sourceTw.url,...reviews.map(review => review.url)],
  notes:['新增三張英文說明選讀及一張原創整理圖。採用與略過見 docs/content-batch108.md。'],
};
log.batches = [entry, ...log.batches.filter(item => item.id !== entry.id)];
write('reading/content-updates.json', log);
