require('./build-content-batch120.cjs');

const fs = require('node:fs');
const path = require('node:path');
const reviews = require('./zh-core-source-reviews-94.json');
const renderCommunity = require('./render-community.cjs');
const dist = path.join(__dirname, '../dist');
const read = file => JSON.parse(fs.readFileSync(path.join(dist, file), 'utf8'));
const write = (file, value) => fs.writeFileSync(path.join(dist, file), JSON.stringify(value, null, 2) + '\n');
// Sources were read and the edits made on 2026-12-17 (Asia/Taipei).
const date = '2026-12-17';
const checked = '2026-12-17';
const [sessionThread, combineThread, offsetThread] = reviews;

const asSource = review => ({
  title:review.sourceTitleZh, originalTitle:review.sourceTitle, url:review.url, author:review.authorConfirmed,
  language:'英文', published:review.published || '', checked:review.checked, access:review.evidence.accessMethod,
  scope:review.readScope + ' ' + review.dateNoteZh, license:'本站繁中摘要、短句對照及原文連結。',
});
const ptt = {
  title:'PTT Option 板｜Tick 資料分享及數據分析', originalTitle:'[心得] Tick 資料分享及數據分析',
  url:'https://www.ptt.cc/bbs/Option/M.1524907995.A.39F.html',
  author:'cory8249', language:'繁體中文', published:'2018-04-28', checked,
  access:'實讀公開正文與 37 則推文',
  scope:'原頁時間 2018-04-28 17:33:12，作者當天與 04-30 編輯補充；文中的資料下載連結與兩張附圖未開啟，本站不轉載資料。',
  license:'原文為繁體中文；本站摘要與原文連結，未重刊全文。',
};
const taifex = {
  title:'微型臺指期貨契約規格', url:'https://www.taifex.com.tw/cht/2/tMF?menuid1=12',
  author:'臺灣期貨交易所', language:'繁體中文', checked, access:'官方公開繁中規格',
  scope:'核對契約價值（指數乘上新臺幣 10 元）與最小升降單位（指數 1 點，相當於新臺幣 10 元）；頁面未列期貨交易稅率。',
  license:'本站摘要與原頁連結。',
};

const id = 'practice-tick-time-transfer';
const article = read('reading/articles/' + id + '.json');
// Basic sections drop the repeated "原創導讀｜" label and take numbers; batch 77 owns the first advanced section.
const renames = [
  ['原創導讀｜先確認一根棒如何形成', '一、先確認一根棒如何形成'],
  ['原創導讀｜計數前先凍結定義', '二、計數前先凍結定義'],
  ['原創導讀｜把成本換成跳動與比例', '三、把成本換成點數，再除以目標'],
  ['原創導讀｜OHLC 看不到的不要補故事', '四、OHLC 看不到的不要補故事'],
  ['原創導讀｜移植結果可以是不採用', '五、移植結果可以是不採用'],
];
for (const [from, to] of renames) {
  const section = article.sections.find(item => item.heading === from || item.heading === to);
  if (!section) throw new Error('Missing tick-time section ' + from);
  section.heading = to;
}
const sectionBy = heading => article.sections.find(item => item.heading === heading);
// Same six trades as the guide table and figure.
sectionBy('一、先確認一根棒如何形成').paragraphs = [
  '時間圖在固定時間結束一根棒；成交筆數圖則在累積指定筆數的成交後才收一棒，所以每根棒的長短跟著成交速度變。以導讀表的六筆合成成交為例：每 3 筆一棒時，第一根從 08:45:01 到 08:45:03，只歷時 2 秒；第二根從 08:46:00 到 09:04:59，歷時 18 分 59 秒。同一段時間切成十分鐘棒，兩根都是 10 分鐘。',
  '所以影片裡連續五根成交筆數棒，可能只有幾秒，也可能超過一小時，不能換算成微台的五根十分鐘棒。資料商彙整成交的方式、交易時段與起算時刻不同，也會讓同一個設定畫出不同的棒，最後一節有兩個平台對不上的實例。這裡比的是資料怎麼切，不證明哪一種切法在任何商品上比較好。',
];
// Contract figures from the TAIFEX page; the NT$60 round-trip cost is a stated assumption.
sectionBy('三、把成本換成點數，再除以目標').paragraphs = [
  '判斷能不能移植，不必先猜勝率。先把來回成本換成點數，再除以目標距離。期交所的契約規格寫明，微型臺指期貨每點新臺幣 10 元、最小升降單位 1 點，所以微台的 1 跳就是 1 點、NT$10。假設手續費、期交稅與滑價來回合計 NT$60，等於 6 點；這是本站為了手算設的數字，各券商與成交情況都不同。',
  '目標 8 點時，毛利 NT$80，成本占 60÷80＝75%；目標 20 點時占 30%；目標 40 點時占 15%。毛勝率相同時，目標越短，成本吃掉越多。這一節的圖用同樣比例畫出三條長度。',
  '反例｜「tick」在這裡有兩種意思。「2000 tick」的圖指每 2000 筆成交收一棒，是筆數；「目標 8 tick」指 8 個最小跳動，是價格距離。ES 的最小跳動、每跳金額與費用都和微台不同，要查該交易所的契約規格重算，不能把影片裡的跳數直接當成微台的點數。若沒有可核對的成交路徑，最先能得到的結論通常是資料還不足，而不是可以開始短打。',
];

