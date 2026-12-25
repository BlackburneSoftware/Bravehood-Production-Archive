$ErrorActionPreference='Stop'
Add-Type -AssemblyName System.Drawing
Add-Type -ReferencedAssemblies System.Drawing.Common,System.Private.Windows.GdiPlus,System.Drawing.Primitives,System.Private.Windows.Core,System.Runtime.InteropServices -TypeDefinition @"
using System;
using System.Drawing;
using System.Drawing.Imaging;
using System.Runtime.InteropServices;
public class WhiteExport {
 public static string Run(string src,string dest){
 using(var im=new Bitmap(src)){
 int w=im.Width,h=im.Height,l=w,t=h,r=0,b=0;
 var z=im.LockBits(new Rectangle(0,0,w,h),ImageLockMode.ReadOnly,PixelFormat.Format32bppArgb);
 int[] a=new int[w*h];Marshal.Copy(z.Scan0,a,0,a.Length);im.UnlockBits(z);
 for(int j=0;j<a.Length;j++){
 int c=a[j],x=j%w,y=j/w;
 if((c&255)>=245 && ((c>>8)&255)>=245 && ((c>>16)&255)>=245){a[j]=-1;continue;}
 l=Math.Min(l,x);r=Math.Max(r,x);t=Math.Min(t,y);b=Math.Max(b,y);
 }
 int dx=r-l+1,dy=b-t+1,px=(int)Math.Ceiling(dx/8.0),py=(int)Math.Ceiling(dy/8.0);
 int W=dx+2*px,H=dy+2*py;
 int[] o=new int[W*H];for(int j=0;j<o.Length;j++)o[j]=-1;
 for(int y=0;y<dy;y++)Array.Copy(a,(y+t)*w+l,o,(y+py)*W+px,dx);
 using(var output=new Bitmap(W,H,PixelFormat.Format32bppArgb)){
 var q=output.LockBits(new Rectangle(0,0,W,H),ImageLockMode.WriteOnly,PixelFormat.Format32bppArgb);
 Marshal.Copy(o,0,q.Scan0,o.Length);output.UnlockBits(q);output.Save(dest,ImageFormat.Png);}
 using(var check=new Bitmap(dest)){
 var p=check.LockBits(new Rectangle(0,0,W,H),ImageLockMode.ReadOnly,PixelFormat.Format32bppArgb);
 int[] v=new int[W*H];Marshal.Copy(p.Scan0,v,0,v.Length);check.UnlockBits(p);
 for(int j=0;j<v.Length;j++)if(v[j]!=o[j])throw new Exception("Export mismatch");
 }
 return W+";"+H+";"+px+";"+py+";#FFFFFF";
 }}
}
"@
$report=@('PNG;Width;Height;LeftRight;TopBottom;Background')
foreach($f in Get-ChildItem C*/v004/Tripo/*.png){
 $src=Join-Path $f.Directory.Parent.FullName ('Source/Raw_'+$f.Name)
 if(!(Test-Path -LiteralPath $src)){Copy-Item -LiteralPath $f.FullName -Destination $src}
 $report+=($f.Name+';'+[WhiteExport]::Run($src,$f.FullName))
}
$report | Set-Content QA.csv -Encoding utf8
$report


