require('./build-content-batch117.cjs');

const fs = require('node:fs');
const path = require('node:path');
const reviews = require('./zh-core-source-reviews-91.json');
const renderCommunity = require('./render-community.cjs');
const dist = path.join(__dirname, '../dist');
const read = file => JSON.parse(fs.readFileSync(path.join(dist, file), 'utf8'));
const write = (file, value) => fs.writeFileSync(path.join(dist, file), JSON.stringify(value, null, 2) + '\n');
const date = '2026-12-16';
const [cme, sierra] = reviews;

const taifexQa = {
  title:'臺灣期貨交易所｜期貨市場盤後交易制度問答（114.6.23 版）',
  url:'https://www.taifex.com.tw/file/taifex/CHINESE/4/AHTradeQA_ch.pdf',
  author:'臺灣期貨交易所', language:'繁體中文', published:'2025-06-23', checked:date,
  scope:'實讀 Q3 交易與部位歸屬、Q5 委託申報種類與條件表及附註。首頁標示 114.6.23（即 2025-06-23）。表格經文字擷取，只採用欄位標題中 ROD 僅列於限價單下的對應。',
  access:'公開官方問答 PDF', license:'本站摘要及原文連結。',
};
const taifexAfterHours = {
  title:'臺灣期貨交易所｜盤後交易介紹',
  url:'https://www.taifex.com.tw/cht/4/aHIntroduction',
  author:'臺灣期貨交易所', language:'繁體中文', published:'', checked:date,
  scope:'實讀交易及部位歸屬原則與委託申報種類段落：因一個交易日有兩個交易時段，原「當日有效」改為「當盤有效」。頁面未列發布或修訂日期。',
  access:'公開官方說明頁', license:'本站摘要及原文連結。',
};
const asSource = review => ({
  title:review.sourceTitleZh, originalTitle:review.sourceTitle, url:review.url, author:review.authorConfirmed,
  language:'英文', published:review.published || '', checked:review.checked, access:review.evidence.accessMethod,
  scope:review.readScope + ' ' + review.dateNoteZh, license:'本站繁中摘要、短句對照及原文連結。',
});

