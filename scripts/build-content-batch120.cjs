require('./build-content-batch119.cjs');

const fs = require('node:fs');
const path = require('node:path');
const reviews = require('./zh-core-source-reviews-93.json');
const renderCommunity = require('./render-community.cjs');
const dist = path.join(__dirname, '../dist');
const read = file => JSON.parse(fs.readFileSync(path.join(dist, file), 'utf8'));
const write = (file, value) => fs.writeFileSync(path.join(dist, file), JSON.stringify(value, null, 2) + '\n');
// Sources were read and the edits made on 2026-12-17 (Asia/Taipei).
const date = '2026-12-17';
const checked = '2026-12-17';
const [mayfair, sierra, gbb] = reviews;

const asSource = review => ({
  title:review.sourceTitleZh, originalTitle:review.sourceTitle, url:review.url, author:review.authorConfirmed,
  language:'英文', published:review.published || '', checked:review.checked, access:review.evidence.accessMethod,
  scope:review.readScope + ' ' + review.dateNoteZh, license:'本站繁中摘要、短句對照及原文連結。',
});
const ptt = {
  title:'PTT Option 板｜量價關係（代貼）', originalTitle:'[心得] 量價關係(代po)',
  url:'https://www.ptt.cc/bbs/Option/M.1344903360.A.6C1.html',
  author:'米迦樂（makoto0952）撰文，yoya37 代貼', language:'繁體中文', published:'2012-08-14', checked,
  access:'實讀公開正文與 8 則推文',
  scope:'原頁時間 2012-08-14 08:15:58；未見修訂。推文多為稱讚與閒聊，沒有提出反例或數據。',
  license:'原文為繁體中文；本站摘要與原文連結，未重刊全文。',
};

const article = read('reading/articles/wyckoff-cycle.json');
const oldFirstQuestion = '下跌後價格暫時在一百至一百一十之間往返，最合適的首次標記是？';
const exampleHeading = '二、本站應用推論：同一區間保留兩條路';
const example = article.sections.find(section => section.heading === exampleHeading);
if (!example) throw new Error('Missing wyckoff-cycle example section');
// Same numbers as the guide table and the redrawn figure; Arabic numerals as elsewhere on the site.
example.paragraphs = [
  '自編例子：價格先從 120 跌至 100，再於下緣 100 與上緣 110 之間來回。第 12 根收線時，只能確認下跌暫停並出現區間，尚不能確知之後向上或向下。第一條假說是供給逐漸減弱，也就是候選的累積，撤回條件是收在 100 以下、下一根仍收不回；另一條是假反彈後續跌，撤回條件是收在 110 以上、下一根仍守住。',
  '第 30 根收 112、第 31 根收 111，依第 12 根寫好的條件撤回續跌，改為偏向區間向上離開，新的重評條件是收回 110 以下。每收完一棒，新增已知高低、收盤及量能資料；不要因後來漲到 130，就把第 12 根的盤整寫成當時已確定的累積。',
];

const advancedHeading = '進階｜缺了彈簧還算累積嗎？讓標籤留下撤回條件';
const advanced = {
  heading:advancedHeading,
  paragraphs:[
    'TradingView 使用者 Mayfair_Ventures 在 2022-08-18 發表〈Wyckoff Schematics broken down〉，逐段介紹累積圖的 A 到 E 階段。作者寫，典型累積在 C 階段會出現彈簧，也就是跌破區間下緣後又收回；但支撐有時守住、彈簧根本沒出現，而整個圖式仍然成立。',
    '這句話本身不錯：真實資料本來就可能缺少某些事件，本篇第一節也這麼說。問題出在記錄方式。若「出現彈簧」與「沒有彈簧」都算累積成立，這個標籤就沒有任何結果能推翻它。本站的做法是把缺少的事件寫成「未出現」，另外留一個看得到的撤回條件，例如第二節的收在 100 以下、下一根仍收不回。',
    'PTT Option 板 2012-08-14 有一篇代貼的〈量價關係〉，用兩軍交戰比喻價格與成交量：價格是戰線，量是交戰的傷亡。作者寫，低檔盤整時爆出大量、收小紅棒帶長上影線，可能是多方突圍失敗；高檔爆大量則可能反轉，也可能整理後繼續上漲，要看當天盤勢與之後幾根 K 棒和量的發展。',
    '兩篇來源有一個共同點：同一個量價事件可能有兩種後續，作者自己也這麼寫。本站把「爆大量」與棒形寫進事實欄，把「多方突圍失敗」或「出貨」寫成候選解讀，旁邊寫下之後一到兩根要看到什麼才改判。量的口徑同樣要先固定，第四節的資料規範照樣適用。兩篇都是社群文章，沒有樣本或對帳紀錄，只拿來對照記錄方式，不當作證據。',
    '反例｜第 31 根守在 110 以上後，回頭把第 12 根的紀錄改成「當時已確認累積」，或因為沒有出現彈簧就把整段改標成別的結構，都是用後來的走勢補寫當時的標籤。原紀錄保留，另起一列追加，才看得出是哪一根收盤讓判斷改變。',
  ],
};
article.sections = [...article.sections.filter(section => section.heading !== advancedHeading), advanced];

