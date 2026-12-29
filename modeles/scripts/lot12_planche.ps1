Add-Type -AssemblyName System.Drawing
$bmp=[Drawing.Bitmap]::new(2040,2460)
$g=[Drawing.Graphics]::FromImage($bmp);$g.Clear([Drawing.Color]::FromArgb(27,31,37));$g.InterpolationMode='HighQualityBicubic';$g.TextRenderingHint='AntiAliasGridFit'
function Write-Label($t,$x,$y,$sz,$color){
 $f=[Drawing.Font]::new('Segoe UI Semibold',$sz,[Drawing.GraphicsUnit]::Pixel)
 $brush=[Drawing.SolidBrush]::new([Drawing.ColorTranslator]::FromHtml($color));$g.DrawString($t,$f,$brush,$x,$y);$brush.Dispose();$f.Dispose()
}
Write-Label 'VALBERG   /   FAÇADES ET MOBILIER' 27 19 51 '#F6F2E9'
Write-Label 'LOT 12     •     30 MODÈLES' 1651 39 27 '#EFC57F'
Write-Label '01     PIÈCES DE FAÇADE     /     BOISERIES, ALUMINIUM ET TOILE AVANT MISE EN COULEUR' 31 111 24 '#EFC57F'
Write-Label '02     MOBILIER     /     SURFACES D''AFFICHAGE VIERGES' 31 925 24 '#EFC57F'
$names='devanture_alu devanture_bois porte_commerce store_banne store_bras volet_z balcon_lisses balcon_planches poteau_bois jambe_force arcade_pierre panneau_rando panneau_toit panneau_poteau panneau_directions panneau_cadre borne_toit totem_bois totem_brun bac_pierre fontaine_auge table_planches banc_rondins banc_rustique corbeille_verte conteneur_textile abri_tri sanitaires cadre_photo ecran_acier'.Split(' ')
for($i=0;$i -lt 30;$i++){
 $j=if($i -lt 11){$i}else{$i-11}
 $x=31+($j%6)*332
 $y=if($i -lt 11){163+372*[math]::Floor($j/6)}else{980+367*[math]::Floor($j/6)}
 $im=[Drawing.Image]::FromFile("$pwd\rendus\$($names[$i])_03_avant.png")
 $g.DrawImage($im,[Drawing.Rectangle]::new($x,$y,315,315));$im.Dispose()
 Write-Label $names[$i] $x ($y+319) 23 '#e8edf1'
}
foreach($entry in @(@('lot12_devanture',371,2091,660,314),@('lot12_balcons',1047,2091,381,314),@('lot12_fenetre',1444,2091,441,314))){
 $im=[Drawing.Image]::FromFile("$pwd\rendus\$($entry[0]).png");$g.DrawImage($im,[Drawing.Rectangle]::new($entry[1],$entry[2],$entry[3],$entry[4]));$im.Dispose()
}
$g.Dispose();$bmp.Save("$pwd\rendus\lot12_planche.png",[Drawing.Imaging.ImageFormat]::Png);$bmp.Dispose()

