Add-Type -AssemblyName System.Drawing
$bmp=[Drawing.Bitmap]::new(1936,1820)
$g=[Drawing.Graphics]::FromImage($bmp);$g.Clear([Drawing.Color]::FromArgb(24,30,36));$g.TextRenderingHint='AntiAliasGridFit'
function Write-Title($s,$x,$y,$size,$col){
$f=[Drawing.Font]::new('Segoe UI Semibold',$size,[Drawing.GraphicsUnit]::Pixel)
$g.DrawString($s,$f,$col,$x,$y);$f.Dispose()
}
Write-Title 'VALBERG    /    ATTELAGES' 24 16 40 ([Drawing.Brushes]::WhiteSmoke)
Write-Title 'APERÇU EN SITUATION' 1275 32 23 ([Drawing.Brushes]::Wheat)
$j=0
foreach($name in 'traineau_secours','remorque_quad','benne_agricole'){
$y=83+575*$j
$t=@('01    TRAÎNEAU DE SECOURS    /    MOTONEIGE','02    REMORQUE GRILLAGÉE    /    QUAD','03    BENNE À DEUX ESSIEUX    /    TRACTEUR ALPIN')[$j]
Write-Title $t 23 $y 23 ([Drawing.Brushes]::Wheat)
$x=20
foreach($tag in '03_avant','attelage'){
$im=[Drawing.Image]::FromFile("$pwd\rendus\${name}_$tag.png")
if($tag -eq "attelage"){$g.DrawImage($im,[Drawing.Rectangle]::new($x,($y+39),1110,514))}else{$g.DrawImage($im,[Drawing.Rectangle]::new($x,($y+39),771,514))};$im.Dispose();$x+=785
}
$j++
}
$g.Dispose();$bmp.Save("$pwd\rendus\attelage_vehicules.png",[Drawing.Imaging.ImageFormat]::Png);$bmp.Dispose()

Add-Type -AssemblyName System.Drawing
$bmp=[Drawing.Bitmap]::new(1152,1792)
$g=[Drawing.Graphics]::FromImage($bmp);$g.InterpolationMode='HighQualityBicubic'
$j=0
foreach($tag in '03_arriere','profil','liaison','03_gros_plan','LOD0','LOD1','LOD2'){
$x=0
foreach($name in 'traineau_secours','remorque_quad','benne_agricole'){
$im=[Drawing.Image]::FromFile("$pwd\rendus\${name}_$tag.png")
$g.DrawImage($im,[Drawing.Rectangle]::new($x,$j,384,256));$im.Dispose();$x+=384
}
$j+=256
}
$g.Dispose();$bmp.Save("$pwd\rendus\attelage_controle.png",[Drawing.Imaging.ImageFormat]::Png);$bmp.Dispose()

