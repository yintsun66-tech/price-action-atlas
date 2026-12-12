require('./build-content-batch79.cjs');

const fs = require('node:fs');
const path = require('node:path');
const reviews = require('./zh-core-source-reviews-53.json');
const [barStates, luxAlgo, censoring] = reviews;
const date = '2026-12-13';
const dist = path.join(__dirname, '../dist');
const read = file => JSON.parse(fs.readFileSync(path.join(dist, file), 'utf8'));
const write = (file, value) => fs.writeFileSync(path.join(dist, file), JSON.stringify(value, null, 2) + '\n');

function addPractice(id, sections, quiz, sources, introduction) {
  const file = 'reading/articles/' + id + '.json';
  const article = read(file);
  if (introduction) article.sections[0].paragraphs[0] = introduction;
  const headings = new Set(sections.map(section => section.heading));
  article.sections = [...article.sections.filter(item => !headings.has(item.heading)), ...sections];
  article.caseQuiz = [...article.caseQuiz.filter(item => item.question !== quiz.question), quiz];
  for (const review of sources) {
    if (!article.sources.some(source => source.url === review.url)) {
      article.sources.push({
        title: review.sourceTitleZh, originalTitle: review.sourceTitle, author: review.authorConfirmed,
        url: review.url, language: '英文', published: review.published, checked: review.checked,
        access: review.evidence.accessMethod, scope: review.readScope,
        license: '繁中選段摘要，附英文原文連結。',
      });
    }
  }
  article.revision = date;
  write(file, article);
}

addPractice('ict-fvg', [{
  heading: '進階｜一分鐘線收了，十五分鐘的第三棒收了嗎？',
  paragraphs: [
    '在一分鐘圖上觀察十五分鐘 FVG。假設第一根十五分鐘棒最高為 101，第三棒時段為 10:00–10:15。10:10 一分鐘圖完成一根收線，但十五分鐘第三棒仍在走。這時十五分鐘第三棒暫時低點為 102.5，所以只記候選。',
    '反例｜假設十五分鐘第三棒後來跌到 100.8，10:15 收線後的低點就是 100.8。因為 100.8 低於 101，候選撤銷。在回放帳本記下「10:10 候選」及「10:15 未成立」，畫面改變仍能還原當時知道的資訊。',
    'Pine Script v6 的 barstate.isconfirmed 用於辨認目前執行環境的棒是否已確認。TradingView 明示，在 request.security() 呼叫內不能靠它確認請求的棒。做跨週期研究時，應另外驗證資料取用時間是否不早於所需週期的收線時間。本篇以時序練習，未執行腳本。',
  ],
}, {
  heading: '進階｜形態同名，入選規則可以不同',
  paragraphs: [
    '回到原圖的多頭價格：第 1 棒最高 101、第 3 棒低 102.5，三根都已收線。假設第 2 棒收 100.9。依本站最小幾何規則，三根仍符合 L3 > H1。依 LuxAlgo 作者列出的多頭腳本條件，第 2 棒也必須收在 101 之上，所以這筆會被排除，即使寬度門檻已達到。',
    '比較跨來源的回補比例時，先記錄兩者的入選規則，接著才比較回補門檻和觀察期限。這樣可以追溯樣本從哪一步開始不同。',
  ],
}], {
  question: '10:10 一分鐘圖已收線，但十五分鐘第三棒暫時低點 102.5，尚未到 10:15。後來棒內低點降至 100.8。H1 = 101，這兩個時點怎麼記？',
  choices: ['10:10 確認；10:15 保留原判定', '10:10 候選；10:15 未成立', '10:10 確認；10:15 自動視為成交退出'],
  answerIndex: 1,
  explanation: '10:10 只完成了一分鐘棒。十五分鐘棒在 10:15 收線後，最低為 100.8，低於第一棒高點 101，無法成立。本題也沒有成交證據。',
}, [barStates, luxAlgo],
'公允價值缺口（Fair Value Gap，FVG）在本篇是一個可重查的三棒形態。先選同一週期的連續三根已收線 K 棒。H 是最高價，L 是最低價，數字表示棒序。若 L3 > H1，多頭區間為 [H1, L3]；若 H3 < L1，空頭區間為 [H3, L1]。用影線極值，相等時寬度為零。第 3 棒尚未收線，只能標候選。這是本站的最小研究定義，完整交易模型還須另外定義背景與執行條件。');

addPractice('ict-event-rates', [{
  heading: '進階｜第 11 筆只看到第 7 根，怎麼報告？',
  paragraphs: [
    '沿用原圖的 10 筆完整觀察，已有 3 筆在十根內到遠端邊界。再加入第 11 筆。資料在第 7 根結束，且第 11 筆至此尚未到遠端。研究事件仍是「十根內完整回補」，第 11 筆先標未知。',
    '圖上的 3／10 仍是十筆完整觀察的比率。若問題改成全部 11 筆的結果，第 11 筆若最後沒回補，會是 3／11（約 27.3%）；若第 8 至第 10 根完整回補，會是 4／11（約 36.4%）。兩端是這 11 筆的可能結果，並未估計母體比例或信賴區間。',
    '反例｜如果第 11 筆在已取得的第 6 根就到遠端，十根內的回補事件已確定，即使第 8 至第 10 根仍未取得，全部 11 筆的事件比例也可定為 4／11。保留第 11 筆後續行情缺漏的標示，因為其他問題仍可能需要它。',
    'NIST／SEMATECH 的右設限（right censoring）概念，說明觀察可能結束在事件發生前。本篇借用它區分「到目前還沒發生」與「完整觀察期內沒發生」。真實研究也須說明為何停止追蹤；若停止原因與價位走法有關，完整觀察者可能和全體不同。',
  ],
}], {
  question: '10 筆完整觀察有 3 筆到遠端。第 11 筆只看到第 7 根，第 6 根已到遠端。問全部 11 筆有幾筆在十根內完整回補？',
  choices: ['約 36.4%（4／11）', '只能算 30%（3／10）', '一律視為未知'],
  answerIndex: 0,
  explanation: '第 6 根已到遠端，所以第 11 筆符合十根內完整回補。加上原本的 3 筆，事件比例為 4／11。第 8 至第 10 根缺漏仍須註記，以便查核其他事件。',
}, [censoring]);

const updates = read('reading/content-updates.json');
const entry = {
  id: 'content-batch80-20261213', collected: date, updated: date, timezone: 'Asia/Taipei',
  description: '補 FVG 跨週期收線與回補觀察未完成的算例，附三筆實讀英文選段及可核對來源。',
  articles: [], referencedArticles: ['ict-fvg', 'ict-event-rates'],
  sources: reviews.map(review => review.url),
  notes: ['兩篇沿用原圖與數字，增加進階反例和自測。實讀範圍、略過與日期查核見 docs/content-batch80.md。'],
};
updates.batches = [entry, ...updates.batches.filter(item => item.id !== entry.id)];
write('reading/content-updates.json', updates);
