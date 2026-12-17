require('./build-content-batch122.cjs');

const fs = require('node:fs');
const path = require('node:path');
const reviews = require('./zh-core-source-reviews-96.json');
const renderCommunity = require('./render-community.cjs');
const dist = path.join(__dirname, '../dist');
const read = file => JSON.parse(fs.readFileSync(path.join(dist, file), 'utf8'));
const write = (file, value) => fs.writeFileSync(path.join(dist, file), JSON.stringify(value, null, 2) + '\n');
// Sources were read and the edits made on 2026-12-17 (Asia/Taipei).
const date = '2026-12-17';
const checked = '2026-12-17';
const [stopSetsSize, tightWide, tvBtc] = reviews;
const ref33a = {
  version:'Main（主課程）／共用價格行為基礎', unit:'33A', topic:'保護停損',
  url:'https://www.brookstradingcourse.com/price-action-fundamentals/video-33a-protective-stops/',
  relation:'相關主題補讀。論壇分區編號為 33；本站未觀看付費影片，不宣稱論壇討論取自該單元。',
};

const asSource = review => ({
  title:review.sourceTitleZh, originalTitle:review.sourceTitle, url:review.url, author:review.authorConfirmed,
  language:'英文', published:review.published || '', checked:review.checked, access:review.evidence.accessMethod,
  scope:review.readScope + ' ' + review.dateNoteZh, license:'本站繁中摘要、短句對照及原文連結。',
});

// Chinese layer: MarketLife's course name stays whole instead of becoming 「交易入門第一步」.
const chinesePath = path.join(dist, 'chinese.js');
let chinese = fs.readFileSync(chinesePath, 'utf8');
if (!chinese.includes("'First Steps in Trading'")) chinese = chinese.replace("'Paper Trading','Volume Profile'", "'Paper Trading','First Steps in Trading','Volume Profile'");
if (!chinese.includes("'Paper Trading','First Steps in Trading','Volume Profile'")) throw new Error('Chinese layer patch missing: First Steps in Trading');
// A replaced English word kept the spaces around it, e.g. 「希望 播客／音訊節目 更新」 or
// 「核對公開課綱的 風險」. Chinese replacements are marked, and only the spaces between a marked
// term and neighbouring CJK text or full-width punctuation are removed. Unchanged text stays as is.
// The English word also stays when the text already gives its Chinese: an English gloss in parentheses
// right after its own term, 「買賣報價差（bid–ask spread）」, or a translation note such as
// 「Healthy 譯為「健康」」 that would otherwise read 「健康 譯為「健康」」.
// An attribution after 「原文：」 keeps the original title up to the next 「。」 (licensed sources).
const markDef = String.raw`const mark=(pre,v,key,offset)=>(/[（(]/.test(pre)&&source.slice(0,offset).endsWith(v))||source.includes('「'+v+'」')||source.includes('譯為'+v)||source.includes('譯「'+v)||(source.lastIndexOf('原文：',offset)>=0&&source.indexOf('。',source.lastIndexOf('原文：',offset))>offset)?pre+key:/[㐀-鿿]/.test(v)?pre+'\u0001'+v+'\u0002':pre+v;`;
const oldTail = String.raw`?pre+key:pre+folded[key.toLocaleLowerCase()]).replace(/^([^｜]+)\s*｜\s*\1$/, '$1')`;
const newTail = String.raw`?pre+key:mark(pre,folded[key.toLocaleLowerCase()],key,offset)).replace(/([㐀-鿿　-〿＀-￯])[ \t]+\u0001/g,'$1\u0001').replace(/\u0002[ \t]+(?=[㐀-鿿　-〿＀-￯])/g,'\u0002').replace(/[\u0001\u0002]/g,'').replace(/^([^｜]+)\s*｜\s*\1$/, '$1')`;
if (!chinese.includes(markDef)) chinese = chinese.replace('const folded=Object.fromEntries(keys.map(k=>[k.toLocaleLowerCase(),d[k]]));', match => match + '\n  ' + markDef);
if (!chinese.includes(newTail)) chinese = chinese.replace(oldTail, () => newTail);
for (const required of [markDef, newTail]) {
  if (!chinese.includes(required)) throw new Error('Chinese layer spacing patch missing');
}
fs.writeFileSync(chinesePath, chinese);