const batch77Heading = '進階｜每三筆切棒時，先辨認一列包含幾筆';
const advancedHeading = '進階｜同樣「2000 tick」，兩個平台卻對不上：先查三件事';
const advanced = {
  heading:advancedHeading,
  paragraphs:[
    'Sierra Chart 公開支援區 2022-05-04 開始的一串討論，題目是成交筆數圖和其他平台對不上：發問者用 Sierra Chart 的 2000 筆一棒，對照群組在 NinjaTrader 上同樣設定的圖，得到完全不同的棒，改了交易時段仍對不上。版上標示為工程支援的回覆說，以成交筆數切棒的圖要和其他系統一致，非常困難，甚至不可能。2023-09-01 另一位使用者回報，取消夜盤選項、改設 ES 的交易時段後，和 NinjaTrader 對上約 99%；這是使用者自述，沒有附對照資料。',
    '2021-07-07 另一串討論差得更多：同一段回檔，NinjaTrader（CQG 資料）的 2000 筆圖有 5 根，Sierra Chart 只有 2 根。Sierra Chart 支援人員回覆，最可能是開了「Combine Trades Into Original Summary Trade」這個選項；它會把原本分開的成交合併，棒的性質就跟著改變。',
    '台灣的使用者也遇過同類問題。PTT Option 板 2018-04-28 一篇〈Tick 資料分享及數據分析〉，作者分享自己收集的逐筆資料時寫到，用 MultiCharts 的資料無法精確知道每筆是內盤還是外盤成交，快市時逐筆報價還會併筆。推文中有人提醒，成交筆數或成交量可以看成波動程度的量化指標，這也說明了為什麼熱絡時段的成交筆數棒收得特別快。作者在回文中也寫，不能只靠單一分析訊號當聖杯。',
    '三個來源合起來，是三件要先查的事。一、交易時段的起訖與夜盤是否納入：筆數從哪一刻開始數，會改變每根棒的切點。二、資料商或軟體是否合併成交：上一節的 101／8 一列算一筆還是兩筆，第一根就從收 99 變成收 101。三、資料是否缺筆，歷史資料和即時資料是否同一來源。三件都對上之前，兩張圖的訊號不能互相比較。',
    '反例｜2025-03-28 的一串討論中，發問者把 Sierra Chart 的設定由 2000 改成 2002，當天的圖看起來幾乎一樣。這只是在一天的資料上湊到外觀接近；工程支援仍認為計數起點與資料缺筆會造成差異，要完全一致大概非常困難。調參數讓圖長得像，不等於兩邊的成交資料相同，換一天要重新核對。',
  ],
};
const basic = article.sections.filter(item => !item.heading.startsWith('進階｜'));
const batch77 = article.sections.find(item => item.heading === batch77Heading);
if (basic.length !== 5 || !batch77) throw new Error('Unexpected tick-time sections');
const otherAdvanced = article.sections.filter(item => item.heading.startsWith('進階｜') && ![batch77Heading, advancedHeading].includes(item.heading));
article.sections = [...basic, batch77, ...otherAdvanced, advanced];

