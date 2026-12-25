Add-Type -AssemblyName System.Drawing
foreach($f in Get-ChildItem "$PSScriptRoot/Kaynak/E0*.png"){
$dir=Join-Path $PSScriptRoot ($f.Name.Substring(0,3)+'_v002')
[IO.Directory]::CreateDirectory("$dir/PNG") | Out-Null
$s=[Drawing.Bitmap]::new($f.FullName)
$rect=[Drawing.Rectangle]::new(0,0,$s.Width,$s.Height)
$b=$s.LockBits($rect,3,[Drawing.Imaging.PixelFormat]::Format32bppArgb)
$a=[byte[]]::new($b.Stride*$s.Height)
[Runtime.InteropServices.Marshal]::Copy($b.Scan0,$a,0,$a.Length)
$l=$s.Width;$t=$s.Height;$r=$u=0
for($y=0;$y -lt $s.Height;$y++){
for($x=0;$x -lt $s.Width;$x++){
$i=$y*$b.Stride+4*$x
if($a[$i] -ge 246 -and $a[$i+1] -ge 246 -and $a[$i+2] -ge 246){$a[$i]=$a[$i+1]=$a[$i+2]=255}
else{if($x -lt $l){$l=$x};if($x -gt $r){$r=$x};if($y -lt $t){$t=$y};if($y -gt $u){$u=$y}}
}}
[Runtime.InteropServices.Marshal]::Copy($a,0,$b.Scan0,$a.Length)
$s.UnlockBits($b)
$w=$r-$l+1;$h=$u-$t+1
$dx=[int]($w/8);$dy=[int]($h/8)
$out=[Drawing.Bitmap]::new(($w+2*$dx),($h+2*$dy))
$g=[Drawing.Graphics]::FromImage($out)
$g.Clear([Drawing.Color]::White)
$g.DrawImageUnscaled($s,($dx-$l),($dy-$t))
$out.Save("$dir/PNG/$($f.Name)",[Drawing.Imaging.ImageFormat]::Png)
"$($f.Name) $w $h"
$g.Dispose();$s.Dispose();$out.Dispose()
}
