require('./build-content-batch121.cjs');

const fs = require('node:fs');
const path = require('node:path');
const reviews = require('./zh-core-source-reviews-95.json');
const renderCommunity = require('./render-community.cjs');
const dist = path.join(__dirname, '../dist');
const read = file => JSON.parse(fs.readFileSync(path.join(dist, file), 'utf8'));
const write = (file, value) => fs.writeFileSync(path.join(dist, file), JSON.stringify(value, null, 2) + '\n');
// Sources were read and the edits made on 2026-12-17 (Asia/Taipei).
const date = '2026-12-17';
const checked = '2026-12-17';
const [signalBars, weakSignal] = reviews;

const asSource = review => ({
  title:review.sourceTitleZh, originalTitle:review.sourceTitle, url:review.url, author:review.authorConfirmed,
  language:'英文', published:review.published || '', checked:review.checked, access:review.evidence.accessMethod,
  scope:review.readScope + ' ' + review.dateNoteZh, license:'本站繁中摘要、短句對照及原文連結。',
});

// Chinese layer: identifiers with underscores stay whole (PA_BREAKOUT_V1, user names such as
// Mayfair_Ventures); Volume Profile stays a product label; "CME 交易所" does not repeat 交易所.
const chinesePath = path.join(dist, 'chinese.js');
let chinese = fs.readFileSync(chinesePath, 'utf8');
chinese = chinese
  .replace("'(^|[^A-Za-z0-9])('+keys.map(rx).join('|')+')(?=$|[^A-Za-z0-9])'", "'(^|[^A-Za-z0-9_])('+keys.map(rx).join('|')+')(?=$|[^A-Za-z0-9_])'")
  .replace("'Paper Trading','CME Group'", "'Paper Trading','Volume Profile','CME Group'");
const cmeFix = ".replace(/芝加哥商業交易所\\s*交易所/g,'芝加哥商業交易所')";
if (!chinese.includes(cmeFix)) chinese = chinese.replace(".replace(/主課程版（主課程）/g,'主課程版')", ".replace(/主課程版（主課程）/g,'主課程版')" + cmeFix);
for (const required of ["[^A-Za-z0-9_])('+keys", "'Volume Profile','CME Group'", cmeFix]) {
  if (!chinese.includes(required)) throw new Error('Chinese layer patch missing: ' + required);
}
fs.writeFileSync(chinesePath, chinese);

// Two source texts the layer turned into awkward Chinese: "CME 交易所" became
// "芝加哥商業交易所 交易所", and "版本 ID" became "版本 識別碼".
const textFixes = [
  ['pa3-stop-execution', article => {
    article.sourceSummary = article.sourceSummary
      .replace('CME 區分限價與觸發委託', 'CME Group 區分限價與觸發委託')
      .replace('不把 CME 交易所細則移植', '不把 CME Group 的交易所細則移植');
    return article.sourceSummary.includes('不把 CME Group 的交易所細則移植');
  }],
  ['pa3-research-register', article => {
    const paragraphs = article.sections[2].paragraphs;
    paragraphs[0] = paragraphs[0].replace('本站建議每次記錄：版本 ID、', '本站建議每次記錄：版本編號、');
    return paragraphs[0].startsWith('本站建議每次記錄：版本編號、');
  }],
];
for (const [fixId, fix] of textFixes) {
  const target = read('reading/articles/' + fixId + '.json');
  if (!fix(target)) throw new Error('Text fix not applied: ' + fixId);
  write('reading/articles/' + fixId + '.json', target);
}