const id = 'practice-risk-in-r';
const article = read('reading/articles/' + id + '.json');
const headings = [
  ['原創導讀｜先把點數換成錢', '一、先把點數換成錢'],
  ['原創導讀｜口數是一個約束問題', '二、口數是一個約束問題'],
  ['原創導讀｜報酬距離與實際結果分開', '三、報酬距離與實際結果分開'],
  ['原創導讀｜閱讀順序與可驗證問題', '四、練習：三種停損距離，各能做幾口？'],
  ['原創導讀｜把錯誤留在模擬表裡', '五、把錯誤留在模擬表裡'],
];
for (const [oldHeading, newHeading] of headings) {
  const section = article.sections.find(item => item.heading === oldHeading || item.heading === newHeading);
  if (!section) throw new Error('Missing risk section: ' + newHeading);
  section.heading = newHeading;
}
const section = heading => article.sections.find(item => item.heading === heading);
// Every number below follows the guide table: entry 24,000, stop 23,950, NT$10 a point, NT$100 cost, budget 250.
section('一、先把點數換成錢').paragraphs = [
  '看見一根長紅棒，先不要急著討論勝率。請先寫出進場參考價、想法失效的位置、契約每點金額，以及預估來回成本。以自製例子說明：某微台進場參考價為 24,000，失效停損為 23,950，價格風險是 50 點。微台每點新臺幣 10 元（期交所契約規格，2026-12-17 核對），單口價格風險為 500 元；若另估來回成本 100 元，這筆計畫使用的現金風險就是 600 元。',
  '100 元是本篇為了好算而設的保守假設；〈ES 的成交筆數圖，為什麼不能直接搬成微台十分鐘規則〉一篇則假設 60 元。兩篇都只是算式示例，實際稅費及滑價應回到帳戶與成交條件核對。',
];
section('三、報酬距離與實際結果分開').paragraphs = [
  '若研究規則把目標放在價格風險的兩倍，例子中的目標就是進場價上方 100 點，也就是 24,100。然而目標單未必成交，停損也可能因跳空產生額外損失；扣費後的贏單不會剛好等於淨 2R。',
  '算給你看：若題目另給一口在 24,100 整筆平倉，毛利是 100 點 × 10 元＝1,000 元，扣掉來回成本 100 元，淨利 900 元。以價格風險 500 元作分母是 1.8R；以含成本計畫風險 600 元作分母是 1.5 倍。兩個數字都要寫明分母，而且都不是「淨 2R」。這筆在第二節的 250 元預算下本來就不能做，這裡只示範算法。',
  '記錄時可把初始價格風險固定作分母，另列毛損益與淨損益，避免在虧損後改小分母。比較不同停損方案時，應使用同一套口數、成本和交易日期，不能只挑較好看的那一筆。',
];
section('四、練習：三種停損距離，各能做幾口？').paragraphs = [
  '回到官方免費課綱時，先找風險、R 與部位大小的主題，再把自己的計算紙放在旁邊。每遇到一個新術語，都問它描述的是價格、現金還是比例。以下練習不是 MarketLife 課內題目：對同一個進場 24,000，分別使用 30、50、80 點的結構停損，算出成本後風險與可用口數。先自己算，再看下一段。',
  '答案：一口的計畫風險分別是 30 × 10 + 100＝400 元、50 × 10 + 100＝600 元、80 × 10 + 100＝900 元。預算 250 元時，三種都是 0 口。這是有用的限制，不需要另找圖形來替進場合理化。',
  '把預算改成 1,000 元（帳戶 100,000 元的 1%）再算一次：400 元可做 2 口（1,000 ÷ 400＝2.5，向下取整），600 元與 900 元各 1 口。實際計畫風險是 800、600、900 元，都低於預算，而且彼此不同。Brooks 公開論壇版主舉的股票例子（停損 1 美元買 1,000 股、2 美元買 500 股）可以剛好用滿預算；微台一口是最小單位，口數只能向下取整，所以紀錄裡要寫實際的計畫風險，不是預算。',
];
section('五、把錯誤留在模擬表裡').paragraphs = [
  '本篇的示例本金 100,000 元並不等於你的可動用資金。練習完成後，另核對帳戶權益是否包含未實現損益，以及同時持倉是否已占用風險預算。不要把一張計算表的正確性，誤認為它已證明策略有效。風險計算只能限制計畫中的損失規模，無法排除跳空、斷線或連續虧損。先讓每一欄都能回算，再把策略優勢交給獨立資料驗證。',
  '另外做一次逆向檢查：先假設實際成交比參考價更差，再回算停損與成本後損失。沿用第四節預算 1,000 元、30 點停損做 2 口的例子：若成交比 24,000 差 15 點，停損仍在 23,970，停損距離變成 45 點，一口是 45 × 10 + 100＝550 元，2 口共 1,100 元，超過預算，就要改成 1 口（550 元）或取消，而不是沿用訊號出現時的舊口數。',
  '每筆都保留原始估計與實際差異，才有機會看出預估成本是否長期過低。這項檢查處理執行誤差，並不預測市場方向，也不構成作者的交易建議；沒有合適口數時，略過也是完整答案。',
];

