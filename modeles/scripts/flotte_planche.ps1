Add-Type -AssemblyName System.Drawing
$bmp=[Drawing.Bitmap]::new(1840,1276)
$g=[Drawing.Graphics]::FromImage($bmp);$g.Clear([Drawing.Color]::FromArgb(24,30,36));$g.TextRenderingHint='AntiAliasGridFit'
function Write-Title($s,$x,$y,$size,$col){
$f=[Drawing.Font]::new('Segoe UI Semibold',$size,[Drawing.GraphicsUnit]::Pixel)
$g.DrawString($s,$f,$col,$x,$y);$f.Dispose()
}
Write-Title 'VALBERG    /    VÉHICULES' 24 16 40 ([Drawing.Brushes]::WhiteSmoke)
Write-Title 'APERÇU DES TEINTES EN STUDIO' 1275 32 23 ([Drawing.Brushes]::Wheat)
$j=0
foreach($name in 'r5_electrique','duster_iii','model_3'){
$y=83+396*$j
$t=@('01    RENAULT 5 E-TECH    /    3,922 m','02    DACIA DUSTER III    /    4,343 m','03    TESLA MODEL 3 HIGHLAND    /    4,720 m')[$j]
Write-Title $t 23 $y 23 ([Drawing.Brushes]::Wheat)
$x=20
foreach($tag in 'teinte_0','teinte_1','teinte_2'){
$im=[Drawing.Image]::FromFile("$pwd\rendus\${name}_$tag.png")
$g.DrawImage($im,[Drawing.Rectangle]::new($x,($y+39),596,335));$im.Dispose();$x+=602
}
$j++
}
$g.Dispose();$bmp.Save("$pwd\rendus\flotte_vehicules.png",[Drawing.Imaging.ImageFormat]::Png);$bmp.Dispose()