const lessons = [
  {
    id:'louie-wait-cancel',
    note:'新增候選期限與委託效期兩節、三題自測與一張合成對照圖；原五節、四狀態圖、練習與來源保留。',
    sections:[
      {
        heading:'進階｜候選到期了，掛著的委託也會跟著取消嗎？',
        paragraphs:[
          '本站合成例另設候選 C，與上方的 A、B 分開：事前上緣 100，10:05 已收線棒收在 100.8，條件成立；研究期限到 10:15 前。為了核對工具語意，10:05:01 紙上模擬買進限價 101、2 口，不送出真實委託。當下委託簿賣方 101 只有 1 口、102 有 3 口。題目假設沒有其他人同時搶單，你的剩餘買單排在 101 的第一順位，也不計費用。',
          '同一刻，三種委託條件得到不同結果。立即成交否則取消（IOC）先在 101 成交 1 口，剩下 1 口立刻取消。立即全部成交否則取消（FOK）要求 2 口在 101 或更好的價格一次成交；101 只有 1 口，102 又高於限價，所以整筆取消，成交 0 口。當盤有效（ROD）同樣先成交 1 口，剩下 1 口掛在 101 繼續排隊。',
          '候選期限是你自己的研究規則，委託條件是交易所與期貨商的規則，兩者不會自動同步。期交所《期貨市場盤後交易制度問答》說明，ROD 只在委託申報的交易時段有效；它不知道候選 C 在 10:15 前就該失效。10:20 有人在 101 賣出 1 口，掛著的第 2 口才成交。這一口發生在候選到期之後，要另記為計畫外部位，不能算進候選 C 的結果。要讓期限生效，須在 10:15 前自己刪單，或事前選用不留單的條件。',
          '同樣叫「當日」，不同市場的範圍並不相同。期交所的問答中，市價單與一定範圍市價單的欄位只列 FOK、IOC，ROD 只出現在限價單下；因一個交易日有兩個交易時段，原「當日有效」已改為「當盤有效」。CME Globex 的英文文件則把未指定條件的委託視為當日委託（Day），到交易日結束失效、不帶到下一個交易日；取消前有效（GTC，Good Till Cancel）會留到全數成交、取消或契約到期。實際能選哪些條件，仍以所用期貨商的介面與委託回報為準。',
        ],
      },
      {
        heading:'進階｜進場單還在，保護停損卻先過期了？',
        paragraphs:[
          'Sierra Chart 公開支援區有一則 2018-01-11 的發問。使用者持有 E-mini S&P 500 期貨（ES）部位，附掛一張賣出停損單，以為效期和平常一樣是 GTC。市場休市再開盤後，停損單不見了，部位仍開著；交易活動紀錄出現交易所傳回的委託到期（ORDER EXPIRED）訊息。他隨後查到，交易視窗「目標」分頁裡的附掛停利與停損被設成 DAY。2018-01-12 工程團隊回覆確認這就是原因，並附上附掛委託效期的說明文件。',
          '問題不在看錯方向，而在工具沒有照計畫保護部位。主單、停利與停損可能各有自己的效期欄位；圖上畫著停損線，不代表交易所或期貨商端仍有一筆有效委託。這是單一使用者的 2018 年個案，平台設定可能已更新；本站沒有重現該軟體，也不推論所有平台的預設都相同。',
          '把本篇的「期限」欄拆成兩格：候選的研究期限，以及每一張實際委託的效期與到期時點。部位要跨過收盤、休市或下一個交易時段前，逐張在委託回報裡核對保護單是否仍有效。微台使用期貨商提供的停損功能時，先問清楚委託保存在哪一端、在哪個時段有效；期交所對這類功能的說明見〈停損觸發之後〉。',
        ],
      },
    ],
    quizzes:[
      {
        question:'候選 C 在 10:05:01 紙上模擬買進限價 101、2 口，當時賣方 101 只有 1 口、102 有 3 口。若用 FOK，當下成交幾口？',
        choices:['2 口，101 和 102 加起來有 4 口','1 口，剩下的 1 口取消','0 口，整筆取消'],
        answerIndex:2,
        explanation:'FOK 要求 2 口在 101 或更好的價格一次成交。101 只有 1 口，102 高於限價不能用，所以整筆取消。若改用 IOC，才會成交 1 口後取消剩下 1 口。',
      },
      {
        question:'用 ROD 時，10:05:01 成交 1 口，剩 1 口掛在 101。候選 C 的期限到 10:15 前，10:20 剩下的 1 口成交。紀錄怎麼寫？',
        choices:['候選 C 共成交 2 口，都算計畫內','第 1 口屬候選 C；第 2 口記為期限後成交的計畫外部位，並記下沒有在 10:15 前刪單','把 10:20 的成交時間改記為 10:14，讓紀錄符合期限'],
        answerIndex:1,
        explanation:'ROD 依交易時段有效，不會因你的研究期限自動取消。第 2 口在 10:20 成交，晚於 10:15 的期限，要分開記錄並檢查刪單流程。改寫成交時間會破壞紀錄。',
      },
      {
        question:'你在進場後附掛一張賣出停損，圖上看得到停損線，效期欄卻是 DAY。部位打算留到下一個交易日，收盤前先做什麼？',
        choices:['不必處理，圖上有線就代表有保護','到委託回報核對停損是否有效、何時到期，依計畫改設效期或重新下單並記錄','把停損移遠一點，降低被打到的機率'],
        answerIndex:1,
        explanation:'DAY 效期到交易日結束就失效，之後部位可能沒有保護。先查委託回報與到期時點，再依事前計畫處理。把停損移遠會改變風險，不能解決效期問題。',
      },
    ],
    sources:[taifexQa, taifexAfterHours, asSource(cme), asSource(sierra)],
    figure:{
      id:'candidate-expiry-vs-order-tif', width:640, height:900,
      title:'候選到期，委託不一定跟著到期',
      alt:'候選 C 在 10:05 收 100.8 時條件成立，研究期限到 10:15 前。10:05:01 紙上模擬買進限價 101、2 口，賣方 101 只有 1 口、102 有 3 口。IOC 成交 1 口後取消 1 口；FOK 整筆取消、0 口；ROD 先成交 1 口，剩 1 口掛在 101，10:20 才成交，屬候選到期後的計畫外部位。',
      caption:'本站合成練習，紙上模擬，不是真實委託或期貨商介面。三列使用同一個委託簿與時間，只改委託條件。',
      section:'候選到期了',
    },
  },
  {
    id:'louie-chart-notes',
    note:'新增 10:15 追加版本一節、兩題自測與一張同數字對照圖；原五節、四欄流程圖、練習與來源保留。',
    sections:[
      {
        heading:'進階｜10:15 收回 100 以下，筆記怎麼追加？',
        paragraphs:[
          '沿用上方練習的數字：事前上緣 100；10:05 已收線棒收在 100.8；下一根 10:15 棒收在 99.7。下圖只標這兩個收盤與上緣，沒有補造開高低，也沒有任何成交。',
          '第 1 版在 10:05 寫下，圖的身分欄沿用上表，只用當時已收線的資料。事實：「收盤 100.8 高於事前上緣 100」。推論：「可能留在區間外延續，尚未確認」。下一步：「看 10:15 收線；若收回 100 以下，更新延續假說」。10:15 之後，這三句都不改。',
          '第 2 版在 10:15 收線後追加。事實：「收盤 99.7，低於上緣 100」。更新：「依 10:05 預先寫的條件，延續假說降級」。不必把 10:05 那根改名為假突破，也不補寫「早就知道」。兩版並列，就能看出判斷在哪個時點、因哪項新資料改變。',
          '反例｜刪掉 10:05 的推論，改成「突破失敗」，日後重看只剩結論，無法判斷當時的推論是否合理。另一種錯誤是 10:15 還沒收線、盤中價格跌到 99.9 就寫「已收回區間」。盤中價格可能再變，第 2 版要等收線後才寫。',
        ],
      },
    ],
    quizzes:[
      {
        question:'10:05 時，下列哪一句可以寫進「事實」欄？',
        choices:['收盤 100.8，高於事前上緣 100','買方已經控制盤勢','這是假突破，等等會回到 100 以下'],
        answerIndex:0,
        explanation:'第一句可以用價格與事前標記重新核對。「買方控制」是推論；「假突破」要等後續資料，10:05 時還看不到 10:15 的收盤。',
      },
      {
        question:'10:15 收在 99.7。哪一種寫法能讓別人重播你的判斷？',
        choices:['把 10:05 的推論改成「延續失敗」','保留 10:05 原文，另加 10:15 第 2 版：99.7 低於 100，延續假說依事前條件降級','刪除 10:05 紀錄，只留最後結論'],
        answerIndex:1,
        explanation:'保留原時點紀錄，再追加新證據與更新，讀者才知道判斷在哪裡改變。改寫或刪除 10:05 的紀錄，會把後來的資料混進當時的判斷。',
      },
    ],
    sources:[],
    figure:{
      id:'louie-notes-append-version', width:640, height:770,
      title:'同一份筆記：10:05 原版保留，10:15 追加',
      alt:'事前上緣 100。10:05 收 100.8 高於上緣，10:15 收 99.7 低於上緣。第 1 版在 10:05 寫事實、推論與下一步，之後不改；第 2 版在 10:15 收線後追加事實與更新，沒有成交。',
      caption:'本站合成資料，只標收盤與事前上緣，與上方四欄表及自測共用同一組數字。不是方方土影片畫面或時間戳。',
      section:'10:15 收回 100 以下',
    },
  },
];