const leadQuizzes = [
  {
    question:'導讀表的六筆，每 3 筆一棒時，第一、二根各歷時多久？能叫它「三分鐘棒」嗎？',
    choices:['可以，每根大約三分鐘', '各歷時 2 秒與 18 分 59 秒；長短由成交速度決定，不能叫三分鐘棒', '各歷時 10 分鐘，和時間棒一樣'],
    answerIndex:1,
    explanation:'第一根是 08:45:01 到 08:45:03，第二根是 08:46:00 到 09:04:59。3 筆是筆數，不是分鐘；只有十分鐘棒才固定每根 10 分鐘。',
  },
  {
    question:'微台每點 NT$10、最小跳動 1 點。假設來回成本 NT$60，目標 20 點時，成本占毛利多少？',
    choices:['3%', '75%', '30%'],
    answerIndex:2,
    explanation:'目標 20 點的毛利是 NT$200，60÷200＝30%。目標 8 點時是 75%，40 點時是 15%；毛勝率相同時，目標越短，成本占比越高。',
  },
  {
    question:'「2000 tick」的圖，和「目標 8 tick」裡的 tick，各指什麼？',
    choices:['前者是每 2000 筆成交收一棒，後者是 8 個最小跳動', '兩者都指最小跳動', '兩者都指成交筆數'],
    answerIndex:0,
    explanation:'同一個英文字，在切棒設定裡是筆數，在目標距離裡是價格單位。換到微台要先換成點數與金額，不能沿用影片裡的跳數。',
  },
  {
    question:'一根十分鐘棒同時碰到停損與目標，回測時該怎麼記？',
    choices:['算先到目標，因為收盤靠近目標', '挑對策略有利的順序', '不知道先後；用更細的資料重播，或事前固定保守假設並揭露次數'],
    answerIndex:2,
    explanation:'OHLC 只說明兩個價位都出現過，不說明誰先。每次挑有利的順序會高估結果；先固定保守假設，並統計這種棒出現幾次。',
  },
];
const trailingQuizzes = [
  {
    question:'兩個平台都設 2000 筆一棒，同一段回檔一邊 5 根、一邊 2 根。先檢查哪一組？',
    choices:['交易時段起訖、是否合併成交、資料是否缺筆', '換一個看起來比較順的平台', '把設定改成 2002，直到外觀一樣'],
    answerIndex:0,
    explanation:'Sierra Chart 支援串指出，合併成交會讓筆數變少，交易時段起訖會改變切點。改成 2002 只是在一天的資料上湊到外觀接近，換一天要重新核對。',
  },
];
const newQuestions = [...leadQuizzes, ...trailingQuizzes].map(quiz => quiz.question);
const kept = (article.caseQuiz || []).filter(quiz => !newQuestions.includes(quiz.question));
if (kept.length !== 1) throw new Error('Expected the batch 77 tick-time quiz to remain, got ' + kept.length);
article.caseQuiz = [...leadQuizzes, ...kept, ...trailingQuizzes];

