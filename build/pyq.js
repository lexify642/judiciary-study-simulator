const fs=require('fs'),path=require('path');
const src=process.argv[2];
const MH=['2012','2014','2015','2016','2017','2019','2020','2021'];
const files=fs.readdirSync(src).filter(f=>f.endsWith('.txt'));
const SUB={CPC:'cpc',Evidence:'bsa',IPC:'bns',CrPC:'bnss',GK:'gk',General:'gk',Constitution:'const',TPA:'tpa',SRA:'sra',Limitation:'lim',Contract:'contract',English:'eng',Computer:'comp',MRCA:'mrca',MPLRC:'mplrc',MPACA:'mpaca','NI Act':'ni',Partnership:'merc','Sale of Goods':'merc','IT Act':'spl',POCSO:'women','JJ Act':'women',Succession:'tpa','Commercial Courts':'cpc'};
const out=[];
for(const f of files){
  const base=f.replace('.txt','');
  let exam,year;
  if(/^\d{4}$/.test(base)&&MH.includes(base)){exam='mh';year=base}
  else {exam='mpcj';year=base.slice(0,4); if(base.includes('S1'))year='2019 (Shift 1)'; if(base.includes('S2'))year='2019 (Shift 2)'}
  for(const line of fs.readFileSync(path.join(src,f),'utf8').split('\n')){
    if(!line.trim())continue;
    const p=line.split('|'); if(p.length!==10)continue;
    const s=SUB[p[1]]; if(!s){console.error('nosub',p[1]);continue}
    out.push({id:exam+'-'+base.replace(/-.*/,'')+'-'+p[0],e:exam,y:year,s,t:p[2],r:p[3],q:p[4],o:[p[5],p[6],p[7],p[8]],a:'abcd'.indexOf(p[9].trim())});
  }
}
const bad=out.filter(x=>x.a<0); console.error('bad answers',bad.length);
const ids=new Set(out.map(x=>x.id)); console.error('total',out.length,'unique ids',ids.size);
fs.writeFileSync(process.argv[3],JSON.stringify(out.filter(x=>x.a>=0)));
