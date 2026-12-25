const fs=require('fs'), {rows,geometry:g}=require('./source.json')
const write=(name,s)=>fs.writeFileSync(name,'\ufeff'+s)
const fmt=n=>(Math.round(n*1000)/1000).toFixed(3).replace(/0$/,"").replace('.',','), dim=a=>a.map(fmt).join(' × '), xyz=a=>a.map(fmt).join(' / ')
const roster=rows.map((line,i)=>{
const [id,body,item]=line.split(' | ')
return [i<4?'F1':i<7?'F2':'F3',id,body,item,['F2’de tekrar','F3’te tekrar','F1','F1 · elit','F3’te tekrar','F2','F2 · elit','F3 · normal','F3 · elit','F3 · boss'][i]]
})
const data=[
['Oda C02 · Yaklaşım','16 × 12 × 6 m · doğu çıkışı X 32, Z 14','Yatay çubuk ve öne eğik omuzlar gözcünün vizöründen ayrılır. Çubuğun altındaki kısa perde, dizleri ve elleri açıkta bırakır.','Sağ elde ortadan yatay taşı. Perde üst kenarından çubuğa bağlanır.','Çubuk tek elle mi taşınacak? Perde boyu yürüyüşte eli veya dizi kapatıyor mu?',[
['Carrier','Gövde','Mat keten, deri',null,[0,0,0],'Taban merkezi'],
['Rod','Kısa perde çubuğu','Koyu ahşap',[.70,.10,.10],[.25,1.24,.34],'Sağ avuç · mil ortası'],
['Curtain','Kısa perde','İnce keten',[.54,.03,.46],[.25,.96,.34],'Üst orta · çubuk altı','Blender']]],
['Oda C03 · Ön oda','12 × 12 × 5,20 m · batı/doğu X 36/48, Z 14','Dik omuz hattı ve önde taşınan geniş, kesik köşeli kalkan. Alt kenar diz hizasına yaklaşır. F2 kapı nöbetçisinin uzun dar kalkanıyla karşılaştır.','Sol önkolda dik taşı. İç tutamak kalkan ölçüsüne dahil. Sağ el serbest.','Kalkan göğsün ne kadarını örtsün? İç tutamağın derinliği ve önkol bağlantısı yeterli mi?',[
['Warden','Gövde','Yün, mat demir',null,[0,0,0],'Taban merkezi'],
['Shield','Tören kalkanı','Boyalı ahşap, demir',[.68,.16,.90],[-.28,1.13,.41],'Sol önkol · iç yüz merkezi']]],
['Oda C04 · Açık avlu','32 × 28 m · batı girişi X 52, Z 14 · üstü açık','Yüzü düz, katlı bir örtüyle tamamen gizle. Tören odağı elde taşınan, ortası boş, kalın kenarlı bir çerçeve. Yüz örtüsü ve odak ayrı seçilecek.','Örtü baş bandından sarkar. Odağı sağ elde, yüz hattının dışında, alt kenarından dik tut. Avluya sabit parça ekleme.','Önce beden ölçüsü ve dönüş / yer değiştirme sınırı seçilmeli. Menzil, büyü alanı ve kamera payı belirsiz. Örtü ve odak biçimleri ayrı ayrı uygun mu?',[
['Oracle','Gövde','Mat yün, keten',null,[0,0,0],'Taban merkezi'],
['Focus','Tören odağı','Mat bronz',[.38,.38,.48],[.51,1.40,.57],'Sağ avuç · alt orta'],
['Veil','Yüz örtüsü','İnce keten',[.34,.08,.56],[0,1.96,.40],'Baş bandı · üst orta','Blender']]]
]
const table=(h,r)=>'<table><thead><tr>'+h.split('|').map(x=>'<th>'+x+'</th>').join('')+'</tr></thead><tbody>'+r.map(row=>'<tr>'+row.map(x=>'<td>'+x+'</td>').join('')+'</tr>').join('')+'</tbody></table>'
const page=(i,title,s)=>`<section><header>BRAVEHOOD　 /　 CISTERNS OF THE VEILED ORACLE <b>BRAV-458　 •　 v001　 /　 0${i}</b></header><h1>${title}</h1>${s}<footer>24.12.2026　 •　 Tasarım önerisi　 /　 Görsel üretim izni bekleniyor <b>${i} / 4</b></footer></section>`
let html=`<!doctype html><html lang="tr"><meta charset="utf-8"><title>BRAV-458 · Veiled Court</title><style>
*{box-sizing:border-box}body{background:#e5e9e5;color:#203a39;font:15px/1.45 Segoe UI,Arial;margin:0}section{max-width:1020px;margin:24px auto;background:#fffefa;padding:4%;break-after:page}section:last-child{break-after:auto}header,footer{font-size:12px;letter-spacing:1px;border-bottom:2px solid #26736b;padding-bottom:10px}header b,footer b{float:right}footer{border:0;border-top:1px solid;padding-top:10px;margin-top:28px}h1{font: bold 36px Georgia;margin:22px 0 12px}h2{font-size:18px;color:#13675e;margin:22px 0 6px}table{border-collapse:collapse;width:100%;font-size:14px}td,th{text-align:left;padding:8px;border-bottom:1px solid #cbd7d1}th{color:#155952;background:#e5efea}aside{background:#f8efdc;border-left:4px solid #b57429;padding:12px;margin:15px 0}a{color:#15665f}p{margin:8px 0}@page{size:A4;margin:14mm}@media print{body,table{font-size:10pt}section{margin:0;padding:0}h1{font-size:24pt}td,th{padding:5px}header,footer{font-size:8pt}h2{margin-top:14px}}</style>`
html+=page(1,'Veiled Court · Ortak kadro',`<aside>Önce üç katı birlikte değerlendirin. F3 için yalnız C08, C09 ve C10 yeni. Gözcü ve infazcı kendi katlarındaki kaynaklara bağlı kalır.</aside>
<h2>01　Görevler ve ayırt edici parçalar</h2><p>F = sabit kaynak　 D = hesaplanan　 P = öneri. Tüm karakter ve parça ölçüleri P, metre, en × derinlik × yükseklik. Knight 1,59 m (F).</p>${table('Kat|Karakter|Beden P|Parça P|Kullanım',roster)}
<h2>02　Karar sırası</h2>
<p><b>Mustafa</b> · Kadro ve tekrarlar → Oracle bedeni ve hareket alanı → her aile için tasarım yönü. Örtü ile odağı ayrı değerlendir.</p>
<p><b>Ömer</b> · C02 ve C05 kaynak sürümleri, geçit profili, parça ölçüleri ve bağlantı noktalarını doğrula. Kumaşların Blender ayrımını kontrol et.</p>
<p><b>Başak</b> · Ölçü, yön ve görsel izni kayda geçince aile başına üç farklı siyah siluet. Seçimden sonra renkli ön, arka, yan, 45° ve Knight ile göz hizası / 20 m kontrolü. Hazırlık ve toparlanma pozlarını ayrı değerlendir.</p>
<h2>03　Kaynaklar ve teslim sınırı</h2><p>${[456,457,458,428,430].map(n=>'<a href="https://blbrn-team.atlassian.net/browse/BRAV-'+n+'">BRAV-'+n+'</a>').join('　')}　<a href="https://gitlab.com/gunesblbrn/bravehood/-/blob/c06d88ef6503ba62b53f9bbcc597742e0cde30d8/Docs/Reviews/BRAV430/CONTRACT_FDP.json">430 · ölçü sözleşmesi</a></p>
<p>428 A kabulü mekânı kapsar. Karakterler için onay bekleniyor. ART_DIRECTION §§2–9 ve TRIPO_REFERENCE_GENERATION §§1–5 uyarınca sonraki aşamada karakter panosu ve stil kontrolü gerekli. Dosya listesi plan niteliğinde.</p>`)
let csv=[['Kod','No','Planlanan dosya','Parça','Ölçü P (m)','Merkez XYZ P','Pivot P','Malzeme P','Durum']]
data.forEach(([room,geo,concept,carry,question,parts],i)=>{
const [,title,body,item]=roster[i+7],code=title.slice(0,3)
parts[0][3]=body.split(' × ').map(x=>Number(x.replace(',','.')))
parts[0][4][1]=parts[0][3][2]/2
if(!item.endsWith(dim(parts[1][3])))throw Error(title)
const list=parts.map(([name,label,mat,size,pos,pivot,method],j)=>{
const file=method||'BRAV-458_'+code+name+'_45.png'
csv.push([code,j+1,file,label,dim(size),xyz(pos),pivot,mat,'Öneri / beklemede'])
return [j+1,label+'<br>'+mat,dim(size),xyz(pos),pivot+(method?' · Blender':'')]
})
const edge=(a,sign)=>Math.max(...parts.map(p=>sign*p[4][a]+p[3][[0,2,1][a]]/2))
const left=edge(0,-1),right=edge(0,1),height=edge(1,1),depth=edge(2,1)+edge(2,-1)
const margins=[1.6-left,1.6-right,2.3-height]
if(Math.min(...margins)<-1e-8)throw Error('Profile')
console.log(code,dim([left+right,depth,height]),xyz(margins))
html+=page(i+2,title,`<b>${room}　 /　 F · ${geo}</b><p>${concept}</p>
<h2>01　Parçalar ve taşıma · P</h2><p>${carry}</p>
${table('№|Parça / malzeme|En × D × Y (m)|Merkez X / Y / Z (m)|Pivot',list)}
<p>Yerel sıfır ayakların arasında. +X karakterin sağı, +Y yukarı, +Z ileri. Merkezler taşıma pozundaki kutulara ait. 01 ve 02 görev girdisi, varsa 03 ve tüm bağlantılar yeni öneri.</p>
<h2>02　Geçit kontrolü · D</h2>
<p>F · Koridor 4 m, açıklık 3,20 m. D · Kemer 2,30 m’de başlar ve 3,90 m’ye çıkar. Ayak merkezi geçit eksenindeyken, düz duruşta tüm kutuların dış sınırları alınır.</p>
${table('Toplam en × D × Y|Sol pay|Sağ pay|Üzengiye pay',[[dim([left+right,depth,height]),...margins.map(fmt)]])}
<p>Yan pay = 1,60 − ilgili taraftaki en uzak kenar. Dönüş, adım, kumaş salınımı ve kamera dahil değil. ${i===2?'Oracle tam üzengi kotunda. Bu hesap avludan çıkmasını gerektirmez.':'Hareketli geçiş Ömer’in kontrolünü bekliyor.'}</p>
${i===2?`<h2>03　Avlu · boş alan duyarlılığı</h2><p>D · Net 31,70 × 27,70 m. F · Merkez X 68 / Z 14. Halkadan duvara pay = yarı boyut − yarıçap. Merkez boş kalır.</p>${table('Yarıçap P|Doğu / batı D|Kuzey / güney D',[4,6,8].map(r=>[r+' m',fmt(15.85-r)+' m',fmt(13.85-r)+' m']))}<p>Halkalar yalnızca boş alan testidir. Saldırı menzili veya hareket izni belirlemez. Curator verisi kullanılmadı.</p>`:`<h2>03　20 m okuma testi için öneri</h2><p>${i?'X 22’den X 42’ye, Z 14 boyunca iki eşikten bak. Kalkanın kesik köşelerini ve alt kenarını gövdeye karşı kontrol et.':'X 44’ten X 24’e, Z 14 boyunca geriye bak. Çubuk uçlarıyla perdenin alt kenarı gövdeden ayrılmalı.'} Oda tek başına 20 m sağlamaz. Kamera ve görüş hattı sahnede doğrulanmalı.</p>`}
<aside><b>Karar bekliyor</b>　${question}</aside>
<p>Mustafa · kapsam / yön / görsel izni bekliyor. Ömer · ölçü / pivot bekliyor. Pafta ve Tripo girdisi onayları ayrı kaydedilecek.</p>`)
})
write('Review.html',html+'</html>')
write('Parts.csv',csv.map(row=>row.join(';')).join('\r\n'))


