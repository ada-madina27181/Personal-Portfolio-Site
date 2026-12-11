Add-Type -AssemblyName System.Drawing

$folder = Split-Path -Parent $MyInvocation.MyCommand.Path

function New-Color([int]$a, [int]$r, [int]$g, [int]$b) {
  return [System.Drawing.Color]::FromArgb($a, $r, $g, $b)
}

function Add-WingLobe($path, $points) {
  $path.StartFigure()
  $path.AddBezier($points[0], $points[1], $points[2], $points[3])
  $path.AddBezier($points[3], $points[4], $points[5], $points[6])
  $path.AddBezier($points[6], $points[7], $points[8], $points[9])
  $path.CloseFigure()
}

function Draw-Wing($fileName, $palette) {
  $width = 980
  $height = 760
  $bitmap = New-Object System.Drawing.Bitmap $width, $height
  $bitmap.SetResolution(144, 144)
  $graphics = [System.Drawing.Graphics]::FromImage($bitmap)
  $graphics.SmoothingMode = [System.Drawing.Drawing2D.SmoothingMode]::AntiAlias
  $graphics.PixelOffsetMode = [System.Drawing.Drawing2D.PixelOffsetMode]::HighQuality
  $graphics.CompositingQuality = [System.Drawing.Drawing2D.CompositingQuality]::HighQuality
  $graphics.Clear([System.Drawing.Color]::Transparent)

  $upper = New-Object System.Drawing.Drawing2D.GraphicsPath
  Add-WingLobe $upper @(
    (New-Object System.Drawing.PointF 900, 292),
    (New-Object System.Drawing.PointF 690, 36),
    (New-Object System.Drawing.PointF 250, 8),
    (New-Object System.Drawing.PointF 78, 132),
    (New-Object System.Drawing.PointF 8, 248),
    (New-Object System.Drawing.PointF 36, 392),
    (New-Object System.Drawing.PointF 214, 438),
    (New-Object System.Drawing.PointF 520, 470),
    (New-Object System.Drawing.PointF 760, 392),
    (New-Object System.Drawing.PointF 900, 348)
  )

  $lower = New-Object System.Drawing.Drawing2D.GraphicsPath
  Add-WingLobe $lower @(
    (New-Object System.Drawing.PointF 888, 356),
    (New-Object System.Drawing.PointF 690, 430),
    (New-Object System.Drawing.PointF 430, 470),
    (New-Object System.Drawing.PointF 250, 520),
    (New-Object System.Drawing.PointF 70, 610),
    (New-Object System.Drawing.PointF 150, 700),
    (New-Object System.Drawing.PointF 330, 676),
    (New-Object System.Drawing.PointF 560, 600),
    (New-Object System.Drawing.PointF 760, 470),
    (New-Object System.Drawing.PointF 888, 400)
  )

  $tail = New-Object System.Drawing.Drawing2D.GraphicsPath
  $tail.StartFigure()
  $tail.AddBezier(
    (New-Object System.Drawing.PointF 250, 560),
    (New-Object System.Drawing.PointF 120, 640),
    (New-Object System.Drawing.PointF 70, 720),
    (New-Object System.Drawing.PointF 168, 734)
  )
  $tail.AddBezier(
    (New-Object System.Drawing.PointF 168, 734),
    (New-Object System.Drawing.PointF 230, 690),
    (New-Object System.Drawing.PointF 280, 640),
    (New-Object System.Drawing.PointF 330, 590)
  )
  $tail.CloseFigure()

  foreach ($shape in @($upper, $lower, $tail)) {
    $glow = New-Object System.Drawing.Pen (New-Color 42 $palette.Glow[0] $palette.Glow[1] $palette.Glow[2]), 28
    $glow.LineJoin = [System.Drawing.Drawing2D.LineJoin]::Round
    $graphics.DrawPath($glow, $shape)
    $glow.Dispose()
  }

  function Fill-Lobe($shape, $center, $core, $edge) {
    $brush = New-Object System.Drawing.Drawing2D.PathGradientBrush $shape
    $brush.CenterPoint = $center
    $brush.CenterColor = $core
    $brush.SurroundColors = @($edge)
    $graphics.FillPath($brush, $shape)
    $brush.Dispose()
  }

  Fill-Lobe $upper (New-Object System.Drawing.PointF 280, 210) $palette.UpperCore $palette.UpperEdge
  Fill-Lobe $lower (New-Object System.Drawing.PointF 420, 560) $palette.LowerCore $palette.LowerEdge
  Fill-Lobe $tail (New-Object System.Drawing.PointF 180, 680) $palette.TailCore $palette.TailEdge

  $membrane = New-Object System.Drawing.Drawing2D.GraphicsPath
  Add-WingLobe $membrane @(
    (New-Object System.Drawing.PointF 820, 300),
    (New-Object System.Drawing.PointF 560, 120),
    (New-Object System.Drawing.PointF 250, 110),
    (New-Object System.Drawing.PointF 150, 190),
    (New-Object System.Drawing.PointF 120, 280),
    (New-Object System.Drawing.PointF 180, 340),
    (New-Object System.Drawing.PointF 300, 360),
    (New-Object System.Drawing.PointF 520, 350),
    (New-Object System.Drawing.PointF 700, 330),
    (New-Object System.Drawing.PointF 820, 328)
  )
  $sheen = New-Object System.Drawing.SolidBrush (New-Color 54 255 250 252)
  $graphics.FillPath($sheen, $membrane)
  $sheen.Dispose()
  $membrane.Dispose()

  $veinPen = New-Object System.Drawing.Pen (New-Color 150 $palette.Vein[0] $palette.Vein[1] $palette.Vein[2]), 1.6
  $veinPen.StartCap = [System.Drawing.Drawing2D.LineCap]::Round
  $veinPen.EndCap = [System.Drawing.Drawing2D.LineCap]::Round
  $finePen = New-Object System.Drawing.Pen (New-Color 110 $palette.Vein[0] $palette.Vein[1] $palette.Vein[2]), 0.8
  $finePen.StartCap = [System.Drawing.Drawing2D.LineCap]::Round
  $finePen.EndCap = [System.Drawing.Drawing2D.LineCap]::Round

  $veins = @(
    @(880, 318, 620, 150, 280, 70, 96, 150),
    @(870, 330, 520, 250, 220, 210, 70, 250),
    @(860, 348, 500, 360, 240, 390, 120, 420),
    @(850, 370, 560, 470, 300, 560, 150, 640),
    @(840, 390, 480, 540, 260, 640, 180, 710)
  )
  foreach ($vein in $veins) {
    $graphics.DrawBezier(
      $veinPen,
      $vein[0], $vein[1], $vein[2], $vein[3],
      $vein[4], $vein[5], $vein[6], $vein[7]
    )
  }

  $branches = @(
    @(430, 160, 360, 90, 250, 70, 140, 110),
    @(390, 250, 300, 210, 180, 240, 90, 300),
    @(460, 430, 360, 470, 250, 520, 160, 560),
    @(520, 500, 430, 560, 340, 620, 230, 680)
  )
  foreach ($vein in $branches) {
    $graphics.DrawBezier(
      $finePen,
      $vein[0], $vein[1], $vein[2], $vein[3],
      $vein[4], $vein[5], $vein[6], $vein[7]
    )
  }

  function Draw-Eyespot($x, $y, $outer, $ring, $core) {
    $graphics.FillEllipse((New-Object System.Drawing.SolidBrush $outer), ($x - 34), ($y - 28), 68, 56)
    $graphics.FillEllipse((New-Object System.Drawing.SolidBrush $ring), ($x - 20), ($y - 16), 40, 32)
    $graphics.FillEllipse((New-Object System.Drawing.SolidBrush $core), ($x - 8), ($y - 6), 16, 12)
  }

  Draw-Eyespot 250 560 $palette.SpotOuter $palette.SpotRing $palette.SpotCore
  Draw-Eyespot 390 600 $palette.SpotOuter $palette.SpotRing $palette.SpotCore

  $edge = New-Object System.Drawing.Pen (New-Color 170 255 248 252), 2.2
  $edge.LineJoin = [System.Drawing.Drawing2D.LineJoin]::Round
  $graphics.DrawPath($edge, $upper)
  $graphics.DrawPath($edge, $lower)
  $edge.Dispose()
  $veinPen.Dispose()
  $finePen.Dispose()
  $upper.Dispose()
  $lower.Dispose()
  $tail.Dispose()
  $graphics.Dispose()
  $bitmap.Save((Join-Path $folder $fileName), [System.Drawing.Imaging.ImageFormat]::Png)
  $bitmap.Dispose()
}

