import subprocess,sys,re,glob,os
for f in glob.glob('/mnt/user-data/uploads/*adpo*.pdf'):
    n=re.sub(r'^[^-]*-mp-adpo-','',os.path.basename(f)); n=re.sub(r'-\d+\.pdf$','',n)
    pages=int(re.search(r'Pages:\s+(\d+)',subprocess.run(['pdfinfo',f],capture_output=True,text=True).stdout).group(1))
    out=[]
    for p in range(1,pages+1):
        if p==1 and 'Sr. No' in subprocess.run(['pdftotext','-f','1','-l','1',f,'-'],capture_output=True,text=True).stdout: continue
        for x,w in ((0,298),(298,298)):
            t=subprocess.run(['pdftotext','-f',str(p),'-l',str(p),'-x',str(x),'-y','0','-W',str(w),'-H','842','-layout',f,'-'],capture_output=True,text=True).stdout
            out.append(t)
    open(n+'.col.txt','w').write('\n'.join(out))
