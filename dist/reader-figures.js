/* Tailored original images, with explicit narrative bindings and synthetic-data labels. */
(() => {
 'use strict';
 const D=globalThis.AtlasFigureData;if(!D)return;
 const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 const figures=a=>D.figures.filter(f=>f.article===a.id&&/^images\/study\/[a-z0-9-]+\.(?:svg|png)$/.test(f.src));
 function one(f){
  const mobileSrc = /^images\/study\/[a-z0-9-]+\.(?:svg|png)$/.test(f.mobileSrc ?? '') ? f.mobileSrc : null;
  const img = '<img src="'+esc(f.src)+'" alt="'+esc(f.alt)+'" width="'+f.width+'" height="'+f.height+'" loading="lazy" decoding="async">';
  const picture = mobileSrc
    ? '<picture><source media="(max-width: 600px)" srcset="'+esc(mobileSrc)+'" width="'+f.mobileWidth+'" height="'+f.mobileHeight+'">'+img+'</picture>'
    : img;
  return '<figure class="atlas-reading-figure" data-study-figure="'+esc(f.id)+'"><div class="atlas-figure-label">' + (f.priceData==="twse-2330" ? "本站原創整理圖 · 台積電真實股價" : f.synthetic===false ? "本站原創整理圖 · 依來源數字整理" : "本站原創整理圖 · 合成教學資料") + '</div><h3>'+esc(f.title)+'</h3><div class="atlas-figure-viewport"'+(mobileSrc?' data-adaptive':'')+'><a href="'+esc(f.src)+'" target="_blank" rel="noopener noreferrer" aria-label="開啟完整整理圖：'+esc(f.title)+'">'+picture+'</a></div><figcaption>'+esc(f.caption)+' <a href="'+esc(f.src)+'" target="_blank" rel="noopener noreferrer">開啟完整圖 ↗</a></figcaption></figure>';
 }
 // The reading guide already shows this image beside its worked example, unless the guide folds it into a replay recap.
 function guideSrc(a){
  const g=globalThis.AtlasReadingGuideData?.[a.id];
  if(!g?.figure||!/^images\/study\/[a-z0-9-]+\.svg$/.test(g.figure.src)||a.caseQuiz?.some(q=>q.afterBar!=null))return null;
  return g.figure.src;
 }
 function ref(f){return '<aside class="atlas-figure-ref" data-study-figure="'+esc(f.id)+'"><strong>本節對應的整理圖：</strong>「'+esc(f.title)+'」已放在本篇開頭，與例題表格相鄰。<a href="#reader-focus" data-figure-back>回到上方看圖 ↑</a> · <a href="'+esc(f.src)+'" target="_blank" rel="noopener noreferrer">開啟完整圖 ↗</a></aside>';}
 function render(a,section){const shown=guideSrc(a);return figures(a).filter(f=>f.afterSection===section).map(f=>f.src===shown?ref(f):one(f)).join('');}
 if(typeof document!=='undefined')document.addEventListener('click',e=>{
  const link=e.target.closest?.('[data-figure-back]');if(!link)return;
  e.preventDefault();(document.querySelector('.reader-guide-figure')||document.getElementById('reader-focus'))?.scrollIntoView({behavior:'smooth',block:'start'});
 });
 function renderAll(a){return '<h2 id="reader-figures">本篇整理圖</h2><p>圖依本篇問題另行整理；來源原圖、真實行情及本站合成圖分開。較寬的圖可左右捲動，或點開完整圖檔放大。完整路徑可能包含後續結果；盲測請先使用原「圖例與測驗」。</p>'+figures(a).map(one).join('');}
 globalThis.AtlasFigures={render,renderAll,count:a=>figures(a).length};
})();
