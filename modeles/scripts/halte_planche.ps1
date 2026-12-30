Add-Type -AssemblyName System.Drawing
$bmp=[Drawing.Bitmap]::new(1360,750)
$g=[Drawing.Graphics]::FromImage($bmp);$g.Clear([Drawing.Color]::FromArgb(24,30,36));$g.TextRenderingHint='AntiAliasGridFit'
function Write-Title($s,$x,$y,$size,$col){
$f=[Drawing.Font]::new('Segoe UI Semibold',$size,[Drawing.GraphicsUnit]::Pixel)
$g.DrawString($s,$f,$col,$x,$y);$f.Dispose()
}
$g.InterpolationMode='HighQualityBicubic'
Write-Title 'VALBERG    /    HALTE VÉLO ET BELVÉDÈRE' 18 12 36 ([Drawing.Brushes]::WhiteSmoke)

function Add-Photo($n,$x,$y,$w,$h){
$im=[Drawing.Image]::FromFile("$pwd/rendus/$n.png")
$g.DrawImage($im,[Drawing.Rectangle]::new($x,$y,$w,$h));$im.Dispose()
}
$labels=@('Arceau vélo','Pompe publique','Station de réparation','Fontaine à gourde','Chaise longue','Jumelles panoramiques')
$j=0
foreach($name in 'arceau_velo','pompe_velo','atelier_velo','fontaine_gourde','bain_soleil','jumelles_panorama'){
$x=18+444*($j%3)
$y=75+334*[Math]::Floor($j/3)
Add-Photo "$($name)_03_avant" $x $y 432 288
Write-Title $labels[$j] $x ($y+291) 21 ([Drawing.Brushes]::Wheat)
$j++
}
$g.Dispose();$bmp.Save("$pwd/rendus/halte_planche.png",[Drawing.Imaging.ImageFormat]::Png);$bmp.Dispose()
Add-Type -AssemblyName System.Drawing
$bmp=[Drawing.Bitmap]::new(1320,1060)
$g=[Drawing.Graphics]::FromImage($bmp);$g.Clear([Drawing.Color]::FromArgb(24,30,36));$g.TextRenderingHint='AntiAliasGridFit'
function Write-Title($s,$x,$y,$size,$col){
$f=[Drawing.Font]::new('Segoe UI Semibold',$size,[Drawing.GraphicsUnit]::Pixel)
$g.DrawString($s,$f,$col,$x,$y);$f.Dispose()
}
$g.InterpolationMode='HighQualityBicubic'
function Add-Photo($n,$x,$y,$w,$h){
$im=[Drawing.Image]::FromFile("$pwd/rendus/$n.png")
$g.DrawImage($im,[Drawing.Rectangle]::new($x,$y,$w,$h));$im.Dispose()
}
$i=0
foreach($name in 'arceau_velo','pompe_velo','atelier_velo','fontaine_gourde','bain_soleil','jumelles_panorama'){
$j=0
foreach($tag in '03_arriere','03_gros_plan','LOD0','LOD1','LOD2'){
Add-Photo "$($name)_$tag" ($j*264) ($i*176) 263 175
$j++
}
$i++
}
$g.Dispose();$bmp.Save("$pwd/rendus/halte_controle.png",[Drawing.Imaging.ImageFormat]::Png);$bmp.Dispose()