function Draw-Body($fileName) {
  $bitmap = New-Object System.Drawing.Bitmap 280, 760
  $bitmap.SetResolution(144, 144)
  $graphics = [System.Drawing.Graphics]::FromImage($bitmap)
  $graphics.SmoothingMode = [System.Drawing.Drawing2D.SmoothingMode]::AntiAlias
  $graphics.PixelOffsetMode = [System.Drawing.Drawing2D.PixelOffsetMode]::HighQuality
  $graphics.Clear([System.Drawing.Color]::Transparent)

  $antenna = New-Object System.Drawing.Pen (New-Color 210 92 68 78), 2.4
  $antenna.StartCap = [System.Drawing.Drawing2D.LineCap]::Round
  $antenna.EndCap = [System.Drawing.Drawing2D.LineCap]::Round
  $graphics.DrawBezier($antenna, 132, 168, 96, 70, 70, 36, 58, 28)
  $graphics.DrawBezier($antenna, 148, 168, 184, 70, 214, 36, 226, 28)
  $graphics.FillEllipse((New-Object System.Drawing.SolidBrush (New-Color 230 120 86 104)), 48, 18, 16, 16)
  $graphics.FillEllipse((New-Object System.Drawing.SolidBrush (New-Color 230 120 86 104)), 216, 18, 16, 16)

  $head = New-Object System.Drawing.SolidBrush (New-Color 235 108 78 96)
  $graphics.FillEllipse($head, 112, 150, 56, 48)
  $thorax = New-Object System.Drawing.Drawing2D.LinearGradientBrush (
    (New-Object System.Drawing.Rectangle 96, 190, 88, 150),
    (New-Color 240 92 64 82),
    (New-Color 230 168 130 146),
    90
  )
  $graphics.FillEllipse($thorax, 100, 188, 80, 150)

  $abdomenBrush = New-Object System.Drawing.Drawing2D.LinearGradientBrush (
    (New-Object System.Drawing.Rectangle 108, 320, 64, 300),
    (New-Color 235 86 60 76),
    (New-Color 220 176 142 154),
    90
  )
  $graphics.FillEllipse($abdomenBrush, 112, 318, 56, 292)
  $segment = New-Object System.Drawing.Pen (New-Color 90 255 232 236), 1.2
  foreach ($y in @(390, 440, 490, 540)) {
    $graphics.DrawArc($segment, 118, $y, 44, 18, 10, 160)
  }

  $antenna.Dispose()
  $head.Dispose()
  $thorax.Dispose()
  $abdomenBrush.Dispose()
  $segment.Dispose()
  $graphics.Dispose()
  $bitmap.Save((Join-Path $folder $fileName), [System.Drawing.Imaging.ImageFormat]::Png)
  $bitmap.Dispose()
}

