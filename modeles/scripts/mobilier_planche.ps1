Add-Type -AssemblyName System.Drawing
$folder=(Resolve-Path rendus).Path
$names='barriere_bois conteneur_grand conteneur_petit colonne_tri jardiniere_bois bac_lavande tronc_creuse corbeille_bois panneau_info mat_directionnel poteau_incendie boite_lettres table_pique_nique abribus_bois'.Split(' ')
$bmp=[Drawing.Bitmap]::new(1750,1290)
$g=[Drawing.Graphics]::FromImage($bmp)
$g.Clear([Drawing.Color]::FromArgb(24,30,34))
$g.TextRenderingHint='AntiAliasGridFit'
$g.InterpolationMode='HighQualityBicubic'
$font=[Drawing.Font]::new('Consolas',14)
$title=[Drawing.Font]::new('Segoe UI',23,[Drawing.FontStyle]::Bold)
$cream=[Drawing.Brushes]::FloralWhite
$accent=[Drawing.Brushes]::BurlyWood
$g.DrawString('Valberg et Beuil   /   Mobilier public',$title,$cream,27,22)
$g.DrawString('LOT 08    •    GLB    /    LOD 0',$font,$accent,1350,38)
for($i=0;$i -lt 14;$i++){
 $x=25+342*($i%5)
 $y=96+395*[int][math]::Floor($i/5)
 $im=[Drawing.Image]::FromFile("$folder\$($names[$i])_03_avant.png")
 $g.DrawImage($im,[Drawing.Rectangle]::new($x,$y,332,332))
 $im.Dispose()
 $g.DrawString(('{0:00}' -f ($i+1)),$font,$accent,$x,($y+343))
 $g.DrawString($names[$i],$font,$cream,($x+39),($y+343))
}
$g.DrawString('14 objets',$title,$cream,1420,982)
$g.DrawString("3 niveaux de détail`n2 planches de textures`n1 matériau par objet",$font,$accent,1422,1047)
$g.Dispose()
$bmp.Save("$folder\planche.png",[Drawing.Imaging.ImageFormat]::Png)
$bmp.Dispose()
