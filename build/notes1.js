const S=process.argv[2];const r=f=>require(S+'/'+f);
function merge(topics,extras){return topics.map(t=>{const x=extras&&extras[t.id];if(x&&t.chart&&t.chart.rows)t.chart.rows=t.chart.rows.concat(x);return t})}
let cpc=merge(r('content.js'),r('extras.js'));const nt=r('newtopics.js');
for(const [after,ids] of Object.entries(nt.after)){const i=cpc.findIndex(t=>t.id===after);cpc.splice(i+1,0,...nt.topics.filter(t=>ids.includes(t.id)))}
const out={cpc,contract:r('content-3db0e889.js'),bns:merge(r('content-9c2cf952.js'),r('extras-8bd549d6.js')),tpa:r('content-ee3f037f.js'),const:r('content-ffff71a5.js')};
const types={};for(const k in out)for(const t of out[k]){types[t.chart?.type]=(types[t.chart?.type]||0)+1; for(const key of Object.keys(t)) if(!['id','title','chart','arts'].includes(key)) types['extra:'+key]=1}
console.error(types, Object.fromEntries(Object.entries(out).map(([k,v])=>[k,v.length])));
require('fs').writeFileSync(process.argv[3],JSON.stringify(out));
