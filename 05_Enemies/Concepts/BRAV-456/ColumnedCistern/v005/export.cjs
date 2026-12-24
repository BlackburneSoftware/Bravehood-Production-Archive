const fs=require('fs'),sharp=require('sharp')
async function run(){
let qa=[],rows=fs.readFileSync('Parcalar.csv','utf8').trim().split(/\r?\n/).slice(1).map(r=>r.split(';'))
if(rows.length!==8||new Set(rows.map(r=>r[2])).size!==8)throw Error('manifest')
let page=`<!doctype html><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>BRAV-456 • Tripo</title><style>body{max-width:1100px;margin:3% auto;background:#112724;color:#f8f6eb;font:16px/1.55 system-ui;padding:15px}h1,h2,a{color:#e5c28b}section{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(270px,100%),1fr));gap:15px}img{display:block;width:100%;margin-bottom:10px}article{border-top:1px solid #52716c;margin-top:2em;break-inside:avoid}small{color:#becfc8}</style><small>BRAV-456　•　D3 / F1　•　v005</small><h1>Columned Cistern　/　Tripo incelemesi</h1><p><a href="Onay.txt">8/8 kullanıcı onayı</a> · Ömer kontrolü bekleniyor.</p><p>Tek parça PNG’leri açmak için görsellere tıklayın. İlk sütun renk ve duruş referansıdır. Ölçüler en × derinlik × yükseklik sırasıyla metre cinsindendir. 45° hedef açıdır. Paftadaki perspektif ve pozlar kesin ölçü vermez.</p><a href="Parcalar.csv">Parçalar ve bağlantılar</a>　·　<a href="qa.json">Dosya kontrolü</a>`
for(let i=0;i<4;i++){
let code='C0'+(i+1),ref=code+(i==0?'_r2':'')
fs.copyFileSync('../v003/'+ref+'.png',code+'/Review.png')
page+='<article><h2>'+code+'　'+['Muhafız','Gözcü','Haberci','Savak sorumlusu'][i]+'</h2><section><div><a href="'+code+'/Review.png"><img src="'+code+'/Review.png"></a>Renk paftası • inceleme</div>'
for(let [id,no,file,label,w,d,h,mat,pivot] of rows.filter(r=>r[0]===code)){
let src=id+'/Source/'+file,out=id+'/Tripo/'+file
let original=await sharp(src).metadata()
let {data,info}=await sharp(src).flatten({background:'#fff'}).removeAlpha().raw().toBuffer({resolveWithObject:true})
let x0=info.width,y0=info.height,x1=0,y1=0
for(let k=0;k<data.length;k+=3){
if(Math.min(data[k],data[k+1],data[k+2])>=235){data.fill(255,k,k+3);continue}
let x=(k/3)%info.width,y=Math.floor(k/3/info.width)
x0=Math.min(x0,x);x1=Math.max(x1,x);y0=Math.min(y0,y);y1=Math.max(y1,y)
}
await sharp(data,{raw:info}).extract({left:x0-3,top:y0-3,width:x1-x0+7,height:y1-y0+7}).resize(1648,1648,{fit:'contain',background:'#fff'}).extend({top:200,left:200,right:200,bottom:200,background:'#fff'}).png().toFile(out)
let a=await sharp(out).raw().toBuffer({resolveWithObject:true})
if(a.info.width!==2048||a.info.height!==2048||a.info.channels!==3)throw Error(file)
for(let y=0;y<2048;y++){let pad=y<200||y>=1848?2048:200;for(let x=0;x<pad;x++)for(let c=0;c<3;c++)if(a.data[3*(2048*y+x)+c]!==255||a.data[3*(2048*y+2047-x)+c]!==255)throw Error('margin')}
qa.push({file:out,source:[original.width,original.height],size:[2048,2048],whiteBorderMin:200,decoded:true})
page+='<div><a href="'+out+'"><img src="'+out+'"></a><b>'+label+'</b>　'+[w,d,h].join(' × ')+' m<br><small>'+mat+'<br>'+pivot+'</small></div>'
}
page+='</section><p>'+['Kalkanın arka tutamağı ve kayış boşluğu teyit edilecek. İnce kayış Blender’da. F2 aynı bedeni kullanır.','Kapalı vizör tek parça. Hareket ekseni şakaklarda. İnce mil Blender’da. F3 aynı bedeni kullanır.','Kapak sabit varsayıldı. Sol omuzdan sağ kalçaya uzanan ince askı Blender’da.','Anahtar dik gösterildi. Taşırken uzun eksen yatay, halka karakterin sağında. Önceki paftaların oran farkı nedeniyle 1,18 m uzunluk ve 0,55 m dış genişlik esas alınır.'][i]+'</p></article>'
}
fs.writeFileSync('qa.json',JSON.stringify(qa,null,2));fs.writeFileSync('index.html',page+'<p>Kaynaklar Source klasörlerinde. Teslim kopyaları oran korunarak büyütüldü ve beyaz pay eklendi. Görseller tek katmanlıdır. Eksik bağlantı ölçüleri ve ilave hareketli parçalar Ömer tarafından doğrulanmalı. Kullanıcı dört renk paftasını ve sekiz Tripo girdisini onayladı. Ömer kontrolü bekleniyor.</p>');console.log(qa.length)
}run().catch(e=>{console.error(e);process.exitCode=1})