const leadQuizzes = [
  {
    question:'下跌後價格在 100 至 110 之間往返，第 12 根收線時，最合適的首次標記是？',
    choices:['已證實主力完成吸籌', '已觀察到區間，累積仍是候選解讀', '下一段上漲必達 130'],
    answerIndex:1,
    explanation:'第 12 根收線時，看得到的是 100–110 的價格區間；之後的方向與參與者意圖都還不知道。130 是第 31 根之後才出現的價格，不能寫進當時的標記。',
  },
  {
    question:'第 12 根收線時替「累積」候選寫撤回條件，哪一個隔天能在圖上核對？',
    choices:['感覺供給還很重，就放棄累積的看法', '收在 100 以下，且下一根仍收不回 100，就撤回累積候選', '之後這筆如果賠錢，就代表不是累積'],
    answerIndex:1,
    explanation:'這個條件只用收盤和事先畫好的下緣 100，隔天看圖就能判斷有沒有發生。「感覺」無法核對；用損益反推，則把交易結果和結構判斷混在一起。',
  },
  {
    question:'第 30 根收 112、第 31 根收 111，之後一路漲到 130。第 12 根的紀錄該怎麼處理？',
    choices:['改成「第 12 根已確認累積」', '保留第 12 根原文，另起一列追加第 31 根的事實與改判', '刪掉續跌那條候選，免得紀錄看起來猶豫'],
    answerIndex:1,
    explanation:'依第 12 根寫好的條件，第 31 根仍守在 110 以上，才撤回續跌。追加一列，能看出哪一根收盤讓判斷改變；改寫原文或刪掉落選的候選，日後就無法檢查當時的判斷是否合理。',
  },
];
const trailingQuizzes = [
  {
    question:'TradingView 一篇社群文章寫：典型累積會出現彈簧，但彈簧沒出現時，圖式仍然成立。照本站的記錄方式，要補什麼？',
    choices:['不用補，兩種情況都算累積', '把缺少的事件寫成「未出現」，另寫一個可核對的撤回條件', '等彈簧出現後才開始記錄'],
    answerIndex:1,
    explanation:'真實資料可能缺少事件，這沒有問題；但出現與不出現都算成立，標籤就無法被推翻。補上撤回條件（例如收在 100 以下、下一根仍收不回），標籤才能被之後的收盤檢驗。等事件出現才記錄，則會漏掉當時的判斷。',
  },
  {
    question:'高檔出現一根爆大量的 K 棒。照本站的記錄方式，事實欄可以寫什麼？',
    choices:['主力出貨', '成交量明顯放大、收盤位置與上影線長度；方向留給之後幾根', '一定反轉'],
    answerIndex:1,
    explanation:'PTT〈量價關係〉的作者也寫，高檔爆大量可能反轉，也可能整理後繼續上漲，要看之後幾根 K 棒與量。事實欄只寫看得到的量與棒形；「出貨」是候選解讀，要另外寫撤回條件。',
  },
];
const newQuestions = [...leadQuizzes, ...trailingQuizzes].map(quiz => quiz.question);
const kept = (article.caseQuiz || []).filter(quiz => quiz.question !== oldFirstQuestion && !newQuestions.includes(quiz.question));
if (kept.length !== 2) throw new Error('Expected the two original wyckoff-cycle quizzes to remain, got ' + kept.length);
article.caseQuiz = [...leadQuizzes, ...kept, ...trailingQuizzes];

