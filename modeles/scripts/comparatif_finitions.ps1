Add-Type -AssemblyName System.Drawing
$bmp=[Drawing.Bitmap]::new(1980,1734)
$g=[Drawing.Graphics]::FromImage($bmp)
$g.Clear([Drawing.Color]::FromArgb(22,29,37))
$g.InterpolationMode='HighQualityBicubic'
$g.TextRenderingHint='AntiAliasGridFit'
function Write-Caption ($caption,$x,$y,$size,$color) {
 $font=[Drawing.Font]::new('Segoe UI Semibold',$size,[Drawing.GraphicsUnit]::Pixel)
 $brush=[Drawing.SolidBrush]::new([Drawing.ColorTranslator]::FromHtml($color))
 $g.DrawString($caption,$font,$brush,$x,$y)
 $brush.Dispose()
 $font.Dispose()
}
function Add-Frame ($name,$x,$y,$w,$h) {
 $im=[Drawing.Image]::FromFile("$pwd\rendus\$name.png")
 $g.DrawImage($im,[Drawing.Rectangle]::new($x,$y,$w,$h))
 $im.Dispose()
}

Write-Caption 'AVANT' 20 12 32 '#c9d1da'
Write-Caption 'APRÈS' 996 12 32 '#efc567'
foreach($j in 0,1,2){
 $y=68+$j*549
 $label=@('01    CROSS     /     Écopes et caches latéraux','02    TRIAL     /     Flancs et dégagement du radiateur','03    BEUIL     /     Cinq mètres de muret • modules 2, 3 et 5 retournés après retouche')[$j]
 Write-Caption $label 20 $y 26 '#e9eef2'
 $name=@('moto_cross_flanc','moto_trial_flanc','lot10_muret')[$j]
 foreach($k in 0,1){
   $x=22+976*$k
   $source=if ($k -eq 0){"avant_finition\$name"}else{$name}
   if($j -lt 2){Add-Frame $source $x ($y+45) 960 480}
   else{
     $im=[Drawing.Image]::FromFile("$pwd\rendus\$source.png")
     $g.DrawImage($im,[Drawing.Rectangle]::new($x,($y+45),960,480),[Drawing.Rectangle]::new(0,45,1120,560),[Drawing.GraphicsUnit]::Pixel)
     $im.Dispose()
   }
 }
}
$g.Dispose()
$bmp.Save("$pwd\rendus\comparatif_finitions.png",[Drawing.Imaging.ImageFormat]::Png)
$bmp.Dispose()

