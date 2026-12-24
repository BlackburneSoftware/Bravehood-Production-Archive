from pathlib import Path as P
from reportlab.pdfgen.canvas import Canvas
from reportlab.pdfbase import pdfmetrics as pm
from reportlab.pdfbase.ttfonts import TTFont
from reportlab.lib.colors import HexColor as C
import csv,math,hashlib,zipfile
for f,n in [('R','arial'),('B','arialbd')]:pm.registerFont(TTFont(f,'C:/Windows/Fonts/'+n+'.ttf'))
# Kutu merkezi X,Z, alt Y. Pivot X,Y,Z
def body(w,d,h,m):return ('Gövde','Body',w,d,h,0,0,0,'Ayak düzlemi','0 / 0 / 0',m)
data=[
('E01','Gallery Attendant','S01 v003','v004','G03–G05','Kırık çerçeve sol omuzda, çubuk sağda. Çıplak el ve aşınmış manşet görünür.',
'Alt ray omuz teması (0,25 / 1,40 / 0,12), destek eli (0,55 / 1,43 / 0,12). Çubuğun altı yerden 5 cm yukarıda.',
'Ömer • Çubuk eğildiğinde ayak payı ve omuz teması korunuyor mu? Mustafa • Kırık köşe ve manşet okunuyor mu?',
[body(.7,.45,1.75,'Koyu keten, deri'),('Kırık çerçeve','Frame',.65,.12,.8,.525,.12,1.4,'Alt ray merkezi','0,525 / 1,40 / 0,12','Ahşap, mat pirinç'),('Çubuk','Rod',.1,.1,1.1,-.45,.2,.05,'Sağ avuç','−0,45 / 0,85 / 0,20','Koyu ahşap')]),
('E02','Veiled Duelist','E02-A','v001','G03–G06','Dar omuzlar ve uzun bacaklar korunur. Kısa örtü çeneyi açıkta bırakır. Boş el selam verir.',
'Kılıç uç aşağı taşınır. Örtünün beden arkasından çıkıntısı en çok 0,35 m. İnce örtü Blender’da ayrı biçimlenir.',
'Ömer • Örtü eni, boyu ve kabza uzunluğu nedir? Mustafa • Selamda çene ile el arasında boşluk kalıyor mu?',
[body(.5,.4,1.8,'Mat yün, deri'),('Düello kılıcı','Sword',.1,.08,1.15,-.38,.23,.06,'Sağ el, kabza','−0,38 / 1,04 / 0,23','Çelik, deri'),('Kısa örtü','Veil',None,.35,None,0,0,0,'Ense dikişi','Ömer ile ölçülecek','İnce keten')]),
('E03','Glass Bearer','E03-B','v002','G04–G05','Dize doğru genişleyen önlük, görünür parmaklar ve göğse yakın bükülü işaret kolu korunur.',
'Levha omuz yanında dik durur. Önden 0,05 m bindirme, derinlikte 0,025 m ayrım ile toplam en sınırı 0,95 m olur.',
'Ömer • İç kenarda parmaklar için ne kadar pay gerekli? Mustafa • Renk v002’deki kısa önlük B konturuna uyarlansın mı?',
[body(.6,.45,1.75,'Keten, deri önlük'),('Ayna levhası','Mirror',.4,.1,.9,.45,.3,.6,'Sol el, iç kenar','0,25 / 1,05 / 0,30','Mat cam, metal')]),
('E07','Gilded Custodian','E07-C','v002','G04–G10','Geniş omuz, yorgun yüz ve kare etek ucu korunur. Alçak kalkanın karşısındaki insan eli görünür.',
'Kalkan önde ve alçakta, kısa topuz yanda taşınır. Çerçeve motifi E01 ile ortak, dolu kalkan ayrı bir parçadır.',
'Ömer • Arka tutamak derinliği ve topuz sap çapı nedir? Mustafa • Kalkan yüzü ve topuz elini açıkta bırakıyor mu?',
[body(.95,.65,2.1,'Bordo yün, deri'),('Çerçeve kalkanı','Shield',.8,.16,1.2,.46,.44,.18,'Sol el, arka orta','0,46 / 0,78 / 0,36','Ahşap, yaldız'),('Kısa topuz','Mace',.22,.22,.85,-.61,.18,.17,'Sağ el, sap','−0,61 / 0,86 / 0,18','Demir, ahşap')])]
def num(x):return ('%.3f'%x).rstrip('0').rstrip('.').replace('.',',')
def dims(a):return ' × '.join(map(num,a))
ink='#193442';teal='#126964';rust='#A64825'
c=Canvas('BRAV-453.pdf',pagesize=(960,680))
c.setTitle('Gallery Halls | BRAV-453 • Ölçü ve tasarım incelemesi')
def box(x,y,w,h,col):
 c.setFillColor(C(col));c.rect(x,680-y-h,w,h,stroke=0,fill=1)
def t(x,y,s,size=12,b=False,col=ink,m=900):
 f='B' if b else 'R'
 size=min(size,size*m/pm.stringWidth(s,f,size))
 assert size>8,(s,size)
 c.setFillColor(C(col));c.setFont(f,size);c.drawString(x,680-y,s)
