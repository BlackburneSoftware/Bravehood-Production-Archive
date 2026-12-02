param([string]$Root = $PSScriptRoot)
$ErrorActionPreference = 'Stop'
Add-Type -AssemblyName System.Drawing
$source = [Drawing.Image]::FromFile((Join-Path $Root 'Mage_Kaynak.png'))
$bg = [Drawing.ColorTranslator]::FromHtml('#B2B5B9')
$ink = [Drawing.SolidBrush]::new([Drawing.ColorTranslator]::FromHtml('#24252D'))
$accent = [Drawing.SolidBrush]::new([Drawing.ColorTranslator]::FromHtml('#4F3548'))
$guide = [Drawing.Pen]::new([Drawing.ColorTranslator]::FromHtml('#757780'), 1)
$guide.DashStyle = 'Dash'
$leader = [Drawing.Pen]::new($accent.Color, 2)
$face = 'Segoe UI'
function Canvas($width,$height) {
    $bmp = [Drawing.Bitmap]::new($width,$height)
    $g = [Drawing.Graphics]::FromImage($bmp)
    $g.Clear($bg)
    $g.InterpolationMode = 'HighQualityBicubic'
    $g.SmoothingMode = 'AntiAlias'
    $g.TextRenderingHint = 'AntiAliasGridFit'
    $bmp,$g
}
function Label($g,$value,$x,$y,$size,$bold=$false) {
    $style = if ($bold) { 'Bold' } else { 'Regular' }
    $font = [Drawing.Font]::new($face,$size,$style,'Pixel')
    $g.DrawString($value,$font,$ink,[single]$x,[single]$y)
    $font.Dispose()
}
function Crop($g,$x,$y,$w,$h,$left,$top,$dw,$dh) {
    $g.DrawImage($source,[Drawing.Rectangle]::new($left,$top,$dw,$dh),$x,$y,$w,$h,[Drawing.GraphicsUnit]::Pixel)
}
function Mark($g,$value,$x,$y,$start,$toX,$toY) {
    Label $g $value $x $y 20 $true
    $g.DrawLine($leader,$start,($y+14),$toX,$toY)
    $g.FillEllipse($accent,($toX-4),($toY-4),8,8)
}
function Save($bmp,$g,$name) {
    $bmp.Save((Join-Path $Root "$name.png"),[Drawing.Imaging.ImageFormat]::Png)
    $g.Dispose()
    $bmp.Dispose()
}
$sets = @(
    @{ Name='Temel_Govde'; Title='Temel gövde'; Top=14; Height=451; Left=365; Right=923 },
    @{ Name='T1_Apprentice'; Title='T1 Apprentice'; Top=496; Height=489; Left=365; Right=923 }
)
$palette = @(
    @('Kömür moru','#554356'), @('Mat deri','#594034'), @('Eskitilmiş pirinç','#947145'),
    @('Koyu ahşap','#4B342C'), @('Saydam cam*','#C7C8C3')
)
foreach ($set in $sets) {
    $t1 = $set.Name -eq 'T1_Apprentice'
    $scale = 650.0 / $set.Height
    $w = [int](230 * $scale)
    $a = 490 - [int]($w/2)
    $b = 1030 - [int]($w/2)
    $plate,$g = Canvas 1600 950
    Label $g 'BRAVEHOOD  /  BRAV-436' 54 34 19 $true
    Label $g "Mage · $($set.Title)" 51 56 47 $true
    Label $g 'ÖN' 467 118 23 $true
    Label $g 'ARKA' 998 118 23 $true
    Label $g '1,65 m · 6,5 baş hedef oranı' 55 150 20
    Crop $g $set.Left $set.Top 230 $set.Height $a 155 $w 650
    Crop $g $set.Right $set.Top 230 $set.Height $b 155 $w 650

    if ($t1) {
        Crop $g 1208 493 84 494 1375 152 112 656
        Label $g 'ASA' 1403 118 23 $true
        Mark $g 'Pirinç alın bandı' 55 189 231 473 184
        Mark $g 'Omuz paneli' 55 267 185 424 286
        Mark $g 'Gövde / alt parça' 55 344 240 455 383
        Mark $g 'Kuşak tokası' 55 415 198 486 397
        Mark $g 'Şişe halkaları' 55 480 203 434 426
        Mark $g 'Cübbe katları' 55 607 203 461 586
        Mark $g 'Askı' 684 310 749 1035 335
        Mark $g 'Arka panel dikişi' 668 555 846 979 581
        Mark $g 'Etek açıklığı' 693 650 817 1028 518
        Mark $g 'Sönük cam mercek' 1173 239 1362 1446 265
        $x = 54
        foreach ($color in $palette) {
            $swatch = [Drawing.SolidBrush]::new([Drawing.ColorTranslator]::FromHtml($color[1]))
            $g.FillRectangle($swatch,$x,856,32,32)
            $swatch.Dispose()
            Label $g $color[0] ($x+43) 848 18 $true
            Label $g $color[1] ($x+43) 873 17
            $x += 282
        }
        Label $g '* Cam rengi, saydam malzemenin pafta üzerindeki gösterimidir.' 54 913 17
    } else {
        Mark $g 'Köşeli burun ve elmacık' 55 219 303 482 214
        Mark $g 'Omuz' 55 265 132 425 293
        Mark $g 'Dirsek' 55 386 131 401 390
        Mark $g 'Gövde / alt parça' 55 446 240 478 444
        Mark $g 'Bilek' 55 501 134 381 482
        Mark $g 'Diz' 55 606 107 450 604
        Mark $g 'Ayak bileği' 55 757 182 426 764
        Mark $g 'Kürek kemiği' 682 306 819 1014 318
        Mark $g 'Kalça' 681 467 751 1071 473
        for ($n=0; $n -le 6; $n++) {
            $y = 805 - 100*$n
            $g.DrawLine($guide,1250,$y,1326,$y)
            Label $g "$n" 1337 ($y-12) 18
        }
        $g.DrawLine($guide,1250,155,1326,155)
        Label $g '6,5' 1337 144 18
        Label $g 'Baş birimi' 1249 824 18
        Label $g 'Nötr A-pozu · ön ve arka ortografik görünüş' 53 872 22
    }
    $g.DrawLine($guide,310,806,1517,806)
    Save $plate $g "Mage_$($set.Name)_Pafta"
    foreach ($side in @('On','Arka')) {
        $view,$vg = Canvas 600 770
        $srcX = if ($side -eq 'On') { $set.Left } else { $set.Right }
        Crop $vg $srcX $set.Top 230 $set.Height (300-[int]($w/2)) 55 $w 650
        Save $view $vg "Mage_$($set.Name)_$side"
    }
}
$source.Dispose()