Draw-Wing "wing-lilac.png" @{
  Glow = @(186, 156, 214)
  UpperCore = (New-Color 228 244 232 252)
  UpperEdge = (New-Color 214 168 132 196)
  LowerCore = (New-Color 226 236 206 228)
  LowerEdge = (New-Color 210 146 104 156)
  TailCore = (New-Color 220 214 170 206)
  TailEdge = (New-Color 200 132 92 140)
  Vein = @(108, 72, 122)
  SpotOuter = (New-Color 180 92 62 112)
  SpotRing = (New-Color 200 236 206 186)
  SpotCore = (New-Color 220 120 78 132)
}

Draw-Wing "wing-blush.png" @{
  Glow = @(232, 176, 186)
  UpperCore = (New-Color 230 255 244 242)
  UpperEdge = (New-Color 214 214 142 164)
  LowerCore = (New-Color 226 252 226 220)
  LowerEdge = (New-Color 208 196 120 142)
  TailCore = (New-Color 220 236 186 196)
  TailEdge = (New-Color 200 168 96 120)
  Vein = @(132, 78, 96)
  SpotOuter = (New-Color 176 150 72 96)
  SpotRing = (New-Color 205 255 228 214)
  SpotCore = (New-Color 220 176 92 120)
}

Draw-Wing "wing-ivory.png" @{
  Glow = @(214, 196, 228)
  UpperCore = (New-Color 232 255 250 246)
  UpperEdge = (New-Color 210 196 176 214)
  LowerCore = (New-Color 226 250 236 228)
  LowerEdge = (New-Color 206 176 150 186)
  TailCore = (New-Color 218 232 214 226)
  TailEdge = (New-Color 196 154 128 166)
  Vein = @(112, 86, 118)
  SpotOuter = (New-Color 160 104 78 124)
  SpotRing = (New-Color 190 255 236 214)
  SpotCore = (New-Color 210 142 102 146)
}

Draw-Body "body.png"
Write-Output "butterfly assets written"