for page,(k,title,sel,ver,route,desc,detail,q,parts) in enumerate(data,1):
 r=P(k)/'Referans'
 a=next(r.glob('SELECTED*' if page==1 else sel+'.png'))
 b=next(r.glob('*COLOR*' if page==1 else 'Renk*'))
 box(0,0,960,80,ink)
 t(30,25,'BRAV-453     /     D2   •   F1     /     GALLERY HALLS                                     TASARIM İNCELEMESİ     •     v001     /     24.12.2026',11,True,'#B7DFD8')
 t(30,61,k+'    '+title,26,True,'#FFFFFF')
 t(733,58,'Görsel üretim izni bekleniyor',13,True,'#FFCF9D')
 for x,f,label in [(30,a,sel+'   /   Kontur'),(227,b,ver+'   /   Renk')]:
  c.drawImage(str(f),x,680-280,183,187,preserveAspectRatio=True,mask='auto')
  t(x,298,label,11,True,teal)
 box(427,91,503,214,'#EFF4F2')
 t(443,112,'NÖTR TAŞIMA    /    ÖNDEN VE YANDAN',11,True,teal)
 S=65
 boxes=[]
 rows=[]
 for i,(name,id,w,d,h,x,z,y,grip,pivot,mat) in enumerate(parts,1):
  fn=k+'_'+id+'_45_v001.png' if w else 'Blender'
  dim=dims((w,d,h)) if w else 'Çıkıntı ≤ 0,35'
  rows.append([i,name,'P '+dim,grip,pivot,mat,fn])
  if not w:continue
  boxes.append((x-w/2,x+w/2,z-d/2,z+d/2,y+h))
  for xx,ww in [(554+x*S,w*S),(728+z*S,d*S)]:
   c.setStrokeColor(C([ink,rust,teal][i-1]));c.setLineWidth(1.5)
   c.rect(xx-ww/2,680-269+y*S,ww,h*S)
   t(xx-3,269-(y+h*.5)*S+3,str(i),9,True,[ink,rust,teal][i-1])
 box(446,270,463,1,ink);box(855,269-1.59*S,6,1.59*S,teal)
 for xx,label in [(545,'Ön'),(716,'Yan'),(810,'F  Knight  1,59 m')]:t(xx,289,label,10,True)
 lo,hi,back,front,top=zip(*boxes)
 W=max(hi)-min(lo);D=max(front)-min(back)+(.35 if k=='E02' else 0);H=max(top)
 rad=max(math.hypot(x,z) for l,u,b,f,h in boxes for x in [l,u] for z in [b,f])
 if k=='E02':rad=max(rad,math.hypot(.25,.55))
 assert k!='E03' or W<=.950001
 t(30,328,desc,14,True)
 t(30,350,detail,12)
 with open(k+'/Parcalar.csv','w',encoding='utf-8-sig',newline='') as out:
  wr=csv.writer(out,delimiter=';')
  headers=['No','Parça','En × derinlik × boy (m)','Bağlantı P','Pivot X / Y / Z (m) P','Malzeme P','Planlanan dosya']
  wr.writerow(headers+['Merkez X / Z / taban Y (m) P'])
  for row,p in zip(rows,parts):wr.writerow(row+[' / '.join(map(num,p[5:8])) if p[2] else 'Açık'])
 for j,row in enumerate([headers]+rows):
  box(30,365+j*27,900,26,ink if not j else ['#EEF3F5','#F7F4EF'][j%2])
  for x,m,v in zip([38,72,200,365,487,647,777],[27,121,157,116,155,124,149],row):t(x,383+j*27,str(v),11,j==0,'#FFFFFF' if not j else ink,m)
 t(30,498,'D    '+dims((W,D,H))+' m    •    Nötr dış sınır                         D    '+num((4-W)/2)+' m / yan    •    Ortalanmış düz geçiş                         D    '+num(rad)+' m    •    Dönüş yarıçapı',13,True,teal)
 t(30,522,'F    G03  Grand Gallery  28 × 12 × 10 m      /      G04  Portrait Rotunda  Ø18 × 6 m      /      Koridor  4 m                  P    Deneme rotası  '+route,12,True)
 t(30,542,'Dönüş hesabı ayak eksenine göre statiktir. '+('Örtü için gövde eni ve azami çıkıntı varsayıldı. ' if k=='E02' else '')+'Kapı, kamera ve hareket açıklığı ayrıca ölçülmeli.',11)
 box(30,558,900,45,'#FAEEE6');t(42,585,q,12,True,rust,874)
 t(30,628,'F  sabit tasarım girdisi     /     D  öneriden hesaplanan     /     P  öneri     •     X karakterin soluna, Y yukarı, Z öne. Başlangıç ayakların ortası.',11)
 t(30,651,'BRAV-394 Rev C  #11145     /     BRAV-409     /     BRAV-420  #11554, #11567, #11576     •     Referanslar Tripo girdisi değildir.',10,False,teal)
 t(885,652,f'0{page} / 04',11,True)
 c.showPage()
c.save()