const replayHeading = '進階｜收到退出回報後，R 的分母會變嗎？';
const advancedHeading = '進階｜論壇與 TradingView 的等額風險，搬到微台差在哪？';
const advanced = {
  heading:advancedHeading,
  paragraphs:[
    'Brooks Trading Course 公開支援論壇的「33 保護停損」分區，有一串 2020-11-17 開始的討論，共 9 則。發問者 J C 說，課程平常的風險是 20 點（外匯的最小報價單位），停損若要放在 40 點外，就把部位減半；他問停損只要 10 點時，該加大部位，還是把停損收近。版主 ludopuig 回答減半是對的，也說平常維持固定部位比較容易，而依價格行為放的停損不能硬收近。',
    '2022 年另一位會員問：帳戶 10 萬美元、每筆風險 1%，也就是 1,000 美元，停損 1 美元就買 1,000 股、停損 2 美元就買 500 股嗎？版主回答是，兩種情況都只冒 1,000 美元；會員追問停損 0.5 美元是否就買 2,000 股，版主說理論上正確，先前「維持固定部位」是為了在實務上少一些變數。',
    '同分區 2023-11-01 的另一串，會員 Woody 補充：外匯可以用很小的單位按帳戶比例調整，期貨則受帳戶大小限制，500 美元的帳戶連 MES 都很難做。這正是第二節「預算 250 元、一口 600 元、0 口」的情況。',
    'TradingView 使用者 Taiwan_Bear 2020-04-29 的教育文章用加密貨幣舉例：帳戶 10,000 美元、每筆冒 1%（100 美元），BTC 在 7,000 美元做多、停損 6,000 美元，距離約 14.29%，部位是 100 ÷ 0.1429 ≈ 700 美元，不到一顆也能買。文中也說槓桿只改變需要的保證金，不改變部位大小。這篇沒有計入手續費與滑價；換到微台，要先加上每口的來回成本，再向下取整。',
    '限制｜論壇版主是管理者，不代表 Al Brooks 本人；發問者引述的課程內容，本站未觀看影片，無法核對。兩串論壇都沒有標示已解決。TradingView 文章是使用者自撰，公式只以圖片呈現。這些來源只用來對照算法，不是部位大小規則的出處。',
  ],
};
const basic = headings.map(([, heading]) => section(heading));
const replay = section(replayHeading);
if (!replay) throw new Error('Missing risk replay section');
const otherAdvanced = article.sections.filter(item => item.heading.startsWith('進階｜') && ![replayHeading, advancedHeading].includes(item.heading));
article.sections = [...basic, replay, ...otherAdvanced, advanced];
if (article.sections.length !== 7) throw new Error('Unexpected risk sections: ' + article.sections.length);

