Add-Type -AssemblyName System.Drawing
$dir=(Resolve-Path rendus).Path
$keys='skis snowboard luge vtt baton'.Split(' ')
$labels='Skis alpins    /    1,70 m|Snowboard    /    1,56 m|Luge sur rail    /    1,05 m|VTT de descente    /    29 pouces|Bâton    /    1,20 m'.Split('|')
$tri='1 144    272|1 188    220|1 952    356|15 278    2 830|294    58'.Split('|')
$bmp=[Drawing.Bitmap]::new(2160,1560)
$g=[Drawing.Graphics]::FromImage($bmp)
$g.Clear([Drawing.Color]::FromArgb(19,25,30))
$g.TextRenderingHint='AntiAliasGridFit'
$g.InterpolationMode='HighQualityBicubic'
$title=[Drawing.Font]::new('Segoe UI Semibold',27)
$font=[Drawing.Font]::new('Segoe UI Semibold',18)
$meta=[Drawing.Font]::new('Consolas',13)
$g.DrawString('VALBERG    /    Matériel de glisse et VTT',$title,[Drawing.Brushes]::White,25,15)
$g.DrawString('04    /    TRIANGLES    /    LOD 0    LOD 1',$meta,[Drawing.Brushes]::LightSteelBlue,1662,30)
for($i=0;$i -lt 4;$i++){
$x=24+1248*($i%2)
$y=88+732*[math]::Floor($i/2)
$im=[Drawing.Image]::FromFile("$dir\$($keys[$i])_03_avant.png")
$g.DrawImage($im,$x,$y,864,635)
$im.Dispose()
$g.DrawString($labels[$i],$font,[Drawing.Brushes]::White,$x,($y+641))
$g.DrawString($keys[$i]+'.glb',$meta,[Drawing.Brushes]::LightSteelBlue,$x,($y+679))
$g.DrawString($tri[$i],$meta,[Drawing.Brushes]::LightSteelBlue,($x+680),($y+656))
}
$im=[Drawing.Image]::FromFile("$dir\baton_03_avant.png")
$g.DrawImage($im,[Drawing.Rectangle]::new(912,88,336,1367),[Drawing.Rectangle]::new(354,0,156,635),[Drawing.GraphicsUnit]::Pixel)
$im.Dispose()
$g.DrawString($labels[4],$font,[Drawing.Brushes]::White,914,1461)
$g.DrawString('baton.glb       294    58',$meta,[Drawing.Brushes]::LightSteelBlue,914,1499)
$bmp.Save("$dir\planche.png",[Drawing.Imaging.ImageFormat]::Png)
$g.Dispose();$bmp.Dispose()
$bmp=[Drawing.Bitmap]::new(1800,1325)
$g=[Drawing.Graphics]::FromImage($bmp)
$g.InterpolationMode='HighQualityBicubic'
$j=0
foreach($tag in '03_avant','03_arriere','03_detail','LOD0','LOD1'){
for($i=0;$i -lt 5;$i++){
$im=[Drawing.Image]::FromFile("$dir\$($keys[$i])_$tag.png")
$g.DrawImage($im,(360*$i),(265*$j),360,265)
$im.Dispose()
}
$j++
}
$bmp.Save("$dir\lot4_revue.png",[Drawing.Imaging.ImageFormat]::Png)
$g.Dispose();$bmp.Dispose()
