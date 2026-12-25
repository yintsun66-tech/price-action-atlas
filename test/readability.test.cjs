const test=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const dist=path.resolve(__dirname,'../dist'),read=f=>fs.readFileSync(path.join(dist,f),'utf8'),guides=JSON.parse(read('reading/reading-guides.json'));
const context={AtlasReadingGuideData:guides};vm.runInNewContext(read('reading-guide.js'),context);
const articles=JSON.parse(read('reading/index.json')).articles.map(a=>JSON.parse(read('reading/articles/'+a.id+'.json')));
// Real 2330 daily bars; the lessons' worked numbers are recomputed from this file, not copied.
// The lessons quote the bars up to 12-22; the file may grow after that.
const tsmcFile=JSON.parse(read('reading/tsmc-2330-daily.json')),tsmc={...tsmcFile,bars:tsmcFile.bars.filter(bar=>bar.date<='2026-12-22')},tsmcDay=date=>tsmc.bars.find(bar=>bar.date==='2026-'+date),[bar21,bar22]=[tsmcDay('12-21'),tsmcDay('12-22')],priorClose=bar21.c-bar21.change;
// Highest and lowest price of a run of bars, and a figure's visible text.
const tsmcSpan=(from,to)=>tsmc.bars.filter(bar=>bar.date>='2026-'+from&&bar.date<='2026-'+to);
const topOf=bars=>Math.max(...bars.map(bar=>bar.h)),lowOf=bars=>Math.min(...bars.map(bar=>bar.l));
const figureText=id=>read('images/study/'+id+'.svg').replace(/<[^>]+>/g,'\n');
const FEE=0.001425,TAX=0.003,fmt=(v,d=0)=>v.toLocaleString('en-US',{minimumFractionDigits:d,maximumFractionDigits:d});
const roundTrip=(price,tax=TAX)=>price*(2*FEE+tax),perShare=(entry,stop)=>entry-stop+roundTrip(entry);
const lotNet=(entry,exit)=>1000*((exit-entry)-entry*FEE-exit*(FEE+TAX));
const E=v=>String(v).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
test('條件機率的四格、分母與資訊時點一致',()=>{
 const g=guides['pa3-bayes-evidence'];assert.equal(18+12+14+56,100);assert.equal(18/(18+14),0.5625);assert.equal(18/(18+12),0.6);assert.deepEqual(g.table.rows,[['續行','18／12','30'],['未續行','14／56','70'],['合計','32／68','100']]);assert.ok(g.check.answer.includes('資料可用後'));assert.ok(g.example.includes('未決或缺資料'));assert.ok(g.counterexample.includes('14 個'));assert.ok(read(g.figure.src).includes('56.25%'));
});
test('訂單流兩條路徑同末量但不同成交，缺資料不當未決或零值',()=>{
 assert.equal(100-60,40);assert.equal(100+20-80,40);assert.notEqual(0,80);
 const d=guides['flow-depth'],a=guides['flow-absorption'];assert.ok(d.check.answer.includes('成交量仍未知'));assert.ok(d.check.answer.includes('100＋20−80＝40'));assert.ok(a.check.answer.includes('資料足夠'));assert.ok(a.check.answer.includes('資料不足'));assert.ok(a.counterexample.includes('延長期限'));assert.ok(a.example.includes('不是 60% 機率'));
});
function original(a){return a.sections.map((s,i)=>'<section id="reader-section-'+i+'"><h2 id="reader-heading-'+i+'">'+s.heading+'</h2>'+s.paragraphs.map(p=>'<p>'+p+'</p>').join('')+'</section>').join('')+'<p class="reader-study-note">閱讀後</p>';}
test('全部閱讀單元顯示核心與練習，並保留每個原章節與原文',()=>{
 for(const a of articles){const result=context.AtlasReadingGuide.compose(original(a),a);assert.ok(result.includes('reader-focus'),a.id);for(const [i,s]of a.sections.entries()){assert.equal(result.split('id="reader-section-'+i+'"').length,2);for(const p of s.paragraphs)assert.ok(result.includes(p),a.id);}assert.ok(result.includes(E(a.keyPoints[0]))||guides[a.id],a.id);}
});
test('長文的進階層保留章節 ID，基礎層不收合',()=>{
 for(const id of ['flow-footprint','pp2-signal-gap']){const a=articles.find(a=>a.id===id),g=guides[id],result=context.AtlasReadingGuide.compose(original(a),a);assert.equal((result.match(/class="reader-advanced"/g)||[]).length,a.sections.length-g.advancedFrom);assert.ok(result.indexOf('id="reader-section-0"')<result.indexOf('class="reader-advanced"'));for(const part of g.check.answer.split('\n'))assert.ok(result.includes(part),part);}
});
test('範例算術與不同規則的差異可核對',()=>{
 assert.equal(180-120,60);assert.equal(120+180,300);assert.equal(100-200,-100);
 const plan=tsmcDay('11-27').c,open=tsmcDay('11-30').o,stop=tsmcDay('11-27').l-5,goal=tsmcDay('11-16').h;
 assert.deepEqual([(goal-plan)/(plan-stop),((goal-open)/(open-stop)).toFixed(2),open+2*(open-stop)],[3.4,'1.32',2415]);
 assert.ok(guides['pp2-signal-gap'].check.answer.includes('2,415'));
 // Cost-aware version: fee both sides, 0.3% tax on the sale.
 const riskAt=(entry,exit)=>entry-exit+entry*FEE+exit*(FEE+TAX),gainAt=(entry,exit)=>exit-entry-entry*FEE-exit*(FEE+TAX);
 const gapText=JSON.stringify(articles.find(item=>item.id==='pp2-signal-gap').sections.slice(5,7));
 for(const value of [fmt(riskAt(open,stop)*1000),fmt(gainAt(open,goal)*1000),fmt(riskAt(plan,stop)*1000),fmt(gainAt(plan,goal)*1000),fmt(riskAt(open,stop),1),fmt(riskAt(tsmcDay('12-18').o,tsmcDay('12-17').l-5),1)])assert.ok(gapText.includes(value),value);
 assert.equal((gainAt(open,goal)/riskAt(open,stop)).toFixed(2),'1.04');assert.equal((gainAt(plan,goal)/riskAt(plan,stop)).toFixed(2),'2.50');
 assert.ok(riskAt(open,stop)<110&&riskAt(tsmcDay('12-18').o,2055)>110&&tsmcDay('12-11').o<tsmcDay('12-10').l-5);
assert.ok(guides['flow-footprint'].check.answer.includes('−100'));
});
test('多義詞與術語不被無語境替換，英文原文仍可展開',()=>{
 const c={};vm.runInNewContext(read('chinese-data.js'),c);vm.runInNewContext(read('chinese.js'),c);
 assert.equal(c.AtlasZh.text('Last / Close / Delta / FVG'), 'Last / Close / Delta / FVG');
 assert.equal(c.AtlasZh.text('Delta',[{en:'Delta',zh:'主動買賣成交量差'}]),'Delta');
 assert.equal(c.AtlasZh.text('Market Cycle｜市場週期'),'市場週期');
 assert.equal(c.AtlasZh.text('likely、probably、usually'),'likely、probably、usually');
 assert.ok(c.AtlasZh.original('Last').includes('lang="en"'));
});
test('主線先於探索且路線收合，數量與日期一致',()=>{
 const html=read('index.html');assert.ok(html.indexOf('id="learning-map"')<html.indexOf('id="site-map"'));assert.ok(html.includes('reading-route-options'));assert.ok(html.includes('site-map-options'));assert.ok(html.includes('合計 '+JSON.parse(read('reading/figures.json')).figures.length+' 張原創整理圖'));assert.ok(!html.includes('閱讀庫更新：2026.10.29'));assert.ok(read('reader.js').includes('主線第 '));assert.ok(read('reader.js').includes('parent.open=true'));assert.ok(read('readability.css').includes('100dvh'));
});
test('FVG 自測只在收線後確認，圖表使用同一組邊界',()=>{
 const g=guides['ict-fvg'],first=tsmcDay('11-26'),third=tsmcDay('11-30');
 assert.deepEqual([first.h,third.l,third.l-first.h],[2170,2205,35]);
 assert.ok(g.example.includes('H1 = 2,170'));assert.ok(g.example.includes('L3 = 2,205'));
 // The middle bar's close is a trade inside the gap.
 assert.ok(tsmcDay('11-27').c>first.h&&tsmcDay('11-27').c<third.l);
 // 12/10 opens above the first bar's high and closes the day with a lower low: the candidate goes away.
 assert.ok(tsmcDay('12-10').o>tsmcDay('12-08').h&&tsmcDay('12-10').l<tsmcDay('12-08').h);
 assert.ok(g.check.answer.includes('不符合'));assert.ok(g.check.answer.includes('不能拿較早的 2,160，回頭補成確認或成交'));
 // Weekly third bar: the gap shrinks between Monday's close and Friday's close.
 const firstWeekLow=lowOf(tsmcSpan('11-30','12-04'));
 assert.deepEqual([firstWeekLow-tsmcDay('12-14').h,firstWeekLow-topOf(tsmcSpan('12-14','12-18'))],[125,40]);
 // Offsets: three bars back for the first bar, not two.
 assert.ok(tsmcDay('12-01').l>tsmcDay('11-27').h&&tsmcDay('12-01').l<tsmcDay('11-30').h);
 // A stricter rule needs the middle close beyond the first high; 11/23 fails it.
 assert.ok(tsmcDay('11-24').l>tsmcDay('11-20').h&&tsmcDay('11-23').c<tsmcDay('11-20').h);
 const svg=figureText('ict-fvg-geometry');for(const value of ['2,205','2,170','2,100','2,035'])assert.ok(svg.includes(value));
});
test('風險表的金額、分母及圖中完整數字一致',()=>{
 const g=guides['practice-risk-in-r'],stop=bar21.l-5,lot=perShare(bar21.c,stop)*1000;
 assert.equal(stop,2140);assert.equal(Math.round(lot),67841);assert.equal(Math.floor(250/lot),0);assert.equal(Math.floor(250/perShare(bar21.c,stop)),3);
 const net=lotNet(2195,2305);assert.equal(Math.floor(net),96672);assert.equal((net/55000).toFixed(2),'1.76');assert.equal((net/lot).toFixed(2),'1.42');
 for(const fact of ['96,672 元','1.76R','1.42 倍','原先 250 元預算不允許買一張'])assert.ok(g.check.answer.includes(fact),fact);
 assert.deepEqual(g.table.rows.map(row=>row[1]),['2,195 − 2,140 = 55 元','2,195 × 0.585% ≈ 12.84 元','55,000 + 12,841 = 67,841 元','100,000 × 0.25% = 250 元','整張 0 張；零股 250 ÷ 67.84 向下取整 = 3 股']);
 const svg=read(g.figure.src);assert.ok(svg.includes('2,195 ／ 2,140 元'));assert.ok(svg.includes('55,000 + 12,841 = 67,841 元'));assert.ok(!/<script|<image|https?:/.test(svg.replace('http://www.w3.org/2000/svg','')));
});
test('單棒兩種路徑具有相同OHLC，實體比例與結果機率分開',()=>{
 const shape=xs=>({o:xs[0],h:Math.max(...xs),l:Math.min(...xs),c:xs.at(-1)}),{o,h,l,c}=bar21;
 assert.deepEqual(shape([o,h,l,c]),{o,h,l,c});assert.deepEqual(shape([o,l,h,c]),{o,h,l,c});
 assert.deepEqual([h-l,c-o,h-c,o-l],[55,35,5,15]);assert.equal(Math.round((c-o)/(h-l)*100),64);
 assert.ok(guides['brooks-candle-evidence'].check.answer.includes('外觀比例不是勝率'));
});
test('通道與位置例題的距離由台積電日線算出，障礙與停損結果都寫明',()=>{
 const channel=guides['bp2-trend-channel'],range=guides['bp2-range-location'];
 const firstRise=tsmcDay('11-24').h-tsmcDay('11-23').l,pullback=tsmcDay('11-24').h-tsmcDay('11-25').l;
 assert.deepEqual([firstRise,pullback,(pullback/firstRise*100).toFixed(1)],[260,210,'80.8']);
 assert.equal(tsmcDay('12-17').h-tsmcDay('12-18').l,0);
 assert.ok(channel.table.rows[2][2].includes('80.8%'));
 const [low,high]=[lowOf(tsmcSpan('11-16','12-02')),topOf(tsmcSpan('11-16','12-02'))],middle=(low+high)/2;
 assert.deepEqual([low,high,middle],[1970,2350,2160]);
 // Each edge was tested on two different days before the range is drawn.
 assert.equal(tsmcSpan('11-16','12-02').filter(bar=>bar.h===high).length,2);
 assert.equal(tsmcSpan('11-16','12-02').filter(bar=>bar.l===low).length,2);
 const a=tsmcDay('12-14').o,b=tsmcDay('12-18').o,gap=tsmcDay('12-10').l;
 assert.deepEqual([middle-a,middle-b,gap-a],[115,5,65]);
 assert.ok(topOf(tsmcSpan('12-11','12-11'))<gap&&b>gap);
 assert.deepEqual([(gap-a)/50,(middle-a)/50,(high-b)/50],[1.3,2.3,3.9]);
 assert.equal(tsmcDay('12-15').l,a-50);assert.equal(tsmcDay('12-18').l,b-50);
 assert.ok(range.check.answer.includes('沒有證明會到價或能成交'));assert.ok(guides['louie-chart-notes'].check.answer.includes('不能把 2,145 填回 12/21'));
});
test('第一階段例題覆蓋與使用者已讀不同，不寫入筆記或偷加已讀',()=>{
 const c={AtlasReadingGuideData:guides};vm.runInNewContext(read('site-maps-data.js'),c);vm.runInNewContext(read('site-maps.js'),c);
 const records={'brooks-context-first':{read:false,note:'保留筆記'}},before=JSON.stringify(records),m=c.AtlasSiteMaps.model(articles,records),html=c.AtlasSiteMaps.stageHTML(m.stages[0]);assert.equal(m.done,0);assert.ok(html.includes('每篇都有例題、反例與答案。'));assert.ok(html.includes('0 / 3 已讀'));assert.equal(JSON.stringify(records),before);
 const progress=JSON.parse(read('reading/editorial-progress.json'));assert.equal(progress.reviewed.length,articles.length);assert.equal(progress.pending.length,0);assert.equal(progress.core.reviewed.length,18);assert.equal(progress.core.pending.length,0);assert.equal(new Set([...progress.reviewed,...progress.pending]).size,articles.length);
});
test('每個例題的圖與延伸入口都可追溯至現有文章或來源卡',()=>{
 const ids=new Set(articles.map(a=>a.id)),cards=new Set(JSON.parse(read('reading/community.json')).items.map(c=>c.id));for(const [id,g]of Object.entries(guides)){assert.ok(ids.has(id));for(const r of g.related||[])assert.ok(ids.has(r.id));for(const s of g.sourceCards||[])assert.ok(cards.has(s.id));if(g.figure)assert.ok(fs.existsSync(path.join(dist,g.figure.src)));}
});
test('教材來源連結對應已有閱讀紀錄的去重來源', () => {
 const context = {};
 vm.runInNewContext(read('chinese-data.js'), context);
 const index = JSON.parse(read('translation/index.json'));
 const byId = new Map(index.sources.map(source => [source.id, source]));
 for (const [article, links] of Object.entries(context.AtlasArticleSourceLinks)) {
  const original = JSON.parse(read('reading/articles/' + article + '.json')).sources;
  for (const [slot, id] of Object.entries(links)) {
   const source = byId.get(id);
   assert.ok(source && !['pending', 'unavailable'].includes(source.status));
   const detail = JSON.parse(read('translation/' + source.chunk)).find(item => item.id === id);
   assert.ok(detail.locations.some(location => location.kind === 'article-source' && location.id === article && location.index === Number(slot)));
   assert.ok(original[slot].url);
  }
 }
 const links = context.AtlasArticleSourceLinks;
 assert.equal(links['pa3-session-contract'][0], links['school-market-fit'][1]);
 assert.equal(byId.get(links['pa3-winrate-uncertainty'][0]).status, 'body-summary');
 assert.equal(byId.get(links['pa3-research-register'][0]).status, 'excerpt-summary');
});
test('收線和資料可用時點分開，候選帳本收合不藏掉延遲限制',()=>{
 const g=guides['pp2-closed-higher-frame'],a=articles.find(a=>a.id==='pp2-closed-higher-frame');
 assert.ok(g.check.question.includes('12/11 晚上 20:00'));assert.ok(g.check.answer.includes('12/12 05:21'));assert.equal(g.advancedFrom,6);
 const html=context.AtlasReadingGuide.compose(original(a),a);assert.equal((html.match(/class="reader-advanced"/g)||[]).length,a.sections.length-g.advancedFrom);
 assert.ok(html.indexOf('id="reader-section-5"')<html.indexOf('class="reader-advanced"'));
 const timeline=figureText('pp2-closed-higher-frame-map');for(const value of ['12/11 13:30','12/12 05:20','12/12 05:21'])assert.ok(timeline.includes(value),value);
 const check=a.caseQuiz.find(item=>item.question.includes('12/13 週日'));
 assert.ok(check);assert.ok(check.choices[check.answerIndex].includes('乙若還要求新增下一根'));
 // Weekly closes and the daily trigger the weekly filter keeps out.
 const week=(from,to)=>tsmcSpan(from,to).at(-1).c;
 assert.deepEqual([week('11-16','11-20'),week('11-23','11-27'),week('11-30','12-04'),week('12-07','12-11')],[2000,2180,2260,2010]);
 assert.ok(tsmcDay('12-17').c>tsmcDay('12-16').h&&week('12-07','12-11')<week('11-30','12-04'));
});
test('兩次真實突破：隔天收盤位置不同，新成交後風險及空間重算',()=>{
 const g=guides['bp2-breakout-followthrough'],edgeA=topOf(tsmcSpan('11-25','11-27')),edgeB=topOf(tsmcSpan('12-08','12-18'));
 assert.deepEqual([edgeA,edgeB],[2180,2165]);
 assert.ok(tsmcDay('11-30').c>edgeA&&tsmcDay('12-01').l>edgeA&&tsmcDay('12-21').c>edgeB&&tsmcDay('12-22').c<edgeB);
 const entry=tsmcDay('12-02').o,stop=tsmcDay('11-30').l-5,barrier=tsmc.months[0].h;
 assert.deepEqual([entry-stop,barrier-entry,(55/140).toFixed(2)],[140,55,'0.39']);
 assert.ok(g.check.answer.includes('140 元'));assert.ok(g.check.answer.includes('55 元'));
 const svg=figureText('bp2-breakout-followthrough-evidence');
 for(const value of [edgeA,edgeB,tsmcDay('11-30').c,tsmcDay('12-01').l,tsmcDay('12-21').c,tsmcDay('12-22').c])assert.ok(svg.includes(fmt(value)),value);
 const a=articles.find(item=>item.id==='bp2-breakout-followthrough');
 // Same close, different second column: 11/30 traded back below 2,230, 12/01 did not.
 const line=topOf(tsmcSpan('11-18','11-27'));
 assert.equal(line,2230);assert.equal(tsmcDay('11-30').c,tsmcDay('12-01').c);
 assert.ok(tsmcDay('11-30').l<line&&tsmcDay('12-01').l>line);
 assert.match(a.caseQuiz[3].explanation,/2,205 低於 2,230/);
 // Inside bar on 12/03; the outside-close rule only fails on 12/07.
 const [p,i]=[tsmcDay('12-02'),tsmcDay('12-03')];assert.ok(i.h<=p.h&&i.l>=p.l);
 assert.deepEqual(['12-03','12-04','12-07'].map(day=>tsmcDay(day).c>line),[true,true,false]);
});
test('第二次計數保留候選、觸發及成交差別，價格與日線相同',()=>{
 const g=guides['bp2-second-entry'];assert.equal(g.table.rows.length,6);
 const pullback=tsmcSpan('12-03','12-10');
 // A new attempt is a bar whose high passes the previous bar's high.
 const attempts=pullback.slice(1).filter((bar,i)=>bar.h>pullback[i].h).map(bar=>bar.date);
 assert.deepEqual(attempts,['2026-12-04','2026-12-10']);
 pullback.forEach((bar,i)=>assert.equal(g.table.rows[i][1],fmt(bar.h)+' ／ '+fmt(bar.l)));
 assert.ok(g.check.answer.includes('12/09 只是候選參考棒'));assert.ok(g.check.answer.includes('不是帳戶成交回報'));
 const entry=tsmcDay('12-09').h+5,stop=tsmcDay('12-09').l-5,barrier=tsmcDay('11-27').h,open=tsmcDay('12-10').o;
 assert.deepEqual([entry-stop,barrier-entry,open-stop,barrier-open],[45,40,65,20]);
 assert.ok(tsmcDay('12-11').o<stop);
 // Two up candles in a row whose highs still fall are not a second attempt.
 const [x,y]=[tsmcDay('12-08'),tsmcDay('12-09')];assert.ok(x.c>x.o&&y.c>y.o&&y.h<x.h);
 const svg=figureText('bp2-second-entry-table');for(const value of ['2,335','2,160'])assert.ok(svg.includes(value));
});
test('價格取整、張數下捨及停損後損失對帳，既有初始風險不回填',()=>{
 const lot=entry=>perShare(entry,2140)*1000,budget=140000,lots=entry=>Math.min(2,Math.floor(budget/lot(entry)));
 assert.deepEqual([2195,2215,2200].map(entry=>Math.round(lot(entry))),[67841,87958,72870]);assert.deepEqual([2195,2215,2200].map(lots),[2,1,1]);assert.equal(Math.floor(60000/lot(2195)),0);
 // 未取整的參考價會誤算成兩張。
 const rawEntry=bar21.c*1.001,rawStop=bar21.l*0.998;assert.equal(rawStop.toFixed(2),'2140.71');assert.equal(Math.ceil(rawEntry/5)*5,2200);assert.equal(Math.floor(rawStop/5)*5,2140);assert.equal(Math.floor(budget/(1000*perShare(rawEntry,rawStop))),2);
 const first=-lotNet(2195,bar22.l),second=-lotNet(2195,bar22.c);
 assert.equal(Math.round(first),72575);assert.equal(Math.floor(second),62619);assert.equal(Math.round(first+second),135195);
 const g=guides['pp2-structural-stop'];assert.ok(g.check.answer.includes('145,150'));assert.ok(g.check.answer.includes('來回成本只計一次'));assert.ok(g.counterexample.includes('買得起'));
 const article=articles.find(a=>a.id==='pp2-structural-stop');const splitFill=article.caseQuiz.find(quiz=>quiz.explanation.includes('合計約 135,195'));assert.ok(splitFill.choices[splitFill.answerIndex].includes('仍剩一張'));assert.ok(splitFill.explanation.includes('合計約 135,195'));
});
test('候選A的取消與B的期限分開，期限不含結束點且不回填成交',()=>{
 const g=guides['louie-wait-cancel'];assert.ok(g.example.includes('A 與 B 不混為同一條歷史'));
 // Valid through the 12/01 close; 12/02 is outside, whatever the price does.
 const valid=date=>date>='11-27'&&date<='12-01';assert.deepEqual(['11-30','12-01','12-02'].map(valid),[true,true,false]);
 assert.ok(tsmcDay('11-30').c>topOf(tsmcSpan('11-25','11-27')));assert.equal(tsmcDay('12-02').o,2340);
 assert.ok(g.check.answer.includes('另建新候選'));assert.ok(g.check.answer.includes('沒有任何已成交紀錄'));
});
test('停損觸發、價格R與限價未成交保持不同協定，基礎層保留限制',()=>{
 const g=guides['pa3-stop-execution'],a=articles.find(a=>a.id==='pa3-stop-execution');
 const entry=tsmcDay('12-10').o,stop=tsmcDay('12-09').l-5,open=tsmcDay('12-11').o;
 assert.deepEqual([entry,stop,open,((entry-open)/(entry-stop)).toFixed(2)],[2160,2095,2010,'2.31']);
 assert.ok(g.check.answer.includes('先查委託有沒有送出、被接受'));assert.ok(g.check.answer.includes('部位可能還在'));
 const h=context.AtlasReadingGuide.compose(original(a),a);assert.equal((h.match(/class="reader-advanced"/g)||[]).length,a.sections.length-guides[a.id].advancedFrom);
 assert.ok(h.indexOf('id="reader-section-4"')<h.indexOf('class="reader-advanced"'));
 // Same day, two trigger sources: the low passes 1,970, the close does not.
 const trigger=a.caseQuiz.find(quiz=>quiz.question.startsWith('另一張賣出停損價'));
 assert.ok(tsmcDay('12-16').l<tsmcDay('11-20').l&&tsmcDay('12-16').c>tsmcDay('11-20').l);
 assert.ok(trigger.choices[trigger.answerIndex].includes('看收盤價未達'));
 const svg=figureText('stop-trigger-versus-fill');assert.ok(svg.includes('150 ÷ 65 ≈ 2.31R'));assert.ok(svg.includes('可能仍然持有'));
 // Limit models on the 12/22 low: 2,135 is touched only, 2,140 is traded through by one tick.
 const low=tsmcDay('12-22').l;assert.deepEqual([2135,2140].map(limit=>[low<=limit,low<=limit-5]),[[true,false],[true,true]]);
});
test('契約尾段與尚未收線分開，六階段例題不改已讀',()=>{
 assert.equal((13*60+45)-(8*60+45),300);assert.equal((13*60+30)-(8*60+45),285);assert.equal(Math.floor(285/10),28);assert.equal(285%10,5);assert.ok(guides['pa3-session-contract'].check.answer.includes('前者是已結束但截短'));const c={AtlasReadingGuideData:guides};vm.runInNewContext(read('site-maps-data.js'),c);vm.runInNewContext(read('site-maps.js'),c);const m=c.AtlasSiteMaps.model(articles,{});for(const s of m.stages){const h=c.AtlasSiteMaps.stageHTML(s);assert.ok(h.includes('每篇都有例題、反例與答案。'));assert.equal(s.done,0);}
});
test('相同六筆逐筆資料按筆數及分鐘分組，08:55邊界歸新棒且量守恆',()=>{
 const {trades,aggregate,countBars,timeBars}=require('../scripts/tick-time-figure.cjs');
 assert.deepEqual(countBars,[{o:100,h:101,l:99,c:99,v:10},{o:102,h:103,l:98,c:103,v:9}]);
 const from=t=>t.time<'08:55:00';assert.deepEqual(timeBars,[aggregate(trades.filter(from)),aggregate(trades.filter(t=>!from(t)))]);
 assert.deepEqual(timeBars,[{o:100,h:102,l:99,c:102,v:14},{o:98,h:103,l:98,c:103,v:5}]);
 assert.equal(countBars.reduce((n,b)=>n+b.v,0),timeBars.reduce((n,b)=>n+b.v,0));assert.notEqual(trades.length,19);
 const sec=t=>t.split(':').map(Number).reduce((n,v)=>n*60+v,0);assert.equal(sec(trades[2].time)-sec(trades[0].time),2);assert.equal(sec(trades[5].time)-sec(trades[3].time),1139);
 const shown=guides['practice-tick-time-transfer'].figure,drawn=read(shown.src);assert.match(shown.caption,/不是平台的選項/);for(const text of ['第 1 根收 99','第 1 根收 102','量 10','量 9','量 14','量 5'])assert.ok(drawn.includes(text),text);
});
test('四流派共用資料時不能把缺少的訂單流變成獨立確認',()=>{
 const g=guides['school-market-fit'];assert.equal(g.table.rows.length,4);assert.ok(g.check.answer.includes('Delta'));assert.ok(g.counterexample.includes('四份獨立證據'));assert.ok(g.example.includes('成交量的算法還沒核對'));assert.ok(g.table.rows[1][1].includes('量能未核對'));
});
test('同一候選日誌追加而不覆寫，無成交的損益不適用',()=>{
 const g=guides['practice-journal-before-after'];assert.ok(g.example.includes('2330:20261221:D:LONG:v1'));assert.ok(g.check.answer.includes('不適用'));assert.ok(g.counterexample.includes('重新整理'));assert.ok(g.example.includes('2,145'));assert.ok(g.check.answer.includes('成交'));
});
test('Wilson同勝率區間用未取整數值計寬度，成本例不重複扣除',()=>{
 const {wilson,samples}=require('../scripts/wilson-figure.cjs');const [a,b]=samples;
 assert.equal(a.p,b.p);assert.equal((a.lower*100).toFixed(1),'48.1');assert.equal((a.upper*100).toFixed(1),'85.5');assert.equal((b.lower*100).toFixed(1),'63.3');assert.equal((b.upper*100).toFixed(1),'75.9');assert.equal((a.width*100).toFixed(1),'37.3');assert.equal((b.width*100).toFixed(1),'12.6');assert.ok(b.width<a.width);
 assert.ok(Math.abs(wilson(0,20).lower)<1e-12);assert.ok(Math.abs(wilson(20,20).upper-1)<1e-12);assert.throws(()=>wilson(21,20));assert.throws(()=>wilson(0,0));assert.ok(Math.abs(0.7*0.5-0.3-0.1+0.05)<1e-12);
 const g=guides['pa3-winrate-uncertainty'];assert.ok(g.check.answer.includes('成本另扣一次'));assert.ok(g.counterexample.includes('95% 機率'));assert.ok(read(g.figure.src).includes('圓點是觀察比例'));
});
test('至少一個誤報與PBO分開，改名不清除保留資料使用歷史',()=>{
 assert.equal(((1-0.95**20)*100).toFixed(1),'64.2');const g=guides['pa3-research-register'];assert.equal(g.table.rows.length,3);assert.ok(g.table.rows[2][1].includes('DEMO-H-v1'));assert.ok(g.counterexample.includes('R03'));assert.ok(g.check.answer.includes('並未實作回測過度配適機率（PBO）或 CSCV'));assert.ok(g.check.answer.includes('已看過的 H'));
});

