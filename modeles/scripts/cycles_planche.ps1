Add-Type -AssemblyName System.Drawing
$bmp=[Drawing.Bitmap]::new(1840,1045)
$g=[Drawing.Graphics]::FromImage($bmp);$g.Clear([Drawing.Color]::FromArgb(24,30,36));$g.TextRenderingHint='AntiAliasGridFit'
function Write-Title($s,$x,$y,$size,$col){
$f=[Drawing.Font]::new('Segoe UI Semibold',$size,[Drawing.GraphicsUnit]::Pixel)
$g.DrawString($s,$f,$col,$x,$y);$f.Dispose()
}
$g.InterpolationMode='HighQualityBicubic'
Write-Title 'VALBERG    /    VÉLOS' 20 12 38 ([Drawing.Brushes]::WhiteSmoke)
Write-Title 'VUES DES GLB RÉIMPORTÉS' 1470 24 22 ([Drawing.Brushes]::Wheat)
$j=0
foreach($name in 'velo_route','velo_gravel','velo_ville'){
$x=20+603*$j
$t=@('01    ROUTE    /    Jantes hautes','02    GRAVEL    /    Sacoche de cadre','03    VILLE    /    Cadre ouvert')[$j]
Write-Title $t $x 78 24 ([Drawing.Brushes]::Wheat)
$y=122
foreach($tag in '03_avant','03_arriere'){
$im=[Drawing.Image]::FromFile("$pwd\rendus\$($name)_$tag.png")
$g.DrawImage($im,[Drawing.Rectangle]::new($x,$y,594,437));$im.Dispose();$y+=446
}
$j++
}
$g.Dispose();$bmp.Save("$pwd\rendus\cycles_planche.png",[Drawing.Imaging.ImageFormat]::Png);$bmp.Dispose()
Add-Type -AssemblyName System.Drawing
$bmp=[Drawing.Bitmap]::new(1080,795)
$g=[Drawing.Graphics]::FromImage($bmp);$g.InterpolationMode='HighQualityBicubic'
$j=0
foreach($tag in '03_detail','LOD0','LOD1'){
$x=0
foreach($name in 'velo_route','velo_gravel','velo_ville'){
$im=[Drawing.Image]::FromFile("$pwd\rendus\${name}_$tag.png")
$g.DrawImage($im,[Drawing.Rectangle]::new($x,$j,360,265));$im.Dispose();$x+=360
}
$j+=265
}
$g.Dispose();$bmp.Save("$pwd\rendus\cycles_controle.png",[Drawing.Imaging.ImageFormat]::Png);$bmp.Dispose()

