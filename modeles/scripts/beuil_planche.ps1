Add-Type -AssemblyName System.Drawing
$folder=(Resolve-Path rendus).Path
$names='pave_beuil pierre_beuil bardeaux_beuil tole_rouillee rampe_bois_fer rampe_poteau muret_pierre marche_pierre arc_pierre chaine_angle porte_ancienne balcon_vieux debord_toit lanterne_potence applique_globe croix_passion'.Split(' ')
$bmp=[Drawing.Bitmap]::new(1408,1680)
$g=[Drawing.Graphics]::FromImage($bmp)
$g.Clear([Drawing.Color]::FromArgb(24,30,34))
$g.TextRenderingHint='AntiAliasGridFit'
$g.InterpolationMode='HighQualityBicubic'
$font=[Drawing.Font]::new('Consolas',14)
$title=[Drawing.Font]::new('Segoe UI',23,[Drawing.FontStyle]::Bold)
$cream=[Drawing.Brushes]::FloralWhite
$accent=[Drawing.Brushes]::BurlyWood
$g.DrawString('Beuil   /   Les ruelles du vieux village',$title,$cream,27,22)
$g.DrawString('LOT 10    /    4 SURFACES    +    12 PIÈCES',$font,$accent,887,38)
for($i=0;$i -lt 16;$i++){
 $x=25+342*($i%4)
 $y=96+395*[int][math]::Floor($i/4)
 $suffix=if($i -lt 4){"detail"}else{"03_avant"}
 $im=[Drawing.Image]::FromFile("$folder\$($names[$i])_$suffix.png")
 $g.DrawImage($im,[Drawing.Rectangle]::new($x,$y,332,332))
 $im.Dispose()
 $g.DrawString(('{0:00}' -f ($i+1)),$font,$accent,$x,($y+343))
 $g.DrawString($names[$i],$font,$cream,($x+39),($y+343))
}
$g.Dispose()
$bmp.Save("$folder\planche.png",[Drawing.Imaging.ImageFormat]::Png)
$bmp.Dispose()
