import json,re,collections,subprocess
A=json.load(open('adpo.json'))
P=json.load(open('/home/user/sim/build/pyq.json')); P=P if isinstance(P,list) else P['pyq']
prac=[]
for i,l in enumerate(open('/home/user/sim/build/practice.txt').read().strip().split('\n')+open('/home/user/sim/build/practice2.txt').read().strip().split('\n')+open('/home/user/sim/build/practice3.txt').read().strip().split('\n')):
    p=l.split('|'); prac.append({'s':p[0],'t':p[1],'r':p[2],'q':p[3],'o':p[4:8]})
STOP=set('the of a an in to and or is are which under following for by on as be with any not shall act section who what can may from has have been its at it this that than one all above none these those code indian 1860 1872 1973 1908 1882 1950 provided per according'.split())
W=lambda s:set(w for w in re.findall(r'[a-z]+',s.lower()) if len(w)>2 and w not in STOP)
ACTRX={'POCSO':r'POCSO','JJ Act':r'^JJ','DV Act':r'^DV','Dowry':r'Dowry','Child marriage':r'Child marriage','POSH':r'POSH','PCPNDT':r'PCPNDT','Indecent Representation':r'Indecent','PC Act':r'^PC Act','NSA':r'^NSA','NDPS':r'NDPS','SC/ST Act':r'SC/ST','Arms Act':r'Arms','Motor Vehicles Act':r'Motor','IT Act':r'^IT Act','RTI Act':r'RTI','NIA Act':r'NIA','Public property Act':r'Public property','Wild Life Act':r'Wild','BUDS Act':r'BUDS','Food Safety Act':r'Food','Probation Act':r'Probation','Explosives Act':r'Explosive','Essential Commodities Act':r'Essential','Senior Citizens Act':r'Senior','MP Excise Act':r'Excise','MP Rajya Suraksha Act':r'Rajya','MP Lok Seva Guarantee Act':r'Lok Seva','MP Govansh Act':r'Govansh','MP Vishesh Nyayalaya Act':r'Vishesh','MP ESMA':r'ESMA'}
ref=collections.defaultdict(collections.Counter)
for q in P: ref[(q['s'],q['r'])][q['t']]+=1
pool=collections.defaultdict(list)
for q in P+prac: pool[q['s']].append((W(q['q']+' '+' '.join(q['o'])),q['t']))
stats=collections.Counter()
for q in A:
    m=re.match(r'(S|Art|O|R)\. (.*)',q['r'] or '')
    q['r']=(m.group(1)+'.'+m.group(2)) if m else ''
    k=q.get('k'); t=None
    cand=pool.get(q['s'],[])
    if k:
        rx=ACTRX.get(k)
        cand=[c for c in cand if rx and re.search(rx,c[1])] 
    if not k and q['r'] and ref.get((q['s'],q['r'])): t=ref[(q['s'],q['r'])].most_common(1)[0][0]; stats['ref']+=1
    if not t and cand:
        w=W(q['q']+' '+' '.join(q['o'])); best=max(cand,key=lambda c:len(w&c[0])/(len(w|c[0])or 1))
        if len(w&best[0])/(len(w|best[0]) or 1)>=(0.18 if k else 0.08): t=best[1]; stats['nn']+=1
    if not t:
        t=(k+(' '+q['r'] if q['r'] else '')) if k else ('Section '+q['r'][2:] if q['r'].startswith('S.') else q['r'] or 'General '+{'gk':'knowledge','comp':'computer'}.get(q['s'],'questions')); stats['fb']+=1
    if k and k in ACTRX and not re.search(ACTRX[k],t): t=k+': '+t
    q['t']=t; q.pop('n',None)
print(stats)
json.dump(A,open('/home/user/sim/build/adpo.json','w'),ensure_ascii=False)
c=collections.Counter((q['s'],q['t']) for q in A)
for (s,t),n in c.most_common(40): print(n,s,t)
