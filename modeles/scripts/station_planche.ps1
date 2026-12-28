Add-Type -AssemblyName System.Drawing
$dir=(Resolve-Path rendus).Path
$keys='fourgon lampadaire glissiere glissiere_embout jalon balise_piste filet matelas_pylone perche_neige ventilateur_neige rocher_1 rocher_2 rocher_3 rocher_4 rocher_5'.Split(' ')
$labels='Jumper L2H2|Lampadaire|Glissière|Embout de glissière|Jalon à neige|Balise de piste|Filet de sécurité|Matelas de pylône|Canon à neige sur perche|Canon à ventilateur|Calcaire   /   0,40 m|Calcaire   /   0,80 m|Calcaire   /   1,20 m|Calcaire   /   1,80 m|Calcaire   /   2,50 m'.Split('|')
$bmp=[Drawing.Bitmap]::new(1880,1380)
$g=[Drawing.Graphics]::FromImage($bmp)
$g.Clear([Drawing.Color]::FromArgb(19,25,30))
$g.TextRenderingHint='AntiAliasGridFit'
$g.InterpolationMode='HighQualityBicubic'
$title=[Drawing.Font]::new('Segoe UI Semibold',24)
$font=[Drawing.Font]::new('Segoe UI Semibold',14)
$meta=[Drawing.Font]::new('Consolas',11)
$g.DrawString('VALBERG    /    Bord de route et station',$title,[Drawing.Brushes]::White,25,14)
$g.DrawString('15 MODÈLES     /     GLB     /     LOD 0     /     ÉCHELLES VARIABLES',$meta,[Drawing.Brushes]::LightSteelBlue,1240,34)
for($i=0;$i -lt 15;$i++){
$x=20+370*($i%5)
$y=80+430*[math]::Floor($i/5)
$im=[Drawing.Image]::FromFile("$dir\$($keys[$i])_03_avant.png")
if($i -eq 0){$g.DrawImage($im,$x,($y+67),360,225)}else{$g.DrawImage($im,$x,$y,360,360)}
$im.Dispose()
$g.DrawString($labels[$i],$font,[Drawing.Brushes]::White,$x,($y+365))
$g.DrawString($keys[$i]+'.glb',$meta,[Drawing.Brushes]::LightSteelBlue,$x,($y+392))
}
$bmp.Save("$dir\planche.png",[Drawing.Imaging.ImageFormat]::Png)
$g.Dispose();$bmp.Dispose()