for (const lesson of lessons) {
  const file = 'reading/articles/' + lesson.id + '.json';
  const article = read(file);
  const headings = lesson.sections.map(section => section.heading);
  article.sections = [...article.sections.filter(section => !headings.includes(section.heading)), ...lesson.sections];
  const questions = lesson.quizzes.map(quiz => quiz.question);
  article.caseQuiz = [...(article.caseQuiz || []).filter(item => !questions.includes(item.question)), ...lesson.quizzes];
  article.sources = [...article.sources.filter(item => !lesson.sources.some(source => source.url === item.url)), ...lesson.sources];
  article.contentRevisions = [...(article.contentRevisions || []).filter(item => item.id !== 'content-batch118'), {id:'content-batch118', date, note:lesson.note}];
  article.revision = date;
  write(file, article);
}

// Historical relative wording: name the actual date, or state the standing limitation.
const articleWording = [
  ['本批未取得能替','本站尚未取得能替'],
  ['本批未核驗附件或重現軟體','本站未核驗附件或重現軟體'],
  ['本批補齊 Technical Analysis','2026-11-01 補齊 Technical Analysis'],
  ['本批沒有獨立重建該股票行情','本站沒有獨立重建該股票行情'],
  ['本批未另行核驗行情','本站未另行核驗行情'],
  ['本批一行圖說按原文位置保留','譯文將一行圖說按原文位置保留'],
  ['本批沒有登入平台確認選單','本站沒有登入平台確認選單'],
  ['按本批文件公式','按 2026-11-10 實讀的文件公式'],
  ['本批以指定公式示範','本篇以指定公式示範'],
  ['本批沒有為四者建立','本站沒有為四者建立'],
  ['本批選讀將目標視為投射參考','2026-11-09 的選讀將目標視為投射參考'],
  ['未審查本批任何腳本實際程式','未審查任何相關腳本的實際程式'],
  ['本批逐段核對章首與原表','2026-11-01 逐段核對章首與原表'],
  ['CC BY-SA 4.0；本批僅使用文字','CC BY-SA 4.0；本站僅使用文字'],
  ['該外鏈內容未在本批閱讀或翻譯。','本站未閱讀或翻譯該外鏈內容。'],
  ['本批沒有另外核驗歷史價格','本站沒有另外核驗歷史價格'],
  ['本批逐句保留 2009 年','譯文逐句保留 2009 年'],
  ['本批已補入第二個同名小節','2026-10-31 已補入第二個同名小節'],
  ['另見本批選讀卡','另見同日選讀卡'],
];
const reword = (value, pairs, used) => {
  if (typeof value === 'string') return pairs.reduce((text, [from, to]) => text.includes(from) ? (used.add(from), text.split(from).join(to)) : text, value);
  if (Array.isArray(value)) return value.map(item => reword(item, pairs, used));
  if (value && typeof value === 'object') return Object.fromEntries(Object.entries(value).map(([key, item]) => [key, reword(item, pairs, used)]));
  return value;
};
const manifest = read('reading/index.json');
const usedWording = new Set();
for (const entry of manifest.articles) {
  const file = 'reading/articles/' + entry.id + '.json';
  const before = read(file);
  const after = reword(before, articleWording, usedWording);
  if (JSON.stringify(after) !== JSON.stringify(before)) write(file, after);
  if (JSON.stringify(after).includes('本批')) throw new Error('Relative batch wording remains in ' + entry.id);
}

