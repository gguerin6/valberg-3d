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
$ErrorActionPreference='Stop'
function New-ComparisonBoard($slug,$cols,$tags,$w,$h){
$step=$w+6
New-CanvasAvatar ($cols.Count*$step+22) (2*$h+144)
foreach($row in 0,1){
$y=14+$row*($h+65)
$label=if($row){'APRÈS'}else{'AVANT'}
$brush=if($row){[Drawing.Brushes]::PaleTurquoise}else{[Drawing.Brushes]::LightSteelBlue}
for($i=0;$i -lt $cols.Count;$i++){
$x=14+$step*$i
$g.DrawString("$label    /    $($cols[$i])",$font,$brush,$x,$y)
$tag=$tags[$i]
$path=if($row){"avatar_$tag"}else{"lot7_reference_v2/rendus/avatar_$tag"}
if($tag -eq '03_main'){
$im=[Drawing.Image]::FromFile("$dir\$path.png")
$g.DrawImage($im,[Drawing.Rectangle]::new($x,($y+43),$w,$h),[Drawing.Rectangle]::new(0,83,510,561),[Drawing.GraphicsUnit]::Pixel)
$im.Dispose()
}else{Show-AvatarImage $path $x ($y+43) $w $h}
}
}
Save-AvatarBoard "lot7_avant_apres_$slug"
}
New-ComparisonBoard 'visage' @('Face','Trois quarts','Profil') @('face0','troisquarts','profil') 384 422
New-ComparisonBoard 'mains' @('Dos','Paume','Trois quarts') @('dosmain','paume','03_main') 384 422
New-ComparisonBoard 'plis' $labels @('plis_personnage_ski','plis_personnage_moto','plis_personnage_cross','plis_personnage_rando') 400 440
New-ComparisonBoard 'corps' @('Ski alpin                    /                    Moto                    /                    Motocross                    /                    Randonnée') @('03_avant') 1860 720
New-ComparisonBoard 'dos' @('Vue arrière') @('03_arriere') 1400 542
New-ComparisonBoard 'poses' @('Ski alpin','Moto') @('essai_ski','essai_moto') 650 728