const lessonSources = [taifex, ...reviews.map(asSource), ptt];
article.sources = [...article.sources.filter(item => !lessonSources.some(source => source.url === item.url)), ...lessonSources];
// No glossary entry for the Sierra Chart option: it would partly translate the quoted setting name.
article.glossary = (article.glossary || []).filter(item => item.en !== 'Combine trades');
// "tick 圖" and "FAQ" were replaced word by word in the Chinese layer, leaving stray spaces; write them in Chinese.
const oldTitle = 'ES 的 tick 圖，為什麼不能直接搬成微台十分鐘規則';
const newTitle = 'ES 的成交筆數圖，為什麼不能直接搬成微台十分鐘規則';
article.title = newTitle;
article.summary = article.summary.replace('先釐清 tick 圖與時間圖', '先釐清成交筆數圖與時間圖');
article.sourceSummary = 'PATs 官方公開問答說明其偏好的 ES 成交筆數圖，並承認不同商品須調整圖表設定；問答也區分時間圖與成交筆數圖的呈現。';
const faq = article.sources.find(item => item.url === 'https://priceactiontradingsystem.com/faqs/');
if (!faq) throw new Error('Missing PATs FAQ source');
Object.assign(faq, {title:'PATs 官方常見問題', originalTitle:faq.originalTitle || 'FAQs', scope:'已閱讀公開常見問題中成交筆數圖、時間圖、不同商品設定等說明；未取得付費手冊。'});
if (/tick 圖/.test(article.title + article.summary + article.sourceSummary)) throw new Error('tick-time article still has a bare tick 圖');
article.provenance = 'PATs 官方公開問答為來源摘要依據。另以期交所微型臺指期貨契約規格核對每點金額；三串 Sierra Chart 公開支援討論與一篇 PTT 文章只用來說明資料差異，不當作績效證據。移植清單、成本比較（來回成本 NT$60 為本站假設）及路徑檢查由本網站自製，不是 PATs 完整系統，也不是 Brooks 課程原始出處。';
const note = '五節基礎正文去掉重複的「原創導讀」標籤並編號；第一節改用導讀表的 2 秒與 18 分 59 秒，第三節補上微台成本算例與 tick 兩種意思的反例，區間圖改畫成本占比；新增「兩個平台卻對不上」進階一節，自測由 1 題增為 6 題；標題、摘要與來源說明裡的「tick 圖」與「FAQ」改寫成中文。';
article.contentRevisions = [...(article.contentRevisions || []).filter(item => item.id !== 'content-batch121'), {id:'content-batch121', date, note}];
article.revision = date;
write('reading/articles/' + id + '.json', article);
// The title is copied into several generated files; keep them all on the new title.
for (const file of ['reading/index.json', 'reading/probabilities.js', 'school-titles.js', 'translation/index.json', 'index.html']) {
  const full = path.join(dist, file);
  fs.writeFileSync(full, fs.readFileSync(full, 'utf8').split(oldTitle).join(newTitle));
}

// "Support" means a price level elsewhere; Sierra Chart's staff label and board name stay intact,
// like the other organization labels protected in batch 118. Brand names stay recognizable too.
const chinesePath = path.join(dist, 'chinese.js');
const protectedLabels = "'CME Group','CME Globex','Sierra Chart Support Board','Sierra Chart Support','SC Support','Support Board','Price Action Trading System'];";
const chinese = fs.readFileSync(chinesePath, 'utf8').replace("'CME Group','CME Globex'];", protectedLabels);
if (!chinese.includes(protectedLabels)) throw new Error('Missing Sierra Chart label protection');
fs.writeFileSync(chinesePath, chinese);

// The generic map is redrawn as the cost figure for section 3; every figure is pinned to its heading.
const figures = read('reading/figures.json');
figures.checked = date;
const byId = figureId => figures.figures.find(item => item.id === figureId);
const indexOf = heading => article.sections.findIndex(section => section.heading === heading);
const costFigure = byId('practice-tick-time-transfer-map');
Object.assign(costFigure, {
  title:'同一筆成本，目標越短占比越高', width:640, height:880, synthetic:true,
  afterSection:indexOf('三、把成本換成點數，再除以目標'),
  alt:'微台每點 NT$10、1 跳等於 1 點；假設來回成本 NT$60 等於 6 點。目標 8 點成本占 75%，20 點占 30%，40 點占 15%。另列「2000 tick」的圖是筆數、「目標 8 tick」是 8 個最小跳動。',
  caption:'每點金額取自期交所契約規格；來回成本 NT$60 為本站假設，與第三節及自測共用 8／20／40 點與 75%／30%／15%。',
});
// Portrait figures are drawn 640 wide for phones; without mobileSrc the viewport forces 680px and crops them.
for (const figure of figures.figures.filter(item => item.width === 640 && !item.mobileSrc)) {
  Object.assign(figure, {mobileSrc:figure.src, mobileWidth:figure.width, mobileHeight:figure.height});
}
byId('tick-time-same-trades').afterSection = indexOf('一、先確認一根棒如何形成');
byId('tick-rows-vs-trades').afterSection = indexOf(batch77Heading);
if ([costFigure, byId('tick-time-same-trades'), byId('tick-rows-vs-trades')].some(item => item.afterSection < 0)) throw new Error('Missing tick-time figure sections');
write('reading/figures.json', figures);
fs.writeFileSync(path.join(dist, 'reading/figures.js'), '/* Original teaching-image metadata. No market data. */\nglobalThis.AtlasFigureData=' + JSON.stringify(figures) + ';\n');
const manifest = read('reading/index.json');
for (const item of manifest.articles.filter(entry => entry.id === id)) {
  item.figureCount = figures.figures.filter(figure => figure.article === item.id).length;
  item.hasCases = true;
}
write('reading/index.json', manifest);

