Add-Type -AssemblyName System.Drawing
$dir=(Resolve-Path rendus).Path
$keys='siege pylone gare_basse gare_haute'.Split(' ')
$labels='Siège quatre places|Pylône modulaire|Gare basse   /   Motrice|Gare haute   /   Retour'.Split('|')
$tri='2 260    528    80|3 288    784    120|11 868    2 354    396|10 184    1 830    368'.Split('|')
$bmp=[Drawing.Bitmap]::new(1800,1560)
$g=[Drawing.Graphics]::FromImage($bmp)
$g.Clear([Drawing.Color]::FromArgb(19,25,30))
$g.TextRenderingHint='AntiAliasGridFit'
$g.InterpolationMode='HighQualityBicubic'
$title=[Drawing.Font]::new('Segoe UI Semibold',27)
$font=[Drawing.Font]::new('Segoe UI Semibold',18)
$meta=[Drawing.Font]::new('Consolas',13)
$g.DrawString('VALBERG    /    Télésiège à pinces fixes',$title,[Drawing.Brushes]::White,25,15)
$g.DrawString('02    /    TRIANGLES PAR LOD    /    0    1    2',$meta,[Drawing.Brushes]::LightSteelBlue,1288,30)
for($i=0;$i -lt 4;$i++){
$x=24+888*($i%2)
$y=88+732*[math]::Floor($i/2)
$im=[Drawing.Image]::FromFile("$dir\$($keys[$i])_03_avant.png")
$g.DrawImage($im,$x,$y,864,635)
$im.Dispose()
$g.DrawString($labels[$i],$font,[Drawing.Brushes]::White,$x,($y+641))
$g.DrawString($keys[$i]+'.glb',$meta,[Drawing.Brushes]::LightSteelBlue,$x,($y+679))
$g.DrawString($tri[$i],$meta,[Drawing.Brushes]::LightSteelBlue,($x+605),($y+656))
}
$bmp.Save("$dir\planche.png",[Drawing.Imaging.ImageFormat]::Png)
$g.Dispose();$bmp.Dispose()
$bmp=[Drawing.Bitmap]::new(1600,1770)
$g=[Drawing.Graphics]::FromImage($bmp)
$g.InterpolationMode='HighQualityBicubic'
$j=0
foreach($tag in '03_avant','03_arriere','03_detail','LOD0','LOD1','LOD2'){
for($i=0;$i -lt 4;$i++){
$im=[Drawing.Image]::FromFile("$dir\$($keys[$i])_$tag.png")
$g.DrawImage($im,(400*$i),(295*$j),400,295)
$im.Dispose()
}
$j++
}
$bmp.Save("$dir\lot2_revue.png",[Drawing.Imaging.ImageFormat]::Png)
$g.Dispose();$bmp.Dispose()
