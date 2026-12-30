Add-Type -AssemblyName System.Drawing
function Draw-Fit($file,$x,$y,$w,$h){
$im=[Drawing.Image]::FromFile("$pwd/$file");$s=[Math]::Min($w/$im.Width,$h/$im.Height);$g.DrawImage($im,[Drawing.Rectangle]::new($x+($w-$s*$im.Width)/2,$y+($h-$s*$im.Height)/2,$s*$im.Width,$s*$im.Height));$im.Dispose()}
function Start-Page($w,$h){$script:b=[Drawing.Bitmap]::new($w,$h);$script:g=[Drawing.Graphics]::FromImage($b);$g.Clear([Drawing.Color]::FromArgb(24,30,36));$g.InterpolationMode='HighQualityBicubic';$g.TextRenderingHint='AntiAliasGridFit'}
function End-Page($n){$g.Dispose();$b.Save("$pwd/rendus/$n.png",[Drawing.Imaging.ImageFormat]::Png);$b.Dispose()}
function Label($s,$x,$y,$size){$f=[Drawing.Font]::new('Segoe UI Semibold',$size,[Drawing.GraphicsUnit]::Pixel);$g.DrawString($s,$f,[Drawing.Brushes]::WhiteSmoke,$x,$y);$f.Dispose()}
$names='teleski_pylone teleski_motrice teleski_retour teleski_perche lampadaire_crosse lampadaire_droit lampadaire_plat lampadaire_ancien lampadaire_bras lampadaire_lyre glissiere_rondins cloture_lisses cloture_rondins cloture_barreaux cloture_palines palissade_planches grillage_vert mur_alveoles bloc_1 bloc_2 bloc_3 bloc_4'.Split(' ')
$refs='teleski_pylone teleski_motrice_3 teleski_motrice teleski_motrice_2 lampadaire_double lampadaire_droit_2 lampadaire_plat_2 lampadaire_ancien lampadaire_bras lampadaire_lyre_2 glissiere_rondins_2 cloture_lisses_2 cloture_rondins cloture_barreaux cloture_palines palissade_planches grillage_vert mur_alveoles blocs_2 blocs blocs_3 blocs_2'.Split(' ')
function Compare-Refs($a,$e){
Start-Page 1330 (161*($e-$a))
for($i=$a;$i -lt $e;$i++){
$y=161*($i-$a)
Draw-Fit "references/valberg/$($refs[$i]).jpg" 0 $y 181 137
Label $names[$i] 6 ($y+137) 14
$x=182
foreach($tag in '03_avant','03_arriere','03_gros_plan','LOD0','LOD1','LOD2'){
Draw-Fit "rendus/$($names[$i])_$tag.png" $x $y 190 156
$x+=191
}}
End-Page "lot13_comparatif_$a"}

Compare-Refs 0 4
Compare-Refs 4 10
Compare-Refs 10 17
Compare-Refs 17 22
Start-Page 1680 1370
Label 'VALBERG    /    13      TÉLÉSKIS ET RUES' 24 10 34
Label '22 MODÈLES     •     GLB     /     BLENDER' 1275 23 19
$k=0
foreach($r in 4,6,7,5){
$y=66+316*$k
Label @('01    TÉLÉSKI','02    ÉCLAIRAGE PUBLIC','03    GLISSIÈRES ET CLÔTURES','04    MURS ET ENROCHEMENTS')[$k] 24 $y 20
$w=[Math]::Floor(1632/$r)
for($j=0;$j -lt $r;$j++){
$i=@(0,4,10,17)[$k]+$j
$x=24+$j*$w
if($k -eq 1){
$im=[Drawing.Image]::FromFile("$pwd/rendus/$($names[$i])_03_avant.png")
if($i -ne 8){
$g.DrawImage($im,[Drawing.Rectangle]::new($x,($y+36),116,224),[Drawing.Rectangle]::new(167,0,176,340),[Drawing.GraphicsUnit]::Pixel)
Draw-Fit "rendus/$($names[$i])_03_gros_plan.png" ($x+117) ($y+36) ($w-122) 224
}else{Draw-Fit "rendus/$($names[$i])_03_avant.png" $x ($y+36) ($w-6) 224}
$im.Dispose()
}else{Draw-Fit "rendus/$($names[$i])_03_avant.png" $x ($y+36) ($w-6) 224}
Label $names[$i] $x ($y+264) 18
}
$k++
}
End-Page lot13_planche
Copy-Item rendus/lot13_planche.png rendus/planche.png
Start-Page 1000 816;Draw-Fit 'rendus/planche.png' 0 0 1000 816;End-Page lot13_mini