// Community library: one cross-platform tick-bar thread and one Taiwanese tick-data post.
const community = read('reading/community.json');
const cards = [
  {
    id:'sierra-tick-chart-cross-platform', platform:'Sierra Chart 公開支援區', kind:'community', language:'en',
    author:sessionThread.authorConfirmed, title:'同樣 2000 筆一棒，兩個平台畫出不同的棒',
    originalTitle:sessionThread.sourceTitle, url:sessionThread.url, published:sessionThread.published,
    dateNote:sessionThread.dateNoteZh,
    summary:'發問者用 Sierra Chart 的 2000 筆一棒對照群組的 NinjaTrader 圖，得到完全不同的棒。工程支援說，以成交筆數切棒的圖要和其他系統一致非常困難，甚至不可能；一位使用者回報取消夜盤選項、改設交易時段後接近一致。',
    quote:{en:sessionThread.shortExcerpt.en, zh:sessionThread.shortExcerpt.zh, context:'Sierra_Chart Engineering 於 2023-09-01 的回覆。'},
    access:'實讀全部 6 則公開貼文；連結的官方說明頁未重讀，未在軟體實測。',
    translation:'繁中摘要與一則短句對照；不翻譯整串討論。',
    review:{
      basis:'公開支援串可逐則核對；有工程支援的明確答覆，也有使用者的實作回報。',
      learning:'搭配切棒移植一篇：比較兩張成交筆數圖前，先對交易時段起訖、是否合併成交、資料是否缺筆。',
      limits:'只談圖表外觀能否一致，不談交易結果；「對上約 99%」是使用者自述，沒有說明算法。',
      engagement:'檢視數不當作評分或獲利證據。',
    },
    figure:{src:'images/study/tick-time-same-trades.svg', alt:'站內合成練習：同六筆成交，每 3 筆一棒與每十分鐘一棒，第一根分別收 99 與 102。', caption:'數字為站內合成練習，不是支援串裡的圖。'},
    related:['practice-tick-time-transfer', 'pa3-session-contract'], tags:['成交筆數圖', '跨平台', '交易時段', '合併成交'],
    batch:121, collected:checked, checked, status:sessionThread.status,
  },
  {
    id:'ptt-option-tick-data-2018', platform:'PTT Option', kind:'community', language:'zh-Hant',
    author:ptt.author, title:'自己收逐筆資料：內外盤分不清，快市還會併筆', url:ptt.url, published:ptt.published,
    dateNote:'原頁時間 2018-04-28 17:33:12；舊文新收錄。',
    summary:'作者分享自建資料系統收集的台指期與選擇權逐筆資料，寫到 MultiCharts 的資料無法精確分出每筆是內盤或外盤成交，快市時逐筆報價還會併筆。推文中有人建議先分析期交所的成交檔與委託檔，也有人提醒成交筆數或量可視為波動程度的量化指標。',
    quote:null,
    access:'實讀繁體中文正文、作者補充與 37 則推文；資料下載連結與附圖未開啟。',
    translation:'原文已為繁體中文，提供摘要與資料檢查的對照。',
    review:{
      basis:'本地公開社群文章，作者描述自己收集與清理逐筆資料時遇到的限制。',
      learning:'回測成交筆數棒前，先確認資料是否併筆、能否分出內外盤，並寫進資料限制。',
      limits:'2018 年的個人研究分享，作者自言資料不完整、可能有錯；文中的交易密集區觀察沒有驗證。本站不轉載作者分享的資料。',
      engagement:'推文數只是互動，不當作教學評分或獲利證明。',
    },
    related:['practice-tick-time-transfer', 'flow-footprint'], tags:['台灣', '逐筆資料', '併筆', '內外盤'],
    batch:121, collected:checked, checked,
  },
];
const cardIds = cards.map(card => card.id);
community.items = [...cards, ...community.items.filter(item => !cardIds.includes(item.id))];
community.batches = [{batch:121, title:'第一百二十一批｜2026-12-17 成交筆數圖的跨平台差異'}, ...community.batches.filter(batch => batch.batch !== 121)];
community.intro = {
  heading:'同樣叫 2000 筆一棒，先確認資料怎麼數',
  text:'2026-12-17 新增兩篇：Sierra Chart 支援串裡，同樣 2000 筆一棒的圖在兩個平台畫出不同的棒，工程支援說要完全一致非常困難；PTT 舊文作者自己收逐筆資料，提到內外盤分不清與快市併筆。',
  links:[{id:'practice-tick-time-transfer', label:'用同六筆成交比較兩種切棒'}, {id:'pa3-session-contract', label:'先固定交易時段與切棒起點'}],
};
community.checked = checked;
write('reading/community.json', community);

