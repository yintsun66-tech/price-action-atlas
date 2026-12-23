/* Original examples and self-checks, on made-up bars or on dated TWSE daily bars; no live feed or trade execution. */
(() => {
 "use strict";
 const sessions=new Map();
 const esc=v=>String(v??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
 const clamp=(n,min,max)=>Math.max(min,Math.min(max,n));
 const countOf=c=>c?.events?.length ?? c?.closes?.length ?? c?.bars?.length ?? 0;
 const unitOf=c=>c?.events?"筆":c?.closes?"點":"根";
 const isReal=c=>c?.dataKind==="twse-daily";
 const money=v=>Number(v).toLocaleString("en-US");
 const dayOf=b=>b.date.slice(5).replace("-","/");
 const visibleAt=(question,count)=>(question.afterBar ?? 0)<=count;
 function session(a){
  if(!sessions.has(a.id))sessions.set(a.id,{visible:Math.min(a.chartCase?.startAt??4,countOf(a.chartCase)),answers:{}});
  return sessions.get(a.id);
 }
 function visibleBars(c,count){
  const end=clamp(Math.trunc(count)||1,1,countOf(c));
  if(c.events)return c.events.slice(0,end).map(({price,time})=>({c:price,time}));
  return c.closes?c.closes.slice(0,end).map((price,i)=>({c:price,date:c.dates?.[i]})):c.bars.slice(0,end);
 }
 function chartHTML(c,count){
  const bars=visibleBars(c,count),n=bars.length,total=countOf(c),[min,max]=c.yDomain;
  const isEvent=Boolean(c.events),closeOnly=Boolean(c.closes),pointsOnly=isEvent||closeOnly,unit=unitOf(c);
  const staged=Number.isInteger(c.startAt),real=isReal(c),num=v=>real||c.thousands?money(v):v;
  const W=staged?480:680,H=staged?265:300,left=62,right=20,top=28,bottom=44,axisFont=staged?16:13;
  const dx=(W-left-right)/total;
  const labelStep=real?Math.max(1,Math.ceil(axisFont*3.4/dx)):1;
  const x=i=>left+dx*(i+.5),y=p=>top+(max-p)/(max-min)*(H-top-bottom);
  const grid=Array.from({length:5},(_,i)=>{const p=min+(max-min)*i/4;return '<line x1="'+left+'" x2="'+(W-right)+'" y1="'+y(p)+'" y2="'+y(p)+'" stroke="#e3e7ed"/><text x="50" y="'+(y(p)+5)+'" text-anchor="end" fill="#687080" font-size="'+axisFont+'">'+(real||c.thousands?money(Math.round(p)):p.toFixed(1))+'</text>';}).join("");
  const levels=(c.levels||[]).filter(l=>(l.afterBar||0)<=n).map(l=>'<line x1="'+left+'" x2="'+(W-right)+'" y1="'+y(l.price)+'" y2="'+y(l.price)+'" stroke="#c18124" stroke-dasharray="5 5"/><text '+(l.place==="left-below"||l.place==="left-above"?'x="'+(left+4)+'" y="'+(y(l.price)+(l.place==="left-below"?18:-6))+'" text-anchor="start"':'x="'+(W-right-2)+'" y="'+(y(l.price)-6)+'" text-anchor="end"')+' fill="#865416" font-size="'+axisFont+'">'+esc(l.label)+'</text>').join("");
  const ink=bars.map((b,i)=>{
   const axis=i%labelStep?'':'<text x="'+x(i)+'" y="'+(H-18)+'" text-anchor="middle" fill="#687080" font-size="'+axisFont+'">'+(real?dayOf(b):i+1)+'</text>';
   if(pointsOnly)return '<g data-visible-bar="'+(i+1)+'"><circle cx="'+x(i)+'" cy="'+y(b.c)+'" r="5" fill="#176bb9"/>'+axis+'</g>';
   const up=b.c>=b.o,color=up?"#176bb9":"#626b78",height=Math.max(2,Math.abs(y(b.o)-y(b.c))),width=Math.min(26,dx*.56);
   return '<g data-visible-bar="'+(i+1)+'"><line x1="'+x(i)+'" x2="'+x(i)+'" y1="'+y(b.h)+'" y2="'+y(b.l)+'" stroke="'+color+'" stroke-width="2"/><rect x="'+(x(i)-width/2)+'" y="'+Math.min(y(b.o),y(b.c))+'" width="'+width+'" height="'+height+'" fill="'+(up?"#e3f0ff":color)+'" stroke="'+color+'" stroke-width="2"/>'+axis+'</g>';
  }).join("");
  const line=pointsOnly?'<polyline points="'+bars.map((b,i)=>x(i)+','+y(b.c)).join(' ')+'" fill="none" stroke="#176bb9" stroke-width="2"/>':"";
  const last=bars.at(-1),note=c.notes?.[n-1]||"只根據已揭露的價格寫下觀察。";
  const progress='已揭露 '+n+' / '+total+' '+unit;
  const latest=isEvent?"第 "+n+" 筆："+esc(last.time)+"／價格 "+num(last.c):closeOnly?(real?last.date+'：收 '+num(last.c):'本點收盤 '+last.c):(real?last.date:'本根')+'：開 '+num(last.o)+'／高 '+num(last.h)+'／低 '+num(last.l)+'／收 '+num(last.c);
  const columns=isEvent?["列序","時間","價格"]:closeOnly?[real?'日期':'點序','收']:[real?'日期':'棒序','開','高','低','收'];
  const rows=bars.map((b,i)=>(isEvent?[i+1,b.time,num(b.c)]:closeOnly?[real?b.date:i+1,num(b.c)]:[real?b.date:i+1,num(b.o),num(b.h),num(b.l),num(b.c)]));
  const data='<details class="pa-data"><summary>查看已揭露的 '+(isEvent?'事件明細':closeOnly?'收盤價':'OHLC 數字')+'</summary><div class="reader-table-wrap"><table><thead><tr>'+columns.map(v=>'<th scope="col">'+v+'</th>').join('')+'</tr></thead><tbody>'+rows.map(row=>'<tr>'+row.map(v=>'<td>'+esc(v)+'</td>').join('')+'</tr>').join('')+'</tbody></table></div></details>';
  const chartLabel=isEvent?"合成事件價位折線，"+progress:closeOnly?(real?"台積電真實收盤價折線，":"合成收盤價折線，")+progress:(real?"台積電真實日線圖，":"假想價格圖，")+progress+"，藍色收高、灰色收低";
  const scope=isEvent?"橫軸是給定列序。間距不代表時間長度，連線也不表示中間有成交。委託與成交回報另外核對。":closeOnly?(real?"每點是台積電（2330）一天的真實收盤價，原始成交價，未還原除權息。資料來源：臺灣證券交易所「上市個股日成交資訊」，依政府資料開放授權條款第 1 版使用。折線不表示盤中路徑，不是買賣建議。":"每點只給一筆合成收盤價，橫軸為觀察順序。折線不表示棒內路徑或成交。"):real?"台積電（2330）真實日線，原始成交價，未還原除權息。資料來源：臺灣證券交易所「上市個股日成交資訊」，依政府資料開放授權條款第 1 版使用。委託、張數與成交回報是題目假設，不是買賣建議。藍色收高、灰色收低。":"本網站自編假想資料，每根視為一個已完成的十分鐘區間。座標範圍事前固定，參考線只在相應棒已揭露後顯示。藍色收高、灰色收低。這是學習圖例，沒有模擬成交或績效。";
  return '<section class="pa-replay" aria-label="'+(real?"台積電日線逐步練習":"自編逐步圖例")+'"><h2 id="reader-chart" tabindex="-1">'+esc(c.title)+'</h2><p>'+esc(c.context)+'</p>'+
   '<div class="pa-chart"><svg viewBox="0 0 '+W+' '+H+'" role="img" aria-label="'+chartLabel+'">'+grid+levels+line+ink+'</svg></div>'+
   '<div class="pa-replay-controls"><button type="button" class="btn secondary small" data-replay="previous" '+(n<=1?"disabled":"")+'>← 前一'+unit+'</button>'+
   '<strong aria-live="polite">'+progress+'</strong><button type="button" class="btn secondary small" data-replay="next" '+(n>=total?"disabled":"")+'>下一'+unit+' →</button>'+
   '<button type="button" class="text-btn" data-replay="reset">重新開始</button></div>'+
   '<p class="pa-lastbar"><strong>'+latest+'</strong></p><p class="pa-observation" role="status">'+esc(note)+'</p>'+data+'<p class="pa-example-note">'+scope+'</p></section>';
 }
 function questionHTML(q,s,i,number){
  const chosen=s.answers[i],answered=Number.isInteger(chosen);
  return '<fieldset class="pa-question"><legend>'+number+'．'+esc(q.question)+'</legend><div class="pa-choices">'+q.choices.map((c,j)=>'<button type="button" data-quiz="'+i+'" data-choice="'+j+'" aria-pressed="'+(chosen===j)+'"><span>'+String.fromCharCode(65+j)+'</span>'+esc(c)+'</button>').join("")+'</div>'+
   (answered?'<div class="pa-answer '+(chosen===q.answerIndex?"is-correct":"")+'" role="status"><strong>'+(chosen===q.answerIndex?"判讀一致":"再比較一次")+' · 參考選項 '+String.fromCharCode(65+q.answerIndex)+'</strong><p>'+esc(q.explanation)+'</p></div>':'<p class="pa-answer-pending">選一個答案，查看理由。</p>')+'</fieldset>';
 }
 function quizHTML(a,s){
  const rows=(a.caseQuiz||[]).map((q,i)=>({q,i}));
  const staged=rows.filter(({q})=>q.afterBar!=null), independent=rows.filter(({q})=>q.afterBar==null);
  const unit=unitOf(a.chartCase);
  const visible=staged.filter(({q})=>visibleAt(q,s.visible));
  const next=staged.find(({q})=>!visibleAt(q,s.visible));
  const checkpoint=staged.length?'<section class="pa-quiz pa-checkpoints"><h2 id="reader-checkpoints">逐步自測</h2>'+
   visible.map(({q,i},n)=>questionHTML(q,s,i,n+1)).join('')+
   (next?'<p class="pa-answer-pending" role="status">下一題會在揭露第 '+next.q.afterBar+' '+unit+'後出現。</p>':'')+'</section>':'';
  return checkpoint+(independent.length?'<section class="pa-quiz"><h2 id="reader-self-check">'+(staged.length?'延伸自測':'先判斷，再看解析')+'</h2><p>選擇後才顯示解析。答案僅留在本頁。</p>'+
   independent.map(({q,i},n)=>questionHTML(q,s,i,n+1)).join('')+'</section>':'');
 }
 function render(a){
  const s=session(a);
  return '<div class="reader-label">'+(isReal(a.chartCase)?'真實日線與測驗':'自編圖例與測驗')+'</div>'+(a.chartCase?chartHTML(a.chartCase,s.visible):"")+quizHTML(a,s);
 }
 function mount(container,a){
  const s=session(a);
  function refresh(selector){
   const detailsOpen=container.querySelector(".pa-data")?.open;
   container.innerHTML=render(a);
   if(detailsOpen)container.querySelector(".pa-data").open=true;
   mount(container,a);
   (container.querySelector(selector)||container.querySelector('[data-replay="reset"]'))?.focus({preventScroll:true});
  }
  container.querySelectorAll("[data-replay]").forEach(b=>b.addEventListener("click",()=>{
   const action=b.dataset.replay;
   s.visible=action==="reset"?1:clamp(s.visible+(action==="next"?1:-1),1,countOf(a.chartCase));
   if(action==="reset")a.caseQuiz?.forEach((question,i)=>{if(question.afterBar!=null)delete s.answers[i];});
   refresh('[data-replay="'+action+'"]:not([disabled])');
  }));
  container.querySelectorAll("[data-quiz]").forEach(b=>b.addEventListener("click",()=>{
   const i=Number(b.dataset.quiz),j=Number(b.dataset.choice),question=a.caseQuiz[i];
   if(!Number.isInteger(i)||!Number.isInteger(j)||!question?.choices[j]||!visibleAt(question,s.visible))return;
   s.answers[i]=j;refresh('[data-quiz="'+i+'"][data-choice="'+j+'"]');
  }));
 }
 globalThis.AtlasPractice=Object.freeze({render,mount,chartHTML,quizHTML,visibleBars});
})();
