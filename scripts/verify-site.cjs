const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict'),vm=require('node:vm'),{parse}=require('./version-policy.cjs');
const root=path.resolve(__dirname,'..'),dist=path.join(root,'dist'),read=f=>fs.readFileSync(path.join(dist,f),'utf8'),json=f=>JSON.parse(read(f)),version=fs.readFileSync(path.join(root,'VERSION'),'utf8').trim(),release=JSON.parse(fs.readFileSync(path.join(root,'release.json'),'utf8'));parse(version);
const walk=dir=>fs.readdirSync(dir,{withFileTypes:true}).flatMap(e=>e.isDirectory()?walk(path.join(dir,e.name)):[path.join(dir,e.name)]),files=walk(dist);let jsonFiles=0,jsFiles=0,refs=0;
for(const file of files){assert.ok(!fs.lstatSync(file).isSymbolicLink());if(file.endsWith('.json')){JSON.parse(fs.readFileSync(file,'utf8'));jsonFiles++;}if(file.endsWith('.js')){new vm.Script(fs.readFileSync(file,'utf8'),{filename:file});jsFiles++;}}
const local=(value,from)=>{if(/^(?:https?:|data:|mailto:|#|blob:|javascript:)/i.test(value)||!value)return;const ref=value.split(/[?#]/)[0];assert.ok(!ref.startsWith('/'),'GitHub 專案子路徑不可使用根目錄連結：'+value);const resolved=path.resolve(path.dirname(from),decodeURIComponent(ref));assert.ok(resolved.startsWith(dist+path.sep));assert.ok(fs.existsSync(resolved),'缺少本機資產：'+value);refs++;};
const html=read('index.html');for(const m of html.matchAll(/(?:src|href)="([^"]+)"/g))local(m[1],path.join(dist,'index.html'));
for(const file of files.filter(f=>f.endsWith('.css')))for(const m of fs.readFileSync(file,'utf8').matchAll(/url\(['"]?([^'"\s)]+)['"]?\)/g))local(m[1],file);
const manifest=json('reading/index.json'),ids=new Set(manifest.articles.map(a=>a.id));assert.equal(ids.size,manifest.articles.length);assert.equal(files.filter(f=>path.dirname(f)===path.join(dist,'reading/articles')).length,ids.size);
for(const a of manifest.articles){const article=json('reading/articles/'+a.id+'.json');assert.equal(article.id,a.id);assert.ok(article.sections.length&&article.exercise&&article.sources);}
const community=json('reading/community.json');for(const c of community.items){for(const id of c.related)assert.ok(ids.has(id));if(c.figure)local(c.figure.src,path.join(dist,'index.html'));assert.ok(community.batches.some(b=>b.batch===(c.batch||6)));}
const figures=json('reading/figures.json');const checkPaths=(value)=>{if(typeof value==='string'&&value.startsWith('images/study/'))local(value,path.join(dist,'index.html'));else if(value&&typeof value==='object')for(const v of Object.values(value))checkPaths(v);};checkPaths(figures);
for(const a of manifest.articles)assert.equal(a.figureCount,figures.figures.filter(f=>f.article===a.id).length,'圖解目錄數量不符：'+a.id);
const index=json('translation/index.json'),rows=[...new Set(index.sources.map(s=>s.chunk))].flatMap(f=>json('translation/'+f));assert.equal(rows.length,index.totalSources);assert.equal(new Set(rows.map(s=>s.id)).size,rows.length);
const sourceById = new Map(rows.map(row => [row.id, row]));
const articleTitles = Object.fromEntries(manifest.articles.map(article => [article.id, article.title]));
assert.deepEqual(index.articleTitles, articleTitles);
const linkedKinds = new Set(['article-source', 'course-reference', 'licensed-excerpt']);
for (const row of index.sources) {
  const source = sourceById.get(row.id);
  assert.ok(source, '找不到來源索引所列的內容：' + row.id);
  const expectedChecked = /^\d{4}-\d{2}-\d{2}$/.test(source.checked ?? '') ? source.checked : null;
  assert.equal(row.checked, expectedChecked, '來源排序日期須使用逐筆查核日：' + row.id);
  const expected = [...new Set(source.locations.filter(location => linkedKinds.has(location.kind)).map(location => location.id))];
  assert.deepEqual(row.articleIds ?? [], expected, '來源關聯教材與逐筆紀錄不符：' + row.id);
  for (const id of expected) assert.ok(ids.has(id), '來源連到不存在的教材：' + id);
  const author = source.authorCorrected || source.authorConfirmed;
  if (author) assert.ok(row.authors.includes(author), '已核對作者缺少搜尋欄位：' + row.id);
}
assert.equal(index.siteArticles,ids.size);for(const [status,n]of Object.entries(index.statusCounts))assert.equal(rows.filter(s=>s.status===status).length,n);
const sourceDates = rows.flatMap(row => [row.checked, row.inventoried]).filter(day => /^\d{4}-\d{2}-\d{2}$/.test(day ?? ''));
assert.equal(index.updated, sourceDates.sort().at(-1), '英文來源索引日期須與逐筆紀錄一致');
for (const file of ['translation/queue.json', 'translation/fulltext-progress.json']) assert.equal(json(file).updated, index.updated);
assert.ok(html.includes('id="translation-updated" datetime="'+index.updated+'">'+index.updated+'</time>'));
const context={window:{}};vm.runInNewContext(read('data/core.js'),context);const core=context.window.ATLAS_CORE_DATA;for(const f of core.archiveFiles)local(f,path.join(dist,'index.html'));
const allResources=[...core.resources,...core.archiveFiles.flatMap(f=>{const data=json(f);return Array.isArray(data)?data:data.resources;})];assert.equal(allResources.length,index.resourceRecords);assert.equal(new Set(allResources.map(r=>r.id)).size,allResources.length);
for(const f of ['atlas.js','reader.js'])assert.ok(read(f).includes(f==='atlas.js'?'price-action-atlas-v1':'price-action-atlas-reader-v1'));
assert.equal(json('version.json').version,version);assert.equal(release.version,version);assert.equal(JSON.parse(fs.readFileSync(path.join(root,'package.json'),'utf8')).version,version);assert.ok(fs.readFileSync(path.join(root,'CHANGELOG.md'),'utf8').includes('## v'+version+' — '+release.released));assert.ok(html.includes('網站版本 v'+version));assert.equal((html.match(/ATLAS_RELEASE_START/g)||[]).length,1);assert.ok(html.includes('版本 v'+version));
for(const m of html.matchAll(/(?:src|href)="(?!https?:|data:|#)([^"?]+)\?v=([^"&]+)"/g))assert.equal(m[2],version);
console.log(JSON.stringify({passed:true,version,files:files.length,jsonFiles,jsFiles,localReferences:refs,articles:ids.size,resources:allResources.length,community:community.items.length,englishSources:index.totalSources}));
