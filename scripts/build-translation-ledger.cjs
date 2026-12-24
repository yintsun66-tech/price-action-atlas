/* Inventory every referenced English source; only reviewed content earns a summary status. */
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),crypto=require('node:crypto');
const root=path.resolve(__dirname,'..'),dist=path.join(root,'dist'),date='2026-11-11';
const read=f=>JSON.parse(fs.readFileSync(path.join(root,f),'utf8'));
const write=(f,v)=>{fs.mkdirSync(path.dirname(path.join(dist,f)),{recursive:true});fs.writeFileSync(path.join(dist,f),typeof v==='string'?v:JSON.stringify(v,null,2)+'\n');};
const ctx={window:{}};vm.runInNewContext(fs.readFileSync(path.join(dist,'data/core.js'),'utf8'),ctx);const core=ctx.window.ATLAS_CORE_DATA;
const resources=[...core.resources,...core.archiveFiles.flatMap(f=>read('dist/'+f))],english=resources.filter(r=>r.lang==='英文');
const manifest=read('dist/reading/index.json'),articles=manifest.articles.map(a=>read('dist/reading/articles/'+a.id+'.json'));
const titles=Object.assign({},...fs.readdirSync(__dirname).filter(f=>/^zh-(core|archive)-titles.*\.json$/.test(f)).sort().map(f=>read('scripts/'+f)));
const reviews=fs.readdirSync(__dirname).filter(f=>/^zh-core-source-reviews(?:-\d+)?\.json$/.test(f)).sort(require('./source-review-order.cjs')).flatMap(f=>read('scripts/'+f));
const sources=new Map(),resourceMap={};
function canonical(value){try{const u=new URL(value);if(u.protocol!=='https:'&&u.protocol!=='http:')return null;u.hash='';for(const k of [...u.searchParams.keys()])if(/^utm_|^(fbclid|gclid)$/.test(k))u.searchParams.delete(k);u.searchParams.sort();return u.href;}catch{return null;}}
// Rebuilding on a new date must not relabel older sources as newly inventoried.
const originalInventory=new Map(),priorIndex=path.join(dist,'translation/index.json');
if(fs.existsSync(priorIndex)){const prior=JSON.parse(fs.readFileSync(priorIndex,'utf8'));for(const chunk of new Set(prior.sources.map(s=>s.chunk)))for(const s of read('dist/translation/'+chunk))if(s.inventoried)originalInventory.set(canonical(s.url),s.inventoried);}
function add(url,loc,initial={}){const c=canonical(url);if(!c)return;const key=crypto.createHash('sha256').update(c).digest('hex').slice(0,20);let s=sources.get(c);if(!s){s={id:key,url:c,sourceTitle:initial.original||initial.title||'來源題名待核對',titleZh:initial.title||'來源待整理',titleCoverage:'existing-label',status:'pending',summaryZh:'',readScope:'尚未讀取本來源內容；既有索引或學習方向不等於內容摘要。',checked:null,inventoried:originalInventory.get(c)||date,locations:[],resourceIds:[],legacyObservations:[],reviews:[],courseRefs:[]};sources.set(c,s);}s.locations.push(loc);return s;}
for(const r of english){const s=add(r.url,{kind:'resource',id:r.id},{title:r.title,original:r.original});if(!s)continue;s.resourceIds.push(r.id);resourceMap[r.id]=s.id;s.legacyObservations.push({id:r.id,scope:r.scope,checked:r.checked});if(titles[r.id]){s.titleZh=titles[r.id].titleZh;s.sourceTitle=titles[r.id].originalTitle||s.sourceTitle;s.titleCoverage=titles[r.id].basis?.includes('未推測')?'existing-label':'title-only';s.titleNote=titles[r.id].titleNote||'';}}
for(const r of english){const s=sources.get(canonical(r.url));if(s){s.authors=s.authors||[];if(!s.authors.includes(r.author))s.authors.push(r.author);}}
for(const a of articles){for(const [i,s] of (a.sources||[]).entries()){if(/英文/.test(s.language||''))add(s.url,{kind:'article-source',id:a.id,index:i},{title:s.title});}for(const r of a.courseRefs||[])add(r.url,{kind:'course-reference',id:a.id,unit:r.unit},{title:r.topic});}
for(const r of Object.values(core.brooksCourse?.lessons||{})){if(r.url)add(r.url,{kind:'course-index',id:r.id||r.unit||r.label},{title:r.label||r.topic||'官方課程單元'});}
for(const r of read('dist/media/catalog.json').resources.filter(r=>/英文/.test(r.language))){
 add(r.url,{kind:'media',id:r.id},{title:r.title_zh,original:r.title});
 for(const [i,e] of (r.episodes||[]).entries())add(e.url,{kind:'media-episode',id:r.id,index:i},{title:e.title_zh,original:e.title});
 if(r.rating?.url)add(r.rating.url,{kind:'media-review',id:r.id},{title:(r.title_zh||r.title)+'・平台評分頁'});
 for(const e of r.review_sources||[])add(e.url,{kind:'media-review-source',id:r.id},{title:e.title});
 if(r.access_source)add(r.access_source,{kind:'media-access',id:r.id},{title:(r.title_zh||r.title)+'・官方入口'});
 for(const e of r.course_refs||[])add(e.url,{kind:'media-course-reference',id:r.id,unit:e.unit},{title:e.topic_zh});
}
for(const p of (core.discovery?.profiles||[]).filter(p=>p.lang==='英文')){
 for(const [kind,list] of [['discovery-material',p.materials],['discovery-review',p.review?.links],['discovery-official',p.officialSources]])for(const [i,e] of (list||[]).entries())add(e.url,{kind,id:p.id,index:i},{title:e.title});
}
for(const b of read('dist/media/books.json').books){for(const k of ['official','popSource','editionSource'])if(b[k]&&k!=='editionSource')add(b[k],{kind:k==='popSource'?'book-review':'book',id:b.id},{title:b.zh,original:b.title});}
for(const b of read('dist/media/books.json').extra||[])add(b.source,{kind:'book-extra',id:b.title},{title:b.title,original:b.title});
for(const c of read('dist/reading/community.json').items.filter(c=>c.language==='en')){const s=add(c.url,{kind:'community',id:c.id},{title:c.title,original:c.originalTitle});if(s){if(c.originalTitle)s.titleCoverage='reviewed-title';s.authors=[...new Set([...(s.authors||[]),c.author])];s.existingExcerpt={summaryZh:c.summary,readScope:c.access,checked:c.checked||'2026-10-28',translationScope:c.translation,cardId:c.id};s.status='excerpt-summary';s.summaryZh=c.summary;s.readScope=c.access;s.checked=c.checked||'2026-10-28';s.published=c.published;s.dateNoteZh=c.dateNote||'';}}
for(const a of articles.filter(a=>a.mode==='licensed-section')){const s=add(a.license.sourceRevision,{kind:'licensed-excerpt',id:a.id},{title:a.title});if(s){s.existingLicensed=(s.existingLicensed||[]).concat({articleId:a.id,scope:a.translationScope||a.license.scope,license:a.license.id,revision:a.translationRevision ?? a.revision});if(s.status==='pending'){s.status='licensed-excerpt';s.summaryZh=a.sourceSummary;s.readScope=a.translationScope||a.license.scope;s.checked=a.sources?.[0]?.checked ?? a.translationRevision ?? a.revision;}}}
for(const r of reviews){const s=add(r.url,{kind:'review',id:r.resourceId},{title:r.sourceTitleZh,original:r.sourceTitle});if(!s)throw Error('Invalid review URL: '+r.url);if(s.status==='body-summary'&&r.status!=='body-summary')throw Error('A partial read cannot silently replace a body summary: '+r.url);if(r.inventoried)s.inventoried=r.inventoried;s.reviews.push(r);s.courseRefs.push(...(r.courseRefs||[]));s.status=r.status;s.summaryZh=r.summaryZh;s.readScope=r.readScope;s.checked=r.checked;s.published=r.published??null;s.dateNoteZh=r.dateNoteZh||'';s.sourceTitle=r.sourceTitle||s.sourceTitle;s.titleZh=r.sourceTitleZh||s.titleZh;s.titleCoverage='reviewed-title';s.keyPointsZh=r.keyPointsZh;s.limitsZh=r.limitsZh;s.evidence=r.evidence;s.shortExcerpt=r.shortExcerpt||null;s.termNotes=r.termNotes||[];s.editorNotesZh=r.editorNotesZh||[];if(r.authorCorrected)s.authorCorrected=r.authorCorrected;if(r.authorConfirmed)s.authorConfirmed=r.authorConfirmed;if(r.attributionNoteZh)s.attributionNoteZh=r.attributionNoteZh;}
/* Unread for a reason: the page needs a membership or a payment, or it is a video nobody here has watched. */
const access=read('scripts/source-access.json'),closed=new Map(access.pages.map(page=>[canonical(page.url),page])),unread=new Set(['pending','members-only','video-unwatched','daily-note']);
const accessStatus={'brooks-unit':'members-only','quantsystems-module':'members-only',reddit:'unavailable','not-opened':'unavailable','entry-page':'no-lesson','book-or-rating':'no-lesson'};
for(const page of access.pages)if(!accessStatus[page.kind]||!access.scopes[page.kind])throw Error('Unknown source access kind: '+page.kind);
for(const s of sources.values()){if(s.status!=='pending')continue;const page=closed.get(s.url);if(page){s.status=accessStatus[page.kind];s.readScope=access.scopes[page.kind];s.accessChecked=access.checked;}else if(/^https:\/\/(www\.)?(youtube\.com|youtu\.be)\//.test(s.url)){s.status='video-unwatched';s.readScope='影片沒有看，也沒有讀取字幕；既有索引或學習方向不等於內容摘要。';}else if(/^https:\/\/www\.brookstradingcourse\.com\/analysis\//.test(s.url)&&(s.authors||[]).includes('Brad Wolff')){s.status='daily-note';s.readScope='Brad Wolff 的每日盤勢，這一篇沒有讀；中文標題是依原題整理的主題。';}}
const sorted=[...sources.values()].sort((a,b)=>{const priority=s=>s.reviews.length?0:!unread.has(s.status)?1:s.resourceIds.some(id=>core.resources.some(r=>r.id===id))?2:3;return priority(a)-priority(b)||a.id.localeCompare(b.id);});
const counts=sorted.reduce((a,s)=>(a[s.status]=(a[s.status]||0)+1,a),{}),index=[];
const linkKinds = new Set(['article-source', 'course-reference', 'licensed-excerpt']);
for (let offset = 0; offset < sorted.length; offset += 100) {
  const chunk = 'sources-' + String(offset / 100).padStart(3, '0') + '.json';
  const rows = sorted.slice(offset, offset + 100);
  write('translation/' + chunk, rows);
  for (const source of rows) {
    const articleIds = [...new Set(source.locations
      .filter(location => linkKinds.has(location.kind)).map(location => location.id))];
    const authors = [...new Set([source.authorCorrected || source.authorConfirmed, ...(source.authors || [])].filter(Boolean))];
    index.push({
      id: source.id, titleZh: source.titleZh, sourceTitle: source.sourceTitle,
      status: source.status, resourceIds: source.resourceIds, chunk, url: source.url,
      titleCoverage: source.titleCoverage, authors,
      checked: /^\d{4}-\d{2}-\d{2}$/.test(source.checked ?? '') ? source.checked : null,
      ...(articleIds.length ? { articleIds } : {}),
    });
  }
}
const updated = sorted.reduce((latest, source) => {
  for (const day of [source.checked, source.inventoried]) {
    if (/^\d{4}-\d{2}-\d{2}$/.test(day ?? '') && day > latest) latest = day;
  }
  return latest;
}, date);
const coverage={version:1,updated,scope:'站內所有英文文字與所有英文來源；中文優先，英文可展開。',totalSources:sorted.length,englishResourceRecords:english.length,resourceRecords:resources.length,statusCounts:counts,siteArticles:articles.length,articleAudit:'reading/text-audit.json',titleRecordsReviewed:Object.keys(titles).length,titleOnlyCount:Object.values(titles).filter(t=>!t.basis?.includes('未推測')).length,policy:['正文摘要、介紹摘要、選段翻譯與待處理分開計數。','僅標題翻譯不增加正文摘要完成數。','無法取得不是已完成；保留失敗與實際讀取範圍。','相同網址去重不代表不同影片或付費課程已讀。','需要會員或付費的頁面、還沒看過的影片，和待讀的文章分開計數。'],sources:index};
coverage.articleTitles = Object.fromEntries(manifest.articles.map(article => [article.id, article.title]));
coverage.fullTextProgress=require('./build-fulltext-progress.cjs')({sources:sorted,articles,date:updated});
const auditedSourceIds=new Set(read('scripts/fulltext-source-audits.json').filter(a=>a.complete).map(a=>a.sourceId));
write('translation/index.json',coverage);write('translation/queue.json',{updated,items:sorted.filter(s=>s.status!=='body-summary').map(s=>({id:s.id,url:s.url,resourceIds:s.resourceIds,status:s.status,nextAction:auditedSourceIds.has(s.id)?'本章教學正文中英對照已核對；圖片、導覽與外鏈不在完成範圍。':s.status==='intro-only'?'取得實際教材或字幕後才能補內容摘要':s.status==='members-only'?'公開頁沒有教材內容；不登入也不購買，除非使用者提供合法取得的內容':s.status==='video-unwatched'?'有公開逐字稿或實際看過後，才能補內容摘要':s.status==='unavailable'?'日後重試合法公開入口，保留本次失敗':s.status==='no-lesson'?'頁面已開啟，沒有可摘要的教學內容；頁面改版後再查':s.status==='daily-note'?'選出有學習價值的日期再讀，不必逐篇讀完':s.status==='excerpt-summary'||s.status==='licensed-excerpt'?'僅完成指定選段；核對其餘範圍的可取得性與授權後繼續':'讀取原始內容並撰寫忠實摘要'}))});
const articleAudit=read('scripts/article-audit-baseline.json');articleAudit.baselineTerms=articleAudit.terms;articleAudit.terms=Object.keys(read('scripts/zh-article-terms.json')).length;articleAudit.presentationUpdates={date,addedInterfacePhrases:articleAudit.terms-articleAudit.baselineTerms,scope:'新增介面與學習方向詞句，保留 62 篇原始文章及既有術語判斷；切換單元時重置原文折疊標記。'};articleAudit.limitations=['本文盤點不等於外部來源已全文讀取；外部範圍由 translation/index.json 分列。','多義詞、作者與品牌、商品代號及公式仍按原語境處理；未取得的付費內容不補造。'];write('reading/text-audit.json',articleAudit);
const articleSourceLinks = {};
for (const source of sources.values()) {
  if (source.status === 'pending' || source.status === 'unavailable') continue;
  for (const location of source.locations) {
    if (location.kind !== 'article-source') continue;
    (articleSourceLinks[location.id] ??= {})[location.index] = source.id;
  }
}
write('chinese-data.js','globalThis.AtlasZhTerms='+JSON.stringify(read('scripts/zh-article-terms.json'))+';\nglobalThis.AtlasZhTitles='+JSON.stringify(titles)+';\nglobalThis.AtlasZhReviews='+JSON.stringify(reviews)+';\nglobalThis.AtlasArticleSourceLinks='+JSON.stringify(articleSourceLinks)+';\n');
console.log(JSON.stringify({sources:sorted.length,counts,englishRecords:english.length,titleRecords:Object.keys(titles).length,articles:articles.length}));