const lessonSources = [asSource(mayfair), ptt];
article.sources = [...article.sources.filter(item => !lessonSources.some(source => source.url === item.url)), ...lessonSources];
const spring = {en:'Spring', zh:'彈簧（區間下緣假突破回收）', note:'跌破區間下緣後又收回的事件；可能缺席。缺席時記成「未出現」，另寫撤回條件。'};
article.glossary = [...(article.glossary || []).filter(item => item.en !== spring.en), spring];
article.provenance = '原典定義與本站應用推論逐段區分。公開英文教材僅用於核對概念；另引 TradingView 與 PTT 各一篇社群文章，只用來對照記錄方式，不當作證據。合成數字、重播程序與測驗由本站自編。未觀看或轉載付費課程，未複製原站圖形，未宣稱已辨識操盤者、證實市場意圖或驗證收益。';
const note = '第二節例題改用阿拉伯數字並補上兩條候選的撤回條件，與重畫的區間圖、導讀表共用 120／100／110／112／111；新增「缺了彈簧還算累積嗎」進階一節與五題自測。原七節、相對強弱練習與來源保留。';
article.contentRevisions = [...(article.contentRevisions || []).filter(item => item.id !== 'content-batch120'), {id:'content-batch120', date, note}];
article.revision = date;
write('reading/articles/wyckoff-cycle.json', article);

// The range figure is redrawn in place; it now opens the guide, next to the table.
const figures = read('reading/figures.json');
figures.checked = date;
const pathFigure = figures.figures.find(item => item.id === 'wyckoff-cycle-path');
if (!pathFigure) throw new Error('Missing wyckoff-cycle-path figure');
Object.assign(pathFigure, {
  title:'同一個區間，先寫兩條路', width:640, height:900, synthetic:true,
  afterSection:article.sections.findIndex(section => section.heading === exampleHeading),
  alt:'本站合成收盤示意：從 120 跌到 100 後，在下緣 100、上緣 110 之間來回。第 12 根收線時寫下累積與續跌兩條候選及各自的撤回條件；第 30 根收 112、第 31 根收 111，撤回續跌。之後到 130 是事後才知道的資訊。',
  caption:'本站合成資料，與導讀表及「圖例與測驗」共用 120／100／110／112／111；只畫收盤示意，不是真實行情或威科夫原圖。',
});
for (const key of ['mobileSrc', 'mobileWidth', 'mobileHeight']) delete pathFigure[key];
const relative = figures.figures.find(item => item.id === 'wyckoff-relative-performance');
relative.afterSection = article.sections.findIndex(section => section.heading.startsWith('六、原創練習'));
if (pathFigure.afterSection < 0 || relative.afterSection < 0) throw new Error('Missing wyckoff-cycle figure sections');
write('reading/figures.json', figures);
fs.writeFileSync(path.join(dist, 'reading/figures.js'), '/* Original teaching-image metadata. No market data. */\nglobalThis.AtlasFigureData=' + JSON.stringify(figures) + ';\n');
const manifest = read('reading/index.json');
for (const item of manifest.articles.filter(entry => entry.id === 'wyckoff-cycle')) {
  item.figureCount = figures.figures.filter(figure => figure.article === item.id).length;
  item.hasCases = true;
}
write('reading/index.json', manifest);

