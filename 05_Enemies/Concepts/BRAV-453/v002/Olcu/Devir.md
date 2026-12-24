# BRAV-453 · 24 Aralık 2026 · v001

Ölçü ve tasarım incelemesi için BRAV-453.pdf dosyasını açın. Her sayfa bir aileye ait. Referans klasörleri önceki seçimleri içerir. CSV dosyalarındaki PNG adları üretim planıdır. Bu sürümde temiz Tripo girdisi yoktur.

## Ömer için kaynak ve ölçü listesi

- E01 · S01 v003 ve renkli v004 mevcut. BRAV-420 ek 12535 ilk prototip, E01/Referans/v002_QA.json sonraki yerel testtir. Gerçek gövde ve prop kaynakları ile omuz, destek eli ve çubuk için yerel bağlantı matrisleri gerekli. Çubuğun eğik konumunu ve omuz kamerasını doğrulayacak sahne sonucu açık.
- E02-A · Güncel mesh ve rig, kılıç kabzası ve siperlik ölçüleri, ense bağlantısı, örtünün eni ve düşey uzunluğu eksik. 0,35 m sadece arkaya çıkıntı sınırı. Paftadaki kutular gövde ve kılıcı gösterir. Örtü hesapta gövde eni içinde kabul edildi.
- E03-B · Güncel mesh ve rig, levha kenar kesiti, kavrama derinliği ve parmak açıklığı eksik. Önerilen 0,95 m ene ek tolerans kalmıyor. Önlük eteği için hareketli kumaş gerekip gerekmediğini belirtin.
- E07-C · Güncel mesh ve rig, kalkan arka tutamak kesiti ve boşluğu, sap çapı ve topuz ağırlık merkezi eksik. Kalkan derinliğinin tutamağı kapsadığını doğrulayın.

Her aile için varsa sürümlü kaynak, prefab ve ilgili hareket kliplerinin erişim bağlantısını paylaşabilir misiniz? Henüz üretilmeyen parçaları ve esas alınacak sürümü belirtmeniz yeterli. Tasarım koordinatları kemik adları veya rig matrisleri olarak kullanılmamalı.

## Mustafa için inceleme

| Aile | Önceki dayanak | v001 ölçü ve yön | AI görsel izni | Son pafta | Tripo girdisi | Ömer dosya kontrolü |
|---|---|---|---|---|---|---|
| E01 | S01 v003, v004 renk ve önceki ölçü paftası | Bekliyor | Bekliyor | Açık | Açık | Açık |
| E02 | A, renk v001 | Bekliyor | Bekliyor | Açık | Açık | Açık |
| E03 | B, renk v002 | Bekliyor | Bekliyor | Açık | Açık | Açık |
| E07 | C, renk v002 | Bekliyor | Bekliyor | Açık | Açık | Açık |

E02, E03 ve E07 için ikinci tur konturu esas alınır. Önceki renkler malzeme referansıdır. E01 ve E07’de mat metal kenar dili, E01 ve E03’te keten dokusu, E02 ve E07’de deri sarım paylaşılabilir. Geometri paylaşımı varsayılmadı. İnce örtü Blender’da yapılır. Hareketli ek parçalar teyit edilirse listeye ayrı girilir.

## Ölçülerin dayanağı

[Rev C kabulü](https://blbrn-team.atlassian.net/browse/BRAV-394?focusedCommentId=11145) eski P etiketli yerleşimi tasarım için sabitler. RevC.json, C_CompactEastDescent girdisinden G03, G04 ve dokuz bağlantıyı içerir. Deneme rotaları öneridir. Dış sınırlar kutuların birleşiminden, yan pay (4 − toplam en) / 2 ile, dönüş yarıçapı ayak merkezine en uzak yatay köşeden hesaplanır. E01 için 4,04 m açık kapı örneğinde eksen etrafında kalan pay 2,02 − 0,869 ≈ 1,15 m. Paftadaki 1,325 m düz geçiş hesabıdır. [BRAV-409](https://blbrn-team.atlassian.net/browse/BRAV-409) #11696 ve sonrasındaki Knight kamera testi bu karakterlerin geçişini doğrulamaz.

[BRAV-420](https://blbrn-team.atlassian.net/browse/BRAV-420) #11554 prototip yönü, #11567 Unity devri, #11576 seçimler ve kaynak eksikleri. Yerel 12535 kopyası 1.363.370 bayt, SHA256 7113bca015eebcf83ad4fd43efde08edb4836f5e5c2e2c5bb48912e4222279ff. Arşivdeki sekiz dosya açılmış yerel kopyalarla birebir eşleşti. BRAV-411 F1 kadrosu esas alındı.

## Sonraki aşama

[BRAV-453](https://blbrn-team.atlassian.net/browse/BRAV-453) için ölçü, yön ve üretim izni kaydedildikten sonra BOARD_Character.png ve güncel ART_DIRECTION §§3–5 ile ilerleyin. Onay paftasında renkli ön, arka, yan, 45 derece, Knight ile aynı ölçekte göz hizası ve 20 m, saldırı hazırlığı ve toparlanma bulunmalı. İnceleme paftasından ayrı 4 gövde ve 6 bağımsız eşya planlandı. Her PNG tek nesne, beyaz zemin, gölgesiz nötr ışık, yaklaşık yüzde 10 pay ve ortografiye yakın 45 derece gerektirir. Gövde göğüs hizasında, boş ellerle A pozunda olmalı. Eş parçalar bir kez verilir. Oran kontrolü için 45 derece izdüşümünü aynı kamera açısındaki tasarım kutusuyla karşılaştırın. Yüzde 20 dışındaki sapmaları inceleyin.

Düzenlenebilir kaynak pafta.py içindeki data listesidir. Windows, Python ve ReportLab ile bu klasörde çalıştırıldığında PDF ve CSV dosyaları yenilenir. Referanslar ölçüye göre ölçeklenmemiştir. Ön ve yan kutular ile Knight boy çizgisi aynı ölçektedir.
