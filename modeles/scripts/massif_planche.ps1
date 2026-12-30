Add-Type -AssemblyName System.Drawing
$bmp=[Drawing.Bitmap]::new(1840,1456)
$g=[Drawing.Graphics]::FromImage($bmp);$g.Clear([Drawing.Color]::FromArgb(24,30,36));$g.TextRenderingHint='AntiAliasGridFit'
function Write-Title($s,$x,$y,$size,$col){
$f=[Drawing.Font]::new('Segoe UI Semibold',$size,[Drawing.GraphicsUnit]::Pixel)
$g.DrawString($s,$f,$col,$x,$y);$f.Dispose()
}
Write-Title 'VALBERG    /    VÉHICULES' 24 16 40 ([Drawing.Brushes]::WhiteSmoke)
Write-Title 'VÉHICULES DE MONTAGNE' 1275 32 23 ([Drawing.Brushes]::Wheat)
$j=0
foreach($name in 'motoneige','tracteur_chargeur','tracteur_alpin'){
$y=83+456*$j
$t=@('01    MOTONEIGE    /    3,27 m','02    TRACTEUR À CHARGEUR FRONTAL    /    5,92 m','03    TRACTEUR ALPIN    /    3,44 m')[$j]
Write-Title $t 23 $y 23 ([Drawing.Brushes]::Wheat)
$x=20
foreach($tag in '03_avant','03_arriere','profil'){
$im=[Drawing.Image]::FromFile("$pwd\rendus\${name}_$tag.png")
$g.DrawImage($im,[Drawing.Rectangle]::new($x,($y+39),596,397));$im.Dispose();$x+=602
}
$j++
}
$g.Dispose();$bmp.Save("$pwd\rendus\massif_vehicules.png",[Drawing.Imaging.ImageFormat]::Png);$bmp.Dispose()

Add-Type -AssemblyName System.Drawing
$bmp=[Drawing.Bitmap]::new(1152,1024)
$g=[Drawing.Graphics]::FromImage($bmp);$g.InterpolationMode='HighQualityBicubic'
$j=0
foreach($tag in '03_gros_plan','LOD0','LOD1','LOD2'){
$x=0
foreach($name in 'motoneige','tracteur_chargeur','tracteur_alpin'){
$im=[Drawing.Image]::FromFile("$pwd\rendus\${name}_$tag.png")
$g.DrawImage($im,[Drawing.Rectangle]::new($x,$j,384,256));$im.Dispose();$x+=384
}
$j+=256
}
$g.Dispose();$bmp.Save("$pwd\rendus\massif_controle.png",[Drawing.Imaging.ImageFormat]::Png);$bmp.Dispose()

