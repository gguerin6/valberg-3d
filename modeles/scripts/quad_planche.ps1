Add-Type -AssemblyName System.Drawing
$bmp=[Drawing.Bitmap]::new(1472,1050)
$g=[Drawing.Graphics]::FromImage($bmp);$g.Clear([Drawing.Color]::FromArgb(24,30,36));$g.TextRenderingHint='AntiAliasGridFit'
function Write-Title($s,$x,$y,$size,$col){
$f=[Drawing.Font]::new('Segoe UI Semibold',$size,[Drawing.GraphicsUnit]::Pixel)
$g.DrawString($s,$f,$col,$x,$y);$f.Dispose()
}
$g.InterpolationMode='HighQualityBicubic'
Write-Title 'VALBERG    /    QUAD UTILITAIRE' 18 12 35 ([Drawing.Brushes]::WhiteSmoke)
Write-Title '2,20 m     /     1,22 m     /     1,22 m' 1080 24 22 ([Drawing.Brushes]::Wheat)
$j=0
foreach($tag in '03_avant','03_arriere','profil','poste'){
$x=12+728*($j%2)
$y=66+486*[math]::Floor($j/2)
$im=[Drawing.Image]::FromFile("$pwd\rendus\quad_$tag.png")
$g.DrawImage($im,[Drawing.Rectangle]::new($x,$y,720,480));$im.Dispose()
$j++
}
$g.Dispose();$bmp.Save("$pwd\rendus\quad_planche.png",[Drawing.Imaging.ImageFormat]::Png);$bmp.Dispose()