test('首頁近期教材與資料紀錄一致，舊入口可展開',()=>{
 const html=read('index.html');
 const block=html.match(/<!-- ATLAS_RECENT_UPDATES_START -->([\s\S]*?)<!-- ATLAS_RECENT_UPDATES_END -->/)[1];
 const revisions=JSON.parse(read('reading/content-updates.json')).batches
  .filter(batch=>batch.updated&&batch.description).sort((a,b)=>b.updated.localeCompare(a.updated)).slice(0,6);
 assert.equal((block.match(/<li>/g)||[]).length,revisions.length);
 let previous=-1;
 for(const revision of revisions){
  const next=block.indexOf(E(revision.description));
  assert.ok(next>previous,revision.id);
  assert.ok(block.slice(0,next).includes('datetime="'+revision.updated+'"'),revision.id);
  previous=next;
 }
 assert.ok(html.includes('<details class="atlas-older-updates"><summary>早期教材入口</summary>'));
});

test('跨 CVD 重置使用同棒開收，逐單篩選仍保留按價總量', () => {
  const opens = [0, 0, -20];
  const closes = [60, -20, -10];
  assert.deepEqual(closes.map((close, i) => close - opens[i]), [60, -20, 10]);
  assert.equal(closes[1] - closes[0], -80);

  const orders = [[2, 2, 2, 2], [3, 2, 2, 1]];
  assert.deepEqual(orders.map(sizes => sizes.reduce((sum, size) => sum + size, 0)), [8, 8]);
  assert.deepEqual(orders.map(sizes => sizes.filter(size => size >= 3)), [[], [3]]);

  const footprint = articles.find(article => article.id === 'flow-footprint').caseQuiz
    .find(item => item.question.startsWith('前一棒 CVD 收'));
  assert.match(footprint.choices[footprint.answerIndex], /−20.*同一棒開值/);
  assert.match(footprint.explanation, /−80/);
  assert.match(read('images/study/cvd-reset-open-close.svg'), /−20 − 0＝−20/);

  const depth = articles.find(article => article.id === 'flow-depth').caseQuiz
    .find(item => item.question.startsWith('按價欄顯示 8 口'));
  assert.match(depth.choices[depth.answerIndex], /逐單欄空白.*8 口/);
  assert.match(depth.explanation, /2＋2＋2＋2＝8/);
  assert.match(read('images/study/depth-small-orders-filter.svg'), /3 ＋ 2 ＋ 2 ＋ 1/);
});

test('威科夫量價比較棒幅，突破跟進比較外側收盤，兩者都不讓量代替價格', () => {
  const effort = articles.find(article => article.id === 'wyckoff-effort');
  const text = effort.sections.map(section => section.paragraphs.join('')), wan = bars => fmt(Math.round(bars.reduce((sum, bar) => sum + bar.shares, 0) / 1e4));
  assert.deepEqual([wan(tsmcSpan('12-10','12-11')), wan(tsmcSpan('12-08','12-09'))], ['6,805', '6,936']);
  assert.deepEqual([tsmcDay('12-09').c - tsmcDay('12-11').c, tsmcDay('12-07').c - tsmcDay('12-09').c], [110, 20]);
  for (const value of ['6,805', '6,936']) assert.ok(text[1].includes(value));
  const relative = day => { const at = tsmc.bars.indexOf(tsmcDay(day)); return tsmcDay(day).shares / (tsmc.bars.slice(at - 5, at).reduce((sum, bar) => sum + bar.shares, 0) / 5); };
  assert.deepEqual(['11-27', '12-16', '12-08', '12-11'].map(day => relative(day).toFixed(2)), ['0.70', '1.26', '1.23', '1.24']);
  const height = day => tsmcDay(day).h - tsmcDay(day).l;
  assert.deepEqual(['11-20', '12-15', '12-08', '12-11'].map(height), [90, 20, 45, 35]);
  assert.equal(tsmcDay('11-20').c, tsmcDay('12-15').c);
  assert.match(figureText('wyckoff-same-relative-volume-results'), /1\.23 倍[\s\S]*1\.24 倍/);

  const breakout = articles.find(article => article.id === 'bp2-breakout-followthrough');
  const ratio = (from, to) => (tsmcDay(to).shares / tsmcDay(from).shares * 100).toFixed(1) + '%';
  assert.deepEqual([ratio('11-30', '12-01'), ratio('12-21', '12-22')], ['59.8%', '82.2%']);
  const section = breakout.sections.find(item => item.heading.includes('量都縮小'));
  for (const value of ['59.8%', '82.2%', '6,730 萬股', '4,025 萬股', '2,884 萬股', '2,371 萬股']) {
    assert.ok(section.paragraphs[0].includes(value), value);
    assert.ok(figureText('breakout-same-volume-close-side').includes(value), value);
  }
  assert.equal(Math.round(tsmcDay('11-30').shares / 1e4), 6730);
  assert.equal(Math.round(tsmcDay('12-22').shares / 1e4), 2371);
});

test('內外區間各有上緣；週線的結果不回填到較早的日線', () => {
  const inner = topOf(tsmcSpan('11-25', '11-27')), outer = topOf(tsmcSpan('11-16', '11-27'));
  assert.deepEqual([inner, outer], [2180, 2350]);
  const close = tsmcDay('11-30').c;
  assert.deepEqual([close - inner, outer - close, outer - inner], [100, 70, 170]);
  assert.ok(tsmcDay('12-02').h === outer && tsmc.bars.filter(bar => bar.date > '2026-11-30').every(bar => bar.c <= outer));
  const range = articles.find(article => article.id === 'bp2-range-location');
  assert.match(range.caseQuiz.find(quiz => quiz.question.startsWith('小區間上緣 2,180，大區間')).explanation, /2,180 ＜ 2,280 ＜ 2,350/);
  assert.match(figureText('range-inner-and-outer-close'), /距外框上緣 70 元/);

  const contextArticle = articles.find(article => article.id === 'brooks-context-first');
  assert.ok(tsmcDay('11-30').c > inner && tsmcSpan('11-30', '12-04').at(-1).c > inner);
  assert.match(contextArticle.caseQuiz.find(quiz => quiz.question.includes('這根週線要到 12/04 才收')).explanation, /此時週線尚未結束/);
  assert.match(figureText('context-event-time-nested-range'), /週線未完成/);
});

test('紐約折返用 UTC 分出兩次 01:30，跳時不會增加切棒長度', () => {
  const timeAt = (instant, timeZone) => new Intl.DateTimeFormat('en-GB', {
    timeZone, hour: '2-digit', minute: '2-digit', hourCycle: 'h23'
  }).format(new Date(instant));
  const fall = ['2026-11-01T05:30:00Z', '2026-11-01T06:30:00Z'];
  assert.deepEqual(fall.map(time => timeAt(time, 'America/New_York')), ['01:30','01:30']);
  assert.deepEqual(fall.map(time => timeAt(time, 'Asia/Taipei')), ['13:30','14:30']);
  assert.equal(Date.parse(fall[1]) - Date.parse(fall[0]), 60 * 60_000);
  const spring = ['2026-03-08T06:50:00Z', '2026-03-08T07:00:00Z'];
  assert.deepEqual(spring.map(time => timeAt(time, 'America/New_York')), ['01:50','03:00']);
  assert.deepEqual(spring.map(time => timeAt(time, 'Asia/Taipei')), ['14:50','15:00']);
  assert.equal(Date.parse(spring[1]) - Date.parse(spring[0]), 10 * 60_000);
  const liquidity = articles.find(article => article.id === 'ict-liquidity');
  const session = articles.find(article => article.id === 'pa3-session-contract');
  assert.match(liquidity.caseQuiz.find(item => item.question.includes('紐約 01:30 有兩筆')).explanation, /05:30 與 06:30.*13:30 與 14:30/);
  const springQuiz = session.caseQuiz.find(item => item.question.includes('UTC 06:50 與 07:00'));
  assert.match(springQuiz.explanation, /06:50 至 07:00.*逐分鐘核對 UTC/);
  assert.match(read('images/study/new-york-fall-back-twice.svg'), /05:30.*13:30/);
  assert.match(read('images/study/new-york-spring-gap-utc.svg'), /06:50 → 07:00/);
});

test('日報估計與外部樣本各自顯示來源、時間與分母', () => {
  const document = { querySelector: () => null };
  const context = { document, URL };
  vm.runInNewContext(read('reading/probabilities.js'), context);
  vm.runInNewContext(read('reader-probabilities.js'), context);
  const data = context.AtlasProbabilityData;
  const notes = new Map(data.entries.map(entry => [entry.id,entry]));
  assert.equal(notes.get('brad-dec-inside-high').estimate, '回測預期；未列百分比');
  assert.match(notes.get('brad-dec-opening-trend').estimate, /^20%/);
  assert.match(notes.get('quantdata-breakout-window').horizon, /事件數會隨觀察期而變/);
  assert.equal(notes.get('range80').checked ?? data.checked, '2026-10-28');
  assert.equal(notes.get('brad-dec-opening-trend').checked, '2026-12-13');
  const event = articles.find(article => article.id === 'pa3-bayes-evidence');
  const sample = articles.find(article => article.id === 'pa3-winrate-uncertainty');
  assert.match(context.AtlasProbabilities.inline(event, event.sections.findIndex(section=>section.heading.includes('同一篇日報'))), /歷史日報.*20%/);
  assert.match(context.AtlasProbabilities.inline(sample, sample.sections.findIndex(section=>section.heading.includes('觀察 5、10、20 棒'))), /第三方歷史樣本/);
  assert.match(context.AtlasProbabilities.render(event), /核對 2026-12-13/);
  assert.match(context.AtlasProbabilities.inline(event, event.sections.length - 1), /70%–75%.*50%–60%/);
  assert.equal(notes.get('capo-btc-wedge-context').refs.length,0);
  const figures = JSON.parse(read('reading/figures.json')).figures;
  assert.equal(figures.find(figure => figure.id === 'probability-brad-two-events').synthetic,false);
  assert.equal(figures.find(figure => figure.id === 'failure-window-same-cohort').synthetic,true);
});

test('逐步回放的題目不提前揭露，收盤資料不補造開高低',()=>{
 const practiceContext={};
 vm.runInNewContext(read('reader-practice.js'),practiceContext);
 const practice=practiceContext.AtlasPractice;
 const candles=articles.find(a=>a.id==='bp2-failed-breakout');
 const closes=articles.find(a=>a.id==='community-failed-followthrough');
 const candleStart=practice.render(candles),closeStart=practice.render(closes);
 assert.match(candleStart,/已揭露 5 \/ 17 根/);
 assert.doesNotMatch(candleStart,/data-visible-bar="6"|12\/07 收 2,140|12\/21 收 2,195/);
 // Every question waits for its bar, so nothing later is given away at the start.
 assert.ok(candles.caseQuiz.every(quiz=>Number.isInteger(quiz.afterBar)));
 assert.deepEqual(candles.caseQuiz.map(quiz=>quiz.afterBar),[...candles.caseQuiz.map(quiz=>quiz.afterBar)].sort((x,y)=>x-y));
 assert.match(closeStart,/已揭露 9 \/ 13 點/);
 assert.match(closeStart,/台積電真實收盤價折線/);
 assert.match(closeStart,/<polyline /);
 assert.doesNotMatch(closeStart,/<rect|OHLC|收 2,120|收 2,010/);
 assert.match(practice.chartHTML(closes.chartCase,11),/2026-12-09：收 2,120/);
 assert.doesNotMatch(practice.chartHTML(closes.chartCase,11),/2026-12-11/);
 closes.chartCase.closes.forEach((price,i)=>assert.equal(price,tsmcDay(closes.chartCase.dates[i].slice(5)).c));
 assert.ok(['12-08','12-09'].every(day=>tsmcDay(day).c>2100)&&tsmcDay('12-11').c<2100);
 const questions=practice.quizHTML(closes,{visible:11,answers:{1:0,2:1}});
 assert.match(questions,/期限到、未觸發/);
 assert.doesNotMatch(questions,/12\/11 收 2,010|方向後來對了/);
 assert.match(practice.quizHTML(closes,{visible:13,answers:{}}),/12\/11 收 2,010/);
 const chart=practice.chartHTML(candles.chartCase,5);
 assert.match(chart,/2026-12-04：開 2,330／高 2,335／低 2,255／收 2,260/);
 assert.doesNotMatch(chart,/data-visible-bar="6"/);
 assert.match(context.AtlasReadingGuide.compose(original(candles),candles),/data-open-replay/);
 assert.doesNotMatch(context.AtlasReadingGuide.compose(original(articles.find(a=>a.id==='flow-depth')),articles.find(a=>a.id==='flow-depth')),/data-open-replay/);
});

test('共用的停損逐步例保留原計畫，退出回報到時才揭露',()=>{
 const structure=articles.find(a=>a.id==='pp2-structural-stop');
 const risk=articles.find(a=>a.id==='practice-risk-in-r');
 assert.deepEqual(structure.chartCase.bars,risk.chartCase.bars);
 assert.deepEqual(structure.chartCase.levels,risk.chartCase.levels);
 const plan=Math.round(perShare(2195,2140)*1000),actual=Math.round(-lotNet(2195,2135));
 assert.equal(plan,67841);
 assert.equal(actual,72575);
 assert.equal(actual-plan,4734);
 const sandbox={};
 vm.runInNewContext(read('reader-practice.js'),sandbox);
 const replay=sandbox.AtlasPractice.render(risk);
 assert.match(replay,/真實日線與測驗/);
 assert.doesNotMatch(replay,/2,135|72,575 元，保留|2026-12-22/);
 assert.match(sandbox.AtlasPractice.chartHTML(risk.chartCase,2),/模擬賣出回報：一張成交 2,135/);
 // 自測答案只存在記憶體；題序可能因前面加入基礎題而改變，用 afterBar 找退出回報題。
 const exitQuiz=risk.caseQuiz.findIndex(q=>q.afterBar===2);
 assert.ok(exitQuiz>=0);
 assert.match(sandbox.AtlasPractice.quizHTML(risk,{visible:2,answers:{[exitQuiz]:1}}),/原計畫維持 67,841 元，偏差 4,734 元/);
});

test('同時間戳的兩組事件產生同一 OHLC，逐步回放仍依給定列序',()=>{
 const alpha=articles.find(a=>a.id==='pp2-intrabar-path');
 const beta=articles.find(a=>a.id==='practice-replay-evidence');
 const chartA=alpha.chartCase,chartB=beta.chartCase;
 const ohlc=({events})=>{
  const values=events.map(event=>event.price);
  return [values[0],Math.max(...values),Math.min(...values),values.at(-1)];
 };
 const nov25=tsmcDay('11-25');
 assert.deepEqual(ohlc(chartA),[nov25.o,nov25.h,nov25.l,nov25.c]);
 assert.deepEqual(ohlc(chartA),ohlc(chartB));
 assert.equal(chartA.events[1].time,chartA.events[2].time);
 assert.deepEqual(chartA.events.slice(1,3),chartB.events.slice(1,3).reverse());
 const sandbox={};
 vm.runInNewContext(read('reader-practice.js'),sandbox);
 const practice=sandbox.AtlasPractice;
 const initial=practice.render(beta);
 assert.match(initial,/已揭露 1 \/ 4 筆/);
 assert.doesNotMatch(initial,/2,090|data-visible-bar="2"|<th scope="col">收/);
 const second=practice.chartHTML(chartA,2);
 assert.match(second,/10:03:00／價格 2,170/);
 assert.match(second,/列序/);
 assert.doesNotMatch(second,/data-visible-bar="3"|<rect/);
 assert.match(practice.chartHTML(chartB,2),/10:03:00／價格 2,020/);
 assert.doesNotMatch(practice.quizHTML(beta,{visible:3,answers:{}}),/2,090/);
 assert.match(practice.quizHTML(beta,{visible:4,answers:{1:1}}),/模擬成交回報/);
});
test('換月例的接圖差額與分月成交對帳使用同一組合成價', () => {
  const chart = JSON.parse(fs.readFileSync(path.join(dist, 'reading/articles/pa3-session-contract.json'), 'utf8'));
  const ledger = JSON.parse(fs.readFileSync(path.join(dist, 'reading/articles/school-market-fit.json'), 'utf8'));
  const figures = ['.svg','-mobile.svg'].map(suffix => read('images/study/tmf-continuous-roll-and-ledger' + suffix));
  const [oldClose, newClose, firstNew] = [20060, 20110, 20114];
  const roll = newClose - oldClose;
  assert.equal(roll, 50);
  assert.equal(firstNew - oldClose, 54);
  assert.equal(firstNew - (oldClose + roll), 4);
  const oldLeg = 20064 - 20040;
  assert.equal((oldLeg + 20130 - firstNew) * 10, 400);
  assert.equal((oldLeg + 20130 - 20116) * 10, 380);
  for (const value of ['20,060', '20,110', '20,114', '+54 點', '+4 點', '+24 點', '+16 點', '400 元']) {
    assert.ok(figures.every(svg => svg.includes(value)), value);
  }
  assert.match(chart.caseQuiz.find(item => item.question.startsWith('本例未調整圖')).explanation, /20,114 − 20,110 剩 4 點/);
  assert.ok(ledger.caseQuiz.some(quiz => /38 點，毛損益 380 元/.test(quiz.explanation)), "38 點，毛損益 380 元");
});

test('回放區分兩個區間、陰棒與跌破前低，第三根答案不提前', () => {
  const breakout = articles.find(article => article.id === 'brooks-breakout-test');
  const pullback = articles.find(article => article.id === 'brooks-pullback-language');
  assert.deepEqual(breakout.chartCase, pullback.chartCase);
  const [small, large, floor] = breakout.chartCase.levels.map(level => level.price);
  assert.deepEqual([small, large, floor], [topOf(tsmcSpan('12-11', '12-17')), topOf(tsmcSpan('12-10', '12-17')), lowOf(tsmcSpan('12-10', '12-17'))]);
  const [first, second, third] = breakout.chartCase.bars, before = tsmcDay('12-17');
  assert.ok(first.h > large && first.c > small && first.c < large);
  assert.ok(first.c < first.o && first.l === small && first.l > before.l);
  assert.ok(second.c > large);
  assert.ok(third.c < third.o && third.l < second.l && third.c < large && third.c > small);
  const runtime = {};
  vm.runInNewContext(read('reader-practice.js'), runtime);
  for (const article of [breakout, pullback]) {
    const quiz = runtime.AtlasPractice.quizHTML(article, {visible:2, answers:{}});
    assert.doesNotMatch(quiz, /收 2,145/);
    assert.match(runtime.AtlasPractice.quizHTML(article, {visible:3, answers:{1:1}}), /2,145/);
  }
});

test('同批成交只算一側，事件完成後依減量更新委託簿', () => {
  const footprint = articles.find(article => article.id === 'flow-footprint');
  const depth = articles.find(article => article.id === 'flow-depth');
  const eventOne = {trade:9, fills:[4,5]};
  const eventTwo = {trade:3, fills:[3]};
  const sum = values => values.reduce((total, value) => total + value, 0);
  for (const event of [eventOne,eventTwo]) assert.equal(sum(event.fills), event.trade);
  assert.equal(eventOne.trade + eventTwo.trade, 12);
  assert.equal(20 - sum(eventOne.fills), 11);
  assert.equal(11 - sum(eventTwo.fills), 8);
  assert.ok(footprint.caseQuiz.some(quiz => /9＋3，結果 12 口/.test(quiz.explanation)), "9＋3，結果 12 口");
  assert.match(depth.caseQuiz.find(quiz=>quiz.question.startsWith('起始掛量 20 口')).explanation,/20 − 4 − 5 = 11，11 − 3 = 8/);
  const svg = read('images/study/flow-trade-fill-reconciliation.svg');
  for (const label of ['4＋5 口','20 → 11','11 → 8','9＋3＝12 口']) assert.ok(svg.includes(label));
});

test('切分前檢查實際可用時間，保留各起點當時的訓練名單', () => {
  const events = [
    {id:'甲', start:'09:10', end:'09:40', available:'09:40'},
    {id:'乙', start:'09:30', end:'09:50', available:'10:05'},
    {id:'丙', start:'09:40', end:'10:10', available:'10:10'},
  ];
  const eligible = (cutoff) => events.filter(row => row.start < cutoff && row.available < cutoff).map(row => row.id);
  assert.deepEqual(events.filter(row => row.end < '10:00').map(row => row.id), ['甲','乙']);
  assert.deepEqual(eligible('10:00'), ['甲']);
  assert.deepEqual(eligible('10:05'), ['甲']);
  assert.deepEqual(eligible('10:06'), ['甲','乙']);
  const register = articles.find(article => article.id === 'pa3-research-register');
  const lab = articles.find(article => article.id === 'practice-pattern-laboratory');
  assert.ok(register.caseQuiz.some(quiz=>/09:50 結束、10:05 才可用/.test(quiz.explanation)));
  assert.ok(lab.caseQuiz.some(quiz=>/兩個起點保留自己的快照及前處理參數/.test(quiz.explanation)));
  const svg = read('images/study/pa3-label-availability-cutoff.svg');
  for (const row of events) for (const value of [row.start,row.end,row.available]) assert.ok(svg.includes(value));
});

test('一根價棒的棒幅、真實波幅及報價差各自用正確欄位', () => {
  const bar = tsmcDay('12-17'), previousClose = tsmcDay('12-16').c;
  const barRange = bar.h - bar.l;
  const trueRange = Math.max(barRange, bar.h - previousClose, previousClose - bar.l);
  const quotes = [{bid:2090,ask:2095},{bid:2085,ask:2100}];
  assert.deepEqual(quotes.map(({bid,ask}) => [barRange,trueRange,ask - bid]), [[45,85,5],[45,85,15]]);
  const effort = articles.find(article => article.id === 'wyckoff-effort');
  const school = articles.find(article => article.id === 'school4-comparison');
  assert.match(effort.caseQuiz.find(item => item.question.startsWith('前收 2,020')).explanation,/2,095 − 2,090 = 5/);
  assert.ok(school.sections.some(section => section.paragraphs.some(text => /棒幅 45 元.*真實波幅 85 元/.test(text))), "棒幅 45 元.*真實波幅 85 元");
  assert.ok(school.caseQuiz.some(quiz => /Delta 另需可核對的成交分類/.test(quiz.explanation)), "Delta 另需可核對的成交分類");
  const event = tsmcDay('12-16'), floor = tsmcDay('11-20').l;
  assert.ok(event.l < floor && event.c > floor);
  const svg = figureText('wyckoff-spread-tr-quote');
  for (const value of ['高 2,105 − 低 2,060 = 45','高 2,105 − 前收 2,020 = 85','最佳賣 2,095 − 最佳買 2,090 = 5']) assert.ok(svg.includes(value));
});

test('同一根 FVG 回踩棒可有相同 OHLC，但區間內成交結果不同', () => {
  const alpha = articles.find(article => article.id === 'ict-fvg');
  const beta = articles.find(article => article.id === 'ict-event-rates');
  const prices = article => article.chartCase.events.map(item => item.price);
  const ohlc = values => [values[0],Math.max(...values),Math.min(...values),values.at(-1)];
  const [near, middle, far] = alpha.chartCase.levels.map(level => level.price);
  assert.equal(middle,(near + far) / 2);
  assert.deepEqual(ohlc(prices(alpha)),ohlc(prices(beta)));
  const back = tsmcDay('12-07');
  assert.deepEqual(ohlc(prices(alpha)),[back.o,back.h,back.l,back.c]);
  assert.deepEqual([near, far], [tsmcDay('11-30').l, tsmcDay('11-26').h]);
  // The middle, 2,187.5, is not a tradable tick; the first path trades just below it.
  assert.ok(middle % 5 !== 0 && prices(alpha).some(price => price < middle && price > far));
  assert.ok(prices(beta).every(price => price < far || price > near));
  const runtime = {};
  vm.runInNewContext(read('reader-practice.js'), runtime);
  for (const article of [alpha,beta]) {
    const length = prices(article).length;
    assert.doesNotMatch(runtime.AtlasPractice.quizHTML(article,{visible:length-1,answers:{1:1}}),/1／2|OHLC，與跳過/);
    assert.match(runtime.AtlasPractice.quizHTML(article,{visible:length,answers:{1:1}}),/區間外|無法區分/);
  }
});
test('兩次同價掛量淨變動相同，撤單順位決定模擬部分成交',()=>{
  const [order,depth]=['brooks-order-intent','flow-depth'].map(id=>articles.find(item=>item.id===id));
  const start=[4,3,5];
  const cases=[[2,0,0],[0,0,2]].map(cancel=>{
    let demand=4;
    const remaining=start.map((size,index)=>{
      const resting=size-cancel[index];
      const fill=Math.min(resting,demand);
      demand-=fill;
      return resting-fill;
    });
    return {total:remaining.reduce((a,b)=>a+b),own:start[1]-remaining[1],remaining:remaining[1]};
  });
  assert.deepEqual(cases,[
    {total:6,own:2,remaining:1},
    {total:6,own:0,remaining:3},
  ]);
  const cancellation = depth.sections.find(section => section.heading.includes("撤單排在哪裡"));
  assert.deepEqual(order.sections.find(section => section.heading.includes('只成交一部分怎麼記')).paragraphs.slice(0,2),cancellation.paragraphs.slice(0,2));
  assert.ok(order.caseQuiz.some(quiz => /3 − 2＝1/.test(quiz.explanation)), "3 − 2＝1");
  const depthQuiz = depth.caseQuiz.find(item => item.explanation.includes("2 張、0 張"));
  assert.match(depthQuiz.explanation,/2 張、0 張/);
  const figures=JSON.parse(read('reading/figures.json'));
  const figure=figures.figures.find(item=>item.id==='queue-cancel-order-priority');
  assert.equal(figure.afterSection,depth.sections.indexOf(cancellation));
  assert.match(depth.sections[figures.figures.find(item=>item.id==='flow-depth-replenishment').afterSection].heading,/成交後又多出 20/);
  assert.match(depth.sections[figures.figures.find(item=>item.id==='depth-small-orders-filter').afterSection].heading,/逐單欄空白時/);
  // 價格是 12/22 的最低價；張數與正文相同。
  const queueSvg=read(figure.src);
  assert.ok(queueSvg.includes('width="'+figure.width+'" height="'+figure.height+'"'));
  for(const fact of ['買進限價 '+fmt(bar22.l),'前方 4','自己 3','後方 5','自己剩 1 張；總掛量剩 6 張','自己剩 3 張；總掛量剩 6 張'])assert.ok(queueSvg.includes(fact),fact);
  const renderer={AtlasFigureData:figures};
  vm.runInNewContext(read('reader-figures.js'),renderer);
  assert.ok(renderer.AtlasFigures.render(depth,figure.afterSection).includes(figure.src));
  for(const id of ['ict-fvg','ict-event-rates']){
    const guide=guides[id];
    assert.equal(new Set(guide.related.map(item=>item.id)).size,guide.related.length);
  }
});

