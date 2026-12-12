require('./build-content-batch86.cjs');

const fs = require('node:fs');
const path = require('node:path');
const [failedReport, insideReport, targetReport, forum] = require('./zh-core-source-reviews-60.json');
const date = '2026-12-13';
const dist = path.join(__dirname, '../dist');
const read = file => JSON.parse(fs.readFileSync(path.join(dist, file), 'utf8'));
const write = (file, value) => fs.writeFileSync(path.join(dist, file), JSON.stringify(value, null, 2) + '\n');

function saveLesson(article, section, quiz, reviews, additionalCourseRef) {
  article.sections = [...article.sections.filter(item => item.heading !== section.heading), section];
  article.caseQuiz = [...(article.caseQuiz || []).filter(item => item.question !== quiz.question), quiz];
  for (const review of reviews) {
    if (article.sources.some(item => item.url === review.url)) continue;
    article.sources.push({
      title: review.sourceTitleZh, originalTitle: review.sourceTitle, author: review.authorConfirmed,
      url: review.url, language: '英文', published: review.published, checked: review.checked,
      access: review.evidence.accessMethod, scope: review.readScope, license: '指定段落繁中摘要，附英文原文。',
    });
  }
  if (additionalCourseRef && !article.courseRefs.some(ref => ref.unit === additionalCourseRef.unit)) {
    article.courseRefs.push(additionalCourseRef);
  }
  article.revision = date;
  write('reading/articles/' + article.id + '.json', article);
}

const failed = read('reading/articles/bp2-failed-breakout.json');
saveLesson(failed, {
  heading: '進階｜收回之後，何時改記為重新站回外側？',
  paragraphs: [
    '沿用正文事前區間 25,000–25,100。B1 收 25,120，B2 高 25,132、收 25,095，此時先記「上破後收回」。停在 B2 時，後續是否向下延續仍未知。這一筆收線紀錄應保留。',
    '原路徑 B3 收 25,070，B4 最高 25,098、收 25,082，反彈仍在上緣之下。另設互斥分支：B3 最高 25,122、收 25,116。只在這條分支的 B3 收線後追加「重新收在外側」，並撤銷仍有效的向下延續候選。B2 的收回確實發生，無須隨後改寫成一直在線外。',
    'Brad Wolff 在 2023-04-19 的 E-mini 日報把同一段日線留成兩種解讀：空方看突破失敗，多方看回檔。窄幅上升通道削弱偏空讀法，後續連出強空棒才會增加支持。盤中更新是另一個時點和週期的紀錄。本文的 25,100 分支是本站練習，與該報告的真實價位分開。',
  ],
}, {
  question: '事前上緣 25,100，B2 收 25,095。另一條路徑的 B3 重新收在外側 25,116。要怎麼保留兩筆判讀？',
  choices: ['改寫 B2 為未收回，整段突破從未被削弱', '保留 B2 收回，B3 收線後新增重新站上，撤銷尚有效的向下候選', 'B2 一收回即已確認空單成交'],
  answerIndex: 1,
  explanation: '25,095 低於 25,100，25,116 高於 25,100。兩個判讀在不同棒收線後才成立。這兩次收盤記錄都保留，帳戶成交仍需另查。',
}, [failedReport]);

const follow = read('reading/articles/bp2-breakout-followthrough.json');
follow.sections[1].paragraphs[0] = follow.sections[1].paragraphs[0]
  .replace('『外側仍有人承接』', '『B2 的高低價皆在線外』');
saveLesson(follow, {
  heading: '進階｜下一根是內包棒，突破還站得住嗎？',
  paragraphs: [
    '沿用事前上緣 25,000 與共同的突破棒 B1。B1 最高 25,042、最低 24,988、收 25,036。本站另給兩個互斥的 B2。兩個版本的最高都是 25,040，低點也都高於 B1 的低點，因此高低價範圍都包在 B1 內。沒有給開盤價，不判定實體顏色。',
    '甲低 25,010、收 25,028，整棒仍在線外，但收盤未超過 B1 的 25,036。乙低 24,995、收 24,998，已收回到線內。若研究要求突破後維持外側收盤，甲仍可留待追蹤；乙在收線後取消候選。兩者都沒有收盤續創高，不能只看內包形狀就給同一個結論。',
    'Brad Wolff 的 2024-02-06 歷史報告把 E-mini 日線的內包形態與原有小回檔多頭背景分開。2023-03-22 的報告則把約 4,150 的等幅推估和當時仍需跟進的觀察分開。論壇會員也提到背景改變時，小內包棒仍可容許延續，這是個人的回覆。本文兩條分支是自編，不是三則來源裡的行情或取樣結果。',
  ],
}, {
  question: '以 25,000 為上緣，B1 高 25,042、低 24,988、收 25,036。兩根假設的 B2 都是內包棒，甲收 25,028、乙收 24,998。依「繼續收在外側」的條件怎麼記？',
  choices: ['兩者都是內包棒，因此都維持外側', '只有乙留待觀察，因為它更接近突破線', '甲留待觀察、乙取消外側候選；兩者都沒有收盤續創高'],
  answerIndex: 2,
  explanation: '甲收 25,028 高於 25,000，仍在線外；乙收 24,998 已跌回線內。兩個收盤都低於 B1 的 25,036。內包描述本棒和 B1 的高低相對位置，外側收盤則使用區間上緣。',
}, [insideReport, targetReport, forum], insideReport.courseRefs[0]);

const figures = read('reading/figures.json');
const figure = {
  id: 'followthrough-inside-bar-branches',
  article: follow.id,
  title: '兩根都是內包棒，收盤在上緣哪側？',
  src: 'images/study/followthrough-inside-bar-branches.svg',
  mobileSrc: 'images/study/followthrough-inside-bar-branches.svg',
  width: 360, height: 333, mobileWidth: 360, mobileHeight: 333,
  afterSection: follow.sections.length - 1, synthetic: true,
  caption: '本站另設的 B2 甲、乙均在 B1 高低範圍內。僅給高低收，不畫未提供的開盤或棒內路徑。',
  alt: '上緣為 25,000。B1 高 25,042、低 24,988、收 25,036。B2 甲、乙皆高 25,040；甲低 25,010，收 25,028，乙低 24,995，收 24,998。',
};
figures.checked = date;
figures.figures = [...figures.figures.filter(item => item.id !== figure.id), figure];
write('reading/figures.json', figures);
fs.writeFileSync(path.join(dist, 'reading/figures.js'),
  '/* Original teaching-image metadata. No market data. */\nglobalThis.AtlasFigureData=' + JSON.stringify(figures) + ';\n');

const manifest = read('reading/index.json');
for (const entry of manifest.articles) {
  if ([follow.id, failed.id].includes(entry.id)) {
    entry.hasCases = true;
    entry.figureCount = figures.figures.filter(item => item.article === entry.id).length;
  }
}
write('reading/index.json', manifest);

const updates = read('reading/content-updates.json');
const entry = {
  id: 'content-batch87-20261213', collected: date, updated: date, timezone: 'Asia/Taipei',
  description: '續讀三篇 E-mini 歷史日報，補突破收回後兩種分支與內包棒圖解。',
  articles: [], referencedArticles: [failed.id, follow.id],
  sources: [failedReport, insideReport, targetReport, forum].map(review => review.url),
  notes: ['三筆既有英文待讀改為選段摘要，另新增一則公開會員討論。對照範圍與取得未果另見 docs/content-batch87.md。'],
};
updates.batches = [entry, ...updates.batches.filter(item => item.id !== entry.id)];
write('reading/content-updates.json', updates);