const id = 'brooks-candle-evidence';
const article = read('reading/articles/' + id + '.json');
const twoIds = article.sections.find(section => section.heading === '二、同一根棒要有兩張身分證');
const tracking = article.sections.find(section => section.heading === '五、把單棒解讀變成可追蹤問題');
if (!twoIds || !tracking) throw new Error('Missing candle-evidence basic sections');
// Same bar as the guide table and figure: open 100, high 110, low 98, close 108.
const exampleTwo = '用導讀的同一根棒舉例：開 100、高 110、低 98、收 108，兩案的單棒欄完全相同。甲的前 20 根在 96 到 112 之間來回重疊，這根棒停在區間上半部，離上緣 112 只差 2 點；乙的前 20 根在 90 到 100 之間來回，這根棒從上緣 100 出發、收在 108，剛離開區間。差異只在背景欄，所以兩案的假說要分開寫；第五節再把它們寫成收盤能核對的條件。';
twoIds.paragraphs = [...twoIds.paragraphs.filter(text => text !== exampleTwo), exampleTwo];
const exampleFive = '以第二節的兩案為例。乙的延續版本寫「下一根收在 108 以上」，失敗版本寫「下一根收回 100 以下」；甲的延續版本寫「下一根收破上緣 112」，失敗版本寫「收回區間中點 104 以下」。之後揭露乙的下一根：開 108、高 109、低 101、收 102。它是陰線，但仍收在 100 之上，兩個版本都沒有成立；紀錄寫「後續不足，再看下一根」，不要因為是陰線就改寫成失敗，也不要因為還在 100 之上就寫成延續。';
tracking.paragraphs = [tracking.paragraphs[0], exampleFive, ...tracking.paragraphs.slice(1).filter(text => text !== exampleFive)];

const batch74Heading = '進階｜本棒收高與較前一棒上漲，各用一個比較基準';
const batch98Heading = '進階｜畫面都寫 110，真的一樣高嗎？';
const advancedHeading = '進階｜論壇裡的爭論：好買點不一定是好訊號棒';
const advanced = {
  heading:advancedHeading,
  paragraphs:[
    'Brooks Trading Course 公開支援論壇的 K 棒與訊號棒分區，2026-09-03 有一串〈Signal Bars〉，共 8 則。發問者問：一根實體不小、收在高點附近的第二根陽線，為什麼沒有被標成訊號棒，旁邊另一根卻標了「買進訊號棒」？會員 TraderG 回覆，那根陽線位在一段下跌後的窄幅區間高處，背景不好；被標出的那根在區間較低處，是較好的買點。',
    '另一位會員 Zunquan 換了角度：訊號棒與背景是兩件事，比較好的買點不一定是比較好的訊號棒，強或弱的訊號棒都可能出現在好或壞的背景裡。他引述課程 08D 單元，說交易設定由訊號棒與背景兩部分組成；官方 08D 頁面只公開標題，內容需登入，本站未能核對這句話。TraderG 之後補充，那根陽線其實是突破棒，需要後續確認，下一根若是陰線，它就成了弱的訊號棒；會員 Aswini Pradhan 則指出，被標出的那根之後出現空方反轉棒，成了區間上方的突破失敗。',
    '2026-07-21 另一串標題寫著 08A 的討論方向相反：發問者覺得一根上影線很長、只收在中點之上的棒，看起來只是區間裡的普通棒，為什麼算訊號棒。會員 Julian 認為背景是楔形底，交易想法來自背景；會員 Sol 卻把同一段讀成交易區間，同樣說背景優先。兩位對棒形的描述相近，分歧在背景要怎麼標。',
    '對照本篇的兩張身分證：單棒欄寫實體、影線與收盤位置，背景欄寫位置與前面的走勢，「好不好買」是兩欄合起來的判斷。論壇上的分歧多半出在背景欄，這也是第二節要求把差異指到某一項背景的原因。乙例的下一根收 102，正是 TraderG 說的「突破棒需要後續」：後續不足時，紀錄停在「兩條都未成立」。',
    '限制｜兩串都是會員之間的討論，頁面沒有 Al Brooks、版主或課程團隊的回覆，也沒有標示已解決。原帖圖片本站沒有轉載，無法核對價格；課程 08A、08D 的官方頁面只公開標題，本站未觀看課程內容。這些討論只用來對照記錄方式，不當作訊號棒定義的出處。',
  ],
};
const basic = article.sections.filter(section => !section.heading.startsWith('進階｜'));
const batch74 = article.sections.find(section => section.heading === batch74Heading);
const batch98 = article.sections.find(section => section.heading === batch98Heading);
if (basic.length !== 5 || !batch74 || !batch98) throw new Error('Unexpected candle-evidence sections');
const otherAdvanced = article.sections.filter(section => section.heading.startsWith('進階｜') && ![batch74Heading, batch98Heading, advancedHeading].includes(section.heading));
article.sections = [...basic, batch74, batch98, ...otherAdvanced, advanced];

