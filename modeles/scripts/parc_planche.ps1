Add-Type -AssemblyName System.Drawing
$bmp=[Drawing.Bitmap]::new(1840,1460)
$g=[Drawing.Graphics]::FromImage($bmp);$g.Clear([Drawing.Color]::FromArgb(24,30,36));$g.TextRenderingHint='AntiAliasGridFit'
function Write-Title($s,$x,$y,$size,$col){
$f=[Drawing.Font]::new('Segoe UI Semibold',$size,[Drawing.GraphicsUnit]::Pixel)
$g.DrawString($s,$f,$col,$x,$y);$f.Dispose()
}
Write-Title 'VALBERG    /    VÉHICULES' 24 16 40 ([Drawing.Brushes]::WhiteSmoke)
Write-Title 'CARROSSERIES AVANT MISE EN COULEUR' 1275 32 23 ([Drawing.Brushes]::Wheat)
$j=0
foreach($name in 'tout_terrain','pickup_double','coupe_sport'){
$y=83+455*$j
$t=@('01    TOUT-TERRAIN COURT     /     3,645 m','02    PICK-UP DOUBLE CABINE     /     5,37 m','03    COUPÉ SPORT     /     4,181 m')[$j]
Write-Title $t 23 $y 23 ([Drawing.Brushes]::Wheat)
$x=20
foreach($tag in '03_avant','03_arriere','03_gros_plan'){
$im=[Drawing.Image]::FromFile("$pwd\rendus\${name}_$tag.png")
$g.DrawImage($im,[Drawing.Rectangle]::new($x,($y+39),596,397));$im.Dispose();$x+=602
}
$j++
}
$g.Dispose();$bmp.Save("$pwd\rendus\parc_vehicules.png",[Drawing.Imaging.ImageFormat]::Png);$bmp.Dispose()

