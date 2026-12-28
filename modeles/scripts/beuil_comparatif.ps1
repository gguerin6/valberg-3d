Add-Type -AssemblyName System.Drawing
$d=(Resolve-Path rendus).Path
$font=[Drawing.Font]::new('Segoe UI',14,[Drawing.FontStyle]::Bold)
function New-BeuilReview($list,$w,$h,$file){
 $bmp=[Drawing.Bitmap]::new(($w*3),($list.Count*($h+26)+50))
 $g=[Drawing.Graphics]::FromImage($bmp);$g.Clear([Drawing.Color]::FromArgb(26,31,34))
 $g.InterpolationMode='HighQualityBicubic'
 $j=0;foreach($s in 'PHOTO   /   BEUIL','AVANT','APRÈS'){$g.DrawString($s,$font,[Drawing.Brushes]::Wheat,($w*$j+10),9);$j++}
 $i=0;foreach($row in $list){
  $y=50+$i*($h+26);$name=$row[0]
  $g.DrawString($name,$font,[Drawing.Brushes]::White,8,$y)
  $j=0;foreach($path in "$pwd\references\beuil\$($row[1]).jpg","$d\lot10_avant\rendus\$name.png","$d\$name.png"){
    $im=[Drawing.Image]::FromFile($path)
    $src=[Drawing.RectangleF]::new(0,0,$im.Width,$im.Height)
    if($j -eq 0){$src=[Drawing.RectangleF]::new(($im.Width*$row[2]),($im.Height*$row[3]),($im.Width*$row[4]),($im.Height*$row[5]))}
    $r=[math]::Min(($w-6)/$src.Width,($h-4)/$src.Height)
    $dst=[Drawing.RectangleF]::new(($w*$j+($w-$src.Width*$r)/2),($y+26+($h-$src.Height*$r)/2),($src.Width*$r),($src.Height*$r))
    $g.DrawImage($im,$dst,$src,[Drawing.GraphicsUnit]::Pixel);$im.Dispose();$j++
  };$i++
 }
 $g.Dispose();$bmp.Save("$d\$file.png",[Drawing.Imaging.ImageFormat]::Png);$bmp.Dispose()
}
$A='arche_chaine_angle';$P='place_rampe_pierre';$B='balcons_vieux_bois'
New-BeuilReview @(@('chaine_angle_03_avant',$A,0,.07,.45,.53),@('arc_pierre_03_avant',$A,.23,.58,.56,.42),@('muret_pierre_03_avant',$P,.68,.746,.32,.254),@('balcon_vieux_03_avant',$B,.566,.22,.38,.31),@('pierre_beuil_detail',$A,.79,.38,.20,.27)) 354 287 'retouches10'
New-BeuilReview @(@('lot10_angle',$B,.51,.17,.47,.47),@('lot10_passage',$A,.1,.56,.87,.44),@('lot10_muret',$P,.61,.702,.39,.298),@('pierre_beuil_4x4',$A,.79,.38,.20,.27)) 469 282 'retouches10_assemblages'

foreach($tag in '03_arriere','03_gros_plan','LOD0','LOD1','LOD2'){
 New-BeuilReview @(@("chaine_angle_$tag",$A,0,.07,.45,.53),@("arc_pierre_$tag",$A,.23,.58,.56,.42),@("muret_pierre_$tag",$P,.68,.746,.32,.254),@("balcon_vieux_$tag",$B,.566,.22,.38,.31)) 296 210 "retouches10_$tag"
}