// Community library: one Chinese forum post on volume and price, one order-flow support thread, one ICT backtest.
const community = read('reading/community.json');
const cards = [
  {
    id:'ptt-option-volume-price-2012', platform:'PTT Option', kind:'community', language:'zh-Hant',
    author:ptt.author, title:'量價關係：同一根爆量棒，作者也寫了兩種後續', url:ptt.url, published:ptt.published,
    dateNote:'原頁時間 2012-08-14 08:15:58；舊文新收錄。',
    summary:'作者以兩軍交戰比喻價格與成交量：價漲量增、價跌量縮視為多頭結構；低檔盤整爆大量、收小紅棒帶長上影線，可能是多方突圍失敗；高檔爆大量可能反轉，也可能整理後續漲，要看之後幾根 K 棒與量。也提醒越短的週期越容易騙線。',
    quote:null,
    access:'實讀繁體中文正文與 8 則推文；推文多為稱讚，未見反例或數據。',
    translation:'原文已為繁體中文，提供摘要與記錄方式的對照。',
    review:{
      basis:'本地公開社群舊文，作者描述自己看現貨量價做期貨的經驗。',
      learning:'可練習把「爆大量」寫進事實欄，把出貨、突圍失敗寫成候選，並寫下之後一到兩根要看到什麼才改判。',
      limits:'2012 年的經驗分享，沒有樣本、規則或對帳紀錄；「價漲量增為多頭」是作者的經驗法則，本站未驗證。原文由他人代貼。',
      engagement:'推文數只是互動，不當作教學評分或獲利證明。',
    },
    figure:{src:'images/study/wyckoff-cycle-path.svg', alt:'站內合成練習：從 120 跌到 100 後在 100–110 來回，第 12 根寫下兩條候選與撤回條件。', caption:'數字為站內合成練習，不是原文的行情或圖。'},
    related:['wyckoff-cycle', 'wyckoff-effort'], tags:['台灣', '量價', '威科夫', '兩種後續'],
    batch:120, collected:checked, checked,
  },
  {
    id:'sierra-diagonal-imbalance-threshold', platform:'Sierra Chart 公開支援區', kind:'community', language:'en',
    author:sierra.authorConfirmed, title:'足跡圖的對角比較：比值之外，還要最小量門檻',
    originalTitle:sierra.sourceTitle, url:sierra.url, published:sierra.published,
    dateNote:sierra.dateNoteZh,
    summary:'2014 年使用者問足跡圖能否斜向比較相鄰價位的買賣成交；有回覆者說已能用名稱含「Auction」的標色方法，但也有使用者認為看起來仍是同列比較。2015 年使用者指出 3 比 1 與 300 比 100 都算 300%，回覆者答應下一版加入最小量門檻。',
    quote:{en:sierra.shortExcerpt.en, zh:sierra.shortExcerpt.zh, context:'使用者 SgtJ 2015-04-12 的貼文。'},
    access:'實讀全部 14 則公開貼文；未在軟體實測，官方說明頁未重讀。',
    translation:'繁中摘要與一則短句對照；不翻譯整串討論。',
    review:{
      basis:'公開支援串的問答可逐則核對；只有標示為工程支援的貼文能確認是官方回覆。',
      learning:'搭配足跡圖一篇的三價位練習：先寫分子與分母各來自哪一檔、哪一欄，再加最小量條件。',
      limits:'2014–2015 年的介面與功能名稱可能已改；「下一版加入」未核對後續版本。只說明標色方式，不證明失衡門檻有交易優勢。',
      engagement:'檢視數不當作評分或獲利證據。',
    },
    related:['flow-footprint'], tags:['訂單流', '足跡圖', '對角比較', '最小量門檻'],
    batch:120, collected:checked, checked, status:sierra.status,
  },
  {
    id:'tradingview-gbb-silver-bullet-hours', platform:'TradingView 開源腳本', kind:'community', language:'en',
    author:gbb.authorConfirmed, title:'ICT 銀彈時段回測：熱絡時段看起來較好，不等於有優勢',
    originalTitle:gbb.sourceTitle, url:gbb.url, published:'',
    dateNote:gbb.dateNoteZh,
    summary:'作者把銀彈模型寫成固定規則，以 2011 到 2026 年的一分鐘期貨資料測 ES、NQ、YM、GC，計入滑價與手續費。作者寫：扣成本後 92 個時段與市場組合全部虧損；銀彈時段勝過平均時段，只因為交易熱絡，和波動相近的時段相比沒有比較好；未成交的掛單有 70–76% 先到目標。',
    quote:{en:gbb.shortExcerpt.en, zh:gbb.shortExcerpt.zh, context:'腳本說明的「十六年測試結果」段落。'},
    access:'實讀腳本說明全文；未讀程式碼，未在圖表上執行。',
    translation:'繁中摘要與一則短句對照；不翻譯全文。',
    review:{
      basis:'作者公開了規則、資料期間與成本假設，結論可以對照規則閱讀。',
      learning:'比較時段要找波動相近的對照組；統計時先分開「已成交」與「未成交」，未成交的單不算進勝率。',
      limits:'作者自測，頁面沒有交易筆數、勝率數字或回撤；保留年份與對照時段的選法未說明；發布年份未標。只代表這組規則的結果。',
      engagement:'頁面數字的標籤無法辨識，熱門度不作評分。',
    },
    related:['ict-event-rates', 'ict-fvg'], tags:['ICT', '銀彈時段', '回測', '分母'],
    batch:120, collected:checked, checked, status:gbb.status,
  },
];
const cardIds = cards.map(card => card.id);
community.items = [...cards, ...community.items.filter(item => !cardIds.includes(item.id))];
community.batches = [{batch:120, title:'第一百二十批｜2026-12-17 量價、足跡比值與時段回測'}, ...community.batches.filter(batch => batch.batch !== 120)];
community.intro = {
  heading:'同一個量價事件，先寫兩種後續',
  text:'2026-12-17 新增三篇：PTT 舊文談量價時，作者自己也寫了爆量棒的兩種後續；Sierra Chart 支援串說明足跡圖的比值要加最小量；一位 TradingView 作者公開 ICT 銀彈時段的十六年回測結果與限制。',
  links:[{id:'wyckoff-cycle', label:'練習替區間寫兩條候選'}, {id:'flow-footprint', label:'核對對角比的分子與分母'}, {id:'ict-event-rates', label:'分清事件比率與交易結果'}],
};
community.checked = checked;
write('reading/community.json', community);

