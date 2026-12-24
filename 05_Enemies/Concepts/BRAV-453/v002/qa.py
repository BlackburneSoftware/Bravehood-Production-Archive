from PIL import Image
import numpy as np
from pathlib import Path
import csv
rows=[]
for f in sorted(Path('v002').glob('*/Tripo/*.png')):
 im=Image.open(f).convert('RGB')
 a=np.asarray(im)
 y,x=np.where(a.min(2)<225)
 w,h=im.size
 u,v=x.ptp() if hasattr(x,'ptp') else np.ptp(x),np.ptp(y)
 m=[round(t*100,1) for t in (x.min()/w,1-(x.max()+1)/w,y.min()/h,1-(y.max()+1)/h)]
 b=np.concatenate([a[0],a[-1],a[:,0],a[:,-1]])
 row=[f.name,w,h,*m,round(u/v,3),round(100*(b.min(1)==255).mean(),2)]
 print(row)
 rows.append(row)
with open('v002/QA.csv','w',encoding='utf-8-sig',newline='') as out:
 c=csv.writer(out,delimiter=';')
 c.writerow(['Dosya','W','H','Sol %','Sag %','Ust %','Alt %','En/Boy','Beyaz kenar %'])
 c.writerows(rows)