const leadQuizzes = [
  {
    question:'停損 30 點，微台每點 10 元，來回成本假設 100 元。一口的計畫風險是多少？',
    choices:['300 元', '400 元', '130 元'],
    answerIndex:1,
    explanation:'30 × 10＝300 元是價格風險，加上來回成本 100 元，一口計畫風險 400 元。130 元把點數和金額混在一起。',
  },
  {
    question:'預算 1,000 元，一口 400 元。可以做幾口？實際計畫風險多少？',
    choices:['2 口，800 元', '2.5 口，1,000 元', '3 口，1,200 元'],
    answerIndex:0,
    explanation:'1,000 ÷ 400＝2.5，口數只能向下取整為 2 口，實際計畫風險 800 元，低於預算。3 口要 1,200 元，超過預算。',
  },
  {
    question:'下單前先做反向檢查：假設成交比參考價差 15 點，停損不動。原本的 2 口還在 1,000 元預算內嗎？',
    choices:['仍做 2 口，因為訊號出現時已算好', '把停損也往上移 15 點，維持 2 口', '一口變 550 元，2 口 1,100 元超過預算，改 1 口或取消'],
    answerIndex:2,
    explanation:'停損距離由 30 點變 45 點，一口 45 × 10 + 100＝550 元，2 口 1,100 元，超過 1,000 元。移動停損會改變結構假說；沿用舊口數則讓風險超出預算。',
  },
];
const trailingQuizzes = [
  {
    question:'Brooks 論壇版主說：停損 1 美元買 1,000 股、停損 2 美元買 500 股，兩種都只冒 1,000 美元。換成微台，為什麼常常做不到剛好用滿預算？',
    choices:['微台沒有停損單', '微台一口是最小單位，口數只能向下取整，實際計畫風險常低於預算', '預算一定要用滿，才算等額風險'],
    answerIndex:1,
    explanation:'股數可以細分到剛好；微台以口為單位。預算 1,000 元時，30、50、80 點停損的實際計畫風險是 800、600、900 元。論壇回覆來自版主，不是 Al Brooks 本人。',
  },
];
const newQuestions = [...leadQuizzes, ...trailingQuizzes].map(quiz => quiz.question);
const kept = (article.caseQuiz || []).filter(quiz => !newQuestions.includes(quiz.question));
if (kept.length !== 2 || !kept.every(quiz => quiz.afterBar != null)) throw new Error('Expected the two replay quizzes to remain, got ' + kept.length);
article.caseQuiz = [...leadQuizzes, ...kept, ...trailingQuizzes];

article.sourceSummary = 'MarketLife 的 First Steps in Trading 公開課綱列出風險、R、以 R 理解損益與部位大小。此處僅核對課綱，沒有取得課內逐字稿。';
const marketLife = article.sources.find(source => source.url === 'https://www.marketlife.com/firststeps');
marketLife.scope = '核對公開課綱中風險、R 入門與部位大小等主題；未登入播放器。';
const taifex = {
  title:'微型臺指期貨契約規格', url:'https://www.taifex.com.tw/cht/2/tMF?menuid1=12', author:'臺灣期貨交易所',
  language:'繁體中文', checked, access:'官方公開繁中規格',
  scope:'核對契約價值（指數乘上新臺幣 10 元）與最小升降單位（指數 1 點，相當於新臺幣 10 元）；頁面未列期貨交易稅率。本篇的來回成本 100 元是本站假設。',
  license:'本站摘要與原頁連結。',
};
const lessonSources = [taifex, ...reviews.map(asSource)];
article.sources = [...article.sources.filter(item => !lessonSources.some(source => source.url === item.url)), ...lessonSources];
article.courseRefs = [...(article.courseRefs || []).filter(ref => ref.unit !== ref33a.unit), ref33a];
article.provenance = '來源摘要只依官方公開課綱；微台每點金額依期交所公開規格。正文、數字、練習及風險檢核由本網站原創，並非課程全文、章節翻譯或作者指定參數。另引 Brooks 公開支援論壇兩串討論與一篇 TradingView 教育文章，只用來對照算法，不是部位大小規則的出處。';
const note = '五節基礎正文改為編號標題；第三節補上目標 24,100 的毛利 1,000 元、淨利 900 元與 1.8R／1.5 倍；第四節的 30／50／80 點練習補上答案與預算 1,000 元的變化題，並新增圖；第五節補上成交差 15 點的反向檢查；新增論壇與 TradingView 算法對照的進階一節，自測由 2 題增為 6 題。';
article.contentRevisions = [...(article.contentRevisions || []).filter(item => item.id !== 'content-batch123'), {id:'content-batch123', date, note}];
article.revision = date;
write('reading/articles/' + id + '.json', article);

