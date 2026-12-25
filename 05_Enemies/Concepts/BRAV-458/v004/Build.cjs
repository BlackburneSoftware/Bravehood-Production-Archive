const fs=require('fs')
let rows=fs.readFileSync('Review_v003/v002/v001/Parts.csv','utf8').trim().split(/\r?\n/).slice(1).map(x=>x.split(';'))
if(rows.length!==8)throw Error()
const header='Kod;No;Dosya veya yöntem;Parça;En × derinlik × yükseklik P (m);Taşıma merkezi XYZ P;Bağlantı ve pivot P;Malzeme;Durum'
for(const r of rows){
r[8]=r[2]=='Blender'?'Blender ayrıntısı':'Kullanıcı onayladı'
if(r[2].includes('Shield'))r[7]='Boyalı ahşap, bronz çerçeve'
if(r[2].includes('Rod'))r[7]='Ahşap, pirinç halkalar'
if(r[2].includes('Focus'))r[8]='Kullanıcı onayladı / derinlik teknik teyit bekliyor'
}
function csv(file,list){fs.writeFileSync(file,'\ufeff'+header+'\r\n'+list.map(x=>x.join(';')).join('\r\n'))}
csv('Parts.csv',rows)
let html=`<!doctype html><html lang="tr"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>BRAV-458 • Tripo</title><style>body{background:#e7ebe6;color:#1f3733;font:16px/1.5 Segoe UI,Arial;max-width:1100px;margin:4% auto;padding:0 3%}section{background:white;margin:26px 0;padding:3%;break-inside:avoid}h1,h2{font-family:Georgia}h1{font-size:42px;margin:8px 0}a{color:#85451e}img{width:100%;display:block;object-fit:contain}div{display:grid;grid-template-columns:1fr 1fr;gap:2%}div img{height:340px}table{width:100%;font-size:14px;border-collapse:collapse}td,th{padding:9px;text-align:left;border-bottom:1px solid #cadad4;overflow-wrap:anywhere}th{background:#edf2ec}small{letter-spacing:1.5px}p{max-width:88ch}@media(max-width:650px){table{font-size:11px}td,th{padding:3px}div img{height:220px}}@media print{section{break-before:page}div img{height:260px}}</style>
<small>BRAV-458　 /　 VEILED COURT　 /　 v004</small><h1>Onaylı Tripo girdileri</h1>
<p>Her karakterin Tripo klasöründe bir gövde ve bir ekipman bulunur. Her PNG ayrı kullanılır. İnce kumaşlar Blender’da tamamlanır. F1 gözcüsü ve F2 infazcısı mevcut kaynaklardan kullanılacak.</p>
<a href="Review_v003/Review.html">Dört yön, pozlar ve ölçek</a>　<a href="Parts.csv">Ölçü ve pivot listesi</a>　<a href="QA.csv">PNG kontrolü</a>　<a href="Approval.json">Onay kaydı</a>
<p>F · Knight 1,59 m. P · Metre cinsinden öneriler, en × derinlik × yükseklik. Gövde ölçüleri A pozundaki el açıklığını kapsamaz. Açılar görsel tahmindir. Dosya adındaki 45 hedef açıyı belirtir.</p>`
for(const [i,id] of ['C08','C09','C10'].entries()){
let list=rows.filter(r=>r[0]==id),path=id+'/v004/'
csv(path+'Parts.csv',list)
html+='<section><small>'+id+'　 /　 '+['A','B','A beden ve örtü + B odak'][i]+'</small><h2>'+['Perde taşıyıcısı','Yemin bekçisi','Oracle'][i]+'</h2><p>Renkli pafta kullanıcı tarafından onaylandı. İki Tripo PNG’si de kullanıcı tarafından onaylandı. Ömer’in dosya kontrolü bekleniyor.</p><img alt="Onaylı tasarım" src="Review_v003/'+id+'/v003/Rev.png"><div>'+list.slice(0,2).map(r=>{
let f=path+'Tripo/'+r[2];if(!fs.existsSync(f))throw Error(f)
return '<a href="'+f+'"><img alt="'+r[3]+'" src="'+f+'"></a>'}).join('')+'</div><table><tr><th>No</th><th>Parça</th><th>Ölçü P</th><th>Bağlantı</th><th>Dosya</th></tr>'+list.map(r=>'<tr>'+[1,3,4,6,2].map(k=>'<td>'+r[k]+'</td>').join('')+'</tr>').join('')+'</table><p>'+[
'Çubuğun iki ucuna ince pirinç halkalar eklendi. Keten perdeyi ve iki askısını Blender’da ekle. Orta kavrama boş kalmalı.',
'Kalkanın kesik köşeleri ve bordo yüzü korundu. İç kayış ve tutamak ön görünüşten doğrulanamaz. Sol önkol bağlantısını Ömer kontrol etmeli.',
'Gövde PNG’si koyu iç başlıkla onaylandı. Onaylı açık renk yüz örtüsünü baş bandına Blender’da ekle. Odağın 0,38 m derinliği kaynak önerisidir. İnce görünen çerçevenin gerçek kesitini Ömer doğrulamalı.'][i]+'</p></section>'
}
fs.writeFileSync('Review.html',html+'<p>Önceki sürüm kayıtları tarihseldir. 20 m gösterimi şematiktir. Oracle hareket sınırı açık. Tripo üretimi ve Unity değişikliği yapılmadı.</p></html>')
for(let [,url] of html.matchAll(/(?:href|src)="([^"]+)"/g))if(!fs.existsSync(url))throw Error(url)
