param([int[]]$pages=@(0,1,2,3,4,5))
Add-Type -AssemblyName System.Drawing
$files=Get-ChildItem references/valberg/*.jpg
function Place-Picture ($file,$x,$y,$w,$h){
$im=[Drawing.Image]::FromFile($file)
$r=[Math]::Min($w/$im.Width,$h/$im.Height)
$g.DrawImage($im,[Drawing.Rectangle]::new(($x+($w-$im.Width*$r)/2),($y+($h-$im.Height*$r)/2),($im.Width*$r),($im.Height*$r)))
$im.Dispose()
}

$names='devanture_alu devanture_bois porte_commerce store_banne store_bras volet_z balcon_lisses balcon_planches poteau_bois jambe_force arcade_pierre panneau_rando panneau_toit panneau_poteau panneau_directions panneau_cadre borne_toit totem_bois totem_brun bac_pierre fontaine_auge table_planches banc_rondins banc_rustique corbeille_verte conteneur_textile abri_tri sanitaires cadre_photo ecran_acier'.Split(' ')
$photos='devantures_alu_balcons devanture_bois devanture_bois terrasse_stores terrasse_stores facade_volets_z_arcades balcon_lisses_jambes devantures_alu_balcons balcon_poteaux balcon_lisses_jambes facade_arcades panneau_rando panneau_toit panneau_poteau panneau_directions panneau_cadre borne_toit totem_bois totem_brun bac_pierre fontaine_auge table_planches banc_rondins banc_rustique corbeille_verte conteneur_textile abri_tri sanitaires cadre_photo ecran_acier'.Split(' ')
$other=@{9='facade_volets_z_arcades';10='facade_volets_z_arcades';14='panneau_directions_2';21='table_planches_2';24='corbeille_verte_2'}
function Put-Photo($n,$x,$y,$w,$h){
 $im=[Drawing.Image]::FromFile("$pwd\references\valberg\$n.jpg")
 $c=@{'devanture_bois'=@(12,56,369,116);'devantures_alu_balcons'=@(541,60,510,418);'facade_volets_z_arcades'=@(172,47,576,286);'balcon_lisses_jambes'=@(35,51,520,277);'balcon_poteaux'=@(157,16,862,353);'facade_arcades'=@(16,310,746,271);'corbeille_verte'=@(368,123,170,215);'corbeille_verte_2'=@(341,202,263,266);'banc_rustique'=@(265,248,386,221);'panneau_toit'=@(359,244,227,234);'totem_brun'=@(291,131,197,398);'totem_bois'=@(323,108,239,296);'banc_rondins'=@(270,237,484,226);'panneau_directions'=@(316,100,307,423);'abri_tri'=@(512,108,281,258);'table_planches_2'=@(254,426,435,270)}
 $q=if($c.ContainsKey($n)){$c[$n]}else{@(0,0,$im.Width,$im.Height)}
 $r=[math]::Min($w/$q[2],$h/$q[3])
 $g.DrawImage($im,[Drawing.Rectangle]::new(($x+($w-$q[2]*$r)/2),($y+($h-$q[3]*$r)/2),($q[2]*$r),($q[3]*$r)),[Drawing.Rectangle]::new($q[0],$q[1],$q[2],$q[3]),[Drawing.GraphicsUnit]::Pixel)
 $im.Dispose()
}
foreach($a in $pages){
 $start=@(0,6,11,16,21,26)[$a]
 $count=@(6,5,5,5,5,4)[$a]
 $bmp=[Drawing.Bitmap]::new(2430,(127+350*$count))
 $g=[Drawing.Graphics]::FromImage($bmp);$g.Clear([Drawing.Color]::FromArgb(28,32,37));$g.InterpolationMode='HighQualityBicubic';$g.TextRenderingHint='AntiAliasGridFit'
 $font=[Drawing.Font]::new('Segoe UI Semibold',15)
 $g.DrawString('VALBERG   /   12      •      PHOTOS PANORAMAX, IGN 2026    /    LICENCE OUVERTE 2.0', $font,[Drawing.Brushes]::Wheat,16,12)
 $j=0;foreach($s in 'Référence','Avant','Arrière','Détail','Maillage 0','Maillage 1','Maillage 2'){
 $g.DrawString($s,$font,[Drawing.Brushes]::LightGray,(18+345*$j),57);$j++}
 for($r=0;$r -lt $count;$r++){
 $i=$r+$start;$y=93+$r*350
 $g.DrawString($names[$i],$font,[Drawing.Brushes]::Wheat,18,$y)
 if($other.ContainsKey($i)){
 Put-Photo $photos[$i] 15 ($y+30) 340 155
 Put-Photo $other[$i] 15 ($y+188) 340 155
 }else{Put-Photo $photos[$i] 15 ($y+30) 340 312}
 $j=1
 foreach($tag in '03_avant','03_arriere','03_gros_plan','LOD0','LOD1','LOD2'){
 Place-Picture "$pwd\rendus\$($names[$i])_$tag.png" (15+345*$j) ($y+2) 342 342
 $j++}
 }
 $bmp.Save("$pwd\rendus\valberg12_comparatif_$a.png",[Drawing.Imaging.ImageFormat]::Png)
 $g.Dispose();$mini=[Drawing.Bitmap]::new(1280,[int]($bmp.Height*1280/2430));$g=[Drawing.Graphics]::FromImage($mini);$g.InterpolationMode='HighQualityBicubic';$g.DrawImage($bmp,0,0,$mini.Width,$mini.Height);$mini.Save("$pwd\rendus\valberg12_revue_$a.png",[Drawing.Imaging.ImageFormat]::Png);$g.Dispose();$bmp.Dispose();$mini.Dispose()
}

