/* Editor's check: every "date … open/high/low/close N" in the lessons, guides and figures that use real 2330 prices,
   compared with dist/reading/tsmc-2330-daily.json. A listed line is not always wrong: it may quote the previous day,
   a range edge or a stated assumption, so read each one.
   Usage: node scripts/audit-real-prices.cjs [lesson id ...]   (default: every lesson that cites the dataset) */
const fs=require('fs');const D=JSON.parse(fs.readFileSync('dist/reading/tsmc-2330-daily.json')).bars,by=Object.fromEntries(D.map(b=>[b.date.slice(5).replace('-','/'),b]));
const F={'最高價':'h','最高':'h','高點':'h','高':'h','最低價':'l','最低':'l','低點':'l','低':'l','收盤價':'c','收盤':'c','收在':'c','收回':'c','收':'c','開盤價':'o','開盤':'o','開在':'o','開':'o'};
const re=/(1[12])[\/-](\d\d)|(最高價|最高|高點|高|最低價|最低|低點|低|收盤價|收盤|收在|收回|收|開盤價|開盤|開在|開)(?:都是|都收|是|到過|到|都|就是|只有|剛好是|剛好到|剛好也是)?\s?(\d,\d{3})(?!\s*元|,)/g;
const figs=JSON.parse(fs.readFileSync('dist/reading/figures.json')).figures,guides=JSON.parse(fs.readFileSync('dist/reading/reading-guides.json'));
let ok=0;const wanted=process.argv.slice(2).length?process.argv.slice(2):JSON.parse(fs.readFileSync('dist/reading/index.json')).articles.map(a=>a.id).filter(id=>fs.readFileSync('dist/reading/articles/'+id+'.json','utf8').includes('data.gov.tw/dataset/11549'));
for(const id of wanted){const a=JSON.parse(fs.readFileSync('dist/reading/articles/'+id+'.json'));const T=[];(function w(o,p){if(typeof o==='string')T.push([p,o]);else if(o&&typeof o==='object')for(const k in o)if(!['bars','sources','contentRevisions','courseRefs'].includes(k))w(o[k],p+'.'+k)})(a,'');
 (function w(o,p){if(typeof o==='string')T.push([p,o]);else if(o&&typeof o==='object')for(const k in o)w(o[k],p+'.'+k)})(guides[id],'guide');for(const f of figs.filter(f=>f.article===id&&f.priceData)){T.push(['fig '+f.id,f.alt+f.caption]);T.push(['svg '+f.id,fs.readFileSync('dist/'+f.src,'utf8').replace(/<desc[\s\S]*?<\/desc>/,m=>m).replace(/<[^>]+>/g,'\n')])}
 for(const [p,s] of T){let ds=[];for(const m of s.matchAll(re)){if(m[1]){ds.push(m[1]+'/'+m[2]);continue}const v=+m[4].replace(',',''),k=F[m[3]];const near=ds.slice(-3).reverse().filter(d=>by[d]);if(!near.length)continue;if(near.some(d=>by[d][k]===v))ok++;else console.log(id,p,'|',s.slice(Math.max(0,m.index-34),m.index+16).replace(/\n/g,'/'),'| near',near.join())}}}
console.log('matched',ok);
