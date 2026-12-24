/* Traditional Chinese presentation; source text and browser notes stay intact. */
(() => {
 'use strict';
 const E=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 const rx=s=>s.replace(/[.*+?^${}()|[\]\\]/g,'\\$&');
 const base=globalThis.AtlasZhTerms||{},titles=globalThis.AtlasZhTitles||{},reviews=globalThis.AtlasZhReviews||[];
 const reviewById=Object.fromEntries(reviews.map(r=>[r.resourceId,r]));
 const reviewByUrl=Object.fromEntries(reviews.map(r=>[r.url,r]));
 const contextual=new Set(['spread','stop','tick','fill','h2','l2','last','close','likely','probably','usually','delta','cvd','dom','fvg','mss','utc','bid','ask','footprint','footprint / numbers bars','bid 120','ask 180','bid 成交量','ask 成交量','bid/ask','bid／ask','ohlc','ohlcv',
  // Setting values, file formats and names that readers meet in this form; the lessons explain the terms themselves.
  'america/new_york','asia/taipei','csv','api','faq','id','podcast','wilson','spring','utad','sos','lps','spring / utad','sos / lps','live','effort']);
 function dictionary(glossary=[]){const d=Object.fromEntries(Object.entries(base).filter(([k])=>!contextual.has(k.toLowerCase())));for(const t of glossary){if(t.en&&t.zh&&t.en.length>1&&!contextual.has(t.en.toLowerCase()))d[t.en]=t.en.toLowerCase()==='fill'?'成交':t.zh;}return d;}
 // Building the term list costs more than using it, and the home page asks hundreds of times: keep one per glossary.
 const matchers=new WeakMap();let plain=null;
 // Keep complete product labels searchable even when their component words are translated.
 const productLabels=['Bar Replay','Replay Trading','Paper Trading','First Steps in Trading','Volume Profile','CME Group','CME Globex','Sierra Chart Support Board','Sierra Chart Support','SC Support','Support Board','Price Action Trading System'];
 function matcher(glossary){
  const known=glossary?.length?matchers.get(glossary):plain;if(known)return known;
  const d=dictionary(glossary),keys=Object.keys(d).filter(k=>k.length>1&&d[k]&&d[k]!==k).sort((a,b)=>b.length-a.length);
  const folded=Object.fromEntries(keys.map(k=>[k.toLocaleLowerCase(),d[k]]));
  for(const label of productLabels)folded[label.toLowerCase()]=label;
  const pattern=list=>new RegExp('(^|[^A-Za-z0-9_])('+list.map(rx).join('|')+')(?=$|[^A-Za-z0-9_])','gi');
  const made={empty:!keys.length,folded,terms:keys.length?pattern(keys):null,all:pattern([...productLabels,...keys])};
  if(glossary?.length)matchers.set(glossary,made);else plain=made;
  return made;
 }
 function text(value,glossary=[]){
  const source=String(value??''),{empty,folded,terms,all}=matcher(glossary);
  if(empty||!/[A-Za-z]/.test(source)||source.search(terms)<0)return source;
  // English that the sentence itself talks about stays: 「may」 in quotes, （Spring） in brackets, 趨勢 Trends beside its translation,
  // and any later use once the string has introduced it as 譯名（English）.
  const inside=(offset,open,close)=>{const i=source.lastIndexOf(open,offset),j=source.indexOf(close,offset);return i>=0&&j>=0&&!source.slice(i,offset).includes(close)&&!/[㐀-鿿]/.test(source.slice(i+1,j));};
  const quoted=offset=>inside(offset,'「','」')||inside(offset,'（','）');
  const beside=(before,v)=>{const word=before.match(/[㐀-鿿]{2,}$/)?.[0];return before.endsWith(v)||Boolean(word&&v.endsWith(word));};
  const discussed=(pre,v,key,offset)=>/[㐀-鿿]/.test(source)&&(quoted(offset+pre.length)||beside(source.slice(0,offset+pre.length).trimEnd(),v)||source.slice(0,offset).toLowerCase().includes(v.toLowerCase()+'（'+key.toLowerCase()));
  // A title or phrase is translated as a whole or not at all: "Trading Price Action Trends" must not become "Trading 價格行為 趨勢".
  const frozen=[];
  for(const run of source.matchAll(/[A-Za-z][A-Za-z0-9 &.,'’:$()?!|–—-]*/g)){
   const phrase=run[0].trimEnd(),rest=phrase.replace(terms,'$1 ').replace(terms,'$1 ');
   if(rest!==phrase&&/[A-Za-z]*[a-z][A-Za-z]+/.test(rest))frozen.push([run.index,run.index+phrase.length]);
  }
  const partial=offset=>frozen.some(([from,to])=>offset>=from&&offset<to);
  const mark=(pre,v,key,offset)=>partial(offset+pre.length)||discussed(pre,v,key,offset)||source.includes('「'+v+'」')||source.includes('譯為'+v)||source.includes('譯「'+v)||(source.lastIndexOf('原文：',offset)>=0&&source.indexOf('。',source.lastIndexOf('原文：',offset))>offset)?pre+key:/[㐀-鿿]/.test(v)?pre+'\u0001'+v+'\u0002':pre+v;
  return source.replace(all,(_,pre,key,offset)=>key.toLowerCase()==='price action'&&source.slice(offset+pre.length+key.length).startsWith(' Atlas')?pre+key:mark(pre,folded[key.toLocaleLowerCase()],key,offset)).replace(/([㐀-鿿　-〿＀-￯])[ \t]+\u0001/g,'$1\u0001').replace(/\u0002[ \t]+(?=[㐀-鿿　-〿＀-￯])/g,'\u0002').replace(/[\u0001\u0002]/g,'').replace(/^([^｜]+)\s*｜\s*\1$/, '$1').replace(/主課程版（主課程）/g,'主課程版').replace(/芝加哥商業交易所\s*交易所/g,'芝加哥商業交易所').replace(/三棒失衡區間\s*三棒失衡/g,'三棒失衡區間').replace(/三棒\s*三棒失衡區間/g,'三棒失衡區間');
 }
 function original(value,label='展開英文用語與原版文字') {return '<details class="zh-original"><summary>'+E(label)+'</summary><div lang="en">'+E(value)+'</div></details>';}
 // A full-width plus sign may end a line, so it is kept on the same line as its number.
 const signed=html=>html.replace(/＋\d[\d,.]*/g,'<span class="reader-number">$&</span>');
 function paragraph(value,glossary=[]){const translated=text(value,glossary);return '<p lang="zh-Hant">'+signed(E(translated))+'</p>'+(translated!==String(value)?original(value):'');}
 function list(values,glossary=[]){return '<ul>'+values.map(v=>'<li>'+E(text(v,glossary))+(text(v,glossary)!==String(v)?original(v):'')+'</li>').join('')+'</ul>';}
 function title(r){return titles[r.id]?.titleZh||text(r.title);}
 function resource(r){
  const review=reviewById[r.id]||reviewByUrl[r.url],english=/英文/.test(r.lang||'');
  if(!english)return '<p class="resource-note">'+E(text(r.note))+'</p>';
  const labels={'body-summary':'已讀正文・繁中摘要','intro-only':'僅公開介紹摘要','excerpt-summary':'僅短句／部分內容摘要','licensed-excerpt':'授權指定選段','unavailable':'本次無法取得・未完成摘要'};
  const label=review?labels[review.status]:'待讀取原文・尚無內容摘要';
  return '<div class="zh-resource-summary"><strong>'+E(label)+'</strong>'+(review?paragraph(review.summaryZh)+'<p class="zh-scope"><strong>實際讀取：</strong>'+E(review.readScope)+'<br><strong>本次查核：</strong>'+E(review.checked)+'</p>':'<p>下列文字是既有學習方向，不能視為已讀原文的摘要。</p>')+(review?.attributionNoteZh?'<p><strong>'+(review.authorCorrected?'作者更正：':'作者核對：')+'</strong>'+E(review.attributionNoteZh)+'</p>':'')+'<details><summary>既有學習方向與來源範圍</summary><p>'+E(text(r.note))+'</p></details><a href="#translation-resource-'+E(r.id)+'">查看翻譯範圍與處理進度 →</a></div>';
 }
 let currentGlossary=[];
 const localizedBlocks=new Map();
 function localize(root){
  if(!document.createTreeWalker||!root)return;
  // Reader headings are reused across articles. Discard the former article's
  // translation marker and original-text disclosure when their text changes.
  for(const [block,entry] of localizedBlocks){
   if(!block.isConnected){entry.disclosure.remove();localizedBlocks.delete(block);continue;}
   if(block.textContent!==entry.visible){entry.disclosure.remove();block.removeAttribute('data-zh-rendered');localizedBlocks.delete(block);}
  }
  const skip='script,style,textarea,input,select,option,pre,code,[lang="en"],.zh-original,[data-zh-rendered],.resource-meta,.community-author,.reader-attribution,.brand';
  const walker=document.createTreeWalker(root,NodeFilter.SHOW_TEXT),nodes=[],blocks=new Map();let n;
  while((n=walker.nextNode())){const p=n.parentElement;if(!p||p.closest(skip)||!/[A-Za-z]/.test(n.nodeValue))continue;const g=p.closest('#reader-dialog')?currentGlossary:[],t=text(n.nodeValue,g);if(t===n.nodeValue)continue;nodes.push([n,t]);const b=p.closest('p,li,dd,dt,h1,h2,h3,h4,legend,.eyebrow,.map-en');if(b&&!b.closest('button,a')&&!blocks.has(b))blocks.set(b,b.textContent);}
  for(const [node,t] of nodes)node.nodeValue=t;
  for(const [block,before] of blocks){if(block.dataset.zhRendered)continue;block.dataset.zhRendered='true';const d=document.createElement('details'),s=document.createElement('summary'),p=document.createElement('div');d.className='zh-original';s.textContent='展開英文用語與原版文字';p.lang='en';p.textContent=before;d.append(s,p);block.after(d);localizedBlocks.set(block,{visible:block.textContent,disclosure:d});}
  for(const e of root.querySelectorAll('.original-title[lang="en"]')){if(e.closest('.zh-original'))continue;const d=document.createElement('details'),s=document.createElement('summary');d.className='zh-original';s.textContent='展開英文原題';e.replaceWith(d);d.append(s,e);}
 }
 globalThis.AtlasZh={escape:E,text,inline:(v,g=[])=>E(text(v,g)),paragraph,list,original,title,resource,author:r=>(reviewById[r.id]||reviewByUrl[r.url])?.authorCorrected||r.author,sourceAuthor:s=>reviewByUrl[s.url]?.authorCorrected||s.author,setArticle:a=>{currentGlossary=a?.glossary||[];},localize};
 if(typeof MutationObserver!=='undefined'&&document.body){
  let queued=false;const observer=new MutationObserver(()=>{if(queued)return;queued=true;queueMicrotask(()=>{queued=false;observer.disconnect();localize(document.body);observer.observe(document.body,{childList:true,subtree:true});});});
  localize(document.body);observer.observe(document.body,{childList:true,subtree:true});
 }
})();
