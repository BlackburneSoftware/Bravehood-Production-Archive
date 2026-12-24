from pathlib import Path as P
import csv,math,hashlib,zipfile,shutil
from reportlab.pdfgen.canvas import Canvas
from reportlab.pdfbase import pdfmetrics as pm
from reportlab.pdfbase.ttfonts import TTFont
from reportlab.lib.colors import HexColor
from pypdf import PdfReader,PdfWriter
for f,n in [('R','arial'),('B','arialbd')]:pm.registerFont(TTFont(f,'C:/Windows/Fonts/'+n+'.ttf'))
c=Canvas('Inceleme.pdf',pagesize=(1080,720))
c.setTitle('BRAV-453 | Gallery Halls • Görsel inceleme v002')
ink='#153643';green='#09685E';red='#983E21'
def box(x,y,w,h,col):
 c.setFillColor(HexColor(col));c.rect(x,720-y-h,w,h,fill=1,stroke=0)
def t(x,y,s,size=13,b=False,col=ink,m=1000):
 f='B' if b else 'R'
 size=min(size,m*size/pm.stringWidth(s,f,size))
 assert size>8
 c.setFillColor(HexColor(col));c.setFont(f,size);c.drawString(x,720-y,s)
def img(p,x,y,w,h):c.drawImage(str(p),x,720-y-h,w,h,preserveAspectRatio=True,mask='auto')
def head(sub):
 box(0,0,1080,75,ink);t(30,24,'BRAV-453     /     D2  •  F1     /     GALLERY HALLS                                        v002      •      GÖRSEL İNCELEME',12,True,'#B9E2D8')
 t(30,59,k+'   '+name,26,True,'#FFFFFF');t(795,54,sub,15,True,'#FFE0B6')
qa={r[0]:r[1:] for r in list(csv.reader(open('QA.csv',encoding='utf-8-sig'),delimiter=';'))[1:]}
notes=['Omuzdaki kırık köşe ve manşet belirgin. Çubuk uçlarındaki metal bantlar yeni bir ayrıntı.','Kılıç siperi hedefe göre geniş. Kısa örtünün serbest ucu Blender’da tamamlanacak.','Önlük ve levha ayrışıyor. Parmakların levhayla temasını 0,95 m toplam en içinde doğrulayın.','Kalkan ve topuz ayrı. El kenar payı dar. Kalkanın arka tutamağı görünmüyor.']
for j,(k,name) in enumerate(zip(['E01','E02','E03','E07'],['Gallery Attendant','Veiled Duelist','Glass Bearer','Gilded Custodian'])):
 d=P(k);head('01    /    Görünüş ve hareket')
 img(next((d/'Inceleme').glob('*Review*')),25,93,596,400)
 img(next((d/'Inceleme').glob('*Scene*')),643,94,409,209)
 t(644,325,'Gallery Halls   /   Knight ile karşılaştırma',14,True,green)
 t(644,351,'Üstte göz hizası, altta 20 m hedefli uzak okuma.',12)
 t(644,371,'Mesafe ve kamera oyun içinde ölçülmedi.',12)
 t(644,408,'Boy karşılaştırması   /   metre',13,True,green)
 for ix,(label,H) in enumerate([('Knight',1.59),(k,[1.75,1.8,1.75,2.1][j])]):
  y=437+ix*28;t(644,y,label,12,True);box(707,y-11,H*130,12,[ink,green][ix]);t(718+H*130,y,str(H).replace('.',','),12,True)
 t(30,522,'Üst sıra     Ön   /   Arka   /   Yan',14,True,green)
 t(30,549,'Alt sıra      Üç çeyrek   /   Saldırı hazırlığı   /   Toparlanma',14,True)
 t(644,521,'Ölçü kaynağı   •   v001 gövde hedefleri',12,True)
 t(644,545,'Üstteki sahne yalnızca görsel karşılaştırma içindir.',12)
 box(30,579,1020,65,'#EFF4F2');t(46,618,notes[j],15,True,ink,980)
 t(30,688,'Mustafa    /    Görünüş ve poz onayı bekleniyor                                     Ömer    /    Kaynak ve bağlantı kontrolü açık',13,True,green)
 c.showPage()
 head('02    /    Ayrı PNG adayları')
 rows=list(csv.reader(open(P('Olcu')/k/'Parcalar.csv',encoding='utf-8-sig'),delimiter=';'))
 rows[0][6]='Dosya veya yöntem'
 with open(d/'Parcalar.csv','w',encoding='utf-8-sig',newline='') as f:csv.writer(f,delimiter=';').writerows(rows)
 files=[r for r in rows[1:] if r[6].endswith('png')]
 for i,r in enumerate(files):
  w=1020/len(files);x=30+i*w;fn=r[6];q=qa[fn]
  img(d/'Tripo'/fn,x,92,w-10,297)
  t(x+12,416,r[0]+'    '+r[1],16,True,green)
  t(x+12,440,fn,13,True)
  t(x+12,462,r[2]+' m',13)
  t(x+12,484,r[3]+'   •   '+r[4],12)
  t(x+12,506,r[5],12)
  t(x+12,530,'Üst / alt boşluk    %'+q[4]+'  /  %'+q[5],12)
  if i:
   a,b,h=[float(z.replace(',','.')) for z in r[2][2:].split(' × ')]
   ref=(a+b)/math.sqrt(2)/h
   err=float(q[6])/ref-1
   t(x+12,555,'En/boy   %.3f   /   kutu   %.3f   (%+.1f%%)'%(float(q[6]),ref,100*err),12,True,red if abs(err)>.20 else green)
  else:t(x+12,555,'A pozu   •   Kol açıklığı gövde enine dahil değil',11,True,green)
 box(30,580,1020,75,'#F9EEE6')
 t(44,605,'45° kutu hesabı yaklaşık bir taramadır. Bıçak, sap ve yuvarlak kesitlerde gerçek dış hat kutudan farklı olabilir.',13,True,red)
 t(44,631,'Orijinal PNG korundu. Zemin tam beyaz değil. Kenar payları değişiyor. Görünüşler bağımsız üretildiği için ayrıntılar farklılaşabilir.',12)
 t(30,688,'En × derinlik × boy, metre    /    Pivot X, Y, Z    /    P öneri    •    Her PNG için ayrı kabul bekleniyor.',13,True,green)
 c.showPage()
c.save()
assert len(PdfReader('Inceleme.pdf').pages)==8 and len(qa)==10
for f in P('.').glob('*/Tripo/*.png'):assert f.name in qa
for f in P('Olcu').glob('*/Parcalar.csv'):assert all((P(f.parent.name)/'Tripo'/r[6]).exists() for r in list(csv.reader(f.open(encoding='utf-8-sig'),delimiter=';'))[1:] if r[6].endswith('png'))
