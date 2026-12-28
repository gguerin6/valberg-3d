Add-Type -AssemblyName System.Drawing
$folder=(Resolve-Path rendus).Path
$names='volet_barres volet_lames fenetre porte_fenetre porte_entree porte_garage balcon_bois balcon_poteau balcon_fer console_bois cheminee_pierre cheminee_enduite conduit_inox fenetre_toit arret_neige gouttiere descente parabole lanterne tas_bois'.Split(' ')
$bmp=[Drawing.Bitmap]::new(1750,1680)
$g=[Drawing.Graphics]::FromImage($bmp)
$g.Clear([Drawing.Color]::FromArgb(24,30,34))
$g.TextRenderingHint='AntiAliasGridFit'
$g.InterpolationMode='HighQualityBicubic'
$font=[Drawing.Font]::new('Consolas',14)
$title=[Drawing.Font]::new('Segoe UI',23,[Drawing.FontStyle]::Bold)
$cream=[Drawing.Brushes]::FloralWhite
$accent=[Drawing.Brushes]::BurlyWood
$g.DrawString('Valberg, Beuil et Péone   /   Façades et toits',$title,$cream,27,22)
$g.DrawString('LOT 09    •    GLB    /    LOD 0',$font,$accent,1350,38)
for($i=0;$i -lt 20;$i++){
 $x=25+342*($i%5)
 $y=96+395*[int][math]::Floor($i/5)
 $im=[Drawing.Image]::FromFile("$folder\$($names[$i])_03_avant.png")
 $g.DrawImage($im,[Drawing.Rectangle]::new($x,$y,332,332))
 $im.Dispose()
 $g.DrawString(('{0:00}' -f ($i+1)),$font,$accent,$x,($y+343))
 $g.DrawString($names[$i],$font,$cream,($x+39),($y+343))
}
$g.Dispose()
$bmp.Save("$folder\planche.png",[Drawing.Imaging.ImageFormat]::Png)
$bmp.Dispose()
