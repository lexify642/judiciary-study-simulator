const fs=require('fs');
const pyq=require('./pyq.json');
const notes=Object.assign({},require('./notes1.json'),require('./notes2.js'),require('./notes3.js'));
const prac=(fs.readFileSync(__dirname+'/practice.txt','utf8').trim()+'\n'+fs.readFileSync(__dirname+'/practice2.txt','utf8').trim()+'\n'+fs.readFileSync(__dirname+'/practice3.txt','utf8').trim()).split('\n').map((l,i)=>{const p=l.split('|');if(p.length!==10)throw new Error('bad '+i+' '+l);return{id:'p-'+(i+1),e:'prac',y:'Practice',s:p[0],t:p[1],r:p[2],q:p[3],o:p.slice(4,8),a:'abcd'.indexOf(p[8]),x:p[9]}});
if(prac.some(x=>x.a<0))throw new Error('bad ans');
for(const q of pyq){if(q.e==='adpo')continue;if(q.s==='spl')q.k='IT Act';else if(q.s==='women')q.k=/Welfare|Definitions \(Offences\)/.test(q.t)?'JJ Act':'POCSO';}
const adpo=require('./adpo.json');for(const q of adpo)pyq.push(q);
const out={gen:'2026-12-18',pyq,prac,notes};
fs.mkdirSync(__dirname+'/../site',{recursive:true});
fs.writeFileSync(__dirname+'/../site/data.json',JSON.stringify(out));
console.log('pyq',pyq.length,'prac',prac.length,'notes',Object.keys(notes).join(','),fs.statSync(__dirname+'/../site/data.json').size);
