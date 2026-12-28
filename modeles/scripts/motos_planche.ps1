Add-Type -AssemblyName System.Drawing
$bmp=[Drawing.Bitmap]::new(1920,1490)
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
Write-Caption 'VALBERG   /   MOTOS' 32 19 36 '#FAFAF9'
Write-Caption '06    •    GLB   /   LOD 0' 1590 28 24 '#e7b958'
foreach($j in 0,1){
 $x=38+933*$j
 $name=@('moto_cross','moto_trial')[$j]
 Add-Frame ($name+'_avant') $x 88 912 608
 Write-Caption $name $x 703 29 '#eff4f8'
 $k=0
 foreach($detail in 'moteur','roue','guidon'){
   Add-Frame ($name+'_'+$detail) ($x+306*$k) 758 300 200
   $k++
 }
}
Write-Caption 'BEUIL   /   RETOUCHES' 32 991 34 '#FAFAF9'
Write-Caption '10B    •    PIERRE ET BOIS' 1550 1000 24 '#e7b958'
$j=0
foreach($name in 'chaine_angle','arc_pierre','muret_pierre','balcon_vieux','pierre_beuil'){
 $x=38+371*$j
 $src=if($j -eq 4){'pierre_beuil_detail'}else{$name+'_03_avant'}
 Add-Frame $src $x 1060 358 358
 Write-Caption $name $x 1426 25 '#eff4f8'
 $j++
}
$g.Dispose()
$bmp.Save("$pwd\rendus\planche.png",[Drawing.Imaging.ImageFormat]::Png)
$bmp.Dispose()
