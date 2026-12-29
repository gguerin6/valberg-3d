Add-Type -AssemblyName System.Drawing
function Write-Compare($ids,$titles,$out){
$bmp=[Drawing.Bitmap]::new(1552,(110+503*$ids.Length))
$g=[Drawing.Graphics]::FromImage($bmp);$g.Clear([Drawing.Color]::FromArgb(26,30,35));$g.TextRenderingHint='AntiAliasGridFit'
$font=[Drawing.Font]::new('Segoe UI Semibold',26,[Drawing.GraphicsUnit]::Pixel)
$sub=[Drawing.Font]::new('Segoe UI Semibold',22,[Drawing.GraphicsUnit]::Pixel)
$g.DrawString('AVANT', $font,[Drawing.Brushes]::WhiteSmoke,23,22)
$g.DrawString('APRÈS', $font,[Drawing.Brushes]::Wheat,787,22)
$g.DrawString('VALBERG   /   LOT 12', $sub,[Drawing.Brushes]::LightGray,1318,26)
for($j=0;$j -lt $ids.Length;$j++){
$y=83+503*$j
$g.DrawString($titles[$j],$sub,[Drawing.Brushes]::WhiteSmoke,23,$y)
$x=24
foreach($version in 'avant','apres'){
$im=[Drawing.Image]::FromFile("$pwd\rendus\v12b_$($version)_$($ids[$j]).png")
$g.DrawImage($im,[Drawing.Rectangle]::new($x,($y+38),740,446));$im.Dispose();$x+=764
}}
$g.Dispose();$bmp.Save("$pwd\rendus\$out.png",[Drawing.Imaging.ImageFormat]::Png);$bmp.Dispose()
}
Write-Compare @(19,22,27) @('01    Bac maçonné    /    Appareil des pierres et joints','02    Banc sur rondins    /    Fibres et gerces','03    Sanitaires    /    Inox brossé et bardage') 'lot12_avant_apres'
Write-Compare @(10,11,20) @('04    Arcade    /    Claveaux et taille des arêtes','05    Panneau de randonnée    /    Bois miel exposé','06    Abreuvoir    /    Bois grisé et pierre') 'lot12_avant_apres_details'

