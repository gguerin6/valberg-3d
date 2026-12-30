Add-Type -AssemblyName System.Drawing
$bmp=[Drawing.Bitmap]::new(1800,1270)
$g=[Drawing.Graphics]::FromImage($bmp);$g.Clear([Drawing.Color]::FromArgb(24,30,36));$g.TextRenderingHint='AntiAliasGridFit'
function Write-Title($s,$x,$y,$size,$col){
$f=[Drawing.Font]::new('Segoe UI Semibold',$size,[Drawing.GraphicsUnit]::Pixel)
$g.DrawString($s,$f,$col,$x,$y);$f.Dispose()
}
$g.InterpolationMode='HighQualityBicubic'
Write-Title 'VALBERG    /    FRONT DE NEIGE' 18 12 36 ([Drawing.Brushes]::WhiteSmoke)
Write-Title 'ACCÈS AUX REMONTÉES   +   STADE KL' 1308 27 21 ([Drawing.Brushes]::Wheat)
function Add-Photo($n,$x,$y,$w,$h){
$im=[Drawing.Image]::FromFile("$pwd/rendus/$n.png")
$g.DrawImage($im,[Drawing.Rectangle]::new($x,$y,$w,$h));$im.Dispose()
}
Add-Photo 'front_remontee' 18 75 876 511
Add-Photo 'front_stade' 906 75 876 511
$labels=@('Portillon à deux bras','Barrière de file','Râtelier à skis','Borne de forfaits','Piquet à teinter','Départ chronométré',"Arche d’arrivée",'Détail du lecteur')
$j=0
foreach($name in 'portillon_forfait','barriere_file','ratelier_ski','borne_forfait','piquet_slalom','depart_chrono','arche_arrivee','portillon_forfait'){
$x=18+444*($j%4)
$y=610+327*[Math]::Floor($j/4)
$tag=if($j -eq 7){'03_gros_plan'}else{'03_avant'}
Add-Photo "$($name)_$tag" $x $y 432 288
Write-Title $labels[$j] $x ($y+291) 21 ([Drawing.Brushes]::Wheat)
$j++
}
$g.Dispose();$bmp.Save("$pwd/rendus/front_planche.png",[Drawing.Imaging.ImageFormat]::Png);$bmp.Dispose()