test('同平均機率仍能得到不同校準點與二元分數',()=>{
  const event=articles.find(article=>article.id==='pa3-bayes-evidence');
  const scoreArticle=articles.find(article=>article.id==='pa3-winrate-uncertainty');
  const y=[0,1,0,0,1,0,1,1];
  const pA=Array(8).fill(.5);
  const pB=y.map((_,i)=>i<4?.25:.75);
  const pC=y.map((_,i)=>i<4?.75:.25);
  const mean=values=>values.reduce((s,x)=>s+x,0)/values.length;
  const brier=p=>mean(p.map((x,i)=>(x-y[i])**2));
  assert.deepEqual([pA,pB,pC].map(mean),[.5,.5,.5]);
  assert.deepEqual([pA,pB,pC].map(brier),[.25,.1875,.4375]);
  assert.deepEqual([.25,.75].map(p=>mean(y.filter((_,i)=>pC[i]===p))),[.75,.25]);
  assert.ok(scoreArticle.sections.some(section => section.paragraphs[0] === event.sections.at(-1).paragraphs[0]));
  assert.ok(event.caseQuiz.some(quiz => /3／4 成立，為 75%/.test(quiz.explanation)), "3／4 成立，為 75%");
  assert.ok(scoreArticle.caseQuiz.some(quiz => /0\.5625.*0\.1875/.test(quiz.explanation)));
  const figures=JSON.parse(read('reading/figures.json'));
  const figure=figures.figures.find(item=>item.id==='forecast-calibration-eight-candidates');
  assert.equal(figure.afterSection,event.sections.length-1);
  const png=fs.readFileSync(path.join(dist,figure.src));
  assert.equal(png.toString('ascii',12,16),'IHDR');
  assert.deepEqual([png.readUInt32BE(16),png.readUInt32BE(20)],[figure.width,figure.height]);
  for(const pair of ['4／8','1／4','3／4'])assert.ok(figure.alt.includes(pair));
});

test('外框差不多寬、相鄰都重疊，四棒共同帶仍可不同',()=>{
 const range=articles.find(article=>article.id==='bp2-range-location');
 const trend=articles.find(article=>article.id==='bp2-trend-channel');
 const pairs=(from,to)=>tsmcSpan(from,to).map(bar=>[bar.l,bar.h]);
 const a=pairs('11-30','12-03'),b=pairs('12-07','12-10');
 const intersection=values=>{
  const lower=Math.max(...values.map(item=>item[0]));
  const upper=Math.min(...values.map(item=>item[1]));
  return lower<=upper?[lower,upper]:null;
 };
 const span=values=>Math.max(...values.map(item=>item[1]))-Math.min(...values.map(item=>item[0]));
 assert.deepEqual([a.length,b.length,span(a),span(b)],[4,4,145,135]);
 assert.deepEqual(intersection(a),[2280,2295]);
 assert.equal(intersection(b.slice(0,3)),null);
 assert.equal(intersection(b),null);
 assert.deepEqual(b.slice(1).map((bar,i)=>intersection([b[i],bar])),[[2140,2150],[2105,2135],[2110,2135]]);
 assert.deepEqual(tsmcSpan('12-07','12-10').map(bar=>bar.c),[2140,2130,2120,2110]);
 const shared=range.sections.findIndex(section=>trend.sections.some(other=>other.paragraphs[0]===section.paragraphs[0]));assert.ok(shared>0);
 assert.ok(range.caseQuiz.some(quiz=>/2,295 − 2,280＝15/.test(quiz.explanation)));
 assert.ok(trend.caseQuiz.some(quiz=>/2,140.*2,135.*沒有交集/.test(quiz.explanation)));
 for(const article of [range,trend]){
  const unit=article.courseRefs.find(ref=>ref.unit==='18D');
  assert.match(unit.version,/Main／Forex/);
  assert.equal(unit.relation,'相關主題補讀');
 }
 const figure=JSON.parse(read('reading/figures.json')).figures.find(item=>item.id==='shared-range-four-bars');
 assert.equal(figure.afterSection,shared);
 assert.ok(read(figure.src).includes('width="'+figure.width+'" height="'+figure.height+'"'));
});