const figures = read('reading/figures.json');
figures.checked = date;
for (const lesson of lessons) {
  const sections = read('reading/articles/' + lesson.id + '.json').sections;
  const afterSection = sections.findIndex(section => section.heading.includes(lesson.figure.section));
  if (afterSection < 0) throw new Error('Missing figure section for ' + lesson.id);
  const src = 'images/study/' + lesson.figure.id + '.svg';
  const {section, ...meta} = lesson.figure;
  figures.figures = [...figures.figures.filter(item => item.id !== meta.id), {
    ...meta, article:lesson.id, src, mobileSrc:src, mobileWidth:meta.width, mobileHeight:meta.height, synthetic:true, afterSection,
  }];
}
write('reading/figures.json', figures);
fs.writeFileSync(path.join(dist, 'reading/figures.js'), '/* Original teaching-image metadata. No market data. */\nglobalThis.AtlasFigureData=' + JSON.stringify(figures) + ';\n');
const ids = lessons.map(lesson => lesson.id);
for (const article of manifest.articles.filter(item => ids.includes(item.id))) {
  article.hasCases = true;
  article.figureCount = figures.figures.filter(item => item.article === article.id).length;
}
write('reading/index.json', manifest);

// Community library: add the reviewed public thread, date every batch title, and remove relative wording.
const community = read('reading/community.json');
const card = {
  id:'sierra-attached-stop-day-expiry', platform:'Sierra Chart 公開支援區', kind:'community', language:'en',
  author:'User859795（署名 Zolie）；Sierra Chart Engineering',
  title:'附掛停損設成 DAY，休市後到期，部位失去保護',
  originalTitle:sierra.sourceTitle, url:sierra.url, published:sierra.published,
  dateNote:'首帖 2018-01-11，2018-01-12 編輯補上原因；採用工程團隊同日第 3 則回覆。貼文與交易紀錄的時區未標。',
  summary:'發問者以為 ES 附掛賣出停損是 GTC，休市再開盤後停損消失、部位仍開著，紀錄顯示委託到期。他查到附掛停利與停損的效期是 DAY，工程團隊回覆確認為原因並附效期文件。',
  quote:{en:sierra.shortExcerpt.en, zh:sierra.shortExcerpt.zh, context:'發問者編輯補上的原因；TIF 指委託效期（Time in Force），DAY 為當日有效。'},
  access:'實讀全部三則公開貼文；未開啟所附文件連結、未重現軟體設定，也未核對現行版本預設值。',
  translation:'繁中摘要與一則短句對照；不翻譯整串討論。',
  review:{
    basis:'發問者對交易紀錄的描述，以及 2018-01-12 Sierra Chart Engineering 第 3 則回覆可核對。',
    learning:'主單、停利與停損的效期要逐張核對；圖上看見保護線，不等於有效委託仍在。候選期限與委託效期的對照練習由本站另編。',
    limits:'單一使用者 2018 年個案，平台版本與預設可能已變；經紀商端處理未在討論中核對，不能推論所有平台或期貨商的行為。',
    engagement:'頁面檢視數不當作教學評分或獲利證據。',
  },
  figure:{src:'images/study/candidate-expiry-vs-order-tif.svg', alt:'站內合成練習：同一筆買進限價 101、2 口，IOC 成交 1 口、FOK 0 口、ROD 留單到候選期限之後才成交。', caption:'數字為站內合成練習，不是原帖的 ES 價格、時間或帳戶紀錄。'},
  related:['louie-wait-cancel','brooks-order-intent'], tags:['委託效期','附掛停損','DAY 與 GTC'],
  batch:118, collected:date, checked:date, courseRefs:[], status:sierra.status,
};
community.items = [card, ...community.items.filter(item => item.id !== card.id)];
community.batches = [{batch:118, title:'第一百一十八批｜2026-12-16 委託效期與保護停損'}, ...community.batches.filter(batch => batch.batch !== 118)]
  .map(batch => ({...batch, title:batch.title.replace(/｜(\d{2})\.(\d{2}) /, '｜2026-$1-$2 ')}));