const htmlPath = path.join(dist, 'index.html');
let html = fs.readFileSync(htmlPath, 'utf8');
html = html.replace(/<!-- COMMUNITY_LIBRARY_START -->[\s\S]*?<!-- COMMUNITY_LIBRARY_END -->/, () => renderCommunity(community, manifest));
fs.writeFileSync(htmlPath, html);

const updates = read('reading/content-updates.json');
const entry = {
  id:'content-batch120-20261217', collected:checked, updated:date, timezone:'Asia/Taipei',
  description:'威科夫循環一篇的開頭改回本篇核心問題，圖、表與例題共用同一組數字；社群區新增威科夫、訂單流與 ICT 各一篇。',
  articles:[], referencedArticles:['wyckoff-cycle', 'flow-footprint', 'ict-event-rates'],
  sources:[...reviews.map(review => review.url), ptt.url],
  notes:[
    '威科夫循環：導讀原本以進階的相對強弱開場，改為本篇核心問題「下跌後停在 100–110，現在能說是累積嗎」；區間圖重畫並移到導讀表旁，第二節例題改用阿拉伯數字並補上兩條候選的撤回條件。',
    '威科夫循環：新增「缺了彈簧還算累積嗎」進階一節，自測由 3 題增為 7 題；來源說明補上兩篇社群文章只作記錄方式的對照。',
    '2026-12-17 實讀並新增三筆英文來源（TradingView 威科夫累積圖文章、Sierra Chart 對角比較支援串、TradingView ICT 銀彈時段回測腳本說明）與一篇 PTT 繁中舊文；社群區新增三張選讀卡。',
    'StockCharts 上 Bruce Fraser 的兩篇再累積文章回傳 403，記為取得失敗；略過、未讀與取得失敗見 docs/content-batch120.md。',
  ],
};
updates.batches = [entry, ...updates.batches.filter(item => item.id !== entry.id)];
write('reading/content-updates.json', updates);

console.log('Batch120: wyckoff-cycle guide, figure and quizzes aligned; three community cards added.');