const leadQuizzes = [
  {
    question:'這根棒開 100、高 110、低 98、收 108。只看這四個數字，能確定它先碰 110 還是先碰 98 嗎？',
    choices:['能，陽線一定先碰低點', '不能，兩種先後都會得到同樣的四個數字', '能，看上下影線哪邊長就知道'],
    answerIndex:1,
    explanation:'100→110→98→108 與 100→98→110→108 都會留下開 100、高 110、低 98、收 108。要知道先後，需要更細的資料，或事先規定保守的處理方式。',
  },
  {
    question:'同一根棒出現在乙（前 20 根在 90–100 來回，這根從上緣 100 拉到 108）。失敗版本寫哪一個，隔天最容易核對？',
    choices:['下一根收回 100 以下', '感覺買方變弱了', '之後這筆虧損，就算失敗'],
    answerIndex:0,
    explanation:'這個條件只用收盤和事先畫好的上緣 100，看圖就能判斷有沒有發生。「感覺」無法核對；用損益反推，會把交易結果和棒的解讀混在一起。',
  },
  {
    question:'乙的下一根開 108、高 109、低 101、收 102。延續（收在 108 以上）與失敗（收回 100 以下），哪一個成立？',
    choices:['延續成立，因為仍在 100 之上', '失敗成立，因為是陰線', '兩者都未成立；記下這根，再看下一根'],
    answerIndex:2,
    explanation:'收 102 沒有到 108，也沒有回到 100 以下，兩個事先寫好的條件都沒有發生。陰線不等於失敗，還在 100 之上也不等於延續。',
  },
];
const trailingQuizzes = [
  {
    question:'Brooks 公開論壇有會員寫：「比較好的買點，不一定是比較好的訊號棒。」照本篇的兩張身分證，這句話在說什麼？',
    choices:['棒形與所在背景要分開評，好買點可能來自背景', '背景不重要，只看棒形', '只要是陽線，就是好的訊號棒'],
    answerIndex:0,
    explanation:'單棒欄記棒形，背景欄記位置與前面的走勢。區間低處的普通棒可能是較好的買點，區間高處的漂亮陽線反而可能不是。這是會員討論，不是課程定義的出處。',
  },
];
const newQuestions = [...leadQuizzes, ...trailingQuizzes].map(quiz => quiz.question);
const kept = (article.caseQuiz || []).filter(quiz => !newQuestions.includes(quiz.question));
if (kept.length !== 2) throw new Error('Expected the two existing candle-evidence quizzes to remain, got ' + kept.length);
article.caseQuiz = [...leadQuizzes, ...kept, ...trailingQuizzes];

const lessonSources = reviews.map(asSource);
article.sources = [...article.sources.filter(item => !lessonSources.some(source => source.url === item.url)), ...lessonSources];
const ref08a = {
  version:'Main／Forex 共用', unit:'08A', topic:'K 棒、交易設定與訊號棒',
  url:'https://www.brookstradingcourse.com/price-action-fundamentals/video-08a-candles-setups-signal-bars/',
  relation:'相關主題補讀。論壇討論串標題標示 08A；官方頁面只公開標題，限主課程與外匯課程會員觀看，本站未觀看內容。',
};
article.courseRefs = [...(article.courseRefs || []).filter(ref => ref.unit !== ref08a.unit), ref08a];
article.provenance = '根據官方公開英文文章提供有限主題摘要；正文為本專案的觀察與資料素養練習，未搬用課程圖像或付費內容。另引 Brooks 公開支援論壇兩串會員討論，只用來對照記錄方式；頁面沒有 Al Brooks 或課程團隊回覆，不當作定義出處。兩種背景的合成例與測驗由本站自編。';
const note = '第二節補上同一根棒（開 100、高 110、低 98、收 108）放在兩種背景的合成例與新圖，第五節寫出兩案的延續與失敗條件，並揭露乙的下一根收 102、兩條都未成立；新增論壇訊號棒爭論的進階一節，自測由 2 題增為 6 題。';
article.contentRevisions = [...(article.contentRevisions || []).filter(item => item.id !== 'content-batch122'), {id:'content-batch122', date, note}];
article.revision = date;
write('reading/articles/' + id + '.json', article);

