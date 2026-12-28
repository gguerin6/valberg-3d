Add-Type -AssemblyName System.Drawing
$bmp=[Drawing.Bitmap]::new(2100,1638)
$g=[Drawing.Graphics]::FromImage($bmp)
$g.Clear([Drawing.Color]::FromArgb(22,29,37))
$g.InterpolationMode='HighQualityBicubic'
$g.TextRenderingHint='AntiAliasGridFit'
function Write-Caption ($caption,$x,$y,$size,$color) {
 $font=[Drawing.Font]::new('Segoe UI Semibold',$size,[Drawing.GraphicsUnit]::Pixel)
 $brush=[Drawing.SolidBrush]::new([Drawing.ColorTranslator]::FromHtml($color))
 $g.DrawString($caption,$font,$brush,$x,$y)
 $brush.Dispose()
 $font.Dispose()
}
function Add-Frame ($name,$x,$y,$w,$h) {
 $im=[Drawing.Image]::FromFile("$pwd\rendus\$name.png")
 $g.DrawImage($im,[Drawing.Rectangle]::new($x,$y,$w,$h))
 $im.Dispose()
}

Write-Caption 'VALBERG   /   VÉHICULES ET TERRASSES' 24 20 40 '#f9f8f2'
Write-Caption '11    •    RENDUS DES GLB' 1722 31 25 '#F3BE6D'
Write-Caption '01    Parc de la station à échelle commune' 27 94 28 '#efc175'
Add-Frame 'lot11_vehicules' 30 142 2040 324
Write-Caption 'Compacte     •     Citadine     •     Fourgon     •     Navette     •     Tracteur     •     Chasse-neige     •     Dameuse' 28 481 25 '#EAF0F5'
$i=0
foreach($name in 'compacte','navette','tracteur','chasse_neige','dameuse'){
 $x=30+410*$i
 Add-Frame ($name+'_03_avant') $x 559 400 267
 Write-Caption $name $x 837 25 '#ffffff'
 $i++
}
Write-Caption '02    Terrasse de deux tables' 28 913 28 '#efc175'
Add-Frame 'lot11_terrasse' 30 969 1099 628
$i=0
foreach($name in 'table_terrasse','chaise_terrasse','parasol'){
 $x=1144+310*$i
 Add-Frame ($name+'_03_avant') $x 969 304 203
 Write-Caption $name $x 1184 22 '#ffffff'
 Add-Frame ($name+'_03_gros_plan') $x 1241 304 203
 $i++
}
Write-Caption 'Détails du plateau, des lattes et des baleines' 1142 1460 25 '#c0c9cd'
$g.Dispose()
$bmp.Save("$pwd\rendus\lot11_planche.png",[Drawing.Imaging.ImageFormat]::Png)
$bmp.Dispose()

