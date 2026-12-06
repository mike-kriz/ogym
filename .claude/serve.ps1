# Minimal static file server for local preview of novy-web/ (or -Dir model); no Node/Python needed.
# Supports HTTP Range requests so videos can stream and seek.
param([int]$Port = 8082, [string]$Dir = 'novy-web')
$root = (Resolve-Path (Join-Path $PSScriptRoot "..\$Dir")).Path
$types = @{ '.html'='text/html; charset=utf-8'; '.css'='text/css; charset=utf-8'; '.js'='application/javascript; charset=utf-8'; '.svg'='image/svg+xml'; '.jpg'='image/jpeg'; '.jpeg'='image/jpeg'; '.png'='image/png'; '.webp'='image/webp'; '.json'='application/json'; '.ico'='image/x-icon'; '.mp4'='video/mp4'; '.webm'='video/webm' }
$l = New-Object System.Net.HttpListener
$l.Prefixes.Add("http://localhost:$Port/")
$l.Start()
Write-Host "Serving $root on http://localhost:$Port/"
while ($l.IsListening) {
  $ctx = $l.GetContext()
  $res = $ctx.Response
  try {
    $path = [Uri]::UnescapeDataString($ctx.Request.Url.AbsolutePath.TrimStart('/'))
    if ($path -eq '' -or $path.EndsWith('/')) { $path += 'index.html' }
    $file = [IO.Path]::GetFullPath((Join-Path $root $path))
    if (-not ($file.StartsWith($root) -and (Test-Path $file -PathType Leaf))) { $res.StatusCode = 404; continue }

    $ext = [IO.Path]::GetExtension($file).ToLower()
    $res.ContentType = if ($types[$ext]) { $types[$ext] } else { 'application/octet-stream' }
    $res.AddHeader('Accept-Ranges', 'bytes')
    $fs = [IO.File]::OpenRead($file)
    try {
      $len = $fs.Length; $start = 0; $end = $len - 1
      $range = $ctx.Request.Headers['Range']
      if ($range -match '^bytes=(\d*)-(\d*)$') {
        if ($Matches[1] -ne '') { $start = [int64]$Matches[1] }
        if ($Matches[2] -ne '') { $end = [Math]::Min([int64]$Matches[2], $len - 1) }
        if ($Matches[1] -eq '' -and $Matches[2] -ne '') { $start = $len - [int64]$Matches[2]; $end = $len - 1 }
        $res.StatusCode = 206
        $res.AddHeader('Content-Range', "bytes $start-$end/$len")
      }
      $count = $end - $start + 1
      $res.ContentLength64 = $count
      $fs.Seek($start, 'Begin') | Out-Null
      $buf = New-Object byte[] 65536
      while ($count -gt 0) {
        $n = $fs.Read($buf, 0, [int][Math]::Min($buf.Length, $count))
        if ($n -le 0) { break }
        $res.OutputStream.Write($buf, 0, $n)
        $count -= $n
      }
    } finally { $fs.Close() }
  } catch {
    # client aborted (e.g. video seek) - ignore
  } finally {
    try { $res.Close() } catch {}
  }
}