const figures = read('reading/figures.json');
figures.checked = date;
const indexOf = heading => article.sections.findIndex(section => section.heading === heading);
const figureId = 'candle-two-backgrounds';
const src = 'images/study/' + figureId + '.svg';
fs.copyFileSync(path.join(__dirname, figureId + '.svg'), path.join(dist, src));
const twoFigure = {
  id:figureId, article:id, title:'同一根棒，放在兩種背景', src, width:640, height:900,
  mobileSrc:src, mobileWidth:640, mobileHeight:900,
  afterSection:indexOf('二、同一根棒要有兩張身分證'),
  alt:'本站合成資料：兩案的棒都是開 100、高 110、低 98、收 108。甲在 96–112 區間上半部，延續是收破 112、失敗是收回 104 以下；乙剛離開 90–100 區間，延續是收在 108 以上、失敗是收回 100 以下。乙的下一根收 102，兩條都未成立。',
  caption:'本站合成資料，與導讀表共用開 100、高 110、低 98、收 108；前面的棒只畫 6 根示意，不是 Brooks 課程圖或交易訊號。',
  synthetic:true,
};
figures.figures = [...figures.figures.filter(item => item.id !== figureId), twoFigure];
const rawHigh = figures.figures.find(item => item.id === 'candle-equal-display-raw-high');
rawHigh.afterSection = indexOf(batch98Heading);
if (twoFigure.afterSection < 0 || rawHigh.afterSection < 0) throw new Error('Missing candle-evidence figure sections');
write('reading/figures.json', figures);
fs.writeFileSync(path.join(dist, 'reading/figures.js'), '/* Original teaching-image metadata. No market data. */\nglobalThis.AtlasFigureData=' + JSON.stringify(figures) + ';\n');
const manifest = read('reading/index.json');
for (const item of manifest.articles.filter(entry => entry.id === id)) {
  item.figureCount = figures.figures.filter(figure => figure.article === item.id).length;
  item.hasCases = true;
}
write('reading/index.json', manifest);

