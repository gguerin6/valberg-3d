Add-Type -AssemblyName System.Drawing
$names='tout_terrain','pickup_double','coupe_sport'
$labels='SUZUKI JIMNY    /    3 PORTES','FORD RANGER    /    WILDTRAK','ALPINE A110    /    COUPÉ'
function Write-Label($t,$x,$y,$cl){
 $f=[Drawing.Font]::new('Segoe UI Semibold',24,[Drawing.GraphicsUnit]::Pixel)
 $g.DrawString($t,$f,$cl,$x,$y);$f.Dispose()
}
foreach($j in 0,1,2,3){
$h=if($j -eq 3){1598}else{2090}
$out=if($j -eq 3){'parc_comparatif'}else{$names[$j]+'_comparatif'}
$bmp=[Drawing.Bitmap]::new(1632,$h)
$g=[Drawing.Graphics]::FromImage($bmp);$g.Clear([Drawing.Color]::FromArgb(24,30,36));$g.TextRenderingHint='AntiAliasGridFit'
Write-Label 'AVANT' 19 18 ([Drawing.Brushes]::WhiteSmoke)
Write-Label 'APRÈS' 823 18 ([Drawing.Brushes]::Wheat)
$heading=if($j -eq 3){'VALBERG    /    PARC AUTOMOBILE'}else{$labels[$j]}
Write-Label $heading 1150 18 ([Drawing.Brushes]::LightGray)
for($r=0;$r -lt $(if($j -eq 3){3}else{4});$r++){
$i=if($j -eq 3){$r}else{$j}
$tag=if($j -eq 3){0}else{$r}
$line=if($j -eq 3){$labels[$i]}else{@('TROIS QUARTS AVANT','TROIS QUARTS ARRIÈRE','PROFIL','DÉTAIL AVANT')[$r]}
$y=66+$r*503
Write-Label $line 19 $y ([Drawing.Brushes]::LightGray)
$x=20
foreach($version in 'avant','apres'){
$im=[Drawing.Image]::FromFile("$pwd\rendus\$($names[$i])_${version}_$tag.png")
$g.DrawImage($im,[Drawing.Rectangle]::new($x,($y+39),788,442));$im.Dispose();$x+=804
}}
$g.Dispose();$bmp.Save("$pwd\rendus\$out.png",[Drawing.Imaging.ImageFormat]::Png)
$mini=[Drawing.Bitmap]::new(816,($h/2));$g=[Drawing.Graphics]::FromImage($mini);$g.InterpolationMode='HighQualityBicubic';$g.DrawImage($bmp,0,0,816,($h/2));$g.Dispose();$mini.Save("$pwd\rendus\mini_$out.png",[Drawing.Imaging.ImageFormat]::Png);$mini.Dispose();$bmp.Dispose()
}

