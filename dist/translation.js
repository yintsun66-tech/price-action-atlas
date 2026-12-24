/* On-demand, source-based translation ledger. No remote embeds or note writes. */
(() => {
 'use strict';const root=document.getElementById('translation');if(!root)return;
 const q=id=>document.getElementById('translation-'+id);
 const E=globalThis.AtlasZh?.escape||(value=>String(value??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c])));
 const labels={'body-summary':'已讀正文・繁中摘要','intro-only':'僅公開介紹摘要','licensed-excerpt':'授權指定選段','excerpt-summary':'短句／部分內容摘要','pending':'待讀取內容','members-only':'需會員或付費，沒有讀','video-unwatched':'影片，沒有看','unavailable':'目前無法取得','daily-note':'每日盤勢，這篇沒有讀','no-lesson':'看過，沒有教學內容'};
 let index=null,catalogPromise=null,limit=12,loading=null,revision=0,pinnedSourceId=null;const chunks=new Map();
 const safe=u=>{try{const x=new URL(u);return /^https?:$/.test(x.protocol)?x.href:'#';}catch{return '#';}};
 const link=(u,t)=>'<a href="'+E(safe(u))+'" target="_blank" rel="noopener noreferrer">'+E(t)+' ↗</a>';
 async function json(file){const r=await fetch(file,{cache:'no-cache'});if(!r.ok)throw Error('無法載入來源清單');return r.json();}
 function loadIndex(){
  if (!catalogPromise) {
   catalogPromise=json('translation/index.json').then(data=>{
    if(!Array.isArray(data.sources)||data.sources.length!==data.totalSources)throw Error('索引不完整');
    return data;
   }).catch(error=>{catalogPromise=null;throw error;});
  }
  return catalogPromise;
 }
 async function detail(row){if(!chunks.has(row.chunk))chunks.set(row.chunk,json('translation/'+row.chunk).catch(e=>{chunks.delete(row.chunk);throw e;}));const list=await chunks.get(row.chunk);const result=list.find(r=>r.id===row.id);if(!result)throw Error('來源版本不一致，請重新整理');return result;}
 function sourceNotes(s){
  const terms=(s.termNotes||[]).length?'<div class="translation-terms"><h4>術語選讀</h4><dl>'+(s.termNotes||[]).map(t=>'<dt><strong>'+E(t.zh)+'</strong></dt><dd>'+E(t.note)+'<details class="zh-original"><summary>展開英文術語</summary><div lang="en">'+E(t.en)+'</div></details></dd>').join('')+'</dl></div>':'';
  const authorization=s.shortExcerpt?.license;
  const quote=s.shortExcerpt?'<div class="translation-excerpt"><p><strong>繁中短句譯文：</strong>'+E(s.shortExcerpt.zh)+'</p><p class="translation-scope">'+E(s.shortExcerpt.scope)+(authorization?(' · '+link(authorization.url,authorization.name)):'')+'</p><details class="zh-original"><summary>展開英文短句</summary><p lang="en">'+E(s.shortExcerpt.en)+'</p></details></div>':'';
  const editorial=(s.editorNotesZh||[]).length?'<aside class="translation-editor-note" aria-label="本站編輯校註"><h4>本站編輯校註</h4>'+(s.editorNotesZh||[]).map(t=>'<p>'+E(t)+'</p>').join('')+'</aside>':'';
  return terms+quote+editorial;
 }
 function relatedArticles(row) {
  const links = (row?.articleIds || []).map(id => {
    const title = index.articleTitles?.[id];
    return title ? '<li><a href="#read/'+E(encodeURIComponent(id))+'">'+E(title)+'</a></li>' : '';
  }).filter(Boolean);
  return links.length ? '<nav aria-label="搭配教材"><h4>搭配教材</h4><ul>'+links.join('')+'</ul></nav>' : '';
 }
 function originalSource(s){
  return '<details class="zh-original"><summary>展開英文原題與網址</summary><div lang="en">'+E(s.sourceTitle)+'</div><p>'+link(s.url,'開啟原始來源')+'</p></details>';
 }
 function inlineSource(s){
  const summary=s.summaryZh||'這筆來源目前尚無繁中摘要。';
  const dates=(s.published||s.checked)?'<p class="translation-scope">原始發布日：'+E(s.published||'未核對確日')+(s.checked?' · 來源查核 '+E(s.checked):'')+'</p>':'';
  return '<span class="translation-status">'+E(labels[s.status]||s.status)+'</span>'+
   '<p lang="zh-Hant">'+E(summary)+'</p>'+dates+
   '<p><strong>實際讀取範圍：</strong>'+E(s.readScope)+'</p>'+
   (s.limitsZh?'<p><strong>限制：</strong>'+E(s.limitsZh)+'</p>':'')+
   sourceNotes(s)+originalSource(s);
 }
 function mountReaderSources(container){
  for(const pane of container.querySelectorAll('[data-source-preview]')){
   const progress=pane.querySelector('[data-source-progress]');
   const summary=pane.querySelector('[data-source-summary]');
   let busy=false,loaded=false;
   pane.addEventListener('toggle',async ()=>{
    if(!pane.open||busy||loaded)return;
    busy=true;
    progress.textContent='正在讀取本站摘要…';
    try{
     const catalog=await loadIndex();
     const row=catalog.sources.find(item=>item.id===pane.dataset.sourcePreview);
     if(!row)throw Error('缺少來源資料');
     const source=await detail(row);
     if(!pane.isConnected)return;
     summary.innerHTML=inlineSource(source);
     progress.textContent='';
     loaded=true;
    }catch{
     if(pane.isConnected)progress.textContent='暫時無法讀取摘要。可收合後重新展開，或開啟下方來源紀錄。';
    }finally{busy=false;}
   });
  }
 }
 globalThis.AtlasTranslationReader={mount:mountReaderSources};
 function card(s,row){const reviewed=!['pending','members-only','video-unwatched','unavailable','daily-note','no-lesson'].includes(s.status),date=s.checked?'來源查核 '+s.checked:s.status==='no-lesson'?s.accessChecked+' 已開啟頁面':s.accessChecked?'尚未讀取原文；'+s.accessChecked+(s.status==='unavailable'?' 無法開啟':' 確認需要會員或付費'):'尚未讀取原文；盤點 '+s.inventoried;return '<article class="translation-card card" id="translation-source-'+E(s.id)+'" data-status="'+E(s.status)+'"><span class="translation-status">'+E(labels[s.status]||s.status)+'</span><h3>'+E(s.titleZh)+'</h3><p class="translation-byline">作者：'+E(s.authorCorrected||s.authorConfirmed||(s.authors||[]).join('、')||'待核對')+'</p><p class="translation-scope">'+E(date)+'<br>'+(s.titleCoverage==='existing-label'?'目前標題為既有主題標籤，原題仍待逐筆翻譯。':s.titleCoverage==='title-only'?'原題已譯；標題翻譯不代表正文摘要完成。':'題名與讀取範圍已查核。')+'</p>'+(s.summaryZh?'<p><strong>'+E(s.summaryZh)+'</strong></p>':s.status==='no-lesson'?'<p>頁面沒有可摘要的教學內容。</p>':'<p>尚未提供內容摘要。需實際讀取原文或影音內容後才能完成。</p>')+(s.reviews?.length||s.existingExcerpt?'<p class="translation-scope">原始發布日：'+E(s.published||'未核對確日')+(s.dateNoteZh?'・'+E(s.dateNoteZh):'')+'</p>':'')+'<p><strong>實際讀取範圍：</strong>'+E(s.readScope)+'</p>'+(s.keyPointsZh?.length?'<ul>'+s.keyPointsZh.map(t=>'<li>'+E(t)+'</li>').join('')+'</ul>':'')+sourceNotes(s)+(s.limitsZh?'<p><strong>限制：</strong>'+E(s.limitsZh)+'</p>':'')+(s.attributionNoteZh?'<p><strong>'+(s.authorCorrected?'作者更正：':'作者核對：')+'</strong>'+E(s.attributionNoteZh)+'</p>':'')+originalSource(s)+(s.courseRefs||[]).map(r=>'<p class="translation-scope"><strong>'+E(r.version+' '+r.unit+'・'+r.topic)+'</strong><br>'+E(r.relation)+'・'+link(r.url,'官方單元')+'</p>').join('')+'<details><summary>來源紀錄與範圍說明</summary><p>同網址關聯 '+s.locations.length+' 處。去重不代表每段影片或付費內容都已讀。</p>'+(s.evidence?'<p>'+E(s.evidence.accessMethod||'')+'<br>'+E(s.evidence.scope||'')+'</p>':'')+(s.existingLicensed||[]).map(a=>'<p>已翻譯範圍：'+E(a.scope)+'<br><a href="#read/'+E(a.articleId)+'">開啟授權對照 →</a></p>').join('')+(s.existingExcerpt?'<p>既有選讀範圍：'+E(s.existingExcerpt.readScope)+'</p>':'')+'</details>'+relatedArticles(row)+'<div class="translation-actions">'+(s.existingExcerpt?.cardId?'<a href="#community-'+E(s.existingExcerpt.cardId)+'">閱讀繁中選讀與英文短句 →</a>':'')+link(s.url,reviewed?'對照原文':'查看原始入口')+'</div></article>';}
 async function render(){
  if(!index)return;const ticket=++revision,terms=q('search').value.normalize('NFKC').toLowerCase().trim().split(/\s+/).filter(Boolean),status=q('filter').value,article=q('article').value;
  const rows = pinnedSourceId
    ? index.sources.filter(source => source.id === pinnedSourceId)
    : index.sources.filter(source => {
      if (article && !source.articleIds?.includes(article)) return false;
      if (status !== 'all' && status !== source.status) return false;
      if (!terms.length) return true;
      const articleIds = source.articleIds || [];
      const articleNames = articleIds.map(id => index.articleTitles?.[id] || '');
      const searchText = [
        source.titleZh, source.sourceTitle, source.url, ...(source.authors || []), ...source.resourceIds,
        ...articleIds, ...articleNames, ...articleNames.map(title => globalThis.AtlasZh?.text(title) || title),
      ].join(' ').normalize('NFKC').toLowerCase();
      return terms.every(term => searchText.includes(term));
    });
  if (q('order')?.value === 'latest') {
    rows.sort((a,b) => (b.checked ?? '').localeCompare(a.checked ?? ''));
  }
  q('status').textContent='正在讀取符合條件的來源…';
  try{const details=await Promise.all(rows.slice(0,limit).map(detail));if(ticket!==revision)return;q('grid').innerHTML=details.map((source,i)=>card(source,rows[i])).join('')||'<p>沒有符合的來源，請縮短關鍵字或清除篩選。</p>';q('status').textContent='顯示 '+details.length+' / '+rows.length+' 筆符合來源（共 '+index.totalSources+' 筆）；正文摘要與介紹／選段分開計數。';q('more').hidden=limit>=rows.length;q('load').hidden=true;}
  catch(e){if(ticket!==revision)return;q('status').textContent='來源內容暫時無法載入，可按「重新載入清單」重試。';q('load').hidden=false;q('load').textContent='重新載入清單';}
 }
 async function load(){if(index)return;if(loading)return loading;q('status').textContent='載入全站來源索引…';loading=loadIndex().then(d=>{index=d;const c=d.statusCounts;q('metrics').innerHTML=[[d.totalSources,'去重後的英文來源'],[c['body-summary']||0,'已讀正文摘要'],[(c['intro-only']||0)+(c['licensed-excerpt']||0)+(c['excerpt-summary']||0),'僅介紹／選段'],[c.pending||0,'待讀的文章與網頁'],[c['daily-note']||0,'每日盤勢，沒有逐篇讀'],[c['no-lesson']||0,'看過，沒有教學內容'],[c['video-unwatched']||0,'影片，沒有看'],[c['members-only']||0,'需會員或付費，沒有讀'],[c.unavailable||0,'目前無法取得']].map(([n,t])=>'<div><strong>'+n.toLocaleString()+'</strong><span>'+t+'</span></div>').join('');const names = d.articleTitles || {};
  const articleIds = new Set(d.sources.flatMap(source => source.articleIds || []));
  for (const [id, title] of Object.entries(names)) {
    if (articleIds.has(id)) q('article').add(new Option(globalThis.AtlasZh?.text(title) || title, id));
  }
  q('controls').hidden=false;q('load').hidden=true;}).catch(e=>{loading=null;q('status').textContent='索引暫時無法載入，請按按鈕重試。';throw e;});return loading;}
 const articlePrefix = '#translation-article-';
 const resourcePrefix = '#translation-resource-';
 const sourcePrefix = '#translation-source-';
 function resetFilters() {
  pinnedSourceId = null;
  limit = 12;
  q('article').value = '';
  q('search').value = '';
  q('filter').value = 'all';
  if (q('order')) q('order').value = 'latest';
 }
 function refreshFilters() {
  pinnedSourceId = null;
  limit = 12;
  const article = q('article').value;
  const hash = location.hash;
  const nextHash = article ? articlePrefix + encodeURIComponent(article) : '#translation';
  if (hash !== nextHash && (hash === '#translation' || [articlePrefix, resourcePrefix, sourcePrefix].some(prefix => hash.startsWith(prefix)))) {
   history.replaceState(history.state, '', nextHash);
  }
  render();
 }
 async function route() {
  const hash = location.hash;
  const prefix = [articlePrefix, resourcePrefix, sourcePrefix].find(value => hash.startsWith(value));
  if (!prefix && hash !== '#translation') return;
  try {
   await load();
   if (location.hash !== hash) return;
   resetFilters();
   if (!prefix) {
    await render();
    if (location.hash === hash) root.scrollIntoView({block:'start'});
    return;
   }
   let key = '';
   try { key = decodeURIComponent(hash.slice(prefix.length)); } catch {}
   if (prefix === articlePrefix) {
    q('article').value = key;
    if (q('article').value) {
     await render();
     if (location.hash === hash) q('controls').scrollIntoView({block:'start',behavior:'instant'});
     return;
    }
    showMissing('找不到搭配教材，請使用教材選單。');
    return;
   }
   const row = index.sources.find(source => prefix === resourcePrefix ? source.resourceIds.includes(key) : source.id === key);
   if (!row) {
    showMissing('找不到對應來源，請使用搜尋。');
    return;
   }
   pinnedSourceId = row.id;
   q('search').value = row.resourceIds[0] || row.url;
   await render();
   if (location.hash === hash) document.getElementById('translation-source-' + row.id)?.scrollIntoView({block:'start'});
  } catch {}
 }
 function showMissing(message) {
  revision++;
  q('grid').replaceChildren();
  q('more').hidden = true;
  q('status').textContent = message;
  q('controls').scrollIntoView({block:'start'});
 }
 q('load').addEventListener('click', () => load().then(() => render()).catch(() => {}));
 q('more').addEventListener('click', () => { limit += 24; render(); });
 q('search').addEventListener('input', refreshFilters);
 q('filter').addEventListener('change', refreshFilters);
 q('order')?.addEventListener('change', () => { limit = 12; render(); });
 q('article').addEventListener('change', () => {
  if (pinnedSourceId) q('search').value = '';
  refreshFilters();
 });
 q('reset').addEventListener('click', () => { resetFilters(); refreshFilters(); });
 window.addEventListener('hashchange', route);
 if(typeof IntersectionObserver!=='undefined'){const watcher=new IntersectionObserver(entries=>{if(entries.some(e=>e.isIntersecting)){watcher.disconnect();load().then(()=>render()).catch(()=>{});}},{rootMargin:'300px'});watcher.observe(root);}route();
})();
