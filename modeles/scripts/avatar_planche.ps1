Add-Type -AssemblyName System.Drawing
$dir=(Resolve-Path rendus).Path
$keys='ski moto cross rando'.Split(' ')
$labels='Ski alpin|Route|Motocross|Randonnée'.Split('|')
$tri=foreach($key in $keys){
$line=Get-Content rendus/controle7.txt | Where-Object {$_ -match "personnage_$key "}
([regex]::Matches($line,'LOD\d (\d+) tri') | ForEach-Object {$_.Groups[1].Value}) -join '   /   '
}
function New-CanvasAvatar($w,$h){
$script:bmp=[Drawing.Bitmap]::new($w,$h)
$script:g=[Drawing.Graphics]::FromImage($bmp)
$g.Clear([Drawing.Color]::FromArgb(19,25,30))
$g.TextRenderingHint='AntiAliasGridFit'
$g.InterpolationMode='HighQualityBicubic'
}
function Show-AvatarImage($n,$x,$y,$w,$h){
$im=[Drawing.Image]::FromFile("$dir\$n.png")
$g.DrawImage($im,[int]$x,[int]$y,[int]$w,[int]$h)
$im.Dispose()
}
function Save-AvatarBoard($name){
$bmp.Save("$dir\$name.png",[Drawing.Imaging.ImageFormat]::Png)
$g.Dispose();$bmp.Dispose()
}
$title=[Drawing.Font]::new('Segoe UI Semibold',27)
$font=[Drawing.Font]::new('Segoe UI Semibold',18)
$meta=[Drawing.Font]::new('Consolas',13)
New-CanvasAvatar 1910 1410
$g.DrawString('VALBERG    /    Personnage articulé',$title,[Drawing.Brushes]::White,25,15)
$g.DrawString('07    /    TRIANGLES    /    LOD 0    LOD 1    LOD 2',$meta,[Drawing.Brushes]::LightSteelBlue,1332,30)
Show-AvatarImage 'avatar_03_avant' 25 86 1860 720
for($i=0;$i -lt 4;$i++){
$x=25+465*$i
$g.DrawString($labels[$i],$font,[Drawing.Brushes]::White,$x,818)
$g.DrawString($tri[$i],$meta,[Drawing.Brushes]::LightSteelBlue,$x,857)
Show-AvatarImage "personnage_$($keys[$i])_03_detail" ($x+7) 897 451 504
}
Save-AvatarBoard 'planche'
New-CanvasAvatar 1680 990
$j=0
foreach($tag in '03_arriere','distance1','distance2','LOD0','LOD1','LOD2'){
Show-AvatarImage "avatar_$tag" (840*($j%2)) (330*[math]::Floor($j/2)) 840 326
$j++
}
Save-AvatarBoard 'lot7_revue'
New-CanvasAvatar 1360 1270
$g.DrawString('Ski alpin',$font,[Drawing.Brushes]::White,20,13)
$g.DrawString('Moto    /    Gabarit de conduite',$font,[Drawing.Brushes]::White,692,13)
Show-AvatarImage 'avatar_essai_ski' 20 57 650 728
Show-AvatarImage 'avatar_essai_moto' 690 57 650 728
$g.DrawString('Essai de flexion à 120°    /    Hanches, genoux et coudes',$font,[Drawing.Brushes]::White,20,801)
Show-AvatarImage 'avatar_essai_flex' 20 859 1320 370
Save-AvatarBoard 'lot7_poses'
New-CanvasAvatar 1540 1305
$g.DrawString('07    /    Visage et mains',$title,[Drawing.Brushes]::White,20,10)
$j=0
foreach($tag in 'face0','troisquarts','profil','nuque','dosmain','paume'){
Show-AvatarImage "avatar_$tag" (10+380*($j%4)) (70+420*[math]::Floor($j/4)) 375 413
$j++
}
Show-AvatarImage 'lot7_reference_v2/rendus/avatar_03_main' 770 490 375 413
Show-AvatarImage 'avatar_03_main' 1150 490 375 413
$g.DrawString('Avant',$font,[Drawing.Brushes]::Black,780,496)
$g.DrawString('Après',$font,[Drawing.Brushes]::Black,1160,496)
for($i=0;$i -lt 4;$i++){Show-AvatarImage "avatar_plis_personnage_$($keys[$i])" (10+380*$i) 910 375 392}
Save-AvatarBoard 'lot7_details'
New-CanvasAvatar 1080 970
$g.DrawString('Avant',$font,[Drawing.Brushes]::White,10,7)
$g.DrawString('Après',$font,[Drawing.Brushes]::White,550,7)
foreach($i in 0,1){
$prefix=if($i -eq 0){'lot7_reference_v2/rendus/'}else{''}
Show-AvatarImage "$($prefix)avatar_03_detail_personnage_rando" (5+540*$i) 48 530 593
Show-AvatarImage "$($prefix)avatar_03_main" (5+540*$i) 646 237 320
Show-AvatarImage "$($prefix)avatar_03_detail_personnage_ski" (247+540*$i) 646 286 320
}
Save-AvatarBoard 'lot7_comparaison'
