import re,glob,json,sys
DEV=re.compile(r'[\u0900-\u097F]')
FOOT=re.compile(r'^\s*(Sir|Page|Pag|age|S)\s*$|Tansukh|LinkingLaws|Linking Laws|Subscription|Click|Enroll|^\s*(Pa)?(ge|e)?-\s*\d+|^\s*Pa\s*$|Page\s*-?\s*\d|^\s*Pag\s*$|MP ADPO PRE EXAM|PAPER\s*-',re.I)
def en(s):
    m=DEV.search(s)
    if m: s=s[:m.start()]
    s=re.sub(r'[\s/]+$','',s)
    return s.strip()
def parse(fn):
    L=open(fn).read().split('\n')
    Q=[];cur=None;state='start';hdr='';pend=[]
    for raw in L:
        if FOOT.search(raw): continue
        line=raw.strip()
        if not line: continue
        m=re.match(r'^(\d{1,3})\.\s+(.*)$',line)
        a=re.search(r'Ans\.?\s*[\[\(\{]\s*([a-dA-D])\s*[\]\)]',line)
        o=re.match(r'^[\(\[]([a-dA-D])[\)\]]\s*(.*)$',line)
        if m and not o and cur is not None and int(m.group(1))<=6 and not cur['o'] and cur['a'] is None and m.group(1)!='1' or (m and cur is not None and int(m.group(1))<=6 and not cur['o'] and cur['a'] is None and Q and len(Q)>1):
            cur['q']+=' ('+m.group(1)+') '+en(m.group(2)); continue
        if m and not o:
            pend=[x for x in pend if not re.fullmatch(r'(Sir|Page|S|\d+)',x) and not re.match(r'^\d+\s',x)]
            if pend: hdr=re.sub(r'^(Sir\s+)+|(\s+Sir)+$','',' '.join(pend)).strip(); pend=[]
            cur={'n':int(m.group(1)),'h':hdr,'q':en(m.group(2)),'o':[],'a':None,'_lastopt':False}
            Q.append(cur); state='q'; 
            if a: cur['a']='abcd'.index(a.group(1).lower())
            continue
        if a and cur is not None:
            # answer for the latest question missing an answer
            tgt=next((q for q in reversed(Q) if q['a'] is None),cur)
            tgt['a']='abcd'.index(a.group(1).lower()); state='ans'
            line=line[:a.start()].strip()
            if not line: continue
            o=re.match(r'^[\(\[]([a-dA-D])[\)\]]\s*(.*)$',line)
        if o and cur is not None:
            tgt=next((q for q in reversed(Q) if len(q['o'])<4),cur)
            tgt['o'].append(en(o.group(2))); tgt['_lastopt']=True; continue
        if state=='ans' or state=='start':
            e=en(line)
            if e and not DEV.search(line[:3]) and len(e)<90: pend.append(e)
            continue
        e=en(line)
        if not e: continue
        if cur['_lastopt'] and cur['o']: cur['o'][-1]+=' '+e
        else: cur['q']+=' '+e
    return Q
if __name__=='__main__':
    for fn in sorted(glob.glob('*.col.txt')):
        Q=parse(fn)
        bad=[q['n'] for q in Q if len(q['o'])!=4 or q['a'] is None]
        hs={}
        for q in Q: hs.setdefault(q['h'],[]).append(q['n'])
        print(fn,len(Q),'bad',len(bad),bad[:15])
        for h,v in hs.items(): print('   ',len(v),repr(h[:70]),min(v),max(v))