community.intro = {
  heading:'候選到期了，掛著的委託不一定跟著取消',
  text:'2026-12-16 新增 Sierra Chart 公開討論：附掛停損的效期設成 DAY，休市後到期。可搭配主線練習比較 IOC、FOK 與 ROD。',
  links:[{id:'louie-wait-cancel',label:'練習候選期限與委託效期'},{id:'brooks-order-intent',label:'核對保護單是否真的存在'}],
};
community.checked = date;
const communityWording = [
  ['本批未確認目前選單文字','本站未確認目前選單文字'],
  ['本批不採其圖例作核驗案例','本站不採其圖例作核驗案例'],
  ['本批續讀既有歷史來源，不當作今日行情','2026-11-01 續讀既有歷史來源，不當作即時行情'],
  ['未審查本批任何腳本實際程式','未審查任何相關腳本的實際程式'],
];
community.items = community.items.map(item => {
  const local = [...communityWording, ['與本批另一卡共用','與第 ' + item.batch + ' 批另一卡共用']];
  return reword(item, local, new Set());
});
if (JSON.stringify(community).includes('本批')) throw new Error('Relative batch wording remains in community');
write('reading/community.json', community);

const htmlPath = path.join(dist, 'index.html');
let html = fs.readFileSync(htmlPath, 'utf8');
html = html.replace(/<!-- COMMUNITY_LIBRARY_START -->[\s\S]*?<!-- COMMUNITY_LIBRARY_END -->/, () => renderCommunity(community, manifest));
html = html.replace('本批沒有取得可替微台或 BTC 背書的四流派獨立績效比較', '本站沒有取得可替微台或 BTC 背書的四流派獨立績效比較');

// Archived translation notes: "前批／本批" become the batch's own date.
const updates = read('reading/content-updates.json');
const batchDate = number => {
  const found = updates.batches.find(item => new RegExp('(?:^|-)batch' + number + '-').test(item.id));
  if (!found) throw new Error('No dated record for batch ' + number);
  return found.updated;
};
const dateNotes = text => text.replace(/<!-- ([A-Z]+)_BATCH(\d+)_NOTE -->(\s*)<details class="card translation-coverage-note"><summary>前批：([^<]*)<\/summary><strong>([^<]*)<\/strong>/g,
  (_, kind, number, gap, summary, strong) => '<!-- ' + kind + '_BATCH' + number + '_NOTE -->' + gap + '<details class="card translation-coverage-note"><summary>' + batchDate(number) + '｜' + summary + '</summary><strong>' +
    strong.replace(/^本批續譯：/, '續譯：').replace(/^本批新教材：/, '新教材：').replace(/^本批：/, '') + '</strong>');
