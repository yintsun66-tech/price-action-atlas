/* Editorial reading layers. No note storage or trading actions. */
(() => {
 'use strict';
 const E=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 // In the narrow columns of a phone table, a price stays on the same line as its one-character label or its sign (收 2,125, ＋70).
 const cell=v=>E(v).replace(/(^|[^\u4e00-\u9fff])([開高低收約]) (?=−?\d)(?!\d\d\/)/g,'$1$2\u00a0').replace(/[＋+](?=\d)|UTC−(?=\d)/g,'$&\u2060');
 // A line break in a guide text starts a new paragraph.
 const P=(v,attributes='',lead='')=>String(v??'').split('\n').map((x,i)=>'<p'+attributes+'>'+(i?'':lead)+E(x).replace(/＋\d[\d,.]*/g,'<span class="reader-number">$&</span>')+'</p>').join('');
 const guides=globalThis.AtlasReadingGuideData||{};
 function compose(html,a){
  const g=guides[a.id]||{}, takeaway=g.takeaway||a.keyPoints[0];
  const table=g.table?'<div class="reader-table-wrap"><table class="reader-lesson-table"><caption>'+E(g.table.caption)+'</caption><thead><tr>'+g.table.headers.map(h=>'<th scope="col">'+E(h)+'</th>').join('')+'</tr></thead><tbody>'+g.table.rows.map(r=>'<tr>'+r.map((v,i)=>'<'+(i?'td':'th scope="row"')+'>'+cell(v)+'</'+(i?'td':'th')+'>').join('')+'</tr>').join('')+'</tbody></table></div>':'';
  const check=g.check?'<aside class="reader-selfcheck"><h3>先試著回答</h3>'+P(g.check.question)+'<details><summary>展開答案與理由</summary>'+P(g.check.answer)+'</details></aside>':'';
  const terms=a.glossary?.length?'<details class="reader-term-preview"><summary>需要術語說明？先看 '+a.glossary.length+' 個關鍵詞</summary><dl>'+a.glossary.map(t=>'<dt><strong>'+E(t.zh)+'（<span lang="en">'+E(t.en)+'</span>）</strong></dt><dd>'+E(t.note)+'</dd>').join('')+'</dl></details>':'';
  const figure=g.figure&&/^images\/study\/[a-z0-9-]+\.svg$/.test(g.figure.src)?'<figure class="reader-guide-figure"><a href="'+E(g.figure.src)+'" target="_blank" rel="noopener noreferrer"><img src="'+E(g.figure.src)+'" alt="'+E(g.figure.alt)+'" loading="lazy"></a><figcaption>'+E(g.figure.caption)+'</figcaption></figure>':'';
  const practice=a.caseQuiz?.some(question=>question.afterBar!=null)?'<p><button type="button" class="btn secondary" data-open-replay>先做逐步練習 →</button></p>':"";
  const example=g.example?P(g.example)+table+figure+P(g.counterexample,' class="reader-counterexample"','<strong>反例與界線：</strong>'):'<p class="reader-first-task"><strong>讀完做這一步：</strong>'+E(a.exercise.steps[0])+'</p>';
  const recap=practice?'<details class="reader-overview"><summary>展開完整例題與圖解</summary>'+example+check+'</details>':example;
  const lead='<aside class="reader-compass" aria-label="本篇閱讀重點"><span class="reader-label">這篇先學會一件事</span><h2 id="reader-focus">'+E(g.question||a.title)+'</h2><p><strong>'+E(takeaway)+'</strong></p>'+practice+recap+(practice?"":check)+terms+(g.related?.length?'<nav class="reader-prerequisite" aria-label="相關閱讀"><strong>相關閱讀</strong><ul>'+g.related.map(r=>'<li><a href="#read/'+E(r.id)+(Number.isInteger(r.section)?'/'+r.section:'')+'">'+E(r.label)+' →</a></li>').join('')+'</ul></nav>':'')+'</aside>';
  if(Number.isInteger(g.advancedFrom)){
   for(let i=g.advancedFrom;i<a.sections.length;i++){
    const start='<section id="reader-section-'+i+'">', next=i+1<a.sections.length?'<section id="reader-section-'+(i+1)+'">':'<p class="reader-study-note">';
    const p=html.indexOf(start),end=html.indexOf(next,p);
    if(p>=0&&end>p){
     const topic=a.sections[i].heading.replace(/^(?:進階[｜：]|[一二三四五六七八九十]+、)(?:原創練習：|進階練習：)?\s*/, '');
     html=html.slice(0,p)+'<details class="reader-advanced"><summary>'+E(topic||g.advancedLabel)+'</summary>'+html.slice(p,end)+'</details>'+html.slice(end);
    }
   }
  }
  // The lesson starts right after its worked example. Everything that describes the page itself (kind of text, summary,
  // probability note, sources read, edit date) sits in one folded block, and the key points become the closing recap.
  const take=pattern=>{const found=html.match(pattern);if(!found)return '';html=html.replace(found[0],()=>'');return found[1]??found[0];};
  const label=take(/<div class="reader-label">([\s\S]*?)<\/div>/), summary=take(/<h2 id="reader-summary">本篇學習摘要<\/h2><p class="reader-lead">([\s\S]*?)<\/p>/);
  const points=take(/<section class="reader-keypoints"><h3>先記住這幾點<\/h3>([\s\S]*?)<\/section>/), banner=take(/<aside class="prob-article-banner">[\s\S]*?<\/aside>/);
  const read=take(/<div class="reader-source-summary"><strong>來源短摘要／查核範圍<\/strong>([\s\S]*?)<\/div>/);
  const sources=g.sourceCards?'<p class="reader-prerequisite"><strong>本次來源補讀：</strong>'+g.sourceCards.map(s=>'<a href="#community-'+E(s.id)+'">'+E(s.label)+' →</a>').join(' · ')+'</p>':'';
  const updated=g.editorialUpdated?'<p class="reader-editorial-date">閱讀編排更新 '+E(g.editorialUpdated)+'；原文查核日期仍依「來源與授權」各筆記錄。</p>':'';
  const about='<details class="reader-overview reader-about"><summary>關於本篇：摘要、機率註記與查核範圍</summary>'+(label?'<p>'+label+'</p>':'')+(summary?'<p class="reader-lead">'+summary+'</p>':'')+banner+(read?'<h3>來源短摘要與查核範圍</h3>'+read:'')+updated+'</details>';
  if(points)html=html.replace('<p class="reader-study-note">',()=>'<section class="reader-keypoints"><h3>這篇的重點</h3>'+points+'</section><p class="reader-study-note">');
  // The block after the lesson now leads to the questions and the next lesson, so the old closing note is left out.
  html=html.replace(/<p class="reader-study-note">[\s\S]*?<\/p>/,'');
  return lead+(g.example?'':figure)+sources+about+html;
 }
 globalThis.AtlasReadingGuide=Object.freeze({compose});
})();