const htmlPath = path.join(dist, 'index.html');
let html = fs.readFileSync(htmlPath, 'utf8');
html = html.replace(/<!-- COMMUNITY_LIBRARY_START -->[\s\S]*?<!-- COMMUNITY_LIBRARY_END -->/, () => renderCommunity(community, manifest));
fs.writeFileSync(htmlPath, html);

const updates = read('reading/content-updates.json');
const entry = {
  id:'content-batch121-20261217', collected:checked, updated:date, timezone:'Asia/Taipei',
  description:'切棒移植一篇的正文改用導讀表的數字，補上微台成本算例與 tick 兩種意思的反例；修正 Sierra Chart 支援人員署名被譯成「支撐」；社群區新增成交筆數圖跨平台差異兩篇。',
  articles:[], referencedArticles:[id, 'pa3-session-contract'],
  sources:[taifex.url, ...reviews.map(review => review.url), ptt.url],
  notes:[
    '切棒移植：五節基礎正文去掉重複的「原創導讀」標籤並編號；第一節改用導讀表的 2 秒與 18 分 59 秒，第三節補上微台成本算例（每點 NT$10 取自期交所規格，成本 NT$60 為本站假設）與 tick 兩種意思的反例。',
    '切棒移植：原本的四格示意圖改畫成本占比，與第三節、自測共用 8／20／40 點；新增「兩個平台卻對不上」進階一節，自測由 1 題增為 6 題。',
    '全站：Sierra Chart 支援人員的署名「SC Support」與看板名「Support Board」原本被逐字譯成「支撐」，8 篇教材與社群區共 16 處，改為保留原名；PATs 的產品名 Price Action Trading System 也保留原名。切棒移植一篇的標題改為「ES 的成交筆數圖，為什麼不能直接搬成微台十分鐘規則」。',
    '2026-12-17 實讀並新增三筆 Sierra Chart 公開支援串（跨平台對不上、合併成交、2000 改 2002）與一篇 PTT 繁中舊文；社群區新增兩張選讀卡。',
    'Reddit 與 NinjaTrader 舊論壇取得失敗，CME 規格頁逾時；略過、未讀與取得失敗見 docs/content-batch121.md。',
  ],
};
updates.batches = [entry, ...updates.batches.filter(item => item.id !== entry.id)];
write('reading/content-updates.json', updates);

console.log('Batch121: tick-time article aligned with the guide numbers; cost figure redrawn; two community cards added.');