const figures = read('reading/figures.json');
figures.checked = date;
const figureId = 'practice-risk-sizing-budgets';
const src = 'images/study/' + figureId + '.svg';
fs.copyFileSync(path.join(__dirname, figureId + '.svg'), path.join(dist, src));
const sizingFigure = {
  id:figureId, article:id, title:'三種停損，兩份預算：各能做幾口？', src, width:640, height:960,
  mobileSrc:src, mobileWidth:640, mobileHeight:960,
  afterSection:article.sections.findIndex(item => item.heading === '四、練習：三種停損距離，各能做幾口？'),
  alt:'本站合成資料：進場 24,000、每點 10 元、來回成本 100 元。停損 30、50、80 點時一口分別是 400、600、900 元；預算 250 元時都是 0 口，預算 1,000 元時分別可做 2、1、1 口，計畫風險 800、600、900 元。30 點停損若成交差 15 點，一口 550 元，2 口 1,100 元超過預算，改 1 口或取消。',
  caption:'本站合成資料，與正文第四、五節共用數字；長條長度與金額同比例（每 100 元 30 px）。成本 100 元為本篇假設，不是交易訊號。',
  synthetic:true,
};
figures.figures = [...figures.figures.filter(item => item.id !== figureId), sizingFigure];
const tableFigure = figures.figures.find(item => item.id === 'practice-risk-in-r-table');
tableFigure.caption = '與導讀表、正文相同的合成數字：進場 24,000、停損 23,950、每點 10 元、成本 100 元、預算 250 元。計畫金額不保證實際虧損上限。';
tableFigure.alt = '進場 24,000、停損 23,950；50 點乘每點 10 元加成本 100 元，單口 600 元超過 250 元預算，因此為 0 口。';
if (sizingFigure.afterSection !== 3) throw new Error('Sizing figure must follow section four');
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
    id:'brooks-forum-stop-sets-position-size', platform:'Brooks Trading Course 公開支援論壇', kind:'community', language:'en',
    author:stopSetsSize.authorConfirmed, title:'停損 1 美元買 1,000 股、2 美元買 500 股：版主怎麼回答等額風險',
    originalTitle:stopSetsSize.sourceTitle, url:stopSetsSize.url, published:stopSetsSize.published,
    dateNote:stopSetsSize.dateNoteZh,
    summary:'會員問：帳戶 10 萬美元、每筆冒 1%（1,000 美元），停損 1 美元就買 1,000 股、停損 2 美元就買 500 股嗎？版主回答是，兩種情況都只冒 1,000 美元。較早的發問者引述課程：平常冒 20 點，停損要放 40 點外就把部位減半；版主也提醒，依價格行為放的停損不能為了部位硬收近。',
    quote:{en:stopSetsSize.shortExcerpt.en, zh:stopSetsSize.shortExcerpt.zh, context:'版主 ludopuig 於 18/07/2022 的回覆。'},
    access:'實讀全部 9 則公開貼文；發問者引述的課程內容未能核對。',
    translation:'繁中摘要與一則短句對照；不翻譯整串討論。',
    review:{
      basis:'公開論壇可逐則核對；回答者是論壇版主，頁面沒有 Al Brooks 或課程團隊的回覆。',
      learning:'搭配風險一篇的第四節：股票可以買到剛好的股數，微台一口是最小單位，口數只能向下取整。',
      limits:'版主不代表 Al Brooks 本人；股數算例不含手續費與滑價；討論沒有標示已解決。',
      engagement:'按讚數不當作評分或獲利證據。',
    },
    figure:{src:'images/study/practice-risk-sizing-budgets.svg', alt:'站內合成練習：停損 30、50、80 點，一口 400、600、900 元；預算 250 元都是 0 口，預算 1,000 元分別 2、1、1 口。', caption:'數字為站內合成練習，不是論壇原帖的例子。'},
    courseRefs:[ref33a],
    related:[id, 'pp2-structural-stop'], tags:['Brooks', '部位大小', '保護停損', '等額風險'],
    batch:123, collected:checked, checked, status:stopSetsSize.status,
  },
  {
    id:'tradingview-btc-position-size-700', platform:'TradingView', kind:'community', language:'en',
    author:tvBtc.authorConfirmed, title:'帳戶 1 萬美元、每筆冒 1%：BTC 部位 700 美元，搬到微台會變幾口？',
    originalTitle:tvBtc.sourceTitle, url:tvBtc.url, published:tvBtc.published,
    dateNote:tvBtc.dateNoteZh,
    summary:'作者以 BTC 舉例：7,000 美元做多、停損 6,000 美元，距離約 14.29%，每筆冒 100 美元時，部位是 700 美元，不到一顆也能買。作者也說槓桿只改變需要的保證金，不改變部位大小。文中沒有計入手續費與滑價。',
    quote:{en:tvBtc.shortExcerpt.en, zh:tvBtc.shortExcerpt.zh, context:'Taiwan_Bear 正文。'},
    access:'實讀公開正文；公式只以圖片呈現，未能讀取。',
    translation:'繁中摘要與一則短句對照；不翻譯全文。',
    review:{
      basis:'算式可用文中數字回算：100 ÷ (1,000 ÷ 7,000)＝700 美元。',
      learning:'和風險一篇對照：加密貨幣現貨可以細分部位，微台要先加上每口的來回成本，再向下取整。',
      limits:'使用者自撰的教育文章；未計成本、滑價與跳空，100 美元是計畫風險，不是虧損上限。',
      engagement:'頁面計數沒有標示意義，不當作評分或獲利證據。',
    },
    figure:{src:'images/study/practice-risk-sizing-budgets.svg', alt:'站內合成練習：微台每口的計畫風險要加上成本，口數向下取整。', caption:'數字為站內合成練習，不是原文的例子。'},
    related:[id], tags:['TradingView', '部位大小', '加密貨幣', '成本'],
    batch:123, collected:checked, checked, status:tvBtc.status,
  },
];
const cardIds = cards.map(card => card.id);
community.items = [...cards, ...community.items.filter(item => !cardIds.includes(item.id))];
community.batches = [{batch:123, title:'第一百二十三批｜2026-12-17 停損距離與部位大小'}, ...community.batches.filter(batch => batch.batch !== 123)];
community.intro = {
  heading:'停損距離決定部位大小，但微台只能整口下',
  text:'2026-12-17 新增 Brooks 公開論壇版主談等額風險的討論，以及 TradingView 一篇用 BTC 算部位大小的教育文章；兩者都能細分部位，搬到微台要先加成本、再向下取整。',
  links:[{id:id, label:'三種停損，兩份預算'}, {id:'pp2-structural-stop', label:'停損位置先由結構決定'}],
};
community.checked = checked;
write('reading/community.json', community);

