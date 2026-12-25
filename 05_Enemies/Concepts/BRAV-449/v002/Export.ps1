Add-Type -AssemblyName System.Drawing
foreach($key in 'Body','SampleVessel','ForearmGuard'){
 $src=[Drawing.Bitmap]::new("$PSScriptRoot/$key.png")
 $out=[Drawing.Bitmap]::new(2048,2048,[Drawing.Imaging.PixelFormat]::Format24bppRgb)
 $g=[Drawing.Graphics]::FromImage($out)
 $g.Clear([Drawing.Color]::White)
 $g.InterpolationMode='HighQualityBicubic'
 $size=@{Body=1760;SampleVessel=2100;ForearmGuard=1980}[$key]
 $x=(2048-$size)/2
 $y=$x+@{Body=10;SampleVessel=35;ForearmGuard=0}[$key]
 $attrs=[Drawing.Imaging.ImageAttributes]::new()
 $attrs.SetColorKey([Drawing.Color]::FromArgb(240,240,240),[Drawing.Color]::White)
 $g.DrawImage($src,[Drawing.Rectangle]::new($x,$y,$size,$size),0,0,$src.Width,$src.Height,[Drawing.GraphicsUnit]::Pixel,$attrs)
 $g.Dispose()
 $path="$PSScriptRoot/Tripo/BRAV-449_${key}_45.png"
 $out.Save($path,[Drawing.Imaging.ImageFormat]::Png)
 $out.Dispose()
 $test=[Drawing.Bitmap]::new($path)
 $hits=foreach($i in 0..2047){for($j=0;$j -lt 2048;$j+=10){if($test.GetPixel($j,$i).R -lt 220){$i;break}}}
 "$key $($src.Width) -> $($test.Width) x $($test.Height) top=$($hits[0]) bottom=$(2047-$hits[-1]) corner=$($test.GetPixel(0,0).Name)"
 $test.Dispose();$src.Dispose();$attrs.Dispose()
}
