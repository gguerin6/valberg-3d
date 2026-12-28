Add-Type -AssemblyName System.Drawing
$dir=(Resolve-Path rendus).Path
$keys='epicea_8 epicea_18 epicea_28 meleze_8 meleze_18 meleze_28 epicea_mort'.Split(' ')
$labels='Épicéa    8 m|Épicéa    18 m|Épicéa    28 m|Mélèze    8 m|Mélèze    18 m|Mélèze    28 m|Épicéa mort    15 m'.Split('|')
$bmp=[Drawing.Bitmap]::new(2000,1200)
$g=[Drawing.Graphics]::FromImage($bmp)
$g.Clear([Drawing.Color]::FromArgb(19,25,30))
$g.TextRenderingHint='AntiAliasGridFit'
$g.InterpolationMode='HighQualityBicubic'
$title=[Drawing.Font]::new('Segoe UI Semibold',27)
$font=[Drawing.Font]::new('Segoe UI Semibold',18)
$meta=[Drawing.Font]::new('Consolas',13)
$g.DrawString('VALBERG    /    Arbres des Alpes du Sud',$title,[Drawing.Brushes]::White,25,15)
$g.DrawString('05    /    ÉTÉ    /    ÉCHELLES VARIABLES',$meta,[Drawing.Brushes]::LightSteelBlue,1512,30)

function Draw-Arbre($n,$tag,$x,$y,$w,$h){
$im=[Drawing.Image]::FromFile("$dir\$($keys[$n])_$tag.png")
$g.DrawImage($im,[int]$x,[int]$y,[int]$w,[int]$h)
$im.Dispose()
}
for($i=0;$i -lt 7;$i++){
$x=20+280*$i
Draw-Arbre $i '03_avant' $x 86 280 510
$g.DrawString($labels[$i],$font,[Drawing.Brushes]::White,$x,607)
$g.DrawString($keys[$i]+'.glb',$meta,[Drawing.Brushes]::LightSteelBlue,$x,643)
}
foreach($j in 0,1){
$x=20+990*$j
$g.DrawString(@('Mélèzes    /    Automne','Mélèzes    /    Hiver')[$j],$font,[Drawing.Brushes]::White,$x,698)
for($i=3;$i -lt 6;$i++){
Draw-Arbre $i @('automne','hiver')[$j] ($x+118+245*($i-3)) 745 245 446
}
}
$bmp.Save("$dir\planche.png",[Drawing.Imaging.ImageFormat]::Png)
$g.Dispose();$bmp.Dispose()
foreach($mode in 0,1){
$tags=if($mode -eq 0){'03_avant','03_arriere','03_detail','distance1','distance2','distance3'}else{'LOD0','LOD1','LOD2','LOD3'}
$bmp=[Drawing.Bitmap]::new(1080,(258*$tags.Count))
$g=[Drawing.Graphics]::FromImage($bmp)
$g.Clear([Drawing.Color]::FromArgb(19,25,30))
$g.InterpolationMode='HighQualityBicubic'
$j=0
foreach($tag in $tags){
$im=[Drawing.Image]::FromFile("$dir\arbres_$tag.png")
$g.DrawImage($im,100,($j*258),980,255)
$lab=if($mode -eq 0){@('LOD0','Dos','Détail','LOD1','LOD2','LOD3')[$j]}else{$tag}
$g.DrawString($lab,$meta,[Drawing.Brushes]::White,12,(119+258*$j))
$im.Dispose();$j++
}
$bmp.Save("$dir\lot5_revue$mode.png",[Drawing.Imaging.ImageFormat]::Png)
$g.Dispose();$bmp.Dispose()
}