const htmlPath = path.join(dist, 'index.html');
let html = fs.readFileSync(htmlPath, 'utf8');
html = html.replace(/<!-- COMMUNITY_LIBRARY_START -->[\s\S]*?<!-- COMMUNITY_LIBRARY_END -->/, () => renderCommunity(community, manifest));
fs.writeFileSync(htmlPath, html);

const updates = read('reading/content-updates.json');
const entry = {
  id:'content-batch123-20261217', collected:checked, updated:date, timezone:'Asia/Taipei',
  description:'R 與部位大小一篇補上練習答案、預算變化題、反向檢查與新圖；中文呈現層不再留下多餘空格、不再錯譯譯註；社群區新增 Brooks 公開論壇與 TradingView 各一篇。',
  articles:[], referencedArticles:[id, 'pp2-structural-stop'],
  sources:reviews.map(review => review.url),
  notes:[
    '全站：中文呈現層替換英文詞後，不再在中文之間留下多餘空格（例如「另希望 播客／音訊節目 更新」）；譯註已寫出中文時保留英文原詞（例如「good market structure 譯為「良好的市場結構」」不再顯示成「良好的市場結構 譯為…」）；括號裡的英文原詞與「原文：」後的授權歸屬保留原樣。教材與社群區共 252 處顯示文字因此改變。',
    '全站：MarketLife 的課程名 First Steps in Trading 原本被譯成「交易入門第一步」，讀者無法對回原網站；現在保留原名。',
    'R 與部位大小：五節基礎正文改為編號標題，第一節依期交所規格寫明微台每點 10 元並說明成本 100 元是本篇假設；第三節補上目標 24,100 的毛利 1,000 元、淨利 900 元與 1.8R／1.5 倍。',
    'R 與部位大小：第四節的 30／50／80 點練習補上答案（一口 400／600／900 元，預算 250 元都是 0 口）與預算 1,000 元的變化題（2／1／1 口），並新增圖；第五節補上成交差 15 點的反向檢查（2 口 1,100 元超過預算）。',
    'R 與部位大小：新增論壇與 TradingView 算法對照的進階一節，自測由 2 題增為 6 題；課程對照補上 33A（本站未觀看內容）。',
    '2026-12-17 實讀並新增 Brooks 公開支援論壇兩串討論與 TradingView 一篇教育文章；社群區新增兩張選讀卡。略過與取得失敗見 docs/content-batch123.md。',
  ],
};
updates.batches = [entry, ...updates.batches.filter(item => item.id !== entry.id)];
write('reading/content-updates.json', updates);

console.log('Batch123: risk-in-r exercise answers, budget variant, reverse check and figure; First Steps in Trading kept; two community cards added.');
