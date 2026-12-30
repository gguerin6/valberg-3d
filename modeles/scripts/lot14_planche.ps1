Add-Type -AssemblyName System.Drawing
function Draw-Fit($file,$x,$y,$w,$h){
$im=[Drawing.Image]::FromFile("$pwd/$file");$s=[Math]::Min($w/$im.Width,$h/$im.Height);$g.DrawImage($im,[Drawing.Rectangle]::new($x+($w-$s*$im.Width)/2,$y+($h-$s*$im.Height)/2,$s*$im.Width,$s*$im.Height));$im.Dispose()}
function Start-Page($w,$h){$script:b=[Drawing.Bitmap]::new($w,$h);$script:g=[Drawing.Graphics]::FromImage($b);$g.Clear([Drawing.Color]::FromArgb(24,30,36));$g.InterpolationMode='HighQualityBicubic';$g.TextRenderingHint='AntiAliasGridFit'}
function End-Page($n){$g.Dispose();$b.Save("$pwd/rendus/$n.png",[Drawing.Imaging.ImageFormat]::Png);$b.Dispose()}
function Label($s,$x,$y,$size){$f=[Drawing.Font]::new('Segoe UI Semibold',$size,[Drawing.GraphicsUnit]::Pixel);$g.DrawString($s,$f,[Drawing.Brushes]::WhiteSmoke,$x,$y);$f.Dispose()}
$species='Alisier|Alisier|Cytise|Cytise|Bouleau / tremble|Bouleau / tremble|Saule|Saule|Buisson|Buisson|Épilobes|Thuya|Rameau nu|Rameau nu|Graminées|Fleurs à teinter|Érable|Érable|Feuillage pourpre|Feuillage pourpre|Haie feuillue|Haie feuillue|Géranium • feuilles|Géranium • feuilles|Géranium • fleurs|Géranium • fleurs|Marguerites|Ombelles|Fleurs jaunes|Lavande|Graminées sèches|Graminées sèches'.Split('|')
$refs='feuille_large feuille_argentee_2 feuille_cytise_2 feuille_cytise feuille_bouleau feuille_bouleau feuille_saule feuille_saule_2 feuille_buisson feuille_buisson_2 epilobes haie_thuya - - herbes_hautes - feuille_erable feuille_erable feuille_pourpre feuille_pourpre haie_feuillue haie_feuillue - - - - fleurs_marguerites fleurs_ombelles fleurs_jaunes - herbes_hautes fleurs_ombelles'.Split(' ')
function Key14($i){@('feuillage14','fleurs14')[[Math]::Floor($i/16)]+'_'+('{0:00}' -f ($i%16+1))}
foreach($j in 0,1,2,3){
Start-Page 1500 1124
for($l=0;$l -lt 8;$l++){
$i=$j*8+$l;$name=Key14 $i;$x=750*($l%2)+8;$y=280*[Math]::Floor($l/2)
Label ($name+'   /   '+$species[$i]) $x $y 18
if($refs[$i] -ne '-'){Draw-Fit "references/valberg/$($refs[$i]).jpg" $x ($y+30) 239 239}else{Label 'Sans photo dédiée' $x ($y+120) 17}
Draw-Fit "rendus/lot14/$name.png" ($x+245) ($y+30) 239 239
Draw-Fit "rendus/lot14/boule_$name.png" ($x+490) ($y+30) 239 239}
End-Page "lot14_comparatif_$($j+1)"
Start-Page 828 620;Draw-Fit "rendus/lot14_comparatif_$($j+1).png" 0 0 828 620;End-Page "lot14_test_$j"
}
Start-Page 1830 1210
Label 'VALBERG     /     14      FEUILLAGES ET FLEURS' 22 9 34
Label 'RAMEAUX   •   60 CM     /     ÉTÉ' 1475 20 20
for($i=0;$i -lt 32;$i++){
$x=22+($i%4)*221+([Math]::Floor($i/16))*903;$y=110+[Math]::Floor(($i%16)/4)*271
if($i%16 -eq 0){Label @('01    FEUILLAGE14','02    FLEURS14')[[Math]::Floor($i/16)] $x 69 21}
$name=Key14 $i
Draw-Fit "rendus/lot14/$name.png" $x $y 211 215
Label (('{0:00}' -f ($i%16+1))+'    '+$species[$i]) $x ($y+219) 16
}
End-Page lot14_planche