test('來源摘要按需載入，重試後保留英文原題與舊來源連結',async()=>{
 const calls=[];
 const rows=[
  {id:'sample-a',chunk:'sources-000.json'},
  {id:'sample-b',chunk:'sources-000.json'},
 ];
 const records=[
  {id:'sample-a',status:'body-summary',summaryZh:'已讀摘要 <樣本>',readScope:'閱讀指定正文',limitsZh:'指定市場',sourceTitle:'Reading A',url:'https://example.org/a'},
  {id:'sample-b',status:'pending',readScope:'尚未讀取',sourceTitle:'Reading B',url:'https://example.org/b'},
 ];
 const inert={addEventListener(){}};
 const script={
  document:{getElementById:()=>inert},
  window:inert,
  location:{hash:''},
  URL,
  fetch:async url=>{
   calls.push(url);
   const index=url==='translation/index.json';
   if(!index&&calls.filter(call=>call===url).length===1)return {ok:false};
   return {ok:true,json:async()=>index?{sources:rows,totalSources:rows.length}:records};
  },
 };
 vm.runInNewContext(read('translation.js'),script);
 function pane(id){
  const progress={};
  const contents={};
  return {
   dataset:{sourcePreview:id},open:false,isConnected:true,progress,contents,
   querySelector:selector=>selector.includes('progress')?progress:contents,
   addEventListener(type,callback){assert.equal(type,'toggle');this.update=callback;},
  };
 }
 const first=pane('sample-a');
 const second=pane('sample-b');
 script.AtlasTranslationReader.mount({querySelectorAll:()=>[first,second]});
 assert.deepEqual(calls,[]);
 first.open=true;
 await first.update();
 assert.match(first.progress.textContent,/可收合後重新展開/);
 first.open=false;
 await first.update();
 first.open=true;
 await first.update();
 assert.match(first.contents.innerHTML,/已讀摘要 &lt;樣本&gt;/);
 assert.match(first.contents.innerHTML,/實際讀取範圍.*閱讀指定正文/);
 assert.match(first.contents.innerHTML,/lang="en">Reading A/);
 assert.match(first.contents.innerHTML,/https:\/\/example\.org\/a/);
 second.open=true;
 await second.update();
 assert.match(second.contents.innerHTML,/待讀取內容.*尚無繁中摘要/);
 assert.doesNotMatch(second.contents.innerHTML,/已讀正文・繁中摘要/);
 assert.deepEqual(calls,['translation/index.json','translation/sources-000.json','translation/sources-000.json']);
 assert.match(read('reader.js'),/href="#translation-source-/);
});

test('回測守住與期限內失敗可在同一候選相繼出現，碰到前低不等於跌破',()=>{
 const retest=articles.find(article=>article.id==='brooks-breakout-test');
 const classify=(bar,level)=>[
  bar.l<=level&&level<=bar.h&&bar.c>level,
  bar.c<level,
 ];
 const edge=tsmcDay('11-30').c;
 assert.equal(edge,tsmcDay('12-01').c);assert.ok(tsmcDay('12-02').c>edge);
 assert.deepEqual(tsmcSpan('12-03','12-04').map(bar=>classify(bar,edge)),[[true,false],[false,true]]);
 assert.ok(retest.caseQuiz.some(quiz => /同一候選的兩個事件/.test(quiz.explanation)), "同一候選的兩個事件");
 // Touching the old low is not passing it: 11/23 equals 1,970, 12/16 goes below and closes back above.
 const failure=articles.find(article=>article.id==='bp2-failed-breakout'),floor=tsmcDay('11-20').l;
 assert.deepEqual(['11-23','12-16'].map(day=>[tsmcDay(day).l<floor,tsmcDay(day).c<floor]),[[false,false],[true,false]]);
 assert.equal(tsmcDay('11-23').l,floor);
 assert.match(failure.caseQuiz.find(quiz=>quiz.question.startsWith('12/16')).explanation,/1,960 低於 1,970/);
 // The paper exit: first close below the previous low after 12/01, filled at the next open.
 const held=tsmcSpan('11-30','12-07'),at=held.findIndex((bar,i)=>i>1&&bar.c<held[i-1].l);
 assert.equal(held[at].date,'2026-12-04');assert.equal(held[at+1].o-tsmcDay('12-01').o,-55);
 assert.match(failure.sections[6].paragraphs.join(''),/每股 −55 元，一張 −55,000 元/);
});

test('同期末權益仍有不同最大回撤，停用鐘點沿實際路徑判定',()=>{
 const equityA=[100,98,102,100,104,102,106];
 const equityB=[100,104,108,112,110,108,106];
 const steps=values=>values.slice(1).map((value,index)=>value-values[index]);
 function drawdowns(values){
  let peak=values[0];
  return values.map(value=>{
   peak=Math.max(peak,value);
   return (peak-value)/peak;
  });
 }
 assert.deepEqual(steps(equityA).sort(),steps(equityB).sort());
 assert.equal(equityA.at(-1),equityB.at(-1));
 assert.equal(Math.max(...drawdowns(equityA)),.02);
 assert.equal(Math.max(...drawdowns(equityB)),6/112);
 const haltAfter=drawdowns(equityB).findIndex(value=>value>=.03);
 assert.equal(haltAfter,5);
 assert.equal(equityB[haltAfter],108);
 assert.equal(Math.max(...drawdowns([100,98,96,...equityA.slice(2)])),.04);
 const a=articles.find(article=>article.id==='brooks-scalp-math');
 const b=articles.find(article=>article.id==='practice-plan-not-stop-only');
 const shared=a.sections.findIndex(section=>b.sections.some(other=>other.paragraphs[0]===section.paragraphs[0]));assert.ok(shared>0);
 assert.ok(a.caseQuiz.some(quiz=>/6／112，約 5\.36%/.test(quiz.explanation)));
 assert.ok(b.caseQuiz.some(quiz=>/4／112 約為 3\.57%/.test(quiz.explanation)));
 const figures=JSON.parse(read('reading/figures.json'));
 const figure=figures.figures.find(item=>item.id==='same-trades-different-drawdown');
 assert.equal(figure.afterSection,shared);
 const png=fs.readFileSync(path.join(dist,figure.src));
 assert.equal(png.toString('ascii',12,16),'IHDR');
 assert.deepEqual([png.readUInt32BE(16),png.readUInt32BE(20)],[figure.width,figure.height]);
});

test('二次進場的共識比例、機會基準與收線比較使用相同資料', () => {
  const kappa = ([bothYes, firstOnly, secondOnly, bothNo]) => {
    const n = bothYes + firstOnly + secondOnly + bothNo;
    const observed = (bothYes + bothNo) / n;
    const firstYes = (bothYes + firstOnly) / n;
    const secondYes = (bothYes + secondOnly) / n;
    const expected = firstYes * secondYes + (1 - firstYes) * (1 - secondYes);
    return expected === 1 ? null : ((observed - expected) / (1 - expected)).toFixed(2);
  };
  assert.equal(kappa([8, 2, 2, 8]), '0.60');
  assert.equal(kappa([0, 2, 2, 16]), '-0.11');
  assert.equal(kappa([0, 0, 0, 20]), null);
  const markers = articles.find(article => article.id === 'pa3-label-consistency');
  assert.ok(markers.caseQuiz.some(quiz => /82%，因此 κ 約為 −0\.11/.test(quiz.explanation)), "82%，因此 κ 約為 −0\\.11");
  assert.ok(markers.sections.some(section => section.paragraphs.some(text => /κ 的分母為 0/.test(text))), "κ 的分母為 0");
  const matrix = read('images/study/same-agreement-different-margins.svg');
  assert.match(matrix, /參考一致 50%.*κ 0\.60/);
  assert.match(matrix, /參考一致 82%.*κ 約 −0\.11/);

  const threshold = tsmcDay('12-09').h, trigger = tsmcDay('12-10');
  assert.equal(trigger.h > threshold, true);
  assert.equal(trigger.c > threshold, false);
  const secondEntry = articles.find(article => article.id === 'bp2-second-entry');
  const timeline = figureText('second-entry-high-or-close');
  for (const price of [threshold, trigger.h, trigger.c].map(value => fmt(value))) {
    assert.ok(timeline.includes(price));
    assert.ok(secondEntry.caseQuiz.at(-1).explanation.includes(price));
  }
});

test('盤中破前低、兩日收低於均線與日收破前低分開驗算', () => {
  const avg = values => values.reduce((sum, n) => sum + n, 0) / values.length;
  // Weekly: the second week under the three-week average is known only at Friday's close.
  const weekly = [['11-16','11-20'], ['11-23','11-27'], ['11-30','12-04'], ['12-07','12-11'], ['12-14','12-18']].map(([from, to]) => tsmcSpan(from, to).at(-1).c);
  assert.deepEqual([avg(weekly.slice(1, 4)).toFixed(2), avg(weekly.slice(2)).toFixed(2)], ['2150.00', '2131.67']);
  assert.ok(weekly[3] < avg(weekly.slice(1, 4)) && weekly[4] < avg(weekly.slice(2)));
  assert.equal(avg([weekly[2], weekly[3], 2135]), 2135);
  assert.ok(tsmcDay('12-18').h > 2135 && tsmcDay('12-16').l < lowOf(tsmcSpan('12-07', '12-11')));
  const highFrame = articles.find(article => article.id === 'pp2-closed-higher-frame');
  assert.ok(highFrame.caseQuiz.some(quiz => /週收盤要等 12\/18 收盤/.test(quiz.explanation)), "週收盤要等 12\\/18 收盤");
  assert.match(figureText('two-intraday-closes-two-daily-outcomes'), /2,125 ＜ 三週均線 2,131\.67/);

  const average = day => { const at = tsmc.bars.indexOf(tsmcDay(day)); return avg(tsmc.bars.slice(at - 2, at + 1).map(bar => bar.c)); };
  assert.deepEqual(['12-07', '12-08', '12-09'].map(day => average(day).toFixed(2)), ['2238.33', '2176.67', '2130.00']);
  for (const day of ['12-07', '12-08', '12-09']) assert.ok(tsmcDay(day).c < average(day));
  assert.equal(tsmcDay('12-08').c < tsmcDay('12-07').l, true);
  assert.equal(tsmcDay('12-09').c < tsmcDay('12-08').l, false);
  assert.equal(tsmcDay('12-09').l < tsmcDay('12-08').l, true);
  const followThrough = articles.find(article => article.id === 'bp2-breakout-followthrough');
  assert.ok(followThrough.sections.some(section => section.paragraphs.some(text => /2,238\.33.*2,176\.67.*2,130/.test(text))), "2,238\\.33.*2,176\\.67.*2,130");
  assert.ok(followThrough.caseQuiz.some(quiz => /2,120 仍高於 2,105/.test(quiz.explanation)), "2,120 仍高於 2,105");
});

test('同一筆公開賣出可對應三種獨立帳戶紀錄', () => {
  const reversal = articles.find(article => article.id === 'bp2-reversal-evidence');
  const depth = articles.find(article => article.id === 'flow-depth');
  const exit = tsmcDay('12-07').o;
  assert.deepEqual(['12-02', '11-26'].map(day => exit - tsmcDay(day).o), [-125, 65]);
  assert.ok(reversal.caseQuiz.some(quiz => /2,215 − 2,340＝−125 元.*2,215 − 2,150＝＋65 元/.test(quiz.explanation)), "2,215 − 2,340＝−125 元.*2,215 − ");
  const text = figureText('same-sell-different-position-histories');
  for (const value of ['每股 −125 元', '每股 ＋65 元', '尚未平倉']) assert.ok(text.includes(value), value);
  const short = tsmcDay('12-08').o;
  assert.deepEqual([tsmcDay('12-07').h + 5 - short, short - tsmcDay('11-25').l], [115, 105]);
  assert.ok(depth.caseQuiz.some(quiz => /賣方是否平倉以及開倉成本未知/.test(quiz.explanation)), "賣方是否平倉以及開倉成本未知");
  assert.ok(depth.sections.some(section => section.paragraphs.some(text => /公開行情能證明的事不同/.test(text))), "公開行情能證明的事不同");
});

test('相對量前後半、全棒與歷史缺漏各自對照分母', () => {
  const current = [60, 90];
  const reference = [[36,96], [44,104]];
  const mean = values => values.reduce((sum, v)=>sum+v,0) / values.length;
  const [first, whole] = current.map((v, i)=>v / mean(reference.map(day=>day[i])));
  const second = (current[1] - current[0]) / mean(reference.map(day=>day[1]-day[0]));
  assert.deepEqual([first,second,whole],[1.5,.5,.9]);
  assert.equal(current[0]/mean([36,44,0]),2.25);
  const effort = articles.find(article => article.id === 'wyckoff-effort');
  const session = articles.find(article => article.id === 'pa3-session-contract');
  // The futures lesson keeps its ten-minute example; the effort lesson compares days inside a week.
  const weeks = [['11-30','12-04'], ['12-07','12-11'], ['12-14','12-18']].map(([from, to]) => tsmcSpan(from, to).map(bar => bar.shares));
  const add = values => values.reduce((sum, value) => sum + value, 0), part = pick => { const [x, y, now] = weeks.map(week => add(pick(week))); return (now / mean([x, y])).toFixed(2); };
  assert.deepEqual([part(week => week.slice(0, 2)), part(week => week.slice(2)), part(week => week)], ['0.72', '1.42', '1.07']);
  assert.match(effort.caseQuiz.find(item => item.question.startsWith('12/15 收盤時')).explanation,/6,529 ÷ 9,066，約 0\.72 倍/);
  assert.match(session.caseQuiz.find(item => item.question.startsWith('前五分鐘甲日成交')).explanation,/丙日資料缺漏須留在紀錄中/);
  const figures = JSON.parse(read('reading/figures.json')).figures;
  const originalRange = figures.find(item => item.id === 'wyckoff-close-vs-range');
  const originalSpring = figures.find(item => item.id === 'new-york-spring-gap-utc');
  assert.match(effort.sections[originalRange.afterSection].heading, /同樣收在 2,000/);
  assert.match(session.sections[originalSpring.afterSection].heading, /紐約 02:10/);
  const svg=figureText('relative-volume-matched-elapsed-time');
  for (const entry of ['0.72 倍','1.07 倍','1.42 倍','6,529 萬','19,482 萬']) {
    assert.ok(svg.includes(entry),entry);
  }
});

test('候選期限與委託效期分開，筆記追加版本沿用同一組數字', () => {
  const limit = tsmcDay('12-01').o, asks = [{price:limit, qty:1}, {price:limit + 5, qty:3}];
  const fillable = asks.filter(level => level.price <= limit).reduce((sum, level) => sum + level.qty, 0);
  const order = 2;
  const ioc = Math.min(order, fillable), fok = fillable >= order ? order : 0, rodNow = Math.min(order, fillable);
  assert.deepEqual([ioc, fok, rodNow, order - rodNow], [1, 0, 1, 1]);
  assert.equal('10:20' > '10:15', true);
  const wait = articles.find(article => article.id === 'louie-wait-cancel');
  const notes = articles.find(article => article.id === 'louie-chart-notes');
  assert.match(wait.sections.at(-2).paragraphs.join(''), /IOC.*成交 1 張.*FOK.*成交 0 張.*ROD/);
  assert.match(wait.sections.at(-2).paragraphs.join(''), /ROD 是當日有效/);
  assert.match(wait.sections.at(-2).paragraphs.join(''), /ROD 只在委託申報的交易時段有效/);
  assert.match(wait.caseQuiz.at(-3).explanation, /整筆取消/);
  assert.match(wait.caseQuiz.at(-2).explanation, /晚於 10:15/);
  assert.ok(wait.sections.some(section => section.paragraphs.some(text => /2018-01-11/.test(text))), "2018-01-11");
  assert.equal(guides['louie-wait-cancel'].advancedFrom, 5);
  assert.equal(guides['louie-chart-notes'].advancedFrom, 5);
  assert.match(guides['louie-chart-notes'].check.question, /2,145/);
  assert.ok(notes.sections.some(section => section.paragraphs.some(text => /2,165.*2,195.*2,145/.test(text))), "2,165.*2,195.*2,145");
  assert.equal(notes.caseQuiz.at(-2).answerIndex, 0);
  assert.equal(notes.caseQuiz.at(-1).answerIndex, 1);
  const figures = JSON.parse(read('reading/figures.json')).figures;
  for (const [id, article] of [['candidate-expiry-vs-order-tif', wait], ['louie-notes-append-version', notes]]) {
    const figure = figures.find(item => item.id === id);
    assert.equal(article.sections[figure.afterSection].heading, article.sections.at(id.startsWith('candidate') ? -2 : -1).heading);
  }
  const tif = read('images/study/candidate-expiry-vs-order-tif.svg');
  for (const value of ['2,270 有 1 張、2,275 有 3 張', '成交 1 張，剩 1 張立即取消', '整筆取消，0 張', '10:20 第 2 張成交']) assert.ok(tif.includes(value), value);
  const notesSvg = read('images/study/louie-notes-append-version.svg');
  for (const value of ['事前上緣 2,165', '收盤 2,195', '收盤 2,145', '第 2 版｜12/22 收盤後追加']) assert.ok(notesSvg.includes(value), value);
});

test('歷史批次用語改為確切日期，社群區標出最近收錄日', () => {
  for (const article of articles) assert.ok(!JSON.stringify(article).includes('本批'), article.id);
  const community = JSON.parse(read('reading/community.json'));
  assert.ok(!JSON.stringify(community).includes('本批'));
  const html = read('index.html');
  // 數量跟著社群區資料走：總數、最近一批的收錄日與篇數都由資料算出。
  const latestItems = community.items.filter(item => item.batch === community.batches[0].batch);
  const latestDay = latestItems.map(item => item.collected || item.checked).sort().at(-1);
  assert.equal(latestDay, community.items.map(item => item.collected || '').sort().at(-1));
  assert.ok(html.includes('累積 ' + community.items.length + ' 篇選讀；最近一次收錄於 ' + latestDay + '，新增 ' + latestItems.length + ' 篇。'));
  assert.ok(!/<summary>前批：/.test(html));
  const older = html.slice(html.indexOf('<summary>早期教材入口</summary>'));
  const days = [...older.slice(0, older.indexOf('</details>')).matchAll(/<span>(2026-\d{2}-\d{2}) /g)].map(match => match[1]);
  assert.ok(days.length > 20);
  assert.deepEqual(days, [...days].sort().reverse());
  assert.ok(!read('translation.js').includes('本批術語選讀'));
});

test('機構品牌保留原名，單獨的 CME 仍附中文', () => {
  const c = {};
  vm.runInNewContext(read('chinese-data.js'), c);
  vm.runInNewContext(read('chinese.js'), c);
  assert.equal(c.AtlasZh.text('CME Group Client Systems Wiki'), 'CME Group Client Systems Wiki');
  assert.equal(c.AtlasZh.text('CME Globex｜委託效期'), 'CME Globex｜委託效期');
  assert.equal(c.AtlasZh.text('CME'), '芝加哥商業交易所');
  // 中文段落裡單獨的 CME 會被換字並另附一份「英文原版」，等於同段中文重複一次。
  const reviews = JSON.parse(fs.readFileSync(path.join(__dirname, '..', 'scripts', 'zh-core-source-reviews-91.json'), 'utf8'));
  const prose = [
    ...reviews.map(review => review.summaryZh),
    ...['louie-wait-cancel', 'louie-chart-notes'].flatMap(id => JSON.parse(read(`reading/articles/${id}.json`)).sections
      .filter(section => section.heading.startsWith('進階｜')).flatMap(section => section.paragraphs || [])),
  ];
  for (const text of prose) assert.equal(c.AtlasZh.text(text), text, text.slice(0, 40));
});

test('主線第一篇與交易日誌：圖、表與自測共用同一組數字，例題旁的圖不重複', () => {
  const figures = JSON.parse(read('reading/figures.json'));
  const context = articles.find(article => article.id === 'brooks-context-first');
  const journal = articles.find(article => article.id === 'practice-journal-before-after');
  const contextFigure = figures.figures.find(item => item.id === 'brooks-context-first-map');
  const journalFigure = figures.figures.find(item => item.id === 'practice-journal-before-after-map');
  // 同一組數字：上緣 2,160（12/10 高）、12/18 最高 2,165、收 2,125；12/21 收 2,195 才追加。
  assert.deepEqual([tsmcDay('12-10').h, tsmcDay('12-18').h, tsmcDay('12-18').c, tsmcDay('12-21').c], [2160, 2165, 2125, 2195]);
  const contextSvg = read(contextFigure.src);
  for (const text of ['事前上緣 2,160', '最高 2,165', '收 2,125', '收 2,195', '第 1 版原文保留']) assert.ok(contextSvg.includes(text), text);
  assert.deepEqual(guides['brooks-context-first'].table.rows[0], ['事實', '最高 2,165 超過 2,160；收盤 2,125 回到上緣內。']);
  assert.equal(guides['brooks-context-first'].figure.src, contextFigure.src);
  assert.equal(context.sections[contextFigure.afterSection].heading, '一、把一句判斷拆成三個欄位');
  assert.deepEqual(context.caseQuiz.slice(0, 3).map(quiz => quiz.answerIndex), [1, 1, 1]);
  assert.match(context.caseQuiz[0].explanation, /收盤 2,125 要到 13:30 才知道/);
  assert.ok(context.caseQuiz.some(quiz => quiz.question.includes('這根週線要到 12/04 才收')));
  assert.ok(context.courseRefs.some(ref => ref.unit === '08A' && /未觀看付費影片/.test(ref.relation)));
  assert.match(context.provenance, /五節基礎正文、三節進階延伸/);
  assert.equal(context.sections.filter(section => !section.heading.startsWith('進階')).length, 5);
  assert.equal(context.sections.filter(section => section.heading.startsWith('進階')).length, 3);
  for (const unit of context.courseRefs.map(ref => ref.unit)) assert.ok(context.provenance.includes(unit), unit);
  const journalSvg = read(journalFigure.src);
  for (const text of ['2330:20261221:D:LONG:v1', '收 2,195', '收 2,145', '交易損益：不適用', '仍是 1']) assert.ok(journalSvg.includes(text), text);
  assert.equal(journal.sections[journalFigure.afterSection].heading, '三、有新資訊時追加，不刪舊判斷');
  // 章節中的連結引用圖名，圖上第一行就要是同一個標題。
  for (const [figure, svg] of [[contextFigure, contextSvg], [journalFigure, journalSvg]]) assert.ok(svg.includes('font-weight="700">' + figure.title + '</text>'), figure.id);
  const nested = figures.figures.find(item => item.id === 'context-event-time-nested-range');
  assert.match(context.sections[nested.afterSection].heading, /^進階｜日線收在外側/);
  assert.match(journal.caseQuiz[2].explanation, /不能證明這套規則有優勢/);
  assert.ok(journal.caseQuiz.at(-1).question.includes('12/22 05:20'));

  // 開頭例題旁已有的圖，在章節中改為回到上方的連結；「整理圖」分頁仍顯示完整圖。
  const renderer = {AtlasFigureData:figures, AtlasReadingGuideData:guides};
  vm.runInNewContext(read('reader-figures.js'), renderer);
  const inline = renderer.AtlasFigures.render(context, contextFigure.afterSection);
  assert.match(inline, /atlas-figure-ref/);
  assert.doesNotMatch(inline, /<img/);
  assert.match(renderer.AtlasFigures.renderAll(context), new RegExp('<img src="' + contextFigure.src));
  // 有逐步練習的文章，例題圖收在摺疊區，章節圖照常顯示。
  const replay = articles.find(article => article.caseQuiz?.some(quiz => quiz.afterBar != null) && guides[article.id]?.figure);
  const replayFigure = figures.figures.find(item => item.article === replay.id && item.src === guides[replay.id].figure.src);
  assert.match(renderer.AtlasFigures.render(replay, replayFigure.afterSection), /<img/);

  // 新寫的中文段落與自測，經中文呈現層後不變（不另附重複的「英文原版」）。
  const c = {};
  vm.runInNewContext(read('chinese-data.js'), c);
  vm.runInNewContext(read('chinese.js'), c);
  const reviews = JSON.parse(fs.readFileSync(path.join(__dirname, '..', 'scripts', 'zh-core-source-reviews-92.json'), 'utf8'));
  const prose = [
    ...reviews.flatMap(review => [review.summaryZh, review.readScope, review.dateNoteZh, review.limitsZh, ...review.keyPointsZh]),
    ...context.sections.find(section => section.heading.includes('事後標出的訊號棒')).paragraphs,
    context.provenance,
    ...[...context.caseQuiz, ...journal.caseQuiz].flatMap(quiz => [quiz.question, ...quiz.choices, quiz.explanation]),
  ];
  for (const text of prose) assert.equal(c.AtlasZh.text(text), text, text.slice(0, 40));

  const community = JSON.parse(read('reading/community.json'));
  const card = community.items.find(item => item.id === 'brooks-forum-08a-signal-bar-hindsight');
  assert.equal(card.batch, 119);
  assert.match(card.review.limits, /不是 Al 或課程團隊的說法/);

  const html = read('index.html');
  assert.doesNotMatch(html, /張原創向量圖/);
  assert.ok(html.includes('<strong>' + JSON.parse(read('reading/figures.json')).figures.length + '</strong><span>張原創整理圖</span>'));
  assert.match(html, /篇 2026-10-28 新增導讀/);
  assert.doesNotMatch(html, /translation-coverage-note">(?:<summary>[^<]*<\/summary>)?<strong>\d{2}\.\d{2} /);
  assert.match(html, /<strong>2026-11-14 主線例題補齊：/);
});

test('威科夫循環：開頭回到本篇問題，圖、表、正文與自測共用台積電 11/13 至 12/07 的價位', () => {
  const figures = JSON.parse(read('reading/figures.json'));
  const article = articles.find(item => item.id === 'wyckoff-cycle');
  const guide = guides['wyckoff-cycle'];
  const pathFigure = figures.figures.find(item => item.id === 'wyckoff-cycle-path');
  const relative = figures.figures.find(item => item.id === 'wyckoff-relative-performance');
  assert.equal(guide.figure.src, pathFigure.src);
  assert.match(guide.question, /1,970–2,230/);
  assert.deepEqual([tsmcDay('11-13').h, lowOf(tsmcSpan('11-13', '11-27')), topOf(tsmcSpan('11-20', '11-27')), tsmcDay('11-30').c, tsmcDay('12-01').c, tsmcDay('12-07').c], [2390, 1970, 2230, 2280, 2280, 2140]);
  const svg = read(pathFigure.src);
  assert.ok(svg.includes('font-weight="700">' + pathFigure.title + '</text>'));
  for (const text of ['上緣 2,230', '下緣 1,970', '>2,390<', '11/30 收 2,280', '12/01 收 2,280', '12/07 收 2,140', '11/27 收盤時']) assert.ok(svg.includes(text), text);
  assert.deepEqual(guide.table.rows.map(row => row[0]), ['11/27', '11/30', '12/01', '12/07']);
  assert.match(guide.table.rows[0][2], /收在 1,970 以下、下一根仍收不回→撤回累積/);
  assert.equal(article.sections[pathFigure.afterSection].heading, '二、本站應用推論：同一區間列出兩條候選');
  assert.match(article.sections[relative.afterSection].heading, /^六、原創練習/);
  const example = article.sections[pathFigure.afterSection].paragraphs.join('');
  for (const text of ['最高 2,390 跌到 11/20 最低 1,970', '收在 1,970 以下、下一根仍收不回', '收在 2,230 以上、下一根仍守住', '12/01 收 2,280', '漲到 2,350']) assert.ok(example.includes(text), text);
  assert.doesNotMatch(example + JSON.stringify(article.caseQuiz), /一百/);
  assert.equal(article.caseQuiz.length, 7);
  assert.deepEqual(article.caseQuiz.map(quiz => quiz.answerIndex), [1, 1, 1, 2, 0, 1, 1]);
  assert.equal(article.sections.at(-1).heading, '進階｜缺了彈簧還算累積嗎？');
  assert.equal(guide.advancedFrom, 5);
  assert.ok(article.sources.some(source => source.url.includes('CGbQ6dWK') && source.published === '2022-08-18'));
  assert.ok(article.sources.some(source => source.url.includes('M.1344903360.A.6C1') && source.language === '繁體中文'));
  assert.match(article.provenance, /只用來對照記錄方式，不當作證據/);

  // 開頭已顯示的區間圖，在第二節改為回到上方的連結。
  const renderer = {AtlasFigureData:figures, AtlasReadingGuideData:guides};
  vm.runInNewContext(read('reader-figures.js'), renderer);
  assert.match(renderer.AtlasFigures.render(article, pathFigure.afterSection), /atlas-figure-ref/);
  assert.match(renderer.AtlasFigures.render(article, relative.afterSection), /<img/);

  const community = JSON.parse(read('reading/community.json'));
  const cards = community.items.filter(item => item.batch === 120);
  assert.deepEqual(cards.map(card => card.id).sort(), ['ptt-option-volume-price-2012', 'sierra-diagonal-imbalance-threshold', 'tradingview-gbb-silver-bullet-hours']);
  assert.ok(community.items.length >= 60);
  const gbbCard = cards.find(card => card.id === 'tradingview-gbb-silver-bullet-hours');
  assert.equal(gbbCard.published, '');
  assert.match(gbbCard.dateNote, /沒有年份/);
  assert.match(read('index.html'), /累積 \d+ 篇選讀；最近一次收錄於 2026-\d{2}-\d{2}/);

  // 新寫的中文經中文呈現層後不變。
  const c = {};
  vm.runInNewContext(read('chinese-data.js'), c);
  vm.runInNewContext(read('chinese.js'), c);
  const reviews = JSON.parse(fs.readFileSync(path.join(__dirname, '..', 'scripts', 'zh-core-source-reviews-93.json'), 'utf8'));
  const prose = [
    ...reviews.flatMap(review => [review.summaryZh, review.readScope, review.dateNoteZh, review.limitsZh, ...review.keyPointsZh]),
    ...article.sections[pathFigure.afterSection].paragraphs,
    ...article.sections.at(-1).paragraphs,
    ...article.caseQuiz.slice(0, 3).concat(article.caseQuiz.slice(5)).flatMap(quiz => [quiz.question, ...quiz.choices, quiz.explanation]),
    guide.question, guide.takeaway, guide.example, guide.counterexample, guide.check.question, guide.check.answer,
    guide.figure.alt, guide.figure.caption, ...guide.table.rows.flat(),
    article.provenance,
    ...cards.flatMap(card => [card.title, card.summary, card.dateNote, card.access, ...Object.values(card.review)]),
  ];
  for (const text of prose) assert.equal(c.AtlasZh.text(text), text, text.slice(0, 40));
});

test('切棒移植：正文用導讀表的六筆，成本圖、正文與自測共用 8／20／40 點；支援人員署名不譯成支撐', () => {
  const article = JSON.parse(read('reading/articles/practice-tick-time-transfer.json'));
  const guide = guides['practice-tick-time-transfer'];
  assert.equal(article.title, 'ES 的成交筆數圖，為什麼不能直接搬成微台十分鐘規則');
  assert.doesNotMatch(article.title + article.summary + article.sourceSummary, /tick 圖|FAQ/);
  assert.deepEqual(article.sections.map(section => section.heading.split('｜')[0].slice(0, 2)), ['一、', '二、', '三、', '四、', '五、', '進階', '進階', '進階']);
  assert.ok(!article.sections.some(section => section.heading.startsWith('原創導讀')));
  assert.equal(guide.advancedFrom, 5);
  assert.match(guide.editorialUpdated, /^2026-12-(?:1[7-9]|2\d)$/);

  // 第一節沿用導讀表：每 3 筆一棒，第一根 08:45:01–08:45:03、第二根 08:46:00–09:04:59。
  const rows = guide.table.rows;
  assert.deepEqual([rows[0][0], rows[2][0], rows[3][0], rows[5][0]], ['08:45:01', '08:45:03', '08:46:00', '09:04:59']);
  const first = article.sections[0].paragraphs.join('');
  for (const fact of ['08:45:01', '08:45:03', '2 秒', '08:46:00', '09:04:59', '18 分 59 秒', '10 分鐘']) assert.ok(first.includes(fact), fact);
  assert.match(read(guide.figure.src), /每 3 筆：第 1 根收 99，只花 2 秒/);

  // 第三節的成本算例：每點 NT$10（期交所規格），假設來回 NT$60＝6 點。
  const cost = 60 / 10;
  const share = target => Math.round(cost / target * 100);
  assert.deepEqual([8, 20, 40].map(share), [75, 30, 15]);
  const third = article.sections[2].paragraphs.join('');
  for (const fact of ['NT$10', 'NT$60', '6 點', '60÷80＝75%', '20 點時占 30%', '40 點時占 15%', '「2000 tick」', '「目標 8 tick」']) assert.ok(third.includes(fact), fact);
  const figures = JSON.parse(read('reading/figures.json')).figures.filter(figure => figure.article === article.id);
  const costFigure = figures.find(figure => figure.id === 'practice-tick-time-transfer-map');
  assert.equal(costFigure.afterSection, 2);
  const svg = read(costFigure.src);
  assert.match(svg, new RegExp('<title id="t">' + costFigure.title + '</title>'));
  assert.ok(svg.includes('>' + costFigure.title + '</text>'));
  for (const fact of ['成本占 75%', '成本占 30%', '成本占 15%', 'NT$60＝6 點', '8 跳＝8 點＝NT$80']) assert.ok(svg.includes(fact), fact);
  // 長條寬度與比例一致：每點 13 px。
  for (const width of [104, 260, 520, 78]) assert.ok(svg.includes('width="' + width + '"'), String(width));
  assert.equal(figures.find(figure => figure.id === 'tick-time-same-trades').afterSection, 0);
  assert.equal(figures.find(figure => figure.id === 'tick-rows-vs-trades').afterSection, 5);
  assert.equal(figures.length, 4);
  // 直式整理圖在手機上縮放，不被 680px 的最小寬度裁切。
  const portrait = JSON.parse(read('reading/figures.json')).figures.filter(figure => figure.width === 640);
  for (const figureId of ['brooks-context-first-map', 'practice-journal-before-after-map', 'practice-tick-time-transfer-map', 'wyckoff-cycle-path']) assert.ok(portrait.some(figure => figure.id === figureId), figureId);
  for (const figure of portrait) assert.equal(figure.mobileSrc, figure.src, figure.id);

  assert.deepEqual(article.caseQuiz.map(quiz => quiz.answerIndex), [1, 2, 0, 2, 2, 0, 1]);
  assert.match(article.caseQuiz[1].explanation, /60÷200＝30%/);
  assert.match(article.caseQuiz[0].choices[1], /2 秒與 18 分 59 秒/);
  assert.equal(article.caseQuiz[4].question.startsWith('圖上的 101／8'), true);
  const advanced = article.sections.find(section => section.heading.includes('兩個平台卻對不上'));
  assert.match(advanced.heading, /兩個平台卻對不上/);
  assert.match(advanced.paragraphs.join(''), /Combine Trades Into Original Summary Trade/);
  assert.ok(!article.glossary.some(item => item.en === 'Combine trades'));
  const urls = article.sources.map(source => source.url);
  for (const url of ['https://www.taifex.com.tw/cht/2/tMF?menuid1=12', 'https://www.sierrachart.com/SupportBoard.php?ThreadID=73714', 'https://www.sierrachart.com/SupportBoard.php?ThreadID=65558', 'https://www.sierrachart.com/SupportBoard.php?ThreadID=99131', 'https://www.ptt.cc/bbs/Option/M.1524907995.A.39F.html']) assert.ok(urls.includes(url), url);
  assert.match(article.provenance, /NT\$60 為本站假設/);
  for (const file of ['reading/index.json', 'reading/probabilities.js', 'school-titles.js', 'translation/index.json', 'index.html']) assert.ok(!read(file).includes('ES 的 tick 圖'), file);

  const renderer = {AtlasFigureData:JSON.parse(read('reading/figures.json')), AtlasReadingGuideData:guides};
  vm.runInNewContext(read('reader-figures.js'), renderer);
  assert.match(renderer.AtlasFigures.render(article, 0), /atlas-figure-ref/);
  assert.match(renderer.AtlasFigures.render(article, 2), /<img/);

  const community = JSON.parse(read('reading/community.json'));
  const cards = community.items.filter(item => item.batch === 121);
  assert.deepEqual(cards.map(card => card.id).sort(), ['ptt-option-tick-data-2018', 'sierra-tick-chart-cross-platform']);
  assert.ok(community.items.length >= 62);

  const c = {};
  vm.runInNewContext(read('chinese-data.js'), c);
  vm.runInNewContext(read('chinese.js'), c);
  for (const label of ['John - SC Support', 'John（SC Support）；提問者 User740709', 'Sierra Chart Support Board', 'Mack／Price Action Trading System']) assert.equal(c.AtlasZh.text(label), label);
  assert.equal(c.AtlasZh.text('Support and Resistance'), '支撐與壓力');
  const reviews = JSON.parse(fs.readFileSync(path.join(__dirname, '..', 'scripts', 'zh-core-source-reviews-94.json'), 'utf8'));
  const prose = [
    article.title, article.summary, article.sourceSummary, article.provenance,
    ...article.sections.flatMap(section => [section.heading, ...section.paragraphs]),
    ...article.caseQuiz.flatMap(quiz => [quiz.question, ...quiz.choices, quiz.explanation]),
    ...article.sources.flatMap(source => [source.title, source.author, source.scope]),
    guide.advancedLabel, costFigure.alt, costFigure.caption,
    ...reviews.flatMap(review => [review.sourceTitleZh, review.authorConfirmed, review.summaryZh, review.readScope, review.dateNoteZh, review.limitsZh, ...review.keyPointsZh]),
    ...cards.flatMap(card => [card.title, card.summary, card.author, card.dateNote, card.access, ...Object.values(card.review)]),
    community.intro.heading, community.intro.text,
  ];
  for (const text of prose) assert.equal(c.AtlasZh.text(text, article.glossary), text, String(text).slice(0, 40));
});

test('K 棒證據：台積電 12/21 同一根日線放在兩種背景，正文、圖與自測共用數字；帶底線的識別碼不被拆開', () => {
  const article = JSON.parse(read('reading/articles/brooks-candle-evidence.json'));
  const guide = guides['brooks-candle-evidence'];
  const nov = tsmc.months.find(month => month.month === '2026-11'), middle = (nov.h + nov.l) / 2;
  assert.ok(guide.editorialUpdated >= '2026-12-22');
  assert.equal(guide.advancedFrom, 5);
  assert.deepEqual(guide.table.rows.map(row => row[1]), ['2,200 − 2,145 = 55', '2,195 − 2,160 = 35', '2,200 − 2,195 = 5', '2,160 − 2,145 = 15']);
  assert.deepEqual(article.sections.slice(0, 5).map(section => section.heading.slice(0, 2)), ['一、', '二、', '三、', '四、', '五、']);
  assert.ok(article.sections.slice(5).every(section => section.heading.startsWith('進階｜')));

  // 第二節與第五節沿用導讀表的同一根棒。
  const two = article.sections[1].paragraphs.join('');
  for (const fact of ['開 2,160、高 2,200、低 2,145、收 2,195', '最高 ' + fmt(nov.h) + '、最低 ' + fmt(nov.l), '中點 ' + fmt(middle, 1), '中點上方 ' + (bar21.c - middle) + ' 元', '離上緣還有 ' + (nov.h - bar21.c) + ' 元', '收 ' + fmt(priorClose), '開盤就高出 ' + (bar21.o - priorClose) + ' 元']) assert.ok(two.includes(fact), fact);
  const five = article.sections[4].paragraphs.join('');
  for (const fact of ['收破 11 月高點 2,395', '中點 2,182.5 以下', '收在 2,195 以上', '收回 2,125 以下', '開 2,165、高 2,180、低 2,135、收 2,145', '甲的失敗條件成立', '乙的兩個條件都沒有成立', '不是事前預測']) assert.ok(five.includes(fact), fact);
  // 用隔天收盤核對：甲跌回月區間中點以下；乙介於前收與 12/21 收盤之間，兩條都未成立。
  assert.ok(bar22.c < middle && !(bar22.c > nov.h));
  assert.ok(!(bar22.c >= bar21.c) && !(bar22.c < priorClose));
  // 內包棒與均價兩個進階例。
  assert.ok(bar22.h < bar21.h && bar22.l < bar21.l);
  const vwap = bar21.value / bar21.shares;
  assert.equal(vwap.toFixed(2), '2180.01');
  assert.ok(bar22.h < vwap && Math.round(vwap) === bar22.h);
  assert.equal((bar22.h + bar22.l) / 2, 2157.5);

  const figures = JSON.parse(read('reading/figures.json')).figures.filter(figure => figure.article === article.id);
  const two_bg = figures.find(figure => figure.id === 'candle-two-backgrounds');
  assert.equal(two_bg.afterSection, 1);
  assert.equal(two_bg.mobileSrc, two_bg.src);
  assert.equal(figures.find(figure => figure.id === 'brooks-candle-evidence-shape').afterSection, 0);
  assert.equal(figures.find(figure => figure.id === 'candle-equal-display-raw-high').afterSection, 6);
  const svg = read(two_bg.src);
  assert.match(svg, new RegExp('<title id="t">' + two_bg.title + '</title>'));
  for (const fact of ['開 2,160、高 2,200、低 2,145、收 2,195', '背景是上個月的高低區間', '延續：下一根收破 2,395', '失敗：收回 2,182.5 以下', '延續：下一根收在 2,195 以上', '失敗：下一根收回 2,125 以下', '12/22 收 2,145', '失敗條件成立', '兩條都未成立']) assert.ok(svg.includes(fact), fact);
  // 甲的月區間每 1 元 0.6 px，425 元高 255 px。
  assert.ok(svg.includes('height="' + (nov.h - nov.l) * 0.6 + '"'));
  const renderer = {AtlasFigureData:JSON.parse(read('reading/figures.json')), AtlasReadingGuideData:guides};
  vm.runInNewContext(read('reader-figures.js'), renderer);
  assert.match(renderer.AtlasFigures.render(article, 1), /candle-two-backgrounds\.svg/);

  assert.ok(article.caseQuiz.length >= 7);
  assert.deepEqual(article.caseQuiz.slice(0, 7).map(quiz => quiz.answerIndex), [1, 0, 2, 1, 1, 0, 1]);
  assert.match(article.caseQuiz[2].explanation, /陰線不等於失敗/);
  const advanced = article.sections[7];
  assert.match(advanced.heading, /好買點不一定是好訊號棒/);
  assert.match(advanced.paragraphs.at(-1), /^限制｜.*沒有 Al Brooks、版主或課程團隊的回覆/);
  const urls = article.sources.map(source => source.url);
  for (const url of ['https://www.brookstradingcourse.com/support-forum/08-candles-setups-and-signal-bars/signal-bars-2/', 'https://www.brookstradingcourse.com/support-forum/08-candles-setups-and-signal-bars/video-08a-weak-signal-bar-still-can-be-good/']) assert.ok(urls.includes(url), url);
  assert.deepEqual(article.courseRefs.map(ref => ref.unit).sort(), ['08A', '08B']);
  assert.match(article.courseRefs.find(ref => ref.unit === '08A').relation, /本站未觀看內容/);

  const community = JSON.parse(read('reading/community.json'));
  const cards = community.items.filter(item => item.batch === 122);
  assert.deepEqual(cards.map(card => card.id), ['brooks-forum-signal-bar-vs-better-buy']);
  assert.ok(community.batches.some(batch => batch.batch === 122));

  const c = {};
  vm.runInNewContext(read('chinese-data.js'), c);
  vm.runInNewContext(read('chinese.js'), c);
  for (const label of ['PA_BREAKOUT_V1', 'Mayfair_Ventures', 'Session Volume Profile', 'Volume Profile', 'CME Group']) assert.equal(c.AtlasZh.text(label), label);
  assert.equal(c.AtlasZh.text('不把 CME 交易所細則移植'), '不把芝加哥商業交易所細則移植');
  assert.equal(c.AtlasZh.text('Price action'), '價格行為');
  assert.equal(c.AtlasZh.text('breakout_test'), 'breakout_test');
  const stop = JSON.parse(read('reading/articles/pa3-stop-execution.json'));
  assert.equal(c.AtlasZh.text(stop.sourceSummary), stop.sourceSummary);
  assert.doesNotMatch(stop.sourceSummary, /CME 交易所/);
  const register = JSON.parse(read('reading/articles/pa3-research-register.json'));
  assert.ok(register.sections[2].paragraphs[0].startsWith('本站建議每次記錄：版本編號、'));
  assert.ok(!JSON.stringify(register).includes('版本 ID'));
  const reviews = JSON.parse(fs.readFileSync(path.join(__dirname, '..', 'scripts', 'zh-core-source-reviews-95.json'), 'utf8'));
  const prose = [
    article.provenance, guide.advancedLabel, guide.counterexample, two_bg.alt, two_bg.caption,
    ...article.sections.flatMap(section => [section.heading, ...section.paragraphs]),
    ...article.caseQuiz.flatMap(quiz => [quiz.question, ...quiz.choices, quiz.explanation]),
    ...article.sources.filter(source => reviews.some(review => review.url === source.url)).flatMap(source => [source.title, source.author, source.scope]),
    ...reviews.flatMap(review => [review.sourceTitleZh, review.authorConfirmed, review.summaryZh, review.readScope, review.dateNoteZh, review.limitsZh, ...review.keyPointsZh]),
    ...cards.flatMap(card => [card.title, card.summary, card.author, card.dateNote, card.access, ...Object.values(card.review)]),
    community.intro.heading, community.intro.text,
  ];
  for (const text of prose) assert.equal(c.AtlasZh.text(text, article.glossary), text, String(text).slice(0, 40));
});

test('R 與部位大小：練習有答案，三種停損、兩份預算與反向檢查的數字在正文、圖與自測一致', () => {
  const article = JSON.parse(read('reading/articles/practice-risk-in-r.json'));
  const guide = guides['practice-risk-in-r'];
  assert.ok(guide.editorialUpdated >= '2026-12-22');
  assert.equal(guide.advancedFrom, 5);
  assert.deepEqual(article.sections.slice(0, 5).map(section => section.heading.slice(0, 2)), ['一、', '二、', '三、', '四、', '五、']);
  assert.ok(article.sections.slice(5).every(section => section.heading.startsWith('進階｜')));
  assert.ok(!article.sections.some(section => section.heading.startsWith('原創導讀')));
  assert.ok(!JSON.stringify(article).includes('每日決策台'));

  // 每股計畫風險＝價差＋來回成本 0.585%；股數向下取整。
  const stops = [bar21.l - 5, priorClose - 5, tsmc.months[0].l - 5];
  assert.deepEqual(stops, [2140, 2120, 1965]);
  const risks = stops.map(stop => perShare(bar21.c, stop));
  assert.deepEqual(risks.map(risk => fmt(risk, 2)), ['67.84', '87.84', '242.84']);
  const sized = budget => risks.map(risk => Math.floor(budget / risk));
  assert.deepEqual(sized(250), [3, 2, 1]);
  assert.deepEqual(sized(1000), [14, 11, 4]);
  assert.deepEqual(sized(250).map((shares, i) => fmt(shares * risks[i], 1)), ['203.5', '175.7', '242.8']);
  assert.deepEqual(sized(1000).map((shares, i) => fmt(shares * risks[i], 1)), ['949.8', '966.2', '971.4']);
  const worse = perShare(2205, 2140);
  assert.equal(fmt(worse, 2), '77.90');
  assert.equal(fmt(14 * worse, 1), '1,090.6');
  assert.equal(Math.floor(1000 / worse), 12);
  assert.equal(fmt(12 * worse, 1), '934.8');
  const text = index => article.sections[index].paragraphs.join('');
  for (const fact of ['2,195', '2,140', '55 元', '每檔 5 元', '0.585%', '12.84 元', '67,841 元']) assert.ok(text(0).includes(fact), fact);
  for (const fact of ['2,305', '最高只到 2,180', '110,000 元', '淨利約 96,672 元', '1.76R', '1.42 倍', '「淨 2R」']) assert.ok(text(2).includes(fact), fact);
  for (const fact of ['67.84 元', '87.84 元', '242.84 元', '三種都是 0 張', '14、11、4 股', '949.8、966.2、971.4 元', '1,000 股', '500 股']) assert.ok(text(3).includes(fact), fact);
  for (const fact of ['2,205', '差 10 元', '65 元', '77.90 元', '1,090.6 元', '改成 12 股']) assert.ok(text(4).includes(fact), fact);

  const figures = JSON.parse(read('reading/figures.json')).figures.filter(figure => figure.article === article.id);
  const sizing = figures.find(figure => figure.id === 'practice-risk-sizing-budgets');
  assert.equal(sizing.afterSection, 3);
  assert.equal(sizing.mobileSrc, sizing.src);
  const svg = read(sizing.src);
  assert.match(svg, new RegExp('<title id="t">' + sizing.title + '</title>'));
  for (const fact of ['55＋12.84＝67.84', '75＋12.84＝87.84', '230＋12.84＝242.84', '14 股（約 949.8 元）', '11 股（約 966.2 元）', '4 股（約 971.4 元）', '65＋12.90＝77.90 元', '14 股約 1,090.6 元']) assert.ok(svg.includes(fact), fact);
  // 長條與金額同比例：每 1 元 1.6 px。
  for (const width of [88, 120, 368, 20.5]) assert.ok(svg.includes('width="' + width + '"'), String(width));
  const table = figures.find(figure => figure.id === 'practice-risk-in-r-table');
  assert.match(table.caption, /預算 250 元/);
  assert.doesNotMatch(table.caption, /圖中路徑、標記及數字由本站自編/);

  assert.deepEqual(article.caseQuiz.slice(0, 6).map(quiz => quiz.answerIndex), [1, 0, 2, 0, 1, 1]);
  assert.deepEqual(article.caseQuiz.slice(0, 6).map(quiz => quiz.afterBar ?? null), [null, null, null, 1, 2, null]);
  assert.match(article.caseQuiz[2].explanation, /1,090\.6 元/);
  const advanced = article.sections.find(section => section.heading.includes('論壇與 TradingView'));
  assert.match(advanced.paragraphs.at(-1), /^限制｜論壇版主是管理者，不代表 Al Brooks 本人/);
  const urls = article.sources.map(source => source.url);
  for (const url of ['https://data.gov.tw/dataset/11549', 'https://www.twse.com.tw/en/products/system/trading.html', 'https://www.brookstradingcourse.com/support-forum/33-protective-stops/33-protective-stop-determines-position-size/', 'https://www.brookstradingcourse.com/support-forum/33-protective-stops/tight-stops-vs-wide-stops/', 'https://in.tradingview.com/chart/BTCUSD/BB3JTyox-How-to-calculate-position-size']) assert.ok(urls.includes(url), url);
  assert.equal(article.courseRefs.find(ref => ref.unit === '33A').topic, '保護停損');

  const community = JSON.parse(read('reading/community.json'));
  const cards = community.items.filter(item => item.batch === 123);
  assert.deepEqual(cards.map(card => card.id).sort(), ['brooks-forum-stop-sets-position-size', 'tradingview-btc-position-size-700']);
  const html = read('index.html');
  assert.ok(html.includes('累積 ' + community.items.length + ' 篇選讀'));

  const c = {};
  vm.runInNewContext(read('chinese-data.js'), c);
  vm.runInNewContext(read('chinese.js'), c);
  assert.equal(c.AtlasZh.text('First Steps in Trading｜公開課綱'), 'First Steps in Trading｜公開課綱');
  // 替換後的中文詞與相鄰中文之間不留空格；括號裡緊接在同義中文後的英文原詞保留英文。
  assert.equal(c.AtlasZh.text('另希望 podcast 更新更多'), '另希望 podcast 更新更多');
  assert.equal(c.AtlasZh.text('2026 年 Price action 課程'), '2026 年價格行為課程');
  assert.equal(c.AtlasZh.text('由 CME Group 公布'), '由 CME Group 公布');
  // 英文片語整段翻完才換，不留半中半英。
  assert.equal(c.AtlasZh.text('Support and Resistance zones'), 'Support and Resistance zones');
  assert.equal(c.AtlasZh.text('Trading Price Action Trends'), 'Trading Price Action Trends');
  assert.equal(c.AtlasZh.text('突破（breakout）'), '突破（breakout）');
  const effort = JSON.parse(read('reading/articles/wyckoff-effort.json'));
  assert.equal(c.AtlasZh.text('買賣報價差（bid–ask spread）來自同一時點', effort.glossary), '買賣報價差（bid–ask spread）來自同一時點');
  // 譯註已寫出中文時保留英文原詞；「原文：」後的授權歸屬保留原標題到下一個句號。
  assert.equal(c.AtlasZh.text('good market structure 譯為「良好的市場結構」'), 'good market structure 譯為「良好的市場結構」');
  assert.equal(c.AtlasZh.text('impulse 在此譯為推動'), 'impulse 在此譯為推動');
  assert.equal(c.AtlasZh.text('原文：Wikibooks contributors，Technical Analysis／Patterns，固定版本 4351762。'), '原文：Wikibooks contributors，Technical Analysis／Patterns，固定版本 4351762。');
  assert.equal(c.AtlasZh.text('原文：A。Support and Resistance'), '原文：A。支撐與壓力');
  const reviews = JSON.parse(fs.readFileSync(path.join(__dirname, '..', 'scripts', 'zh-core-source-reviews-96.json'), 'utf8'));
  const prose = [
    article.sourceSummary, article.provenance, guide.example, guide.check.answer, guide.advancedLabel, sizing.alt, sizing.caption, table.alt, table.caption,
    ...article.sections.flatMap(section => [section.heading, ...section.paragraphs]),
    ...article.caseQuiz.flatMap(quiz => [quiz.question, ...quiz.choices, quiz.explanation]),
    ...article.sources.flatMap(source => [source.title, source.author, source.scope]),
    ...reviews.flatMap(review => [review.sourceTitleZh, review.authorConfirmed, review.summaryZh, review.readScope, review.dateNoteZh, review.limitsZh, ...review.keyPointsZh]),
    ...cards.flatMap(card => [card.title, card.summary, card.author, card.dateNote, card.access, ...Object.values(card.review)]),
    community.intro.heading, community.intro.text,
  ];
  for (const text of prose) assert.equal(c.AtlasZh.text(text, article.glossary), text, String(text).slice(0, 40));
});

test('停損觸發之後：限價等待的取捨用 12/11 至 12/17 的日線算，圖說、正文與自測共用數字', () => {
  const article = JSON.parse(read('reading/articles/pa3-stop-execution.json'));
  const entry = 2160, risk = entry - 2095, limit = 2085, inR = price => ((entry - price) / risk).toFixed(2);
  const waiting = tsmcSpan('12-11', '12-16'), filled = tsmcDay('12-17');
  assert.ok(waiting.every(bar => bar.h < limit) && filled.h >= limit && tsmcDay('12-10').l > 2095);
  assert.deepEqual([inR(tsmcDay('12-11').o), inR(tsmcDay('12-11').l), inR(lowOf(waiting)), inR(limit)], ['2.31', '2.46', '3.08', '1.15']);
  const third = article.sections.find(section => section.heading === '三、改成限價，仍有未成交的風險');
  const waited = third.paragraphs.join('');
  assert.match(waited, /帳面虧損每股 150 元，約 2\.31R/);
  assert.match(waited, /200 元、約 3\.08R/);
  assert.match(waited, /限價保護的是成交價，不是虧損的上限/);
  assert.match(article.sections[0].paragraphs[0], /CME Group 的教材/);
  assert.match(article.sections[0].paragraphs[2], /美國金融業監管局/);
  assert.ok(article.caseQuiz.length >= 5);
  const staged = article.caseQuiz.filter(quiz => quiz.afterBar != null);
  assert.deepEqual(staged.map(quiz => quiz.afterBar), [4, 4, 7, 8]);
  assert.match(staged[1].choices[staged[1].answerIndex], /150 元、約 2\.31R/);
  assert.match(staged[3].choices[staged[3].answerIndex], /日線看不出何時到 2,085/);
  assert.ok(article.sources.some(source => source.url === 'https://www.finra.org/investors/insights/stop-orders-factors-consider-during-volatile-markets'));
  const overview = JSON.parse(read('reading/figures.json')).figures.find(figure => figure.id === 'pa3-stop-execution-replay-overview');
  assert.doesNotMatch(overview.caption, /正文另組數字/);
  assert.match(overview.caption, /與正文第二、三節共用數字/);
  const c = {};
  vm.runInNewContext(read('chinese-data.js'), c);
  vm.runInNewContext(read('chinese.js'), c);
  const reviews = JSON.parse(fs.readFileSync(path.join(__dirname, '..', 'scripts', 'zh-core-source-reviews-97.json'), 'utf8'));
  const prose = [
    overview.caption, overview.alt,
    ...article.sections.slice(0, 3).flatMap(section => [section.heading, ...section.paragraphs]),
    ...article.caseQuiz.flatMap(quiz => [quiz.question, ...quiz.choices, quiz.explanation]),
    ...reviews.flatMap(review => [review.sourceTitleZh, review.authorConfirmed, review.summaryZh, review.readScope, review.dateNoteZh, review.limitsZh, ...review.keyPointsZh]),
  ];
  for (const text of prose) assert.equal(c.AtlasZh.text(text, article.glossary), text, String(text).slice(0, 40));
});

test('標日期的台積電 K 棒與證交所資料檔逐欄相同，來源與授權有標示', () => {
  assert.equal(tsmc.code, '2330');
  assert.match(tsmc.source.license, /政府資料開放授權條款/);
  const byDate = new Map(tsmcFile.bars.map(bar => [bar.date, bar]));
  assert.deepEqual(tsmcFile.bars.map(bar => bar.date), [...byDate.keys()].sort());
  for (const bar of tsmcFile.bars) {
    assert.ok(bar.l <= Math.min(bar.o, bar.c) && bar.h >= Math.max(bar.o, bar.c), bar.date);
    // 1,000 元以上每檔 5 元。
    for (const key of ['o', 'h', 'l', 'c']) assert.equal(bar[key] % 5, 0, bar.date + key);
    const average = bar.value / bar.shares;
    assert.ok(average >= bar.l && average <= bar.h, bar.date);
  }
  assert.equal(bar22.c - bar22.change, bar21.c);
  // Each day's change matches the previous close, except on the ex-dividend day, which is listed as an event.
  const exDividend = new Set(tsmc.events.map(event => event.date));
  tsmcFile.bars.slice(1).forEach((bar, i) => { if (!exDividend.has(bar.date)) assert.equal(bar.c - tsmcFile.bars[i].c, bar.change, bar.date); });
  const provenance = JSON.parse(fs.readFileSync(path.join(__dirname, '../scripts/tsmc-2330-provenance.json'), 'utf8'));
  const archived = new Set(provenance.files.map(item => item.date));
  assert.ok(tsmc.bars.every(bar => archived.has(bar.date) || bar.date >= '2026-12-21'));
  assert.ok(provenance.files.every(item => item.path.includes('/TWSE-STOCK_DAY_ALL/') && item.path.includes(item.date)));
  const real = articles.filter(article => article.chartCase?.dataKind === 'twse-daily');
  assert.ok(real.length >= 2);
  for (const article of real) {
    if (article.chartCase.closes) {
      article.chartCase.closes.forEach((price, i) => assert.equal(price, byDate.get(article.chartCase.dates[i]).c, article.id));
    } else for (const bar of article.chartCase.bars) {
      const {o, h, l, c} = byDate.get(bar.date) ?? {};
      assert.deepEqual({o:bar.o, h:bar.h, l:bar.l, c:bar.c}, {o, h, l, c}, article.id + bar.date);
    }
    assert.ok(article.sources.some(source => source.url === tsmc.source.page), article.id);
  }
  const figures = JSON.parse(read('reading/figures.json')).figures.filter(figure => figure.priceData === 'twse-2330');
  assert.ok(figures.length >= 30);
  for (const figure of figures) assert.match(read(figure.src), /臺灣證券交易所|台積電/, figure.id);
});

test('小賺多次：成本與兩平勝率由股價和費率算出，訂單卡的觸發與真實日線相符', () => {
  const guide = guides['brooks-scalp-math'], article = articles.find(item => item.id === 'brooks-scalp-math');
  const cost = +roundTrip(bar22.o, 0.0015).toFixed(2);
  assert.equal(cost, 9.42);
  const net = wins => +(wins * 20 - (20 - wins) * 100 - 20 * cost).toFixed(1);
  assert.deepEqual([16, 17, 18, 19].map(net), [-268.4, -148.4, -28.4, 91.6]);
  assert.deepEqual(guide.table.rows.map(row => row[2]), ['＋320', '−400', '−80', '188.4', '−268.4']);
  const nextDay = +roundTrip(bar22.o).toFixed(2);
  assert.equal(nextDay, 12.67);
  assert.equal((-80 - 20 * nextDay).toFixed(1), '-333.4');
  for (const fact of ['−333.4 元', '−16.67 元']) assert.ok(guide.check.answer.includes(fact), fact);
  assert.match(article.caseQuiz[0].choices[article.caseQuiz[0].answerIndex], /148\.4/);

  const order = guides['brooks-order-intent'];
  const buy = bar21.h + 5, sell = bar21.l - 5;
  assert.deepEqual([buy, sell], [2205, 2140]);
  assert.ok(bar22.h < buy && bar22.l <= sell);
  assert.ok(order.example.includes(fmt(buy)) && order.example.includes(fmt(sell)));
  const limit = articles.find(item => item.id === 'brooks-order-intent').caseQuiz[0];
  assert.equal(limit.choices[limit.answerIndex], fmt(bar22.l - 5) + ' 或更低');
});

test('改寫成台積電例子的五篇，中文經呈現層後不變，也不再沿用舊的虛構價格', () => {
  const c = {};
  vm.runInNewContext(read('chinese-data.js'), c);
  vm.runInNewContext(read('chinese.js'), c);
  const reviews = JSON.parse(fs.readFileSync(path.join(__dirname, '..', 'scripts', 'zh-core-source-reviews-98.json'), 'utf8'));
  for (const id of ['brooks-candle-evidence', 'brooks-order-intent', 'brooks-scalp-math', 'practice-risk-in-r', 'pp2-structural-stop']) {
    const article = articles.find(item => item.id === id), guide = guides[id];
    const prose = [article.title, article.subtitle, article.summary, guide.example, guide.takeaway, guide.counterexample, guide.check.question, guide.check.answer, guide.figure.alt, guide.figure.caption, ...guide.table.rows.flat(),
      ...article.sections.flatMap(section => section.paragraphs.filter(text => /台積電|2,1\d\d|證交所/.test(text)))];
    for (const text of prose) assert.equal(c.AtlasZh.text(text, article.glossary), text, id + String(text).slice(0, 40));
    assert.doesNotMatch(JSON.stringify([article.sections, article.caseQuiz, guide]), /24,000|25,025|開 100、高 110|一口 600|乘數 10/, id);
  }
  for (const review of reviews) for (const text of [review.summaryZh, review.readScope, review.limitsZh, ...review.keyPointsZh]) assert.equal(c.AtlasZh.text(text), text, String(text).slice(0, 40));
});

test('時間退出、追蹤停損、取消與平均 K 的算例都能從台積電日線重算', () => {
  // Time exit: four full bars from 12/01, filled at the next open.
  const held = tsmcSpan('12-01', '12-04'), entry = held[0].o;
  assert.equal(held.length, 4);
  assert.deepEqual([entry, held[3].c, tsmcDay('12-07').o - entry], [2270, 2260, -55]);
  const marked = (from, to, price) => tsmcSpan(from, to).slice(0, 3).some(bar => bar.c >= price + 45);
  assert.deepEqual([marked('12-01', '12-03', entry), marked('12-18', '12-22', tsmcDay('12-18').o)], [true, false]);
  assert.match(guides['pp2-time-exit'].check.answer, /2,215 − 2,270＝−55 元/);

  // Trailing stop: one tick under the lower of the last two closed lows, never moved down.
  const run = (from, initial) => {
    const start = tsmc.bars.indexOf(tsmcDay(from));
    let stop = initial;
    for (let i = start; i < tsmc.bars.length; i++) {
      if (tsmc.bars[i].l <= stop) return {date:tsmc.bars[i].date, exit:Math.min(stop, tsmc.bars[i].o)};
      stop = Math.max(stop, Math.min(tsmc.bars[i].l, tsmc.bars[i - 1].l) - 5);
    }
  };
  assert.deepEqual(run('12-01', 2175), {date:'2026-12-04', exit:2275});
  assert.deepEqual(run('11-27', tsmcDay('11-26').l - 5), {date:'2026-12-04', exit:2275});
  assert.deepEqual([2275 - tsmcDay('12-01').o, 2275 - tsmcDay('11-27').o], [5, 130]);
  // A sell limit at entry + 70 fills at the open when the market gaps above it.
  assert.deepEqual([tsmcDay('12-02').o - tsmcDay('12-01').o, tsmcDay('11-30').o - tsmcDay('11-27').o], [70, 80]);
  assert.ok(tsmcDay('12-01').h < 2340 && tsmcDay('11-27').h < 2215);
  assert.match(guides['pp2-target-trailing'].table.rows[1][2], /＋130/);

  // Cancelled on the gap: 95 over a cap of 80.
  assert.equal(tsmcDay('11-30').o - (tsmcDay('11-27').l - 5), 95);
  assert.match(guides['pa3-anti-playbook'].table.rows[1][2], /95 元，超過 80 元/);

  // Heikin-Ashi from the first bar in the file.
  let ha = null, before = null;
  for (const bar of tsmc.bars) {
    const c = (bar.o + bar.h + bar.l + bar.c) / 4, o = ha ? (ha.o + ha.c) / 2 : (bar.o + bar.c) / 2;
    [before, ha] = [ha, {o, c, h:Math.max(bar.h, o, c), l:Math.min(bar.l, o, c)}];
    if (bar.date === '2026-12-16') break;
  }
  const text = articles.find(item => item.id === 'pp2-signal-gap').sections[8].paragraphs.join('');
  for (const value of [before.o, before.c, ha.o, ha.c, (ha.o + ha.h + ha.l + ha.c) / 4]) assert.ok(text.includes(fmt(value, 2)), value);
  assert.ok(ha.o > tsmcDay('12-16').h && ha.c < ha.o);
});

test('三棒缺口的回補率由全部日線重算，觀察未滿的另列；擺動點與結構改變可核對', () => {
  const gaps = [];
  tsmc.bars.forEach((bar, i) => {
    if (i < 2) return;
    const first = tsmc.bars[i - 2];
    if (bar.l > first.h) gaps.push({i, up:true, near:bar.l, far:first.h});
    if (bar.h < first.l) gaps.push({i, up:false, near:bar.h, far:first.l});
  });
  const rates = size => {
    const full = gaps.filter(gap => gap.i + size < tsmc.bars.length);
    const hit = pick => full.filter(gap => tsmc.bars.slice(gap.i + 1, gap.i + 1 + size).some(bar => gap.up ? bar.l <= pick(gap) : bar.h >= pick(gap))).length;
    return [full.length, hit(gap => gap.near), hit(gap => (gap.near + gap.far) / 2), hit(gap => gap.far)];
  };
  assert.equal(gaps.length, 17);
  assert.deepEqual(rates(3), [15, 10, 8, 6]);
  assert.deepEqual([rates(5)[0], rates(5)[3]], [13, 10]);
  const text = JSON.stringify(articles.find(item => item.id === 'ict-event-rates')) + JSON.stringify(guides['ict-event-rates']);
  for (const value of ['10／15', '8／15', '6／15', '6／10', '37.5%', '43.75%', '76.9%']) assert.ok(text.includes(value), value);
  // The two unfinished candidates: 12/18 not touched yet, 12/21 already touched on 12/22.
  const [a, b] = gaps.slice(-2);
  assert.deepEqual([a.near, a.far, b.near, b.far], [2105, 2025, 2145, 2105]);
  assert.ok(tsmcSpan('12-21', '12-22').every(bar => bar.l > a.near) && tsmcDay('12-22').l < b.near && tsmcDay('12-22').l > b.far);

  // A swing high needs two lower highs on each side, all closed.
  const swing = bars => bars.every((bar, i) => i === 2 || bar.h < bars[2].h);
  assert.deepEqual([swing(tsmcSpan('11-30', '12-04')), swing(tsmcSpan('12-16', '12-22'))], [true, false]);
  assert.equal(tsmcDay('11-20').l, tsmcDay('11-23').l);

  // Structure change: 2,000 broken on 12/16, 2,080 passed at the close on 12/17, no displacement by the site's own rule.
  assert.ok(tsmcDay('12-16').l < tsmcDay('12-11').l && tsmcDay('12-17').c > tsmcDay('12-14').h);
  const at = tsmc.bars.indexOf(tsmcDay('12-17')), bodies = tsmc.bars.slice(at - 20, at).map(bar => Math.abs(bar.c - bar.o)).sort((x, y) => x - y);
  const median = (bodies[9] + bodies[10]) / 2;
  assert.equal(median, 22.5);
  assert.ok(tsmcDay('12-17').c - tsmcDay('12-17').o < median * 1.5);
  assert.match(articles.find(item => item.id === 'ict-structure').sections[3].paragraphs.join(''), /中位數是 22\.5 元/);
});

test('相對強弱、縮量回測、三根棒與筆數股數的算例都能從資料檔重算', () => {
  const bench = tsmc.benchmark.closes, own = bench.map(item => tsmc.bars.find(bar => bar.date === item.date).c);
  const move = values => values.at(-1) / values[0] - 1, a = move(own), b = move(bench.map(item => item.c));
  assert.deepEqual([(a * 100).toFixed(2), (b * 100).toFixed(2), ((a - b) * 100).toFixed(2), (((1 + a) / (1 + b) - 1) * 100).toFixed(2)], ['-8.05', '-10.26', '2.21', '2.46']);
  const cycle = articles.find(item => item.id === 'wyckoff-cycle').sections[5].paragraphs.join('');
  for (const value of ['8.05%', '10.26%', '2.21 個百分點', '2.46%', '23.114', '23.683']) assert.ok(cycle.includes(value), value);

  // 1,970 tested three times: equal low on 11/23, lower low on 12/16 with even less volume.
  const event = tsmcDay('11-20'), first = tsmcDay('11-23'), second = tsmcDay('12-16');
  assert.ok(first.l === event.l && second.l < event.l && second.c > event.l);
  assert.deepEqual([(first.shares / event.shares * 100).toFixed(1), (second.shares / event.shares * 100).toFixed(1)], ['78.7', '46.7']);
  const recent = tsmcSpan('12-09', '12-15').reduce((sum, bar) => sum + bar.shares, 0) / 5;
  assert.equal((second.shares / recent).toFixed(2), '1.26');
  assert.match(articles.find(item => item.id === 'wyckoff-spring').sections[5].paragraphs.join(''), /0\.47 倍.*1\.26 倍/);

  // Third bar trades above 2,135 and closes below it.
  const [x, y, z] = tsmcSpan('12-08', '12-10');
  assert.deepEqual([x.h - x.l, x.c - x.o, y.h - y.l, y.c - y.o], [45, 5, 35, 10]);
  assert.ok(z.h > y.h && z.c < y.h);

  // Trades and shares grow at different rates.
  const u = tsmcDay('12-14'), v = tsmcDay('12-15');
  assert.deepEqual([((v.trades / u.trades - 1) * 100).toFixed(1), ((v.shares / u.shares - 1) * 100).toFixed(1)], ['147.4', '24.1']);
  assert.match(articles.find(item => item.id === 'school-same-chart').sections[5].paragraphs.join(''), /147\.4%.*24\.1%/);
});

test('看圖筆記、複盤與計畫的例子能從資料檔重算，新讀來源有短句與限制', () => {
  const edge = topOf(tsmcSpan('12-08', '12-18'));
  assert.ok(tsmcDay('12-21').c > edge && tsmcDay('12-22').c < edge);
  // Both levels inside one bar, order unknown.
  const bar = tsmcDay('11-17');
  assert.ok(bar.h >= 2265 && bar.l <= 2160);
  assert.deepEqual([2230 - bar.o, 2160 - bar.o, 2265 - bar.o], [35, -35, 70]);
  // Two similar bars, different places and different next opens.
  const pairs = [['12-16', '12-17'], ['12-21', '12-22']].map(([day, next]) => { const b = tsmcDay(day), stop = b.l - 5, open = tsmcDay(next).o; return [b.c - b.o, 2350 - b.c, b.c - stop, 2350 - open, open - stop]; });
  assert.deepEqual(pairs, [[40, 330, 65, 270, 125], [35, 155, 55, 185, 25]]);
  assert.ok(tsmcDay('12-22').l <= tsmcDay('12-21').l - 5);
  // Plan A never trades back into its range on 11/30; plan B opens at the top of its range.
  assert.ok(tsmcDay('11-30').l > 2200);
  assert.equal(tsmcDay('12-10').o - 2095, 65);
  assert.match(guides['practice-plan-not-stop-only'].table.rows[1][1], /最低 2,205/);
  const reviews = JSON.parse(fs.readFileSync(path.join(__dirname, '..', 'scripts', 'zh-core-source-reviews-99.json'), 'utf8'));
  assert.equal(reviews.length, 3);
  for (const review of reviews) {
    assert.ok(review.shortExcerpt.en.split(' ').length < 15);
    assert.match(review.limitsZh, /樣本/);
    assert.ok(articles.some(article => article.sources.some(source => source.url === review.url)), review.url);
  }
});

test('中文顯示層不改動已寫好的教材、社群卡與首頁文字', () => {
  const c = {};
  vm.runInNewContext(read('chinese-data.js'), c);
  vm.runInNewContext(read('chinese.js'), c);
  const zh = c.AtlasZh.text;
  // 句子在講解某個英文詞時，不能把那個詞換成中文。
  for (const text of ['原文的「may」最合適的翻法是？', '原文的「is thought」應如何理解？', '01 趨勢 Trends', '02 區間 Trading Ranges', '時區設為 America/New_York', '主課程版（Main）課綱', '回測過度配適機率（PBO）不是勝率，PBO 另有估計方法']) assert.equal(zh(text), text);
  assert.equal(zh('官方 Main 課綱'), '官方主課程版課綱');
  const skip = new Set(['contentRevisions', 'courseRefs', 'translation', 'translationRevisions', 'glossary', 'license', 'title', 'originalTitle', 'author', 'url', 'src', 'id']);
  const walk = (value, glossary, where) => {
    if (typeof value === 'string') { if (/[㐀-鿿]/.test(value)) assert.equal(zh(value, glossary), value, where + '｜' + value.slice(0, 60)); }
    else if (value && typeof value === 'object') for (const [key, item] of Object.entries(value)) if (!skip.has(key)) walk(item, glossary, where);
  };
  for (const article of articles) {
    walk(article, article.glossary, article.id);
    walk(guides[article.id], article.glossary, article.id);
    assert.equal(zh(article.title, article.glossary), article.title, article.id);
  }
  walk(JSON.parse(read('reading/community.json')).items, [], 'community');
  const home = read('index.html').replace(/<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>/g, '');
  for (const [, text] of home.matchAll(/>([^<>]*[A-Za-z][^<>]*)</g)) if (/[㐀-鿿]/.test(text)) assert.equal(zh(text), text, text.slice(0, 60));
});

test('量度目標、點數圖、支撐測試與型態紀錄的數字都由台積電日線重算', () => {
  const {pnfColumns} = require('../scripts/pnf-columns.cjs');
  const {columns, toBreak, coarse} = require('../scripts/tsmc-figures-batch132.cjs');
  const high = (from, to) => Math.max(...tsmcSpan(from, to).map(bar => bar.h)), low = (from, to) => Math.min(...tsmcSpan(from, to).map(bar => bar.l));
  const lesson = id => articles.find(article => article.id === id), prose = id => JSON.stringify([lesson(id).sections, lesson(id).caseQuiz, guides[id]]);
  const top = high('11-25', '11-27'), bottom = low('11-25', '11-27'), leg = tsmcDay('11-24').h - tsmcDay('11-20').l;
  assert.deepEqual([top, bottom, leg, top + leg, top + top - bottom, tsmcDay('11-24').h + leg], [2180, 2020, 260, 2440, 2340, 2490]);
  assert.ok(high('11-30', '12-22') >= 2340 && high('11-30', '12-22') < 2440);
  assert.equal(Math.max(...tsmcSpan('11-30', '12-22').map(bar => bar.c)), 2315);
  for (const value of ['2,440', '2,340', '2,490', '2,350', '2,315']) assert.ok(prose('licensed-measured-move').includes(value), value);

  const closes = tsmcSpan('11-13', '12-22').map(bar => ({date:bar.date, price:bar.c}));
  const shape = list => list.map(column => column.type + column.low + '-' + column.high);
  assert.deepEqual(shape(pnfColumns(closes, 20, 3)), shape(columns));
  assert.deepEqual(shape(toBreak).slice(1), ['X2020-2220', 'O2160-2200', 'X2180-2280']);
  assert.equal(toBreak[2].low + 3 * 20 * 3, 2340);
  // 50 元一格時，11/25 的回落不夠 3 格，沒有整理欄。
  assert.ok(2230 - Math.min(tsmcDay('11-25').c, tsmcDay('11-26').c) < 3 * 50);
  assert.deepEqual(shape(coarse), ['O2000-2350', 'X2050-2300', 'O2000-2250', 'X2050-2150']);
  // 原始序列一格一格驗證：同欄方向一致、新欄至少走 3 格。
  assert.deepEqual(shape(pnfColumns([100, 104, 103, 100, 101, 105].map((price, i) => ({date:i, price})), 1, 3)), ['X100-104', 'O100-103', 'X101-105']);

  const risk = tsmcDay('12-01').o - 2200, near = 2340 - tsmcDay('12-01').o, cost = 2270 * 0.001425 + 2340 * 0.004425;
  assert.deepEqual([risk, near, (90 / risk).toFixed(1), (180 / risk).toFixed(1), cost.toFixed(1), (near - cost).toFixed(1)], [70, 70, '1.3', '2.6', '13.6', '56.4']);
  for (const value of ['13.6', '56.4', '1.0 到 1.3', '2.6']) assert.ok(prose('wyckoff-template-uncertainty').includes(value), value);
  assert.deepEqual(['11-20', '12-03', '12-15', '12-21', '12-22'].map(date => tsmcDay(date).c), [2000, 2315, 2000, 2195, 2145]);

  const zone = {from:tsmcDay('11-20').l, to:tsmcDay('11-20').c}, touched = tsmcSpan('11-24', '12-17').filter(bar => bar.l <= zone.to);
  assert.deepEqual(touched.map(bar => [bar.date.slice(5), bar.l, bar.c]), [['12-11', 2000, 2010], ['12-15', 1995, 2000], ['12-16', 1960, 2020]]);
  assert.ok(tsmcSpan('11-24', '12-22').every(bar => bar.c >= zone.from));

  const edge = high('12-08', '12-17');
  assert.equal(edge, 2160);
  assert.deepEqual(['12-18', '12-21', '12-22'].map(date => [tsmcDay(date).h > edge, tsmcDay(date).c > edge]), [[true, false], [true, true], [true, false]]);
  assert.match(prose('ict-liquidity'), /12\/18 開 2,155、最高 2,165、最低 2,105、收 2,125/);
  const bar = tsmcDay('12-18');
  assert.deepEqual([bar.o, bar.h, bar.l, bar.c], [2155, 2165, 2105, 2125]);
  assert.equal(tsmcDay('12-22').shares - 23081444, 624000);
  for (const id of ['licensed-measured-move', 'wyckoff-template-uncertainty', 'licensed-support-resistance', 'practice-pattern-laboratory']) assert.doesNotMatch(prose(id), /95 到 100|100–110|100–102|上緣 110/, id);
});

test('支撐壓力的對照組、停損集中與委託流失衡，數字和來源紀錄、圖、答案一致', () => {
  const reviews = Object.fromEntries(JSON.parse(fs.readFileSync(path.join(__dirname, '../scripts/zh-core-source-reviews-100.json'), 'utf8')).map(review => [review.resourceId, review]));
  const lesson = id => articles.find(article => article.id === id), last = id => lesson(id).sections.flatMap(section => section.paragraphs).join('');

  // 台積電的任意檔位：開盤後跌到的每個 5 元檔位算一次，收盤高於它才算回升。
  const tally = {all:0, up:0};
  for (const bar of tsmc.bars) for (let level = bar.l; level < bar.o; level += 5) { tally.all++; if (bar.c > level) tally.up++; }
  assert.deepEqual(tally, {all:216, up:100});
  assert.equal((100 * tally.up / tally.all).toFixed(0), '46');
  const at2000 = tsmc.bars.filter(bar => bar.o > 2000 && bar.l <= 2000).map(bar => [bar.date.slice(5), bar.c > 2000]);
  assert.deepEqual(at2000, [['11-20', false], ['12-11', true]]);
  assert.equal((tsmcDay('12-07').o - tsmcDay('12-07').l) / 5, 15);
  const support = last('licensed-support-resistance');
  for (const value of ['60.8%', '56.2%', '4.6 個百分點', '216 次', '100 次回升', '約 46%']) assert.ok(support.includes(value), value);
  assert.equal((60.8 - 56.2).toFixed(1), '4.6');
  for (const value of ['60.8%', '56.2%']) assert.ok(reviews['osler-support-resistance-2000'].summaryZh.includes(value), value);
  for (const value of ['60.8%', '56.2%', '216 次']) assert.ok(read('images/study/support-published-vs-random.svg').includes(value), value);

  for (const value of ['14.3%', '6.9%', '0.061%', '0.054%', '9,655']) {
    assert.ok(last('ict-liquidity').includes(value), value);
    assert.ok(reviews['osler-stop-loss-cascades-2002'].summaryZh.includes(value), value);
  }

  // 委託流失衡：主動賣 30、買方新掛 50、賣方撤 10、主動買 10。
  assert.deepEqual([10 - 30, -30 + 50 + 10 + 10], [-20, 40]);
  const quiz = lesson('flow-absorption').caseQuiz.at(-1);
  assert.equal(quiz.choices[quiz.answerIndex], '−20 張與 ＋40 張');
  for (const value of ['65%', '32%', '35% 至 60%']) assert.ok(last('flow-absorption').includes(value) && JSON.stringify(reviews['cont-kukanov-stoikov-ofi']).includes(value), value);
  assert.match(last('flow-absorption'), /不是用這 10 秒預測下一個 10 秒/);

  // 影線與實體。
  const pause = tsmcSpan('11-25', '11-27'), top = Math.max(...pause.map(bar => bar.h));
  const body = Math.min(...pause.map(bar => Math.min(bar.o, bar.c)));
  assert.deepEqual([top, body, top + top - body, 2340 - (top + top - body)], [2180, 2145, 2215, 125]);
  assert.equal(Math.max(...pause.map(bar => Math.max(bar.o, bar.c))), top);

  // 訂單流的價位落在當天真實高低之間；張數標明是假設。
  const inside = (date, ...prices) => prices.every(price => price >= tsmcDay(date).l && price <= tsmcDay(date).h && price % 5 === 0);
  assert.ok(inside('12-02', 2345, 2350, 2330) && inside('12-21', 2200, 2195, 2190) && inside('12-22', 2140, 2135, 2145) && inside('12-07', 2215));
  assert.equal(tsmcDay('11-16').h, 2350);
  assert.ok(tsmcSpan('12-03', '12-22').every(bar => bar.h < 2350));
  for (const id of ['flow-footprint', 'flow-absorption', 'flow-depth']) {
    assert.match(lesson(id).provenance + JSON.stringify(lesson(id).sections), /假設/, id);
    assert.ok(lesson(id).sources.some(source => source.url === tsmc.source.page), id);
    assert.doesNotMatch(JSON.stringify([lesson(id).sections, lesson(id).caseQuiz, guides[id]]), /99\.9|阻力 ?100|價位 100/, id);
  }
  for (const review of Object.values(reviews)) assert.ok(review.shortExcerpt.en.split(/\s+/).length < 15, review.resourceId);
});

test('整理圖放在講解同一件事的段落', () => {
  const figures = JSON.parse(read('reading/figures.json')).figures;
  const expected = {
    'ict-session-close-vs-chart-bar':/時段結束、圖表收線/, 'ict-prior-high-evidence':/穿過前高又收回/, 'new-york-fall-back-twice':/01:30 出現兩次/,
    'stop-orders-near-round-numbers':/停損單會集中在哪裡/, 'winrate-cost-sensitivity':/來回成本升到多少/, 'failure-window-same-cohort':/觀察 5、10、20 棒/,
    'probability-brad-two-events':/出現 20%/, 'cvd-reset-open-close':/CVD 重置的那一棒/, 'cancel-request-before-fill':/已送出取消/,
    'practice-pattern-laboratory-map':/把價格事件與交易分開/, 'support-published-vs-random':/比隨便挑的價位好多少/, 'measured-move-tails-or-bodies':/影線算不算/,
    'trade-delta-vs-order-flow-imbalance':/主動賣出比較多/,
  };
  for (const [id, heading] of Object.entries(expected)) {
    const figure = figures.find(item => item.id === id), article = articles.find(item => item.id === figure.article);
    assert.match(article.sections[figure.afterSection].heading, heading, id);
  }
  for (const figure of figures) assert.ok(articles.find(item => item.id === figure.article).sections[figure.afterSection], figure.id);
});

test('趨勢、整理、延續與反轉、預測、背景五篇的數字由台積電收盤價重算', () => {
  const close = date => tsmcDay(date).c, prose = id => JSON.stringify([articles.find(article => article.id === id).sections, guides[id]]);
  const has = (id, ...values) => values.forEach(value => assert.ok(prose(id).includes(value), id + value));
  const all = tsmc.bars, at = date => all.findIndex(bar => bar.date === '2026-' + date);
  const isHigh = date => all[at(date)].c > all[at(date) - 1].c && all[at(date)].c > all[at(date) + 1].c;
  const isLow = date => all[at(date)].c < all[at(date) - 1].c && all[at(date)].c < all[at(date) + 1].c;
  assert.ok(isHigh('11-24') && isHigh('12-03') && isLow('11-20') && isLow('11-26'));
  // 11/20 到 12/03 之間沒有其他局部高低點。
  assert.deepEqual(tsmcSpan('11-20', '12-03').map(bar => bar.date.slice(5)).filter(date => isHigh(date) || isLow(date)), ['11-20', '11-24', '11-26', '12-03']);
  assert.ok(close('12-03') > close('11-24') && close('11-26') > close('11-20') && close('12-07') < close('11-26'));
  has('licensed-trends', '2,230', '2,145', '2,315', '2,140');

  const edge = close('11-24');
  assert.deepEqual(['11-27', '11-30', '12-01', '12-04', '12-07'].map(date => close(date) > edge), [false, true, true, true, false]);

  const pause = (from, to, next) => { const inside = tsmcSpan(from, to).map(bar => bar.c), after = next.map(close); return [Math.min(...inside), Math.max(...inside), after.every(price => price > Math.max(...inside)) ? '向上' : after.every(price => price < Math.min(...inside)) ? '向下' : '未決']; };
  assert.deepEqual(pause('11-25', '11-27', ['11-30', '12-01']), [2145, 2180, '向上']);
  assert.deepEqual(pause('12-01', '12-04', ['12-07', '12-08']), [2260, 2315, '向下']);
  assert.ok(close('11-24') > close('11-23') && close('11-30') > close('11-27'));

  const closes = all.map(bar => bar.c), mean = list => list.reduce((sum, value) => sum + value, 0) / list.length;
  const same = closes.slice(1).map((price, i) => Math.abs(price - closes[i])), five = closes.slice(5).map((price, i) => Math.abs(price - mean(closes.slice(i, i + 5))));
  assert.deepEqual([same.length, mean(same), five.length, mean(five).toFixed(1), mean(same.slice(4)).toFixed(1)], [27, 55, 23, '92.7', '53.3']);
  assert.deepEqual([Math.abs(close('12-21') - close('12-18')), Math.abs(close('12-22') - close('12-21'))], [70, 50]);
  has('licensed-price-forecasting', '27 次', '55 元', '92.7 元', '53.3 元', '平均差 60 元');

  assert.deepEqual([close('12-17') - close('12-16'), close('12-21') - close('12-18'), close('12-18') - close('12-17'), close('12-22') - close('12-21')], [70, 70, 35, -50]);
  has('practice-context-hypothesis', '2,010、2,050、2,000、2,020', '2,000、2,020、2,090、2,125');
  for (const id of ['licensed-trends', 'licensed-range-consolidation', 'licensed-continuation-reversal', 'licensed-price-forecasting', 'practice-context-hypothesis']) {
    assert.ok(articles.find(article => article.id === id).sources.some(source => source.url === tsmc.source.page), id);
    assert.doesNotMatch(prose(id), /106|10[1-9]、|合成路徑|合成折線/, id);
  }
});

test('選讀卡與首頁的圖片說明，和圖目前的內容一致', () => {
  const figures = new Map(JSON.parse(read('reading/figures.json')).figures.map(figure => [figure.src, figure]));
  const cards = JSON.parse(read('reading/community.json')).items.filter(card => figures.get(card.figure?.src)?.priceData);
  assert.ok(cards.length >= 38);
  for (const card of cards) {
    assert.equal(card.figure.alt, figures.get(card.figure.src).alt, card.id);
    assert.doesNotMatch(card.figure.caption, /合成|自編數字/, card.id);
  }
  const home = read('index.html'), plain = text => text.replace(/&#39;/g, "'").replace(/&quot;/g, '"').replace(/&amp;/g, '&');
  for (const [tag, src] of home.matchAll(/<img[^>]*src="(images\/study\/[^"?]+)[^>]*>/g)) {
    const figure = figures.get(src);
    if (figure?.priceData) assert.equal(plain(tag.match(/alt="([^"]*)"/)[1]), figure.alt, src);
  }
  assert.ok(!home.includes('所有圖均為合成'));
  // 「本輪」「本批」離開當天就看不出日期。
  for (const text of [home, read('reading/community.json'), read('schools.js')]) assert.doesNotMatch(text, /本[輪批]/);
});

test('每一篇都有附理由的測驗，新增題目的答案可以重算', () => {
  for (const article of articles) {
    assert.ok(article.caseQuiz?.length, article.id);
    for (const quiz of article.caseQuiz) assert.ok(quiz.choices[quiz.answerIndex] && quiz.explanation.length >= 12, article.id + quiz.question);
  }
  const answer = (id, i) => { const quiz = articles.find(article => article.id === id).caseQuiz[i]; return quiz.choices[quiz.answerIndex]; };
  assert.deepEqual([2 - 1, 3 - 2], [1, 1]);
  assert.match(answer('brooks-psychology-audit', 1), /兩組合計都是 ＋1/);
  assert.equal(answer('licensed-price-forecasting', 0), '預測 ' + fmt(tsmcDay('12-18').c) + '，誤差 ' + (tsmcDay('12-21').c - tsmcDay('12-18').c) + ' 元');
  const svg = id => read('images/study/' + id + '.svg');
  for (const value of ['2,165', '2,195']) assert.ok(svg('louie-chart-notes-map').includes(value));
  for (const value of ['2,180', '2,280', '2,340']) assert.ok(svg('louie-wait-cancel-map').includes(value));
  for (const value of ['2,205', '2,160', '2,095', '65 元', '2,010']) assert.ok(svg('practice-plan-not-stop-only-map').includes(value));
});

test('文章開頭：例題、表、圖、反例與自測相連，說明收進一塊，重點放在最後', () => {
  const context = {};
  vm.runInNewContext(read('reading-guide-data.js'), context);
  vm.runInNewContext(read('reading-guide.js'), context);
  const page = article => '<div class="reader-label">原創導讀</div><h2 id="reader-summary">本篇學習摘要</h2><p class="reader-lead">摘要文字</p><section class="reader-keypoints"><h3>先記住這幾點</h3><ul><li>重點一</li></ul></section><aside class="prob-article-banner"><strong>機率閱讀提醒</strong></aside><div class="reader-source-summary"><strong>來源短摘要／查核範圍</strong><p>來源文字</p></div>' +
    article.sections.map((section, i) => '<section id="reader-section-' + i + '"><h2>' + section.heading + '</h2></section>').join('') + '<p class="reader-study-note">閱讀後</p>';
  for (const article of articles) {
    const html = context.AtlasReadingGuide.compose(page(article), article), at = text => html.indexOf(text), order = list => list.map(at);
    for (const text of ['摘要文字', '來源文字', '重點一', '機率閱讀提醒']) assert.equal(html.split(text).length, 2, article.id + text);
    const parts = order(['reader-lesson-table', 'reader-guide-figure', 'reader-counterexample', 'reader-selfcheck', 'reader-about', 'id="reader-section-0"', 'reader-keypoints']); assert.ok(!html.includes('reader-study-note'), article.id);
    assert.ok(parts.every(position => position >= 0), article.id + parts);
    assert.deepEqual(parts, [...parts].sort((a, b) => a - b), article.id);
  }
});

test('圖在手機上看得清楚：畫布不超過 720 寬，文字不用讀者看不懂的站內代號', () => {
  const figures = JSON.parse(read('reading/figures.json')).figures;
  for (const figure of figures) assert.ok((figure.mobileWidth ?? figure.width) <= 720, figure.id);
  const {figures:redrawn} = require('../scripts/study-figures-batch136.cjs');
  assert.equal(Object.keys(redrawn).length, 15);
  // 640 寬的圖在 375 寬的手機上撐滿畫面，17 以上約等於 10 像素。
  for (const [id, {svg}] of Object.entries(redrawn)) for (const [, value] of svg.matchAll(/font-size="([\d.]+)"/g)) assert.ok(Number(value) >= 17, id + value);
  for (const text of [JSON.stringify(articles), JSON.stringify(guides), read('index.html'), read('reading/community.json')]) assert.doesNotMatch(text, /本專案|決策台|PA_BREAKOUT_V1/);
  for (const text of [JSON.stringify(articles.map(({contentRevisions, ...rest}) => rest)), JSON.stringify(guides)]) assert.doesNotMatch(text, /口徑|新圖使用|原正文|本輪/);
  // 用真實股價的文章，查核說明不能再寫虛構或合成。
  for (const article of articles) if (article.sources.some(source => source.url === tsmc.source.page)) assert.doesNotMatch(article.provenance, /虛構價格|合成數字|不是實際行情/, article.id);
  const nested = text => { let depth = 0; for (const ch of text) { if (ch === '「') depth++; else if (ch === '」') depth--; else if (ch === '『' && depth <= 0) return text; } };
  for (const article of articles) for (const section of article.sections) for (const text of section.paragraphs) assert.equal(nested(text), undefined, article.id);
});

test('SVG 標籤沒有重複屬性：重複時內嵌看得到，用 img 載入卻是破圖', () => {
  const folder = path.join(dist, 'images'), files = fs.readdirSync(folder, {recursive:true}).filter(name => name.endsWith('.svg'));
  assert.ok(files.length > 100);
  for (const name of files) for (const [tag, attributes] of fs.readFileSync(path.join(folder, name), 'utf8').matchAll(/<[a-zA-Z]+((?:\s+[\w:-]+="[^"]*")*)\s*\/?>/g)) {
    const names = [...attributes.matchAll(/([\w:-]+)="/g)].map(match => match[1]);
    assert.equal(new Set(names).size, names.length, name + ' ' + tag.slice(0, 120));
  }
});

test('對照組與研究的新章節：文章裡的次數由日線重算，換期限的結果也要寫出來', () => {
  const lesson = id => articles.find(article => article.id === id), text = id => JSON.stringify(lesson(id).sections), bars = tsmc.bars.filter(bar => bar.date <= '2026-12-22'), day = date => bars.find(bar => bar.date === '2026-' + date);
  // 缺口與反方向同距離的價位。
  const gaps = [];
  for (let i = 2; i < bars.length; i++) { const a = bars[i - 2], c = bars[i]; if (a.h < c.l) gaps.push({i, up:true, far:a.h, close:c.c}); if (a.l > c.h) gaps.push({i, up:false, far:a.l, close:c.c}); }
  const tally = window => { const seen = gaps.filter(gap => bars.length - 1 - gap.i >= window), hit = (gap, price, down) => bars.slice(gap.i + 1, gap.i + 1 + window).some(bar => down ? bar.l <= price : bar.h >= price); return [seen.length, seen.filter(gap => hit(gap, gap.far, gap.up)).length, seen.filter(gap => hit(gap, 2 * gap.close - gap.far, !gap.up)).length]; };
  assert.deepEqual([tally(3), tally(5)], [[15, 6, 6], [13, 10, 6]]);
  for (const fact of ['有 6 個，對照價位也有 6 個', '剩 13 個，走到遠端的有 10 個，對照仍是 6 個', '94.9%', '86.4%', '81.9%']) assert.ok(text('ict-event-rates').includes(fact), fact);
  // 兩個平台的棒內假設。
  const ranged = bars.filter(bar => bar.h > bar.l), sierraLow = bar => bar.h - bar.c < bar.c - bar.l, viewLow = bar => !(bar.h - bar.o < bar.o - bar.l);
  const differ = ranged.filter(bar => sierraLow(bar) !== viewLow(bar)).map(bar => bar.date.slice(5).replace('-', '/'));
  assert.deepEqual([ranged.length, differ.join('、')], [27, '11/17、11/25、12/01、12/11、12/14、12/15']);
  assert.ok(text('pp2-intrabar-path').includes(differ.join('、')));
  // 打亂順序。
  const change = bars.slice(1).map((bar, i) => bar.c - bars[i].c), ups = change.filter(value => value > 0).length, again = change.slice(1).filter((value, i) => change[i] > 0 && value > 0).length;
  const choose = (n, k) => k < 0 || k > n ? 0 : Array.from({length:k}, (_, i) => (n - i) / (i + 1)).reduce((a, b) => a * b, 1);
  const chance = Array.from({length:ups}, (_, k) => choose(ups - 1, ups - k - 1) * choose(change.length - ups + 1, ups - k) / choose(change.length, ups));
  assert.deepEqual([change.length, ups, again, (chance.slice(6).reduce((a, b) => a + b) * 100).toFixed(1), chance.reduce((sum, p, k) => sum + p * k, 0).toFixed(1)], [27, 12, 6, '31.5', '4.9']);
  for (const fact of ['27 個日漲跌', '12 天上漲、14 天下跌、1 天平盤', '6 次又上漲', '4.9 次', '31.5%']) assert.ok(text('pa3-research-register').includes(fact), fact);
  // 當沖研究換算成台積電每股金額。
  const price = day('12-21').c, yuan = points => (price * points / 10000).toFixed(1);
  assert.deepEqual([yuan(37.9), yuan(28.9), yuan(40), (price * 58.5 / 10000).toFixed(2)], ['8.3', '6.3', '8.8', '12.84']);
  for (const fact of ['約 8.3 元', '約 6.3 元', '約 8.8 元', '約 12.84 元', '不到全部的 1%']) assert.ok(text('brooks-scalp-math').includes(fact), fact);
  // 漲停、第二段與提早出場的價位。
  assert.equal(Math.floor(day('11-23').c * 1.1 / 5) * 5, day('11-24').c);
  assert.ok(day('11-30').c > 2350 - (2350 - 1970) / 3 && day('11-30').l === 2205 && day('12-02').h === 2350);
  assert.ok(day('12-04').c < day('12-01').l && day('12-07').o === 2215 && day('12-07').l <= 2200);
  // 只讀到摘要的研究要說清楚；論壇會員的說法不冒充課程團隊。
  for (const id of ['brooks-candle-evidence', 'bp2-trend-channel']) assert.match(text(id), /只讀到摘要/);
  for (const id of ['bp2-range-location', 'pp2-structural-stop']) assert.match(text(id), /會員.*沒有課程團隊回覆|回答的是會員，不是課程團隊/);
});

test('手機表格：平均欄寬，單字標籤、正負號與後面的數字不斷行', () => {
  const css = read('readability.css');
  assert.match(css, /@media\(max-width:600px\)\{\s*\.reader-lesson-table\{table-layout:fixed\}/);
  const context = {};
  vm.runInNewContext(read('reading-guide.js'), Object.assign(context, {AtlasReadingGuideData:{demo:{question:'問', takeaway:'重點', example:'例', counterexample:'反例', table:{caption:'表', headers:['甲', '乙'], rows:[['開 2,125、收 2,130', '＋70，12/18 收 2,125；收 12/18']]}}}}));
  const html = context.AtlasReadingGuide.compose('', {id:'demo', title:'題', keyPoints:['點'], sections:[], exercise:{steps:['步']}});
  for (const kept of ['開\u00a02,125', '收\u00a02,130', '＋\u206070', '收\u00a02,125', '收 12/18']) assert.ok(html.includes(kept), kept);
});

test('預測紀錄與進場練習：判定合計等於篇數，限價、天數與兩平倍數由日線和算式重算', () => {
  const lesson = id => articles.find(article => article.id === id), text = id => JSON.stringify(lesson(id).sections), bars = tsmc.bars.filter(bar => bar.date <= '2026-12-22'), day = date => bars.find(bar => bar.date === '2026-' + date);
  // 21 篇的判定：四類加起來要等於篇數，圖上的格子也要一致。
  const reviews = require('../scripts/zh-core-source-reviews-102.json').filter(review => review.authorConfirmed === 'Brad Wolff');
  assert.equal(reviews.filter(review => review.published.startsWith('2026-09')).length, 21);
  const log = read('images/study/forecast-log-september.svg'), tile = word => (log.match(new RegExp('>' + word + '<', 'g')) || []).length;
  assert.deepEqual(['符合', '沒發生', '附條件', '—'].map(tile), [5, 4, 4, 8]);
  for (const fact of ['5 篇的說法在五天內符合，4 篇沒有發生，4 篇附了條件', '8 篇沒有能核對的說法', '第 11 個交易日', '沒有另外查行情', '判定規則是讀完文章才寫定的', '不算事前登記']) assert.ok(JSON.stringify(lesson('pa3-podcast-to-hypothesis').sections[5]).includes(fact), fact);
  assert.ok(bars.filter(bar => bar.date > '2026-12-02' && bar.date <= '2026-12-09').every(bar => bar.c <= 2350));
  // 方向後來對了：第 1 天停損，第 9 天到目標。
  const after = bars.filter(bar => bar.date > '2026-11-18');
  assert.deepEqual([after.findIndex(bar => bar.l <= 2145) + 1, after.findIndex(bar => bar.h >= 2335) + 1, Math.min(...after.slice(0, 9).map(bar => bar.l))], [1, 9, 1970]);
  // 三成勝率的兩平倍數。
  assert.deepEqual([(350 / 3).toFixed(1), (350 / 3 / 50).toFixed(2), ((350 + 128.4) / 3).toFixed(1), ((350 + 128.4) / 3 / 50).toFixed(2)], ['116.7', '2.33', '159.5', '3.19']);
  // 等回檔的限價單。
  const range = i => Math.max(bars[i].h - bars[i].l, Math.abs(bars[i].h - bars[i - 1].c), Math.abs(bars[i].l - bars[i - 1].c)), orders = [];
  for (let i = 5; i < bars.length - 1; i++) if (bars[i].c > Math.max(bars[i - 1].h, bars[i - 2].h, bars[i - 3].h)) { const average = [0, 1, 2, 3, 4].reduce((sum, k) => sum + range(i - k), 0) / 5, limit = Math.floor((bars[i].c - .35 * average) / 5) * 5; orders.push([bars[i].date.slice(5), limit, bars[i + 1].l <= limit, bars[i + 1].h - bars[i].c]); }
  assert.deepEqual(orders, [['11-24', 2185, true, -60], ['11-30', 2235, false, 55], ['12-17', 2060, false, 75], ['12-18', 2100, false, 75], ['12-21', 2170, true, -15]]);
  for (const fact of ['11/24 掛 2,185', '11/30 掛 2,235', '12/17 掛 2,060', '12/18 掛 2,100', '12/21 掛 2,170', '55、75、75 元']) assert.ok(text('practice-plan-not-stop-only').includes(fact), fact);
  // 決策樹的三題。
  assert.ok(day('11-30').c > 2180 && day('12-01').c > 2180 && day('12-01').c - 2200 === 80 && day('12-21').c > 2165 && day('12-22').c < 2165);
  // 官方問卷是感受，不能寫成獲利。
  assert.match(JSON.stringify(lesson('brooks-scalp-math').sections), /41\.02%.*87\.10%.*報告沒有列出賺賠/);
});

test('先寫規則的預測紀錄：挑句子的程式照規則檔運作，日數與平均由日線重算', () => {
  const {select} = require('../scripts/forecast-log-select.cjs');
  assert.deepEqual(select({date:'a', daily:'The bulls hope it will likely rise. It will probably test the average.'}), {date:'a', kind:'claim', sentence:'It will probably test the average.'});
  assert.equal(select({date:'b', daily:'If it falls, there will likely be buyers.'}).kind, 'conditional');
  assert.equal(select({date:'c', daily:'The odds favor a rally.'}).kind, 'none');
  const reviews = require('../scripts/zh-core-source-reviews-103.json').filter(review => review.published.startsWith('2025-06')), verdict = word => reviews.filter(review => review.summaryZh.includes('本站的紀錄：' + word)).length;
  assert.equal(reviews.length, 20);
  assert.deepEqual(['符合', '沒有發生', '無法核對', '附條件', '沒有可用的句子'].map(verdict), [4, 1, 7, 1, 7]);
  const lesson = id => articles.find(article => article.id === id), text = id => JSON.stringify(lesson(id).sections), bars = tsmc.bars.filter(bar => bar.date <= '2026-12-22'), at = date => bars.findIndex(bar => bar.date === '2026-' + date);
  for (const fact of ['4 句在期限內符合，1 句沒有發生，7 句無法核對，1 句附條件，7 篇沒有這種句子', '第七個交易日', '第四個交易日']) assert.ok(text('pa3-podcast-to-hypothesis').includes(fact), fact);
  // 五日均線的例子：12/08 寫的五天內沒有站上，12/10 寫的在第五天站上。
  const above = i => bars[i].c > bars.slice(i - 4, i + 1).reduce((sum, bar) => sum + bar.c, 0) / 5, first = date => [1, 2, 3, 4, 5].find(k => above(at(date) + k));
  assert.deepEqual([first('12-08'), first('12-10'), bars.slice(at('12-17') - 4, at('12-17') + 1).reduce((sum, bar) => sum + bar.c, 0) / 5], [undefined, 5, 2034]);
  // 手動補一筆。
  const next = date => bars[at(date) + 1].c - bars[at(date)].c, picked = ['11-24', '11-30', '12-17', '12-18', '12-21'].map(next), mean = list => list.reduce((a, b) => a + b, 0) / list.length;
  assert.deepEqual([mean(picked), mean([...picked, next('12-16')]), next('11-27'), next('12-04')], [-5, 7.5, 100, -120]);
  // 台灣研究的比例由原文的次數重算。
  assert.deepEqual([(2625540 / (2625540 + 4951077) * 100).toFixed(0), (1985382 / (1985382 + 12084306) * 100).toFixed(0)], ['35', '14']);
  for (const fact of ['賣掉 35%', '賣掉 14%', '53,680 個帳戶']) assert.ok(JSON.stringify(lesson('brooks-psychology-audit').sections).includes(fact), fact);
  assert.ok(bars[at('12-07')].l <= 2200 && bars[at('12-07')].o > 2200 && bars.slice(at('12-17')).every(bar => bar.l > 1955));
  // 首頁與文章不留站內用語。
  for (const source of [read('index.html'), JSON.stringify(articles.map(({contentRevisions, ...rest}) => rest)), JSON.stringify(guides)]) assert.doesNotMatch(source, /既有專案|共同驗收|分開驗收|本引擎|實盤提示/);
});

test('相關閱讀寫到的數字在目標文章裡找得到，委託簿的圖與表用同一組名稱', () => {
  for (const [id, guide] of Object.entries(guides)) for (const link of guide.related || []) {
    const target = articles.find(item => item.id === link.id);
    if (!target) continue;
    const text = JSON.stringify(target) + JSON.stringify({...guides[link.id], related:0});
    for (const value of link.label.match(/\d[\d,.:/]*/g) || []) assert.ok(text.includes(value), id + ' → ' + link.id + '：' + value);
  }
  const guide = guides['flow-depth'], picture = figureText('flow-depth-table');
  assert.deepEqual(guide.table.rows.map(row => row[0][0]), ['甲', '乙']);
  assert.ok(picture.includes('甲') && picture.includes('乙'));
  assert.doesNotMatch(JSON.stringify(guide), /[AB] 路徑|"[AB]：/);
});

test('盤中量和同一個時段比，平均與中位數的倍數由資料檔算出；換股價時不見的說明已補回', () => {
  const lesson = id => articles.find(item => item.id === id), prose = id => lesson(id).sections.flatMap(section => section.paragraphs).join('');
  const at = tsmc.bars.indexOf(tsmcDay('11-27')), before = tsmc.bars.slice(at - 5, at).map(bar => bar.shares / 1e4), now = tsmcDay('11-27').shares / 1e4;
  const mean = before.reduce((sum, value) => sum + value, 0) / 5, median = [...before].sort((a, b) => a - b)[2];
  assert.deepEqual([(now / mean).toFixed(2), (now / median).toFixed(2), 6000 / 8000, 6000 / 4000], ['0.70', '0.61', 0.75, 1.5]);
  const section = lesson('wyckoff-effort').sections.find(item => item.heading.includes('同一個時段比')).paragraphs.join('');
  for (const value of [...before.map(value => fmt(Math.round(value))), fmt(Math.round(mean)), fmt(Math.round(median)), '0.70 倍', '0.61 倍', '只讀到摘要', '2020 年 3 月 23 日']) assert.ok(section.includes(value), value);
  const picture = figureText('relative-volume-same-slot');
  for (const value of ['中位數 6,936', '平均 6,031', '0.75 倍', '1.50 倍']) assert.ok(picture.includes(value), value);
  // The close back below 2,165 one day after closing above it.
  const edge = tsmcDay('12-18').h, up = tsmcDay('12-21'), back = tsmcDay('12-22');
  assert.ok(up.c > edge && back.l < edge && back.h > edge && back.c < edge);
  assert.match(prose('bp2-failed-breakout'), /12\/18 的最高價 2,165：12\/21 收 2,195，登記突破；12\/22 最高 2,180、最低 2,135，收 2,145，記失敗/);
  for (const [id, words] of [['practice-risk-in-r', '不需要再找別的圖形'], ['pp2-closed-higher-frame', '忽略這段延遲'], ['practice-pattern-laboratory', '當時還不知道的資訊'], ['louie-context-pairs', '區間中央，上下可能都有交易'], ['school-same-chart', '不是那段時間的成交量']]) assert.ok(prose(id).includes(words), id);
});

test('待讀清單不含需會員或付費的頁面與影片，畫面分開顯示', () => {
  const index = JSON.parse(read('translation/index.json')), access = JSON.parse(fs.readFileSync(path.join(__dirname, '../scripts/source-access.json'), 'utf8'));
  const status = new Map(index.sources.map(source => [source.url, source.status]));
  assert.equal(new Set(access.pages.map(page => page.url)).size, access.pages.length);
  for (const page of access.pages) assert.notEqual(status.get(page.url), 'pending', page.url);
  assert.ok(index.sources.filter(source => source.status === 'pending').every(source => !/youtube\.com|youtu\.be/.test(source.url)));
  for (const key of ['members-only', 'video-unwatched', 'daily-note', 'no-lesson']) {
    assert.ok(index.statusCounts[key] > 0, key);
    assert.ok(read('translation.js').includes("'" + key + "'"), key);
    assert.ok(read('index.html').includes('<option value="' + key + '">'), key);
  }
});

test('搬來的缺口門檻、檔名統計與看法紀錄都由日線算出', () => {
  const words = (id, heading) => articles.find(item => item.id === id).sections.find(item => item.heading.includes(heading)).paragraphs.join('');
  const bars = tsmc.bars.filter(bar => bar.date <= '2026-12-22'), range = bar => bar.h - bar.l;
  const recent = bars.slice(21).map((bar, i) => { const at = i + 21, average = bars.slice(at - 21, at).reduce((sum, item) => sum + range(item), 0) / 21; return {gap:Math.abs(bar.o - bars[at - 1].c), average}; });
  const share = recent.map(item => item.gap / item.average), gap = words('practice-tick-time-transfer', '小缺口');
  assert.equal(recent.length, 7);
  assert.deepEqual([recent.at(-1).average.toFixed(2), Math.min(...recent.map(item => item.gap)), Math.max(...recent.map(item => item.gap)), Math.min(...share).toFixed(2), Math.max(...share).toFixed(2), share.filter(value => value < .6).length], ['58.81', 20, 65, '0.30', '1.04', 4]);
  assert.ok(share.every(value => value > .1));
  for (const value of ['58.81 元', '5.88 元', '20 到 65 元', '0.30 到 1.04 倍', '四天和三天']) assert.ok(gap.includes(value), value);
  const named = bars.slice(1).map((bar, i) => ({gap:bar.o - bars[i].c, low:range(bar) > 0 && (bar.c - bar.l) * 3 <= range(bar)}));
  const down = named.filter(item => item.gap < 0);
  assert.deepEqual([named.length, down.length, down.filter(item => item.low).length, named.filter(item => item.low).length], [27, 15, 9, 12]);
  for (const value of ['27 天', '有 15 天，其中 9 天', '占 60%', '有 12 天，占 44%']) assert.ok(words('practice-pattern-laboratory', '檔名').includes(value), value);
  const view = words('practice-context-hypothesis', '看到一半');
  for (const value of ['12/15 收 2,000', '最低 1,960，收 2,020', '12/17 收 2,090', '不能算成兩個']) assert.ok(view.includes(value), value);
});

test('長段落已拆短，兩個追蹤停損測試的數字在文章、圖與紀錄裡相同', () => {
  for (const article of articles) if (article.mode !== 'licensed-section') for (const text of article.sections.flatMap(section => section.paragraphs)) assert.ok(text.length <= 260, article.id + '：' + text.slice(0, 20));
  const lesson = articles.find(item => item.id === 'pp2-target-trailing').sections.find(section => section.heading.includes('結論為什麼相反')).paragraphs.join('');
  const picture = figureText('two-trailing-stop-tests');
  for (const value of ['＋88R', '＋387R', '50R', '37R', '8.0%', '−3.6%', '49.2%', '57.4%']) { assert.ok(lesson.includes(value), value); assert.ok(picture.includes(value), value); }
  assert.match(lesson, /本站沒有重做這兩個測試/);
  // Per-trade result recomputed from the totals the author gives.
  assert.deepEqual([(88 / 2181).toFixed(2), (387 / 2181).toFixed(2)], ['0.04', '0.18']);
});

test('首頁專區預設收合，連結進入時展開；標題平實，沒有編輯過程的用語', () => {
  const html = read('index.html'), script = read('home-sections.js');
  assert.ok(html.indexOf('home-sections.js') < html.indexOf('chinese-data.js'), 'runs before the scripts that follow links');
  for (const id of ['translation', 'community', 'schools', 'probabilities', 'media', 'books', 'map', 'plan', 'mentors', 'discovery', 'library', 'lab']) {
    assert.ok(script.includes("'" + id + "'"), id);
    assert.match(html, new RegExp('<section id="' + id + '"[^>]*>\\s*<div class="section-head">'), id);
  }
  assert.ok(read('readability.css').includes('.home-collapsed>:not(.section-head):not(.home-section-toggle)'));
  const visible = html.replace(/<details class="card translation-coverage-note">[\s\S]*?<\/details>/g, '').replace(/<script[\s\S]*?<\/script>/g, '').replace(/<[^>]+>/g, ' ');
  for (const phrase of ['為微台日內研究', '也聽懂判斷', '讓文章有下一頁', '讓學習，有下一步', '也多問一層證據', '沿用原有', '原有六階段']) assert.ok(!visible.includes(phrase), phrase);
  assert.ok(visible.includes('股價例子用台積電的真實日線'));
});

test('連到一張選讀卡時只多顯示那一張', () => {
  const cards = Array.from({length:10}, (_, i) => ({id:'community-c' + i, hidden:false, textContent:'c' + i, dataset:{kind:'author', language:'en', batch:'1'}, scrollIntoView(){ this.seen = true; }}));
  const control = value => ({value, textContent:'', hidden:false, addEventListener(){}}), parts = {search:control(''), kind:control('all'), language:control('all'), batch:control('all'), status:control(''), more:control(''), empty:control(''), reset:control(''), controls:control('')};
  const context = {document:{getElementById:id => id === 'community' ? {querySelectorAll:() => cards} : parts[id.replace('community-', '')]}, location:{hash:'#community-c8'}, window:{addEventListener(){}}};
  vm.runInNewContext(read('community.js'), context);
  assert.deepEqual(cards.filter(card => !card.hidden).map(card => card.id), ['community-c0', 'community-c1', 'community-c2', 'community-c3', 'community-c8']);
  assert.ok(cards[8].seen);
  assert.match(parts.status.textContent, /顯示 5 \/ 10/);
});

test('模擬賺錢的機率由二項分布算出，文章、圖與自測相同', () => {
  const {profitable} = require('../scripts/study-figures-batch145.cjs');
  const shown = [10, 20, 50, 100, 200].map(count => Math.round(profitable(count) * 100) + '%');
  assert.deepEqual(shown, ['38%', '25%', '24%', '14%', '7%']);
  assert.equal(Math.round((1 - (1 - profitable(20)) ** 4) * 100), 69);
  const lesson = articles.find(item => item.id === 'pa3-winrate-uncertainty'), text = lesson.sections.find(section => section.heading.includes('可以換真錢嗎')).paragraphs.join('');
  for (const value of [...shown.slice(1), '69%', '沒有附統計', 'Al Brooks 本人沒有']) assert.ok(text.includes(value), value);
  for (const value of shown) assert.ok(figureText('sim-profit-by-luck').includes(value), value);
  assert.ok(lesson.caseQuiz.some(quiz => /69%/.test(quiz.explanation)), "69%");
});

test('階段複習題取自文章本身，每篇兩題、混在一起，換一組時盡量不重複', () => {
  const data = JSON.parse(read('reading/stage-review.json')), context = {};
  vm.runInNewContext(read('stage-review.js'), context);
  const {pick, questionHTML, resultHTML} = context.AtlasStageReview;
  assert.equal(data.stages.length, 6);
  for (const stage of data.stages) {
    const lessons = [...new Set(stage.questions.map(item => item.article))];
    assert.equal(lessons.length, 3, stage.id);
    for (const item of stage.questions) {
      const source = articles.find(article => article.id === item.article).caseQuiz.find(quiz => quiz.question === item.question);
      assert.deepEqual([item.choices, item.answerIndex, item.explanation], [source.choices, source.answerIndex, source.explanation]);
      assert.doesNotMatch(item.question, /本文|上圖|下圖|導讀表/, item.question);
    }
    let seed = 7; const random = () => (seed = seed * 16807 % 2147483647) / 2147483647;
    const first = pick(stage.questions, random), second = pick(stage.questions, random, first);
    for (const set of [first, second]) { assert.equal(set.length, 6); for (const id of lessons) assert.equal([...set].filter(item => item.article === id).length, 2); }
    // A lesson with four or more questions can offer two unseen ones.
    for (const id of lessons.filter(id => stage.questions.filter(item => item.article === id).length >= 4)) assert.equal([...second].filter(item => item.article === id && [...first].some(old => old.question === item.question)).length, 0, id);
  }
  const items = data.stages[0].questions.slice(0, 2), right = items.map(item => item.answerIndex);
  assert.match(questionHTML(items[0], 0, undefined), /選一個答案/);
  assert.match(questionHTML(items[0], 0, right[0]), /答對了/);
  assert.match(resultHTML(items, [right[0]]), /已作答 1 \/ 2 題/);
  assert.match(resultHTML(items, right), /答對 2 \/ 2 題/);
  assert.match(resultHTML(items, [right[0], (right[1] + 1) % 3]), /答對 1 \/ 2 題.*可以重讀/);
  assert.doesNotMatch(read('stage-review.js'), /localStorage|sessionStorage/);
  assert.ok(read('index.html').includes('id="atlas-stage-review"'));
});

test('換月調整的例子：點數相同，漲跌幅要用當時的價格', () => {
  const real = [2220, 2250.5], adjusted = [4452.75, 4483.25], percent = ([open, close]) => ((close - open) / open * 100).toFixed(2) + '%';
  assert.deepEqual([real[1] - real[0], adjusted[1] - adjusted[0], adjusted[0] - real[0], 40312 - 40025], [30.5, 30.5, 2232.75, 287]);
  const text = articles.find(item => item.id === 'pa3-session-contract').sections.find(section => section.heading.includes('算漲跌幅')).paragraphs.join('');
  for (const value of [percent(real), percent(adjusted), '2,232.75 點', '287 點', '本站沒有另外核對期交所']) assert.ok(text.includes(value), value);
  for (const value of ['約 1.37%', '約 0.68%']) assert.ok(figureText('back-adjusted-percent').includes(value), value);
});

test('待讀的來源都有歸類：每日盤勢單獨計數，沒有教學內容的頁面不寫摘要', () => {
  const index = JSON.parse(read('translation/index.json')), access = JSON.parse(fs.readFileSync(path.join(__dirname, '../scripts/source-access.json'), 'utf8'));
  const status = new Map(index.sources.map(source => [source.url, source]));
  assert.equal(Object.values(index.statusCounts).reduce((sum, value) => sum + value, 0), index.totalSources);
  for (const source of index.sources.filter(source => source.status === 'daily-note')) {
    assert.match(source.url, /^https:\/\/www\.brookstradingcourse\.com\/analysis\//);
    assert.ok(source.authors.includes('Brad Wolff'), source.url);
  }
  const expected = {'entry-page':'no-lesson', 'book-or-rating':'no-lesson', 'not-opened':'unavailable', 'brooks-unit':'members-only'};
  const chunks = new Map(), row = source => { if (!chunks.has(source.chunk)) chunks.set(source.chunk, JSON.parse(read('translation/' + source.chunk))); return chunks.get(source.chunk).find(item => item.id === source.id); };
  for (const page of access.pages.filter(page => expected[page.kind])) {
    const source = status.get(page.url);
    assert.equal(source.status, expected[page.kind], page.url);
    assert.equal(row(source).summaryZh, '', page.url);
    assert.ok(row(source).accessChecked, page.url);
  }
  assert.match(read('translation.js'), /每日盤勢，沒有逐篇讀/);
});

test('加碼與篩選條件的例子由日線重算，文章和圖的數字相同', () => {
  const {thin, plan} = require('../scripts/study-figures-batch147.cjs');
  const words = (id, heading) => articles.find(item => item.id === id).sections.find(item => item.heading.includes(heading)).paragraphs.join('');
  const four = thin(['up', 'upper', 'fell', 'gap']), swapped = thin(['up', 'green', 'fell']);
  assert.deepEqual(four.map(step => [step.left, step.up]), [[25, 12], [12, 6], [7, 4], [3, 3], [0, 0]]);
  assert.deepEqual(four[3].dates, ['11-23', '11-27', '12-16']);
  assert.deepEqual([swapped[3].left, swapped[3].up], [4, 3]);
  assert.equal(Math.round(.48 ** 3 * 100), 11); assert.equal(Math.round(100 / .12), 833);
  const filter = words('pa3-research-register', '第三個條件');
  for (const value of ['共 25 天', '12 天，占 48%', '剩 7 天，隔天漲 4 天，約 57%', '11/23、11/27、12/16', '約 11%', '833 個交易日', '剩 4 天，隔天漲 3 天，75%']) assert.ok(filter.includes(value), value);
  assert.deepEqual([plan.first, plan.more, Math.round(plan.start), Math.round(plan.kept), Math.round(plan.extra), Math.round(plan.total)], [10, 11, 933, 283, 699, 982]);
  assert.ok(plan.total <= plan.budget && tsmcDay('12-04').l <= plan.moved);
  assert.deepEqual([4 * 4 * 50, 6 * 4 * 50, 8 * 2.5 * 50, 4 * 4.25 * 50 + 4 * 2.5 * 50], [800, 1200, 1000, 1350]);
  const adding = words('practice-risk-in-r', '再加多少');
  for (const value of ['933 元', '283 元', '11 股，約 699 元', '約 982 元', '1,350 美元', '一股都不能加', '沒有提供這種加碼方式的交易結果']) assert.ok(adding.includes(value), value);
  for (const [name, values] of [['filter-days-left', ['12 天', '3 天，100%', '算不出來']], ['add-after-stop-moved', ['933', '283', '＋699', '合計 982']]]) for (const value of values) assert.ok(figureText(name).includes(value), name + ' ' + value);
});

test('彈簧次數、掃過前高、限價單與背離條件，都由資料重算', () => {
  const {springs, followed, strong} = require('../scripts/study-figures-batch148.cjs');
  const words = (id, heading) => articles.find(item => item.id === id).sections.find(item => item.heading.includes(heading)).paragraphs.join('');
  const has = (text, values) => { for (const value of values) assert.ok(text.includes(value), value); };
  assert.deepEqual([3, 5, 8, 10].map(look => springs(look).length), [3, 2, 3, 1]);
  assert.ok([3, 5, 8, 10].every(look => springs(look).filter(item => item.higher).map(item => item.date).join() === '12/16'));
  has(words('wyckoff-spring', '挑出最好的一組'), ['324 組', '161 組', '50 組', '−0.07R', '+0.23R', '−0.27R', '找到 3 次；前 5 天 2 次；前 8 天 3 次；前 10 天只有 1 次', '沒有另外核對']);
  const swept = followed.filter(item => item.sweep);
  assert.deepEqual([swept.length, swept.filter(item => item.lower).length, followed.length, followed.filter(item => item.lower).length], [4, 2, 26, 13]);
  has(words('ict-liquidity', '隨便進場'), ['1,540 筆', '48.4%', '−0.102R', '−0.197R', '34.8%', '35.3%', '有 4 天，隔天收低的是 2 天，50%', '有 13 天，也是 50%', '不能證明 ICT 的做法一定沒有用']);
  const got = strong.filter(item => item.filled), missed = strong.filter(item => !item.filled);
  assert.deepEqual([strong.length, strong.filter(item => item.touched).length, got.length, missed.length], [9, 7, 4, 5]);
  assert.ok(got.every(item => item.change < 0) && missed.every(item => item.change >= 0));
  // The ex-dividend day still closes lower with the 7 per share added back.
  assert.ok(got.find(item => item.next === '12/10').change + tsmc.events[0].cashDividend < 0);
  has(words('pp2-signal-gap', '代價是什麼'), ['12/04、12/09、12/10 和 12/22', '甲有 7 天碰到價位', '12/04 甲在 2,335 買進，乙在 2,305，收盤都是 2,260', '不是 Al Brooks 的回答']);
  has(words('flow-depth', '最後有多少成交'), ['2.5% 到 4.2%', '3.2%', '0.24%', '38.7%', '不超過四分之一', '本站沒有資料']);
  has(words('flow-footprint', '背離警示'), ['=AND(ID1.SG1 > 0, C > O)', '量差小於 0', '只會選到甲', '乙和丁', '討論串裡沒有人提到']);
  for (const [name, values] of [['spring-lookback-count', ['3 次裡 1 次', '1 次裡 1 次']], ['sweep-against-random', ['−0.102R', '−0.197R']], ['posted-against-traded', ['3.2%', '38.7%']], ['delta-divergence-check', ['選到']], ['limit-fills-weaker-days', ['＋200', '−55', '一樣']]]) has(figureText(name), values);
});

test('大跌那個月的看法紀錄：日期都有實讀紀錄，數字和文章一致', () => {
  const reviews = require('../scripts/zh-core-source-reviews-111.json'), {rows} = require('../scripts/study-figures-batch150.cjs');
  const lesson = articles.find(item => item.id === 'practice-context-hypothesis'), words = lesson.sections.find(item => item.heading.includes('每天怎麼改看法')).paragraphs.join('');
  assert.equal(reviews.length, 19);
  assert.equal(new Set(reviews.map(item => item.published)).size, 19);
  assert.ok(reviews.every(item => item.published.startsWith('2025-04-') && item.status === 'body-summary'));
  const index = new Map(JSON.parse(read('translation/index.json')).sources.map(source => [source.url, source.status]));
  assert.ok(reviews.every(item => index.get(item.url) === 'body-summary'));
  assert.ok(5520 - 5200 === 320 && 320 * 50 === 16000);
  for (const value of ['19 篇全部讀完', '230 點', '800 點', '超過 320 點', '16,000 美元', '75 次', '只有 3 篇', '在 4/10 寫 8%，在 4/11 寫 9%', '沒有另外核對行情']) assert.ok(words.includes(value), value);
  for (const [date] of rows) assert.ok(figureText('april-2025-views').includes(date), date);
  // Every quoted date is a source of the lesson.
  const urls = lesson.sources.map(source => source.url);
  for (const day of ['01', '03', '04', '07', '09', '10', '11', '17', '22', '23', '25']) assert.ok(urls.includes(reviews.find(item => item.published === '2025-04-' + day).url), day);
});

test('兩份對照統計：基準與距離的數字一致，台積電例子由日線算出', () => {
  const {rows, cases} = require('../scripts/study-figures-batch152.cjs'), {followed} = require('../scripts/study-figures-batch148.cjs');
  const words = (id, heading) => articles.find(item => item.id === id).sections.find(item => item.heading.includes(heading)).paragraphs.join('');
  const has = (text, values) => { for (const value of values) assert.ok(text.includes(value), value); };
  const bars = tsmc.bars.filter(bar => bar.date <= '2026-12-22'), next = bars.slice(1, -1).map((bar, i) => bars[i + 2].c - bar.c);
  assert.equal(next.length, followed.length);
  assert.deepEqual([next.filter(value => value > 0).length, next.filter(value => value < 0).length, next.filter(value => value === 0).length], [12, 13, 1]);
  assert.deepEqual([Math.round(12 / 26 * 100), Math.round(13 / 26 * 100)], [46, 50]);
  has(words('ict-event-rates', '勝率 54%'), ['47.3% 到 52.3%', '43.3% 到 54.6%', '59.6%', '38.8%', '−0.59 和 −0.16', '12 天，46%', '13 天，50%', '約 1.2 個百分點', '沒有另外執行']);
  assert.deepEqual(rows.map(([, rate]) => (rate - 50).toFixed(1)), ['9.6', '-11.2', '-3.3']);
  assert.equal(Math.round(10018 / 17133 * 100), 58); assert.equal(Math.round(2640 / 12468 * 100), 21);
  assert.deepEqual(cases.map(item => [item.out, item.count, Math.round(item.atr), item.ratio.toFixed(2)]), [[100, 10, 113, '0.88'], [30, 14, 70, '0.43']]);
  has(words('bp2-failed-breakout', '哪個容易跌回來'), ['17,133 次', '10,018 次', '58%', '57%', '74%', '37%', '18%', '約 113 元，所以是 0.88 倍', '是 0.43 倍', '沒有另外核對']);
  has(words('wyckoff-spring', '挑出最好的一組'), ['12,468 次', '2,640 次，占 21%', '18% 到 21%']);
  has(figureText('baseline-not-half'), ['59.6%', '＋9.6', '−11.2', '−3.3', '−0.59']); has(figureText('close-distance-return'), ['74%', '37%', '18%', '57%']);
});

test('進場用的 stop 不寫成停損，術語在各篇只有一個中文名稱', () => {
  const guideText = JSON.stringify(guides), cards = read('reading/community.json'), reviewText = JSON.stringify(vm.runInNewContext(read('chinese-data.js') + ';globalThis.AtlasZhReviews', {}));
  for (const text of [...articles.map(article => JSON.stringify(article)), guideText, cards, reviewText]) {
    assert.doesNotMatch(text, /停損單進場|停損單追買|停損單買進|很少用停損單/);
    assert.doesNotMatch(text, /止損|始終在場|(?<!往)回調/);
  }
  const names = new Map();
  for (const article of articles) for (const term of article.glossary || []) {
    const key = term.en.toLowerCase();
    // Replay means stepping through history in one lesson and a recorded session in the other.
    if (key !== 'replay') names.set(key, (names.get(key) || new Set()).add(term.zh));
  }
  for (const [key, set] of names) assert.equal(set.size, 1, key + ' ' + [...set].join('、'));
});

test('開頭導讀可以分段，每一段都顯示出來', () => {
  const context = {AtlasReadingGuideData:guides};
  vm.runInNewContext(read('reading-guide.js'), context);
  const lesson = articles.find(article => article.id === 'brooks-order-intent'), html = context.AtlasReadingGuide.compose('<p class="reader-study-note"></p>', lesson);
  for (const part of guides[lesson.id].example.split('\n')) assert.ok(html.includes(part.slice(0, 20)), part);
  assert.ok(!html.includes('\n甲沒有持股'));
  assert.ok(Object.values(guides).every(guide => !/\n\n|^\n|\n$/.test([guide.example, guide.counterexample, guide.check?.question, guide.check?.answer].filter(Boolean).join('|'))));
});

test('停止單與限價單的例子由日線算出，分類誤差的數字可以重算', () => {
  const {order, classify} = require('../scripts/study-figures-batch154.cjs');
  const words = (id, heading) => articles.find(item => item.id === id).sections.find(item => item.heading.includes(heading)).paragraphs.join('');
  const has = (text, values) => { for (const value of values) assert.ok(text.includes(value), value); };
  assert.deepEqual([order.trigger, order.open, order.reached, order.loss], [tsmcDay('12-21').h + 5, tsmcDay('12-22').o, false, 20]);
  has(words('brooks-order-intent', '更高的限價單'), ['觸發價 2,205', '開 2,165、最高 2,180', '每股虧 20 元', '沒有人直接回答', '本站補上這一步']);
  assert.deepEqual(classify(180, 120, .2, .2), [168, 132, 36]);
  assert.deepEqual(classify(180, 120, .2, 0), [144, 156, -12]);
  assert.deepEqual(classify(180, 120, 0, .2), [204, 96, 108]);
  has(words('flow-footprint', '八成是對的'), ['76.4%', '77.66%', '81.05%', '量差 ＋36', '量差 −12', '量差 ＋108', '沒有讀全文']);
  has(figureText('misclassified-delta'), ['＋36', '−12', '＋108']); has(figureText('order-side-of-price'), ['買進停止單', '賣出限價單', '買進限價單', '賣出停止單', '2,205']);
  assert.ok(articles.find(item => item.id === 'brooks-order-intent').courseRefs.some(ref => ref.unit === '32A' && ref.topic === '訂單' && ref.relation === '相關主題補讀'));
});

test('中文作者的統計：運氣的機會、每點金額與滑價都可以重算', () => {
  const {atLeast, three, sizes, slip, ten} = require('../scripts/study-figures-batch155.cjs');
  const words = (id, heading) => articles.find(item => item.id === id).sections.find(item => item.heading.includes(heading)).paragraphs.join('');
  const has = (text, values) => { for (const value of values) assert.ok(text.includes(value), value); };
  assert.equal(Math.round(13 / 19 * 100), 68); assert.equal(Math.round(18 / 34 * 100), 53); assert.equal(Math.round(atLeast(19, 13, .57) * 100), 22);
  assert.deepEqual([three.length, three.filter(item => item.higher).length, three.filter(item => item.long).length], [25, 12, 4]);
  assert.equal(three.at(-1).date, '12-17');
  has(words('brooks-candle-evidence', '錘子線'), ['19 次，13 次收高', '約 55%', '約 57%', '約 22%', '0.177%', '0.1854%', '長紅有 4 天', '有 12 天，48%', '都沒有計入手續費']);
  assert.deepEqual(sizes.map(row => row[2]), [787600, 196900, 39380]);
  assert.equal(((1 + 7492 * 200 / 2e6) ** (1 / 20) * 100 - 100).toFixed(2), '2.84'); assert.equal(Math.round(7492 / 241), 31);
  has(words('school-market-fit', '二十年'), ['7,492 點', '241 個月', '約 149.8 萬元', '787,600 元', '乘 50 的結果', '2.84%', '沒有另外核對期交所資料']);
  assert.deepEqual([slip.kept, slip.lost, 12 - 14], [4, -8, -2]);
  assert.deepEqual([ten.reduce((x, y) => x + y, 0), ten.filter(item => item !== -90).reduce((x, y) => x + y, 0)], [-60, 30]);
  has(words('pa3-stop-execution', '滑價設 4 點'), ['每筆賠 8 點', '賠 1,600 元', '合計 −60 點', '變成 ＋30 點', '不能當成獲利證明']);
  assert.equal(((1 - .2935) / .2935).toFixed(2), '2.41');
  has(words('pp2-target-trailing', '勝率只有三成'), ['2,228 次，勝率 29.35%', '2.41 倍', '11.6%']);
  has(figureText('points-to-money'), ['787,600', '196,900', '39,380']); has(figureText('pattern-against-ordinary-days'), ['68%', '53%', '57%', '55%']); has(figureText('slippage-assumption'), ['＋4 點', '−8 點']);
});

test('PTT 舊文的四節：點位誤差、固定停損、通道與 27 次平均都可以重算', () => {
  const {pivot, fixed, steps, table, usual, held, withToday, before, outside, fridays, friday} = require('../scripts/study-figures-batch156.cjs');
  const words = (id, heading) => articles.find(item => item.id === id).sections.find(item => item.heading.includes(heading)).paragraphs.join('');
  const has = (text, values) => { for (const value of values) assert.ok(text.includes(value), value); };
  assert.deepEqual([...pivot, ...fixed].map(value => value.toFixed(1)), ['35.8', '42.3', '13.1', '17.1']);
  assert.deepEqual(steps.map(step => step[0]), [15, 20, 25, 30, 35, 40]); assert.ok(steps.every(([, value]) => value[0] < pivot[0] && value[1] < pivot[1]));
  has(words('licensed-support-resistance', '亂算的點位'), ['28.85 點', '25.71 點', '18.27 點', '15.91 點', '35.8 元', '42.3 元', '13.1 元與 17.1 元', '本來就比較占便宜', '不同意這個量法', '沒有另外核對']);
  assert.deepEqual(table, [[10, 25, 10], [20, 20, 6], [30, 14, 0], [40, 11, 0]]); assert.deepEqual(usual, {range:68, below:40});
  assert.deepEqual([10, 20, 30, 999].map(held), [-240, -305, -160, -320]);
  has(words('pp2-structural-stop', '停損固定 10 點'), ['27 天裡有 25 天', '其中 10 天', '是 6 天', '虧 240 元', '虧 305 元', '虧 160 元', '虧 320 元', '看完 27 天才挑出來']);
  // With today inside the window, five closes can only just reach two standard deviations.
  const reach = [100, 100, 100, 100, 110], middle = reach.reduce((x, y) => x + y) / 5, wide = Math.sqrt(reach.reduce((x, y) => x + (y - middle) ** 2, 0) / 5);
  assert.deepEqual([middle, wide, middle + 2 * wide], [102, 4, 110]);
  assert.deepEqual([withToday.length, outside(withToday).length, withToday[0].date, before.length, before[0].date], [19, 0, '11-26', 18, '11-27']);
  assert.deepEqual(outside(before).map(item => [item.date, item.close, Math.round(item.low), Math.round(item.high)]), [['12-11', 2010, 2053, 2372], ['12-21', 2195, 1977, 2183]]);
  assert.deepEqual([tsmcDay('12-14').c, tsmcDay('12-15').c], [2050, 2000]);
  has(words('bp2-trend-channel', '布林通道'), ['至少有 75%', '也不是 95%', '沒有一天收在通道外', '低於下緣 2,053', '高於上緣 2,183', '不評論這種做法長期能不能賺錢', '沒有附回測數字']);
  const average = list => list.reduce((x, y) => x + y, 0) / list.length;
  assert.deepEqual([fridays.length, friday.up.length, friday.down.length, Math.round(average(friday.up)), Math.round(average(friday.down)), Math.round(friday.mean), Math.round(friday.error)], [27, 14, 12, 71, -58, 11, 16]);
  assert.deepEqual([friday.mean - 2 * friday.error, friday.mean + 2 * friday.error].map(Math.round), [-21, 43]);
  assert.deepEqual([friday.without, average(fridays.slice(0, 13)), average(fridays.slice(13))].map(value => value.toFixed(1)), ['0.3', '-3.8', '24.6']);
  has(words('pa3-winrate-uncertainty', '27 次平均'), ['14 次上漲、12 次下跌、1 次平盤', '−21 到 ＋43 點', '0.3 點', '−3.8 點', '＋24.6 點', '不等於證明沒有規律']);
  has(figureText('made-up-levels'), ['28.85', '18.27', '35.8', '17.1']); has(figureText('fixed-stop-touched'), ['25 天', '10 天', '14 天']); has(figureText('friday-the-thirteenth'), ['＋10.9 點', '＋0.3 點']);
});

test('三本書的五節：規則用日線走一遍，統計與平常比較，書附有效的 ISBN', () => {
  const {trap, twoB, pooled, usual, three, gain, daily, runs} = require('../scripts/study-figures-batch157.cjs');
  const words = (id, heading) => articles.find(item => item.id === id).sections.find(item => item.heading.includes(heading)).paragraphs.join('');
  const has = (text, values) => { for (const value of values) assert.ok(text.includes(value), value); };
  assert.deepEqual([trap.middle, tsmcDay(trap.first).l, tsmcDay(trap.strong).l, tsmcDay(trap.back).h], [2100, 2100, 2000, 2200]);
  assert.deepEqual([trap.short - tsmcDay('12-16').l, trap.top - trap.short], [50, 170]);
  has(words('bp2-failed-breakout', '多頭陷阱'), ['起始確認', '強勁確認', '12/09 最低 2,100', '12/11 最低 2,000', '每股虧 170 元', '沒有列出統計數字', '要在進場前選好']);
  assert.ok(twoB.peak.h > twoB.top && twoB.peak.c < twoB.top && twoB.next.c > twoB.peak.h && twoB.dip.l < twoB.floor && twoB.dip.c > twoB.floor);
  assert.equal(tsmcDay('11-16').h, tsmcDay('12-02').h); assert.equal(2170 - twoB.peak.c, 45); assert.ok(pooled < usual);
  has(words('bp2-reversal-evidence', '前高之下'), ['41,702 組', '平均就會跌 10%', '只有 42%', '約跌 8.4%', '每股虧 45 元', '一次對、一次錯', '不是放空可以賺到的']);
  assert.deepEqual([three.line, gain.fromLow, gain.fromSignal, gain.lost], [2110, 19.3, 3.1, 65]);
  assert.ok(['12-01', '12-02', '12-03', '12-04'].every(date => tsmcDay(date).l > three.rally) && tsmcDay('12-07').o < three.rally);
  assert.deepEqual([Math.round(74 / 101 * 100), Math.round(29 / 67 * 100)], [73, 43]);
  has(words('bp2-reversal-evidence', '1-2-3'), ['2,390', '2,110', '74 個（73%）', '29 個（43%）', '19.3%', '3.1%', '每股虧 65 元', '沒有說明樣本怎麼挑']);
  assert.deepEqual([daily.all, daily.broke, daily.from, daily.to], [{count:21, up:100.2, down:99.8, edge:1}, {count:2, up:67.5, down:117.5, edge:.57}, '11-18', '12-16']);
  has(words('brooks-context-first', '隨便進場'), ['1.27', '1.20', '1.33', '七萬筆', '0.57', '只有兩次', '沒有計入成本']);
  assert.deepEqual(runs, {total:100, better:17, both:7}); assert.equal((1.169 ** 10.5).toFixed(2), '5.15');
  has(words('pa3-research-register', '擲銅板'), ['每年賺 16.9%', '每年虧 20%', '32.46%', '有 17 次', '其中 7 次', '約 515 萬', '總共試了幾個版本']);
  const valid = value => { const digits = [...value.replace(/-/g, '')].map(Number); return digits.length === 10 ? digits.reduce((sum, item, i) => sum + item * (10 - i), 0) % 11 === 0 : digits.reduce((sum, item, i) => sum + item * (i % 2 ? 3 : 1), 0) % 10 === 0; };
  const books = JSON.parse(read('reading/community.json')).items.filter(item => item.platform === '書籍');
  assert.ok(books.length >= 3);
  for (const card of books) { const codes = card.isbn.match(/\d[\d-]{11,16}/g); assert.ok(codes?.length && codes.every(valid), card.id); assert.match(card.access, /第 \d+ 到 \d+ 頁/); assert.match(card.translation, /沒有收錄書裡的圖或段落/); }
  has(figureText('second-peak-drop'), ['16%', '平常 10%', '6,456 次']); has(figureText('direction-before-signal'), ['1.20', '1.27', '1.33']); has(figureText('three-conditions-then-new-low'), ['19.3%', '3.1%']);
});

test('兩本書的四節：次數、平常的比例與隨機模擬都可以重算', () => {
  const {depths, rise, held, runs, usual, after, near, real, example, trades, dropped, noSignal} = require('../scripts/study-figures-batch158.cjs');
  const words = (id, heading) => articles.find(item => item.id === id).sections.find(item => item.heading.includes(heading)).paragraphs.join('');
  const has = (text, values) => { for (const value of values) assert.ok(text.includes(value), value); };
  const count = Object.fromEntries(depths.map(([name, times]) => [name, times]));
  assert.deepEqual([count['38.2%'], count['41%'], count['50%'], count['47%'], count['61.8%'], count['59%'], count['65%']], [13, 14, 9, 9, 7, 5, 5]);
  assert.equal(rise.to - rise.from, 380); assert.ok(held.lows.every(value => Math.abs(value - held.levels[2]) <= 15)); assert.equal(held.closes[2] - held.next[1], 100);
  has(words('brooks-pullback-language', '38.2%'), ['一共 176 次', '38.2% 有 13 次', '41% 有 14 次', '沒有特別突出', '2,205', '2,160', '2,115', '一天就虧 100 元', '只讀了摘要']);
  assert.deepEqual([usual.up, after.up[2], after.down[2]], [59, 54, 40]); assert.equal(runs.up.slice(8).reduce((x, y) => x + y, 0), 15);
  assert.ok(['12-04', '12-07', '12-08', '12-09', '12-10', '12-11'].every((date, i, list) => tsmcDay(date).c < tsmcDay(i ? list[i - 1] : '12-03').c)); assert.ok(tsmcDay('12-14').c > tsmcDay('12-11').c);
  assert.equal(tsmcDay('12-08').c - tsmcDay('12-11').c, 120);
  has(words('bp2-breakout-followthrough', '連漲三天'), ['1,981 次', '漲 3 天是 54%', '59% 是上漲', '46%、41%、40%、40%', '每股虧 120 元', '事後才知道的分類']);
  assert.deepEqual([near.book, near.random, near.all, near.far], [87, 94, 50, 17]); assert.deepEqual([example.open - example.low, example.open - example.close], [75, 70]);
  has(words('pp2-closed-higher-frame', '87%'), ['20,000 個交易日', '變成 94%', '每股虧 70 元', '25 天裡', '有 10 天，只有 1 天收高', '只有 17% 收高', '年份可能有誤']); assert.deepEqual([real.days, real.far, real.farUp], [25, 10, 1]);
  assert.deepEqual(dropped, {before:82, chance:86, book:90, rare:2, needed:73});
  const net = wins => Math.round(wins * trades.average - (trades.all - wins) * trades.loss); assert.deepEqual([net(47), net(42) > 0, net(41)], [12115, true, -747]);
  has(words('pa3-research-register', '星期四'), ['57 次，賺 47 次', '從 82% 變成 86%', '約有 2%', '73% 才不賺不賠', '虧約 747 美元', '滑價設為 0', '19 次賺']); assert.deepEqual(noSignal, {entries:27, closed:26, wins:19});
  has(figureText('correction-depths'), ['38.2%', '13 次', '14 次']); has(figureText('low-near-open-by-chance'), ['87%', '94%', '50%']); has(figureText('dropping-the-worst-weekday'), ['82%', '86%', '90%', '不賺不賠 73%']);
});

test('K 線型態的兩節：方向換成同一個問題，次數分組與運氣都可以重算', () => {
  const {closesHigh, closesLow, shape, later, groups, luck, longLower} = require('../scripts/study-figures-batch159.cjs');
  const words = (id, heading) => articles.find(item => item.id === id).sections.find(item => item.heading.includes(heading)).paragraphs.join('');
  const has = (text, values) => { for (const value of values) assert.ok(text.includes(value), value); };
  assert.deepEqual([closesHigh, closesLow], [[['錘子線', 45], ['吊人線', 35], ['高價配', 33]], [['低價配', 67], ['倒狀錘子', 64], ['流星', 50]]]);
  assert.deepEqual([shape, later], [{lower:130, body:0, upper:20}, {next:-5, third:130}]);
  has(words('brooks-candle-evidence', '錘子線和吊人線'), ['13,295 次', '上漲的有 45%', '21,717 次', '下跌的有 65%', '吊人線約 35%', '下影線長 130 元', '這個解釋並不完整', '書上沒有這樣寫', '沒有扣成本']);
  assert.equal(groups.reduce((sum, row) => sum + row[1], 0), 88); assert.ok(groups.slice(1).every(row => row[2] >= 45 && row[3] <= 60));
  assert.deepEqual([(luck.sixOfSeven * 100).toFixed(1), Math.round(luck.someOf17 * 100), longLower], ['6.3', 67, ['11-25']]);
  has(words('practice-pattern-laboratory', '84%'), ['88 種 K 線型態', '701,402 次', '只出現過 7 次', '41% 到 84%', '全部平均是 51%', '約 6%', '約 67%', '不是 10,000 份獨立的證據']);
  has(figureText('close-near-one-end'), ['45%', '35%', '67%', '50%']); has(figureText('rare-patterns-extreme-rates'), ['84%', '全部平均 51%']); has(figureText('one-bar-two-names'), ['錘子線', '吊人線']);
});

test('閱讀時間由內容計算，基礎與含進階分開，列表與文章一致', () => {
  const {readingTime} = require('../scripts/build-reading-time.cjs');
  const drawn = JSON.parse(read('reading/figures.json')).figures, listed = JSON.parse(read('reading/index.json')).articles;
  for (const article of articles) {
    const time = readingTime(article, guides[article.id], drawn), entry = listed.find(item => item.id === article.id);
    assert.deepEqual([article.minutes, article.minutesAll], [time.minutes, time.minutesAll], article.id);
    assert.deepEqual([entry.minutes, entry.minutesAll], [time.minutes, time.minutesAll], article.id);
    assert.ok(time.minutes >= 2 && time.minutes <= 15 && time.minutesAll >= time.minutes, article.id + ' ' + time.minutes);
  }
  // A longer advanced section raises only the second number.
  const sample = articles.find(item => item.id === 'bp2-trend-channel'), longer = {...sample, sections:[...sample.sections, {heading:'進階｜試', paragraphs:['長'.repeat(1000)]}]};
  const from = readingTime(sample, guides[sample.id], drawn), to = readingTime(longer, guides[sample.id], drawn);
  assert.equal(to.minutes, from.minutes); assert.equal(to.minutesAll - from.minutesAll, 4);
  assert.ok(read('reader.js').includes('分鐘，全文約 ')); assert.ok(read('reader-paths.js').includes('進階章節與練習另計')); assert.ok(read('site-maps.js').includes('已讀 · 主要內容約 '));
});

test('時段、假突破與回測三節：隨機模擬與期望值都可以重算', () => {
  const {chance, gold, halves, futures, panel, waited, each, spread, opens} = require('../scripts/study-figures-batch161.cjs');
  const words = (id, heading) => articles.find(item => item.id === id).sections.find(item => item.heading.includes(heading)).paragraphs.join('');
  const has = (text, values) => { for (const value of values) assert.ok(text.includes(value), value); };
  assert.deepEqual(Object.values(chance).map(item => item.inside), [25, 15, 13, 32]); assert.ok(Object.values(chance).every(item => item.against === 50));
  assert.deepEqual(gold.map(row => row[1]), [48.9, 50, 50, 50.3]);
  has(words('ict-liquidity', '18 年的黃金'), ['4,844 個交易日', '48.9%', '4,268 天裡有 46%', '從另一邊穿出去', '約 25%', '13% 到 32%', '原文沒有做這個比較', '沒有核對原始資料']);
  assert.deepEqual([halves, futures], [[43, 19, 16, 14, 14, 14, 16, 19, 43], [47, 17]]); assert.deepEqual(opens, {days:27, exact:['12-01', '12-10'], near:11});
  has(words('pa3-session-contract', '開盤半小時'), ['約有 47%', '約 17%', '40,000 天', '43% 的日子', '14% 到 19%', '有 2 天', '有 11 天，約 41%', '沒有執行這支指標']);
  assert.deepEqual([waited, panel.breaks - waited, each.toFixed(2), spread.toFixed(2)], [194, 218, '0.17', '0.08']); assert.equal([334, 323, 328, 306, 274].reduce((x, y) => x + y, 0), 1565);
  assert.ok(['12-01', '12-02', '12-03', '12-04'].every(date => tsmcDay(date).l > 2180)); assert.deepEqual([tsmcDay('12-04').l, tsmcDay('12-07').c, tsmcDay('12-22').l, tsmcDay('12-22').c], [2255, 2140, 2135, 2145]);
  has(words('brooks-breakout-test', '等回測'), ['1,565 次', '49% 到 53%', '有 218 次沒有等到', '＋0.08R', '＋0.06R', '兩次都沒有守住', '沒有扣成本']);
  has(figureText('judas-swing-beside-chance'), ['48.9%', '46%', '25%']); has(figureText('extremes-by-half-hour'), ['43%', '9:00', '13:00']); has(figureText('waiting-for-the-retest'), ['＋0.17R', '＋0.08R']);
});

test('整本導讀：每一章都有頁碼與反例，ISBN 正確，連得到相關章節', () => {
  const {books} = require('../scripts/build-book-guides.cjs'), list = books(), page = read('index.html'); assert.ok(list.length >= 1);
  assert.ok(page.includes('<option>書籍導讀</option>'));
  for (const {id, book, article:written, guide} of list) {
    const digits = book.isbn.replace(/\D/g, ''), article = articles.find(item => item.id === id), text = article.sections.flatMap(section => section.paragraphs).join('');
    if (digits.length === 13) assert.equal([...digits].reduce((sum, digit, i) => sum + digit * (i % 2 ? 3 : 1), 0) % 10, 0, id);
    assert.equal(article.category, '書籍導讀'); assert.deepEqual(article.sections, written.sections); assert.ok(article.sources.some(source => source.access.includes(book.isbn)), id);
    assert.match(article.translationStatus, /沒有收錄書裡的圖或段落/); assert.ok(article.caseQuiz.length >= 6 && article.exercise.steps.length >= 4 && article.glossary.length >= 4, id);
    const chapters = article.sections.filter(section => /第 [\d、到 ]+ ?章/.test(section.heading)); assert.ok(chapters.length >= 6, id);
    for (const section of chapters) assert.match(section.paragraphs[0], /^（第 \d+ 到 \d+ 頁）/, section.heading);
    for (const section of article.sections.slice(1)) assert.ok(section.paragraphs.some(line => line.startsWith('反例｜')), section.heading);
    assert.doesNotMatch(JSON.stringify([written, guide]), /自炊|SD卡|FOR LIFE|辨識文字/);
    assert.equal(JSON.stringify(guides[id]), JSON.stringify(guide)); assert.ok(guide.advancedFrom < article.sections.length && text.length > 3000);
  }
});

test('道氏理論導讀：文字、圖、表用同一組重算的數字', () => {
  const {figures} = require('../scripts/study-figures-batch165.cjs'), lesson = articles.find(item => item.id === 'book-dow-theory-21c'), text = lesson.sections.flatMap(section => section.paragraphs).join(''), guide = guides['book-dow-theory-21c'];
  for (const words of ['32 筆裡有 26 筆賺錢', '每年 5.5%；照訊號買賣是每年 8.3%', '只剩每年 7.0%', '平均是 11.8%', '買進價差了 37%', '中位數約 74%', '只剩約 19%', '其中 4 次賠錢', '35 次裡的 29 次，約 83%', '每年賺 14.7%，一直持有是 11.0%', '照規則是 10.7%，一直持有約 10.3%', '有 22 筆賺錢；之後的 16 筆，只有 9 筆', '落在頭一個月的有 29%', '離那次空頭的低點平均還有 8.7%']) assert.ok(text.includes(words), words);
  assert.deepEqual(guide.table.rows.map(row => row.slice(1).map(value => value.replace(/[約 ]/g, ''))), [['74%', '19%'], ['101%', '40%'], ['59%', '10%'], ['0次', '4次']]);
  assert.ok(figures['dow-out-of-market-gaps'].svg.includes('比較低的有 20 次')); assert.ok(figures['dow-after-the-book'].svg.includes('26 筆賺 22 筆，之後 16 筆賺 9 筆')); assert.ok(figures['january-low-by-chance'].svg.includes('隨機走勢 29%'));
  // The steps on the 2330 closes: no bounce of 3% between the high of 12/03 and the low of 12/15, and one of 2.0%.
  const fall = tsmcSpan('12-03', '12-15').map(bar => bar.c), bounce = Math.max(...fall.map((close, i) => close / Math.min(...fall.slice(0, i + 1)) - 1));
  assert.deepEqual([fall[0], fall.at(-1), (bounce * 100).toFixed(1)], [2315, 2000, '2.0']); assert.ok(bounce < .03 && bounce > .019);
  const c = {AtlasReadingGuideData:guides}; vm.runInNewContext(read('reading-guide.js'), c);
  const trend = articles.find(item => item.id === 'bp2-trend-channel'); assert.ok(c.AtlasReadingGuide.compose(original(trend), trend).includes('href="#read/book-dow-theory-21c/5"'));
  assert.match(lesson.sections[5].heading, /確認之後還剩多少/); assert.match(lesson.sections[9].heading, /書出版之後/); assert.match(lesson.sections[11].heading, /1 月/);
});

test('讀完一篇會到主線的下一篇，延伸閱讀可以回到主線', () => {
  const c = {}; vm.runInNewContext(read('site-maps-data.js'), c); vm.runInNewContext(read('site-maps.js'), c);
  const {order, place, resume} = c.AtlasSiteMaps, plain = value => JSON.parse(JSON.stringify(value));
  const core = require('../scripts/site-maps.json').stages.flatMap(stage => stage.ids), listed = plain(order(articles)), ids = listed.map(item => item.id);
  assert.deepEqual(ids.slice(0, 18), core); assert.equal(new Set(ids).size, articles.length); assert.equal(ids.length, articles.length);
  core.forEach((id, i) => {
    const here = plain(place(id, ids));
    assert.deepEqual([here.core, here.number, here.total, here.previous, here.next], [true, i + 1, 18, core[i - 1] || null, core[i + 1] || null], id);
    assert.deepEqual([here.stage.number, here.stage.last], [Math.floor(i / 3) + 1, i % 3 === 2], id); assert.ok(here.stage.output.length > 8);
  });
  const further = ids.slice(18), sources = listed.slice(18).map(item => item.category);
  further.forEach((id, i) => { const here = plain(place(id, ids)); assert.deepEqual([here.core, here.stage, here.total, here.previous, here.next], [false, null, articles.length - 18, further[i - 1] || null, further[i + 1] || null], id); });
  assert.equal(sources.filter((source, i) => source !== sources[i - 1]).length, new Set(sources).size);  // one source at a time
  const read1 = {[core[0]]:{read:true}}, all = Object.fromEntries(core.map(id => [id, {read:true}]));
  assert.equal(resume(ids, {}, null), core[0]); assert.equal(resume(ids, read1, null), core[1]);
  assert.equal(resume(ids, {}, core[6]), core[6]); assert.equal(resume(ids, {[core[6]]:{read:true}}, core[6]), core[7]); assert.equal(resume(ids, all, core[6]), null);
});

test('首頁只有一個下一步，用真實股價提問，不顯示編輯批次', () => {
  const page = read('index.html'), reader = read('reader.js'), {picture, svg} = require('../scripts/build-home.cjs');
  for (const words of ['批新讀', '批選讀', '內容批次', '批收錄', '全部批次', '教材編排進度', '張整理圖</span></div><div><strong id="video-total"']) assert.ok(!page.includes(words) && !reader.includes(words), words);
  assert.equal((page.match(/<option value="[^"]*">(?=主線與延伸|主線 18 篇|第 [1-6] 階段|延伸閱讀 \d+ 篇)/g) || []).length, 9);
  assert.ok(page.indexOf('id="reading-search"') < page.indexOf('class="reading-intro card"'));
  assert.equal(read(picture.file), svg); assert.ok(page.includes('12/18 最高到 2,165 元，超過前面的高點 2,160 元。這算突破嗎？'));
  const [high, bar] = [tsmcDay('12-10').h, tsmcDay('12-18')]; assert.deepEqual([high, bar.h, bar.c], [2160, 2165, 2125]);
  assert.ok(read('atlas.js').includes('$(".progress-panel").hidden=n===0')); assert.ok(!read('atlas.js').includes('2026-10-26'));
  for (const id of ['reader-next', 'reader-previous', 'reader-resume', 'reader-stage-end', 'reader-read-end', 'reader-quiz-end']) assert.equal(page.split('id="' + id + '"').length, 2, id);
  assert.match(read('readability.css'), /\.taiwan-band h2\{color:#fff\}/);
});

test('最好的參數與反過來做：文字、圖與計算一致', () => {
  const {figures} = require('../scripts/study-figures-batch163.cjs');
  const section = (id, words) => articles.find(item => item.id === id).sections.find(item => item.heading.includes(words)).paragraphs.join('');
  const best = section('pa3-research-register', '歷史上最好的參數'), turned = section('brooks-scalp-math', '反過來做就會賺嗎');
  for (const words of ['共 30 次', '平均是第 5.4 名', '只賺 10 美元', '9,660 美元', '111,070 美元', '每年賺 18.65%', '每年只賺 2.8%', 'p 值變成 0.91', 'R² 小於 0.025', '賺 80 元', '賠 142 元', '賺 255 元和 208 元', '不能當成證據', '沒有讀到全文']) assert.ok(best.includes(words), words);
  for (const words of ['一年賺 287%', '有 19 個虧錢', '結果賠 1,000', '每股賠 322 元', '約 75 元', '約 246 元', '約 59 元', '可能買不回來']) assert.ok(turned.includes(words), words);
  for (const words of ['第 8 名 4 次，第 9 名 6 次', '10 美元', '9,660', '111,070']) assert.ok(figures['best-setting-ranks-next'].svg.includes(words), words);
  assert.ok(figures['two-halves-of-2330'].svg.includes('N 等於 6 是 -142 元') && !figures['two-halves-of-2330'].basis);
  assert.ok(figures['losing-rule-turned-round'].svg.includes('25 個市場裡 19 個虧錢'));
  const quiz = articles.find(item => item.id === 'brooks-scalp-math').caseQuiz.find(item => item.question.includes('淨賠 50,000 元'));
  assert.equal(quiz.choices[quiz.answerIndex], '賠 10,000 元');
});

test('常見說法查證表：每一列連到對的章節，數字和章節一致', () => {
  const {groups, locate, count} = require('../scripts/build-claims.cjs'), page = read('index.html'), rows = groups.flatMap(group => group.claims);
  assert.equal(count, rows.length); assert.ok(count >= 35); assert.equal(new Set(rows.map(row => row.claim)).size, count);
  for (const row of rows) {
    const {index} = locate(row, id => articles.find(item => item.id === id));
    assert.ok(page.includes('<a href="#read/' + row.article + '/' + index + '"><span class="claim-said">「' + row.claim + '」'), row.claim);
    assert.ok(row.verdict.length <= 10, row.verdict); assert.match(row.result, /\d/);
  }
  // A figure that the section does not give stops the build.
  assert.throws(() => locate({...rows[0], result:'99.9% 會漲。'}, id => articles.find(item => item.id === id)), /does not give 99\.9%/);
  assert.throws(() => locate({...rows[0], heading:'沒有這一節'}, id => articles.find(item => item.id === id)), /No such section/);
  assert.ok(page.includes('「差不多」不等於「證明沒有用」')); assert.ok(page.includes('<a href="#claims"><strong>查一個說法</strong>'));
  const reader = read('reader.js'); assert.ok(reader.includes('showSection(section)')); assert.ok(reader.includes('← 常見說法'));
});

test('全形加號和後面的數字留在同一行', () => {
  const context = {};
  vm.runInNewContext(read('chinese-data.js'), context); vm.runInNewContext(read('chinese.js'), context);
  assert.match(context.AtlasZh.paragraph('量差 ＋60 會變成 ＋1,036。'), /<span class="reader-number">＋60<\/span> 會變成 <span class="reader-number">＋1,036<\/span>/);
  assert.equal(context.AtlasZh.text('量差 ＋60'), '量差 ＋60');
  assert.match(read('readability.css'), /\.reader-number\{white-space:nowrap\}/);
});