// The translation section is rebuilt from this template after the content batch runs.
const templatePath = path.join(__dirname, 'translation-section.html');
const template = dateNotes(fs.readFileSync(templatePath, 'utf8'))
  .replace('<summary>前批：帶狀交易與核心翻譯</summary>', '<summary>' + batchDate(9) + '｜帶狀交易與核心翻譯</summary>')
  .replace('保留前批詞條', '保留先前加入的詞條')
  .replace('<summary>全站翻譯範圍與前批閱讀</summary>', '<summary>全站翻譯範圍與 2026-10-29 閱讀</summary>')
  .replace('<p>前批核心閱讀：', '<p>2026-10-29 核心閱讀：')
  .replace('<p>前批新讀：', '<p>2026-10-29 新讀：');
if (/前批|本批/.test(template)) throw new Error('Relative batch wording remains in translation template');
if (template.includes('<summary>前批：')) throw new Error('Undated archived translation note remains');
fs.writeFileSync(templatePath, template);
html = dateNotes(html);

// Early entries: full dates, newest first, without relative calls to action.
const olderStart = html.indexOf('<summary>早期教材入口</summary>');
if (olderStart < 0) throw new Error('Missing early entries');
const listStart = olderStart + '<summary>早期教材入口</summary>'.length;
const listEnd = html.indexOf('</details>', listStart);
const lines = html.slice(listStart, listEnd).split('\n').filter(line => line.includes('class="discovery-update"'));
const dated = lines.map((line, order) => {
  const fixed = line.replace(/<span>(\d{2})\.(\d{2}) /, '<span>2026-$1-$2 ')
    .replace('閱讀本批選讀 →', '閱讀選讀 →').replace('閱讀本批內容 →', '閱讀內容 →')
    .replace('查看本批閱讀 →', '查看閱讀 →').replace('開始本批選讀 →', '開始選讀 →');
  const day = (fixed.match(/<span>(2026-\d{2}-\d{2}) /) || [])[1];
  if (!day) throw new Error('Undated early entry: ' + line.slice(0, 120));
  return {day, order, fixed};
}).sort((a, b) => b.day.localeCompare(a.day) || a.order - b.order);
html = html.slice(0, listStart) + '\n' + dated.map(item => item.fixed).join('\n') + '\n' + html.slice(listEnd);
fs.writeFileSync(htmlPath, html);

const translationScript = path.join(dist, 'translation.js');
fs.writeFileSync(translationScript, fs.readFileSync(translationScript, 'utf8').replace('<h4>本批術語選讀</h4>', '<h4>術語選讀</h4>'));
// Organization names stay intact for identification; a bare "CME" is still explained in Chinese.
const chinesePath = path.join(dist, 'chinese.js');
const chinese = fs.readFileSync(chinesePath, 'utf8').replace("const productLabels=['Bar Replay','Replay Trading','Paper Trading'];", "const productLabels=['Bar Replay','Replay Trading','Paper Trading','CME Group','CME Globex'];");
if (!chinese.includes("'CME Group','CME Globex'")) throw new Error('Missing brand label protection');
fs.writeFileSync(chinesePath, chinese);

const entry = {
  id:'content-batch118-20261216', collected:date, updated:date, timezone:'Asia/Taipei',
  description:'兩篇主線補上同數字的筆記追加圖與委託效期練習，並把歷史紀錄裡的相對批次用語改成確切日期。',
  articles:[], referencedArticles:ids,
  sources:[taifexQa.url, taifexAfterHours.url, ...reviews.map(review => review.url)],
  notes:[
    '看圖筆記、等待與取消兩篇各新增一節進階練習及原創圖，共五題自測。',
    '新增兩筆英文來源正文摘要（CME Globex 委託效期文件、Sierra Chart 公開討論）與兩筆期交所中文說明；社群區新增一張選讀卡。',
    '閱讀器的中文呈現保留 CME Group、CME Globex 品牌名稱，避免譯成「芝加哥商業交易所 Group」。',
    '文章、社群卡與首頁封存紀錄的相對批次用語改為確切日期或本站立場；早期入口補上年份並由新到舊排序。',
  ],
};
updates.batches = [entry, ...updates.batches.filter(item => item.id !== entry.id)];
write('reading/content-updates.json', updates);
