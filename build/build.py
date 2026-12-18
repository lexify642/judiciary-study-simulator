import re,json,glob
from parse import parse
ACT=[ # regex on header/question -> (subject, key)
 (r'POCSO|Sexual Offences',('women','POCSO')),(r'Juvenile|\bJJ\b',('women','JJ Act')),(r'Domestic Violence|Violence Act, 2005 Protection of Women',('women','DV Act')),
 (r'Dowry',('women','Dowry')),(r'Child Marriage',('women','Child marriage')),(r'Sexual Harassment|Workplace|POSH',('women','POSH')),
 (r'Pre-?Conception|Pre-?Natal|PCPNDT|PNDT',('women','PCPNDT')),(r'Indecent Representation',('women','Indecent Representation')),
 (r'Young Persons',('women','Young Persons Act')),(r'Immoral Traffic',('women','Immoral Traffic Act')),
 (r'Corruption',('spl','PC Act')),(r'National Security',('spl','NSA')),(r'Narcotic|NDPS',('spl','NDPS')),
 (r'Scheduled Castes|Schedule castes|S\.C\. ?& ?S\.T|SC ?& ?ST|Atrocities',('spl','SC/ST Act')),(r'Arms Act',('spl','Arms Act')),
 (r'Motor Vehicle|learner|conductor.s licen|driving licen|drunk driving',('spl','Motor Vehicles Act')),(r'Information Technology|Information of Technology|\bIT Act',('spl','IT Act')),
 (r'Right to Information|\bRTI\b|Information Commission',('spl','RTI Act')),(r'National Investigation|\bNIA\b',('spl','NIA Act')),
 (r'Public Property',('spl','Public property Act')),(r'Wild ?-?life',('spl','Wild Life Act')),(r'Unregulated Deposit|BUDS|Deposit taker',('spl','BUDS Act')),
 (r'Food Safety|Food safety|Food Adulteration',('spl','Food Safety Act')),(r'Probation',('spl','Probation Act')),
 (r'Explosive',('spl','Explosives Act')),(r'Essential Commodit',('spl','Essential Commodities Act')),(r'Senior Citizen|Maintenance Tribunal|Welfare of Parents',('spl','Senior Citizens Act')),
 (r'Electricity',('spl','Electricity Act')),(r'Railway',('spl','Railways Act')),(r'Human Rights',('spl','Human Rights Act')),(r'Environment',('spl','Environment Act')),
 (r'Excise',('mpacts','MP Excise Act')),(r'State Security|Rajya Suraksha',('mpacts','MP Rajya Suraksha Act')),(r'Lok Sew|Lok Seva|Guarantee Adhiniyam',('mpacts','MP Lok Seva Guarantee Act')),
 (r'Govansh|cow',('mpacts','MP Govansh Act')),(r'Vishesh Nyayalaya|Special Courts? Act',('mpacts','MP Vishesh Nyayalaya Act')),(r'Essential Services|ESMA',('mpacts','MP ESMA')),
]
MAJ=[(r'Constitution|Article',('const','')),(r'Nyaya Sanhita|Penal Code|\bIPC\b|Indian procedure code, 1973',('bns','')),(r'Nagarik Suraksha|Criminal Procedure|Cr\.? ?P\.? ?C',('bnss','')),
 (r'Sakshya|Evidence Act',('bsa','')),(r'Contract',('contract','')),(r'Transfer of Property|T\.P\. Act',('tpa','')),(r'Civil Procedure|C\.P\.C',('cpc','')),(r'Tort',('torts','')),
 (r'General Knowledge|GK Paper',('gk',''))]
def cls(text,acts_first=True):
    for rx,v in (ACT+MAJ):
        if re.search(rx,text,re.I if rx not in ('cow',) else 0): return v
    return None
COMP=re.compile(r'computer|internet|software|hardware|cyber|byte|\bRAM\b|\bROM\b|CPU|e-?mail|browser|virus|network|SSL|URL|HTML|Artificial Intelligence|spyware|Pegasus|keyboard|operating system|C-DAC|Excel|Word|database|binary|digital|online|website|LAN|WAN|blockchain',re.I)
FILES={'2008-paper-i':'2008 P-I','2008-paper-ii':'2008 P-II','2009-paper-i':'2009 P-I','2009-paper-ii':'2009 P-II','2010-paper-i':'2010 P-I','2010-paper-ii':'2010 P-II','2016-paper-i':'2016 P-I','2016-paper-ii-1':'2016 P-II','2022-3':'2022','exam-paper-2026':'2026'}
out=[];unk=[]
for fb,y in FILES.items():
    Q=parse(fb+'.col.txt'); prev=None
    for q in Q:
        if len(q['o'])!=4 or q['a'] is None or len(q['q'])<8 or any(not o for o in q['o']): continue
        h=q['h']; body=q['q']+' '+' '.join(q['o'])
        v=None
        if y=='2022' and q['n']<=50 or (y!='2022' and re.search(r'General Knowledge|GK Paper',h)): v=('comp','') if COMP.search(body) else ('gk','')
        elif y=='2022': v=cls(q['q']) or cls(body)
        else: v=cls(h) or (cls(q['q']) if 'Law Paper' in h else None)
        if v is None: v=prev
        v={('2022',51):('spl','Arms Act'),('2022',52):('spl','Arms Act'),('2022',53):('spl','Arms Act'),('2022',54):('women','POCSO'),('2022',68):('women','POSH'),('2022',108):('spl','IT Act'),('2022',140):('bnss','')}.get((y,q['n']),v)
        if v is None: unk.append((y,q['n'],q['q'][:80])); continue
        prev=v
        n=q['n']
        if y=='2010 P-I' and 81<=n<=100: v=('torts','')
        if y=='2009 P-II' and 116<=n<=119: v=('spl','Wild Life Act')
        if y=='2008 P-II' and 92<=n<=104: v=('mpacts','MP Excise Act')
        s,k=v
        m=re.search(r'\b(Section|Sec\.|Article|Art\.|Order|Rule)\s*([0-9]+[A-Z]?(\([0-9a-z]+\))*)',q['q'])
        r=(('Art. ' if m.group(1).startswith('Art') else 'O. ' if m.group(1)=='Order' else 'R. ' if m.group(1)=='Rule' else 'S. ')+m.group(2)) if m else ''
        d={'id':'adpo-'+y.replace(' ','').replace('-','')+'-'+str(q['n']),'e':'adpo','y':y,'s':s,'q':q['q'],'o':q['o'],'a':q['a'],'r':r,'n':q['n']}
        if k: d['k']=k
        out.append(d)
json.dump(out,open('adpo.json','w'),ensure_ascii=False)
from collections import Counter
print(len(out),Counter(d['y'] for d in out));print(Counter(d['s'] for d in out));print('unk',len(unk),unk[:10])
c=Counter((d['y'],d['s']) for d in out if d['y']=='2022');print(c)