const community = read('reading/community.json');
const cards = [
  {
    id:'brooks-forum-signal-bar-vs-better-buy', platform:'Brooks Trading Course 公開支援論壇', kind:'community', language:'en',
    author:signalBars.authorConfirmed, title:'好買點不一定是好訊號棒：會員怎麼分開棒形與背景',
    originalTitle:signalBars.sourceTitle, url:signalBars.url, published:signalBars.published,
    dateNote:signalBars.dateNoteZh,
    summary:'發問者問一根收在高點附近的陽線為什麼不算訊號棒。會員回覆：它在下跌後的窄幅區間高處，背景不好；被標出的那根在區間較低處，是較好的買點。另一位會員說訊號棒與背景是兩件事，好買點不一定是好訊號棒；也有人補充，突破棒需要後續確認。',
    quote:{en:signalBars.shortExcerpt.en, zh:signalBars.shortExcerpt.zh, context:'會員 Zunquan 於 05/09/2026 的回覆。'},
    access:'實讀全部 8 則公開貼文；附圖未取得數值，課程 08D 的引述未能核對。',
    translation:'繁中摘要與一則短句對照；不翻譯整串討論。',
    review:{
      basis:'公開論壇可逐則核對；回覆者都是會員，頁面沒有 Al Brooks 或課程團隊的回覆。',
      learning:'搭配 K 棒證據一篇的兩張身分證：先分開寫單棒欄與背景欄，再說明「好買點」是兩欄合起來的判斷。',
      limits:'會員意見，不是課程定義；討論沒有標示已解決，原帖圖片的價格無法核對。',
      engagement:'按讚數不當作評分或獲利證據。',
    },
    figure:{src:'images/study/candle-two-backgrounds.svg', alt:'站內合成練習：同一根開 100、高 110、低 98、收 108 的棒，放在區間上半部與剛離開區間兩種背景。', caption:'數字為站內合成練習，不是論壇原帖的圖。'},
    related:[id, 'brooks-context-first'], tags:['Brooks', '訊號棒', '背景', '後續確認'],
    batch:122, collected:checked, checked, status:signalBars.status,
  },
];
const cardIds = cards.map(card => card.id);
community.items = [...cards, ...community.items.filter(item => !cardIds.includes(item.id))];
community.batches = [{batch:122, title:'第一百二十二批｜2026-12-17 訊號棒與背景'}, ...community.batches.filter(batch => batch.batch !== 122)];
community.intro = {
  heading:'好買點不一定是好訊號棒',
  text:'2026-12-17 新增 Brooks 公開支援論壇一串會員討論：同一根收在高點附近的陽線，放在下跌後的窄幅區間高處就不算好買點；會員把棒形和背景分開評。',
  links:[{id:id, label:'把同一根棒放進兩種背景'}, {id:'brooks-context-first', label:'先讀背景，再讀訊號'}],
};
community.checked = checked;
write('reading/community.json', community);

const htmlPath = path.join(dist, 'index.html');
let html = fs.readFileSync(htmlPath, 'utf8');
html = html.replace(/<!-- COMMUNITY_LIBRARY_START -->[\s\S]*?<!-- COMMUNITY_LIBRARY_END -->/, () => renderCommunity(community, manifest));
fs.writeFileSync(htmlPath, html);

const updates = read('reading/content-updates.json');
const entry = {
  id:'content-batch122-20261217', collected:checked, updated:date, timezone:'Asia/Taipei',
  description:'K 棒證據一篇補上同一根棒放在兩種背景的合成例與新圖；中文呈現層不再拆開帶底線的識別碼與 Volume Profile；社群區新增 Brooks 公開論壇一篇。',
  articles:[], referencedArticles:[id, 'brooks-context-first'],
  sources:reviews.map(review => review.url),
  notes:[
    '全站：中文呈現層原本把底線兩側當成字詞邊界，PA_BREAKOUT_V1 被拆成「價格行為_突破_V1」，使用者名稱也可能被拆；現在帶底線的識別碼保持原樣。Session Volume Profile 原本顯示成「Session 成交總量 Profile」，改為保留 Volume Profile。停損執行一篇的來源摘要原本顯示「芝加哥商業交易所 交易所」，改寫為 CME Group；研究登記一篇的「版本 識別碼」改為「版本編號」。',
    'K 棒證據：第二節補上同一根棒（開 100、高 110、低 98、收 108）放在區間上半部與剛離開區間的合成例與新圖，第五節寫出兩案的延續與失敗條件，乙的下一根收 102、兩條都未成立。',
    'K 棒證據：新增論壇訊號棒爭論的進階一節，自測由 2 題增為 6 題；課程對照補上 08A（官方頁面只公開標題，本站未觀看內容）。',
    '2026-12-17 實讀並新增 Brooks 公開支援論壇兩串會員討論；社群區新增一張選讀卡。略過與取得失敗見 docs/content-batch122.md。',
  ],
};
updates.batches = [entry, ...updates.batches.filter(item => item.id !== entry.id)];
write('reading/content-updates.json', updates);

console.log('Batch122: candle-evidence two-background example and figure; Chinese layer keeps underscore identifiers; one community card added.');
