/* Contextual annotations, checked against public English originals on 2026-10-28.
   This registry is educational metadata, never a market probability estimator. */
(() => {
  'use strict';
  const base='https://www.brookstradingcourse.com/';
  const course=(unit,slug,topic)=>({version:'Main · 共用 Price Action Fundamentals',unit,topic,url:base+'price-action-fundamentals/video-'+unit.toLowerCase()+'-'+slug+'/',relation:'相關主題補讀'});
  const courses={
    equation:course('30A','traders-equation-probability','交易者方程式與機率'),
    band:course('30E','traders-equation-probability','交易者方程式與機率：40–60 準則'),
    mtr:course('22A','major-trend-reversals','主要趨勢反轉'),
    flag:course('23A','final-flags','最後旗形'),
    breakout:course('15A','breakouts','突破'),
    follow:course('15B','breakouts','突破與後續跟進'),
    range:course('18A','trading-ranges','交易區間'),
    channel:course('16D','channels','通道：緊通道與寬通道'),
    count:course('09A','pullbacks-bar-counting','回檔與棒數計數'),
    stop:course('33A','protective-stops','保護停損')
  };
  const sources={
    statistics:{title:'Ask Al: Trading statistics & probabilities',url:base+'ask-al/trading-statistics-probabilities/',author:'Al Brooks',published:'2016-04-10；問答日期 2015-03-18',locator:'How do we determine probabilities',access:'已核對官方公開英文逐字稿；未宣稱觀看付費課。'},
    glossary:{title:'Glossary of terms for price action trading',url:base+'price-action-trading-terms-glossary/',author:'Al Brooks／Brooks Trading Course',published:'頁面未採用可確認的修訂日期',locator:'likely / probably / usually / unlikely',access:'本次由官方頁的公開搜尋索引文字核對詞條；直接讀取頁面受限。'},
    patterns:{title:'10 best price action trading patterns',url:base+'price-action/10-best-price-action-trading-patterns/',author:'Al Brooks',published:'2020-08-18',locator:'各卡標示的小節',access:'已核對官方公開英文文章；不是付費課逐字稿或書籍逐頁核對。'},
    ranges:{title:'Trading ranges – areas of confusion',url:base+'how-to-trade-manual/trading-ranges/',author:'Al Brooks',published:'2020-10-25',locator:'Most breakout attempts fail',access:'已核對官方公開英文文章。'},
    orders:{title:'Ask Al: Structuring limit and stop order trades',url:base+'ask-al/structuring-limit-stop-order-trades/',author:'Al Brooks',published:'2017-01-08；問答日期 2016-01-27',locator:'General rule for probability / Structure and manage your trade',access:'已核對官方公開英文逐字稿；文中的原圖語境不能移作本站合成圖的機率。'}
  };
  const brooks=(id,title,estimate,context,event,horizon,meaning,caution,source,locator,refs,extra={})=>({id,kind:'brooks',title,estimate,context,event,horizon,meaning,caution,source,locator,refs,...extra});
  const custom=(id,title,estimate,context,event,horizon,meaning,caution,article)=>({id,kind:'example',title,estimate,context,event,horizon,meaning,caution,article,refs:[]});
  const entries=[
    brooks('language','Brooks 的機率用語約定','至少 60%／至多 40%','限 Brooks 詞彙表明確列出的詞義。','likely、probably、usually：至少六成把握；unlikely：至多四成把握。','詞條本身沒有指定 K 棒數或交易目標。','這是作者的用語約定，並非新做的頻率測量。','先辨認詞語修飾哪個事件。「通常只有 40%」中的通常，不把 40% 改成至少 60%；其他作者的「通常」也不套用這份約定。','glossary','likely / probably / usually / unlikely',[courses.equation],{quote:'At least 60 percent certain. / At most 40 percent certain.',quoteZh:'至少六成把握／至多四成把握。'}),
    brooks('qualitative','沒有明確數字，就保留定性','未指定數值','原段只寫 often、sometimes，或未明定事件的 high probability。','仍需從該句上下文確認是續行、回測、形成波段，或交易獲利。','原文未提供，就標為未指定。','本輪核對來源沒有為 often、sometimes 設定通用百分比。','不把「有時」猜成 20%，也不把「較可靠」自動補成 60% 或 70%。這是本站編輯規則；遇到另一段有明確數值時，另附那一段的條件。','glossary','詞條範圍核對；缺少固定對應時不擅補',[courses.equation]),
    brooks('mtr40','新趨勢尚未明朗的早期反轉','通常僅 40%','在新趨勢明確之前，嘗試主要趨勢反轉的早期進場。','形成所期待的主要反轉／新趨勢。','此段未列固定觀察棒數、完整出場演算法。','作者指出：早進、緊停損通常伴隨低機率，即使型態外觀漂亮。','不是任意反轉棒、第二次進場或本站圖例都擁有 40% 勝率；不能自行補上「六根內先到 2R」。','patterns','Major trend reversals',[courses.mtr]),
    brooks('flag40','最後旗形：形成波段與小贏小輸','通常約 40%','最後旗形反轉，並採作者該段的波段成功標準。','達成波段；原文一般目標為至少十根、兩腿，報酬至少為風險兩倍。','至少十根、兩腿是一般波段目標，並非保證在第十根前完成。','其餘 60% 包含小贏與小輸，作者說通常互相抵銷。','不能把其餘 60% 改寫成全部停損，也不能把「十根兩腿」換成本站六根持有規則。','patterns','Final flags',[courses.flag,courses.equation]),
    brooks('confirmed60','等反轉方向出現強勢突破','往往 60% 或更高','反轉之後，等待新方向的強勢突破才進場。','形成可交易波段。','該段未列精確持有期限。','作者同時指出：此時停損較遠，風險報酬的交換條件改變。','保留「往往」與新方向突破的條件；不是保證、不適用所有收過前高的棒，也不表示能沿用早進場的緊停損。','patterns','Final flags',[courses.flag,courses.breakout]),
    brooks('range80','仍在交易區間內的突破嘗試','80% 失敗','事前辨認為交易區間，討論其上、下緣的突破嘗試。','向上或向下的突破嘗試失敗，回到區間行為。','公開段落未指定一律幾根內失敗。','這是市場慣性背景下的作者準則。','突破失敗不等於你的反向單先到目標；強勢有效突破出現後，需重判背景。不得拿 100% 減此數當成 PA_BREAKOUT_V1 的勝率。','ranges','Most breakout attempts fail',[courses.range,courses.breakout]),
    brooks('channel70','通道下緣突破後反轉的例子','約 70%（指引）','作者討論通道／楔形下破，尤其平行邊界、超賣的空頭通道案例。','下破失敗，反轉回通道上側。','文中通常一至五根開始反轉；所舉案例約十根才反轉。','作者明說此 70% 沒有經他測試，是個人指引。','一至五根不是到達上緣的保證期限。保留原文例外；不是所有通道或微台／BTC 的實測值。','statistics','How do we determine probabilities',[courses.channel],{quote:'Have I tested it? No. It’s just my guideline.',quoteZh:'我測試過它嗎？沒有。它只是我的指引。'}),
    brooks('follow80','強勢突破之後仍有跟進','可能約 80%','作者在機率問答中，以真正強勢突破對比一般模糊情況。','突破後出現 follow-through（同方向後續跟進）。','該句未指定固定棒數與目標距離。','原文把這個數字表達為近似估計。','跟進不等於扣成本獲利、先到 2R、形成全天單邊或一定達成量度目標；不能與區間突破失敗的 80% 混用。','statistics','How do we determine probabilities',[courses.follow]),
    brooks('channel75','多頭通道跌破趨勢線','75%','原文討論多頭通道／楔形與下側多頭趨勢線。','跌破多頭趨勢線。','該段未給統一計時期限。','事件是向下破線，不等同完整空頭趨勢。','不可改標「立刻放空有 75% 勝率」，也不與另一段通道反轉約 70% 取平均。兩者條件與事件不同。','patterns','Wedges: three pushes up or down',[courses.channel]),
    brooks('h2-quality','H2／L2：較高機率仍需背景','定性，未列百分比','順勢旗形中，逆勢嘗試兩次失敗，原趨勢有恢復理由。','原趨勢的延續。','該段只說往往快速移動，未給統一期限。','原文稱此為高機率延續型態，該段沒有給固定數字。','H2 名稱、第二根陽線或第二次觸發，都不能單獨換算成 60% 勝率。','patterns','High 2 bull flags and Low 2 bear flags',[courses.count]),
    brooks('band40-60','40–60 準則與「九成的棒」','40–60%；約 90% 的棒','一般通道或區間，與少數清楚的強勢突破相對。','40–60% 談多空交易假說；90% 談棒的情境占比，分母不同。','問答描述未來幾根；沒有一套可直接複製的固定停損停利。','原文另有「正確建構與管理下可能有九成獲利機會」的說法，條件不可刪。','不能把九成棒的占比或有條件的管理說法，標成本站任一訊號有 90% 勝率；也不表示小停損、遠目標能同時取得原文機率。','orders','General rule for probability / Structure and manage your trade',[courses.band,courses.stop]),
    custom('example-scalp80','十六贏、四輸的自編清單','80%（假設計數）','二十筆虛構練習，十六筆各賺 1 單位、四筆各虧 5。','此清單獲利筆數占比 16／20。','僅限指定二十筆，沒有市場期間。','毛損益 16−20＝−4；高勝率仍可虧損。','本站算例，不是 Brooks 型態統計，也不是任何策略的績效。','brooks-scalp-math'),
    custom('example-bayes','先辨認條件機率的分母','56.25% 與 60%（假設）','虛構百例：續行 30 例；其中 18 有 E；未續行中 14 也有 E。','P（續行｜E）＝18／32；P（E｜續行）＝18／30。','僅此分類表；原例未設定真實交易出場與市場期間。','56.25% 與 60% 的條件方向不同，不能互換。','E 不等於本站的強棒標籤；不是 Brooks 給的數字，也不是微台或 BTC 勝率。','pa3-bayes-evidence'),
    custom('example-wilson','樣本勝率與 Wilson 區間','70%；95% 方法涵蓋率','虛構 14／20、140／200；使用獨立同分布二元試驗近似。','計數勝率皆 70%；95% 是區間方法的長期涵蓋率。','各自二十筆、二百筆假設樣本，非市場期間。','區間分別約 48.1–85.5%、63.3–75.9%。','不能說未來有 95% 機率落入此區間；不是未來最低勝率、收益保證或 Brooks 的經驗機率。','pa3-winrate-uncertainty'),
    custom('example-agreement','兩位標記者的一致率','80%（一致率）','虛構二十張圖，十六張同標。','標記相同的圖占比 16／20。','這二十張圖，不是二十筆交易。','原始一致率未作機會校正。','不等於正確率、交易勝率或圖形預測機率；全部標不確定也能一致。','pa3-label-consistency'),
    custom('example-multiple','多次檢定的誤報算例','約 64.2%（假設）','二十個獨立、無真實效果的檢定，各用 5% 誤報率。','至少一個誤報：1−0.95²⁰。','一次進行這二十個假設檢定。','64.2% 依賴獨立及其他假設。','不是某策略的失敗率，也不是論文 PBO 的估計；本數字為本站自編算式。','pa3-research-register'),
    custom('example-shape','實體比例是外觀測量','81.8%／9.1%（棒形）','虛構 OHLC：100／110／99／109。','實體 9／振幅 11；收盤距最高 1／振幅 11。','僅這一根已完成示例棒。','表示棒形比例，不是在估計將來發生事件的機率。','不能把 81.8% 的實體誤稱 81.8% 勝率；研究門檻仍須另行驗證。','pp2-signal-gap'),
    custom('example-budget','風險百分比是預算限制','0.25%（預設）','自訂每筆計畫風險占帳戶權益的上限。','允許承擔的計畫損失金額占比。','該筆交易的計畫風險，不是未來成功事件。','這是本站的風控假設，並不估計圖形機率。','不是 Brooks 官方風險比例，也不代表最大實際損失一定受限於此值。','practice-risk-in-r')
  ];
  // Each binding identifies the existing passage; it adds no probability to synthetic bars.
  const bindings={
    'brooks-context-first':[{ref:'language',section:null},{ref:'band40-60',section:null}],
    'brooks-candle-evidence':[{ref:'follow80',section:null},{ref:'qualitative',section:3}],
    'brooks-breakout-test':[{ref:'range80',section:null},{ref:'follow80',section:null}],
    'brooks-pullback-language':[{ref:'h2-quality',section:1}],
    'brooks-order-intent':[{ref:'band40-60',section:null}],
    'brooks-scalp-math':[{ref:'example-scalp80',section:1},{ref:'band40-60',section:null}],
    'brooks-psychology-audit':[{ref:'qualitative',section:0}],
    'bp2-breakout-followthrough':[{ref:'follow80',section:0},{ref:'range80',section:4}],
    'bp2-trend-channel':[{ref:'channel75',section:0},{ref:'channel70',section:null}],
    'bp2-range-location':[{ref:'range80',section:0}],
    'bp2-failed-breakout':[{ref:'range80',section:null},{ref:'channel70',section:null}],
    'bp2-second-entry':[{ref:'h2-quality',section:3}],
    'bp2-reversal-evidence':[{ref:'mtr40',section:null},{ref:'confirmed60',section:null},{ref:'flag40',section:null}],
    'pa3-label-consistency':[{ref:'example-agreement',section:3}],
    'pa3-bayes-evidence':[{ref:'example-bayes',section:1}],
    'pa3-winrate-uncertainty':[{ref:'example-wilson',section:0}],
    'pa3-research-register':[{ref:'example-multiple',section:1}],
    'pp2-signal-gap':[{ref:'example-shape',section:0}],
    'practice-risk-in-r':[{ref:'example-budget',section:1}],
    'practice-context-hypothesis':[{ref:'qualitative',section:1}],
    'practice-tick-time-transfer':[{ref:'qualitative',section:null}],
    'louie-context-pairs':[{ref:'qualitative',section:null}],
    'louie-chart-notes':[{ref:'qualitative',section:null}],
    'louie-wait-cancel':[{ref:'qualitative',section:null}]
  };
  Object.assign(sources, {
    "bradMay2023": {
      "title": "Emini Odds Favor 2nd Leg Up to February High",
      "url": "https://www.brookstradingcourse.com/analysis/emini-odds-favor-2nd-leg-up/",
      "author": "Brad Wolff",
      "published": "2023-05-22",
      "access": "已實讀公開日線、五分鐘及盤中更新的指定段落。"
    },
    "bradDec2023": {
      "title": "Emini Likely to Test Friday’s Inside Bar High",
      "url": "https://www.brookstradingcourse.com/analysis/emini-likely-to-test-inside-bar-high/",
      "author": "Brad Wolff",
      "published": "2023-12-19；當日有作者更正留言",
      "access": "已實讀日線、五分鐘指定段落及作者更正。"
    },
    "quantdataHorizon": {
      "title": "Al Brooks price action, tested against 3,946 trading days",
      "url": "https://quantdata.uk/research/al-brooks-price-action-tested",
      "author": "Quant Data",
      "published": "2026-08-08（原頁引用欄日期）",
      "access": "已核對報告表與方法說明。刊登方營運相關 API；未取得逐事件資料或獨立重跑。"
    }
  });
  entries.push(...[
    {
      "id": "brad-may-second-leg",
      "kind": "market-commentary",
      "title": "Brad｜突破後偏向第二段上攻",
      "estimate": "較可能；未列百分比",
      "context": "2023-05-22 E-mini 日線，以先前兩棒突破為背景。",
      "event": "先前突破後再出現一段向上的走勢。",
      "horizon": "原日線段未訂以幾根 K 棒判定。盤中更新另外記時。",
      "meaning": "如回檔出現至少三根連續空頭趨勢棒，作者提高橫盤預期。",
      "caution": "保留條件和改判情境。沒有數字時維持定性；這是 Brad 的公開日報。",
      "source": "bradMay2023",
      "locator": "Emini daily chart",
      "refs": [],
      "checked": "2026-12-13"
    },
    {
      "id": "brad-dec-inside-high",
      "kind": "market-commentary",
      "title": "Brad｜一兩天內回測 4,779.25",
      "estimate": "回測預期；未列百分比",
      "context": "2023-12-19 E-mini 日線，前一日已上破週五內包棒。",
      "event": "接著回測週五內包棒高點 4,779.25。",
      "horizon": "接下來一兩天。",
      "meaning": "日報給了價位與大致期限；另有作者同日更正均線回測的說法。",
      "caution": "同篇另有五分鐘開盤趨勢的 20%，不應分配到這個日線價位。",
      "source": "bradDec2023",
      "locator": "Emini daily chart",
      "refs": [],
      "checked": "2026-12-13"
    },
    {
      "id": "brad-dec-opening-trend",
      "kind": "market-commentary",
      "title": "Brad｜五分鐘開盤趨勢是另一個事件",
      "estimate": "20%（作者估計）",
      "context": "同一篇 2023-12-19 日報的 E-mini 五分鐘開盤段落，作者傾向開盤先整理。",
      "event": "自開盤起形成趨勢。",
      "horizon": "限開盤情境；該句未明訂持續幾根或全天。",
      "meaning": "文字中的 20% 指這個開盤事件。",
      "caution": "原句未交代估計分母、系統規則或成本，不能改作日線回測的數字。",
      "source": "bradDec2023",
      "locator": "Emini 5-minute chart and what to expect today",
      "refs": [],
      "checked": "2026-12-13"
    },
    {
      "id": "quantdata-breakout-window",
      "kind": "reported-sample",
      "title": "Quant Data｜突破失敗比例隨觀察期限變化",
      "estimate": "52.0%／62.4%／69.7%（團隊自報樣本）",
      "context": "2010–2026 年 ES 日間五分鐘資料。依序觀察 5、10、20 根，各期限的事件分母不同。",
      "event": "在指定期限內按作者口徑判為區間突破失敗。",
      "horizon": "依序為 5、10、20 根棒；作者明列事件數會隨觀察期而變，非三次都使用 3,946 個事件。",
      "meaning": "方法頁另有每日首筆突破的盤別表，與此表口徑不同。",
      "caution": "本次核對的是公開報告，不把它視為 Brooks 原著的復現、獨立驗證或可交易策略。",
      "source": "quantdataHorizon",
      "locator": "The seven verdicts / The price-action claims fact-check",
      "refs": [],
      "checked": "2026-12-13"
    }
  ]);
  bindings['pa3-bayes-evidence'].push({ref:'brad-may-second-leg',section:null},{ref:'brad-dec-inside-high',section:null},{ref:'brad-dec-opening-trend',section:6});
  bindings['pa3-winrate-uncertainty'].push({ref:'quantdata-breakout-window',section:6});

  entries.find(e=>e.id==='qualitative').kind='editorial';
  // BEGIN BATCH109
  sources.capoJun2026 = {"title":"Bitcoin Suffers 20% Weekly Decline","url":"https://www.brookstradingcourse.com/analysis/bitcoin-suffers-20-weekly-decline/","author":"Joseph Capo","published":"2026-06-07","access":"實讀公開逐字稿中的週線及楔形頂機率段，未播放影片。"};
  entries.push({"id":"capo-btc-wedge-context","kind":"market-commentary","title":"Joseph Capo｜背景改變楔形頂反轉估計","estimate":"理想背景 70%–75%；該週線背景約 50%–60%（作者估計）","context":"以 Coinbase 報價觀察 BTC 週線；作者指出前段長期多頭趨勢的慣性仍強。","event":"形成楔形頂之後的反轉。","horizon":"文章未指定從哪一棒起算、反轉的定義門檻或驗證期限。","meaning":"作者先描述理想背景下的反轉可能，再把該圖的估計下修為較寬的範圍。","caution":"兩個估計均未附可重建的分母。保留原範圍及背景，避免改作五棒續行機率。","source":"capoJun2026","locator":"Transcript · Weekly Bitcoin chart / wedge top","refs":[],"checked":"2026-12-14"});
  bindings["pa3-bayes-evidence"].push({"ref":"capo-btc-wedge-context","section":7});
  // END BATCH109
  globalThis.AtlasProbabilityData={titles:{"pa3-bayes-evidence":"一根強棒如何改變看法：基礎機率與條件機率","pa3-winrate-uncertainty":"十四勝六敗代表什麼：勝率、樣本數與不確定性","pa3-research-register":"留下失敗版本：從多次回測挑出最好的一條，不算發現優勢","pa3-stop-execution":"停損觸發之後：價格保護與未成交風險如何取捨","pa3-session-contract":"同樣是十分鐘圖，為什麼不一樣：切棒、日盤與契約月份","pa3-podcast-to-hypothesis":"把名師訪談整理成研究筆記：經歷、方法與證據分開","pa3-label-consistency":"第二次進場標記不一致：先把定義寫清楚，再寫程式","pa3-anti-playbook":"從虧損案例建立拒絕清單：避免看結果才篩選","bp2-breakout-followthrough":"突破後的兩根棒：怎麼判斷延續或拒絕","bp2-trend-channel":"同樣創新高：緊通道與寬通道為何要分開讀？","bp2-range-location":"區間的邊緣與中段：相同訊號，剩餘空間不同","bp2-failed-breakout":"突破失敗的三個層次：退回、反向推進、再突破","bp2-second-entry":"第二次進場怎麼數：訊號棒、觸發棒與背景分開","bp2-reversal-evidence":"獲利了結還是趨勢反轉：從價格能看出什麼","pp2-structural-stop":"停損位置先由結構決定，再檢查一張是否負擔得起","pp2-target-trailing":"固定目標與追蹤停損：同一個進場，兩種出場規則","pp2-closed-higher-frame":"較高週期看背景，較低週期看觸發：先對齊兩個週期的時間","pp2-signal-gap":"強勢訊號棒之後跳空：用實際進場價重算計畫","pp2-time-exit":"突破後遲遲不走：何時用時間退出","pp2-intrabar-path":"同一根棒碰到停利又碰到停損：OHLC 看不出先後","licensed-support-resistance":"支撐與壓力：保留「被認為」的完整小節翻譯","brooks-context-first":"先讀背景，再讀訊號：怎麼記錄當下的判斷","louie-chart-notes":"看圖筆記：把已知事實與交易推論分開","practice-risk-in-r":"R 與部位大小：把停損距離換算成金額和股數","brooks-candle-evidence":"讀 K 棒：不要只看顏色與形態名稱","brooks-breakout-test":"突破之後怎麼讀：把事件與假說分開記錄","brooks-pullback-language":"回檔、反轉與第二次嘗試：先統一用語","brooks-order-intent":"訊號不等於成交：訂單卡要寫哪些欄位","brooks-scalp-math":"小賺多次就夠嗎：加入成本與大虧後再算一次","brooks-workspace-routine":"建立簡潔看盤工作區：先核對資料，再看圖","brooks-psychology-audit":"把交易心理寫成行為紀錄：記下時間、動作與當時資料","louie-context-pairs":"外觀相似的 K 棒，為何要分開比較","louie-wait-cancel":"等待與取消：替交易想法寫下條件與期限","louie-replay-audit":"遮住右側複盤：決策與結果分開評分","practice-discretion-audit":"人工判斷有沒有幫助：先把當時的理由記下來","practice-pattern-laboratory":"看見型態之後：用實驗簿寫下假說並驗證","practice-journal-before-after":"交易日誌：盤中預期與盤後結果分開寫","practice-tick-time-transfer":"ES 的成交筆數圖，為什麼不能直接搬成微台十分鐘規則","practice-replay-evidence":"看盤中影片時，先分清標圖、計畫與成交","practice-context-hypothesis":"先讀背景，再讀訊號：同一根強棒在三種背景下的讀法","practice-plan-not-stop-only":"交易計畫除了停損價，還要寫取消條件","licensed-price-forecasting":"價格預測的分類：一個開放教材小節的完整對照"},version:1,checked:'2026-10-28',sources,courses,entries,bindings,
    provenance:'Brooks 在公開問答說明：資料有多種來源，部分是主觀指引；圖形定義也涉及判斷。本頁僅核對列出的公開英文來源，未逐頁核對書籍、未觀看或重建付費課。',
    warning:'以下 Brooks 數字保留原作者情境與近似語氣，沒有本站實測樣本數、信賴區間或微台／BTC 校準。本站十分鐘 K 線圖例與六根、2R 規則均不得直接繼承這些數字。'};
})();
