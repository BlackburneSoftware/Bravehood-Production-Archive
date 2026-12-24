# BRAV-420 — Gallery Attendant S01 v003 / üretim referansı taslağı v004

9 Kasım 2026. Seçili siluet: 27 Ekim Jira yorumu 11219; ilk kaynak ek 12133. Renk, ölçü, rig ve model kabulü değildir. Diğer ailelerin seçimini içermez.

## Ölçü sözleşmesi (m)

X çizimde sağa (karakterin sol/çerçeve tarafı), Y yukarı, Z öne; ayak tabanı Y=0. Bu tasarım koordinatı rig ekseni veya kemik adı değildir.

| Kütle | W×D×H | F/D/P | Yerel sınırlar / datum |
|---|---|---|---|
| Beden hedef zarfı | .70×.45×1.75 | P; önceki öneri | X±.35; Z±.225; Y=0..1.75 |
| Omuzda kırık çerçeve | .65×.12×.80 | P; önceki öneri | X=.20...85; Z=.06...18; Y=1.40..2.20 |
| Aşağı taşınan sopa | .10×.10×1.10 | P; önceki öneri | Nötr dik testte X=-.50..-.40; Z=.15...25; Y=.05..1.15 |
| Birleşik nötr zarf | 1.35×.475×2.20 | D, P yerleşimden | X=-.50...85; Z=-.225...25; Y=0..2.20 |
| Oyuncu boyu | 1.59 | F | kilitli oyuncu; rig yeniden ölçeklenmez |

Bu sayılar mesh ölçümü değildir. Önceki yaklaşık 2.20m taşıma yüksekliği burada açık bir P koordinat adayına çevrilmiştir. Kollar/eller beden zarfının içinde kalmalı; destek eli çerçeveyle temas eder. Poz değişince birleşik zarf yeniden ölçülür. Siluetteki dışa eğik sopa bu dik çarpışma adayından farklıdır; eğim sonrası zarf küçültülemez.

## Parçalar, pivot ve temas adayları

- Body: iki kol/iki bacak, açık dirsek/diz, çıplak insan eli; pelvis/rig orijini gerçek rigden alınır. Tasarım ayak datumu (0,0,0).
- Frame: ayrı prop; önerilen pivot alt ray merkezi (.525,1.40,.12); pivot yerel çerçeve kaynağında (0,0,0) olarak yeniden ifade edilir. Alt ray omuzla yaklaşık (.25,1.40,.12) noktasında temas eder. Destek el kavrama adayı (.55,1.43,.12). Omuz ve kavrama noktaları gerçek anatomiyle fit edilmelidir; iki sabit kısıt birlikte otomatik kilitlenmez.
- Rod: ayrı prop; önerilen kavrama dünya-tasarım noktası (-.45,.85,.20). Kaynak pivot kavrama merkezi; bu noktaya göre sopa altı Y=-.80, üstü +.30. Dikey test düzlemi; animasyonda ayak/zemin kesişimi ayrıca kontrol edilir.
- Socket adları bilinmiyor: gerçek hand/shoulder kemiklerine isim uydurulmadı. Rig ekibi yerel matrisleri, el açısını, destek el IK ve omuz temasını doğrular. Çerçeve gövdeye veya ele kaynatılmaz.
- Omuzda çerçeve; sırt montajı yok. Kırık üst köşe, aşağı sopa ve alçak başlı kutu üst gövde korunur. Başka siluet seçilmedi.

## Renk ve yüz aile önerisi

Rönesans galeri görevlisi; doktor, zırhlı knight veya buz golem değil. Charcoal/umber ana kumaş, açık mat taş/sıva sınırlı parça, mat eskimiş pirinç çerçeve kenarı; soluk cyan yalnız küçük boyalı vurgu. Kare planar burun, köşeli çene, kalın kaş, küçük göz; heykelsi saç. Kare omuz kütlesi kıyafetten gelir, yeni omuz zırhı eklenmez. Yüz insan kalır. Koyu fonda kollar/eller/çerçeve ayrımını geniş değer farkı sağlar; glow yok.

## QA / üretim devri

- Sayısal D zarf kontrolü: .85-(-.50)=1.35; .25-(-.225)=.475; 1.40+.80=2.20. Bunlar tasarım koordinat hesabıdır.
- 1.59 F figür ile karşılaştırma, nötr ön/yan/arka ve parça şeması teslim edilir. Renkli 45° raster stil/renk incelemesidir; kalibre ortografik turnaround veya mesh değildir.
- Kapı/kamera minimumları kaynak sahneden ölçülmedi. Önerilen 0.10m/yan görsel boşlukla gereken düz port eni 1.55m D|P; üstte 0.10m ile yükseklik 2.30m D|P. Bunlar oyun port ölçüsü veya collision garantisi değildir; dönüş/atak zarfı daha büyük olabilir.
- Runtime rig/mesh, el fit, socket matrisi, sopa süpürmesi, animasyon, collision, sis ve oyun kamerası QA PENDING. Statik zarf dinamik saldırı veya navigasyon kapsülü yerine kullanılamaz.
- Önce bu referansın renk/teknik kabulü; ardından F1 Veiled Duelist, Glass Bearer, Gilded Custodian siluet seçimi. F2 Fresco Bound, Varnish Bearer, The Unfinished; F3 Prism Cantor, Prism Marshal; en son Curator. Her aile için üç alternatif; seçilmemiş tasarımın final renk/model üretimine geçilmez.
- 22 Ekim F1 üçlü alternatifleri mevcut klasörde korunur; bu çalışma onları seçilmiş saymaz. Yeni model/rig/animasyon üretilmedi; Jira Done veya tüm roster kabulü yok.
