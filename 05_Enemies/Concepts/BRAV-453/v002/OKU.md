# BRAV-453 · Gallery Halls · v002

Inceleme.pdf dört aileyi ikişer sayfada gösterir. Olcu/BRAV-453.pdf onaylanan ölçü ve pivot planıdır. Olcu/Devir.md ilk aşamanın tarihsel notudur. Onay.json ölçü, tasarım yönü ve üretim iznini kaydeder. Kullanıcının ikinci tercihi “Orijinal PNG’leri olduğu gibi koru” şeklindedir.

Her aile klasöründe Tripo altında tekil adaylar, Inceleme altında çoklu görünüş ve sahne, Parcalar.csv içinde dosya, malzeme, boyut ve bağlantı noktaları yer alır. TXT dosyaları üretim istemleridir. Düzenlenebilir inceleme kaynağı inceleme.py, ölçü kaynağı Olcu/pafta.py dosyasıdır. PNG’ler düz rasterdır. Sahne görüntüleri Unity ölçümü değildir. 45° ve 20 m üretim hedefleridir, kesin kamera verisi yoktur.

## Kontrol

QA.csv RGB kanallarından en az biri 225’in altında kalan piksellerin sınırını ve dış kenarda tam beyaz piksel yüzdesini verir. Dosyalarda tam beyaz zemin ve her yönde yüzde 10 pay sağlanmadı. Kullanıcı tercihiyle hiçbir piksel değiştirilmedi. A pozunda açık kollar beden ölçü kutusunun dışına çıkar. PDF’deki ekipman karşılaştırması (en + derinlik) / (√2 × boy) yaklaşımını kullanır. Kamera yüksekliğini ve dolu olmayan kesitleri modellemez. Ölçü için CSV esas alınmalı.

- E01 · Çubuk metal bantlı. Sekizgen çubuğun gerçek çap/boy hedefi 0,091, raster 0,092. Kutu köşegeni bu kesitte genişliği abartır.
- E02 · Tek kılıç adayı geniş siperlikli. Görsel en/boy 0,155, kutu tahmini 0,111. İkinci deneme üç görünüş verdiği için pakete alınmadı. Kılıç modelleme öncesi incelemede kalmalı. Örtü kuyruğu Blender işi.
- E03 · Ayna izdüşümü hedefin alt sınırına yakın. Parmak temasını Ömer doğrulamalı.
- E07 · Topuz en/boy 0,342, yuvarlak baş çapı/boy hedefi 0,259. Baş genişliğini sayısal plana göre kontrol edin. Gövde yan boşluğu yüzde 1,9.

Mustafa’nın dört ayrı pafta ve girdi onayı ile Ömer’in kaynak, bağlantı ve dosya açma kontrolleri bekliyor. Eksik kaynak soruları Olcu/Devir.md içindedir. Çevrimiçi teslim yapılmadı. Tripo yüklemesi veya ücretli üretim yoktur.
