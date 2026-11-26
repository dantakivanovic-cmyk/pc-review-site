# Локальный предпросмотр статической части сайта без Node.js.
# Запуск: правой кнопкой -> "Выполнить с помощью PowerShell"
# или: powershell -ExecutionPolicy Bypass -File .\preview.ps1

$root = Join-Path $PSScriptRoot "docs"
$port = 8787
$listener = New-Object System.Net.HttpListener
$listener.Prefixes.Add("http://localhost:$port/")

try {
  $listener.Start()
} catch {
  Write-Host "Не удалось запустить сервер на порту $port." -ForegroundColor Red
  Write-Host "Возможно, порт занят. Закройте другой предпросмотр и попробуйте снова."
  Read-Host "Нажмите Enter, чтобы выйти"
  exit 1
}

$types = @{
  ".html"        = "text/html; charset=utf-8"
  ".css"         = "text/css; charset=utf-8"
  ".js"          = "application/javascript; charset=utf-8"
  ".svg"         = "image/svg+xml"
  ".jpg"         = "image/jpeg"
  ".jpeg"        = "image/jpeg"
  ".png"         = "image/png"
  ".ico"         = "image/x-icon"
  ".xml"         = "application/xml; charset=utf-8"
  ".txt"         = "text/plain; charset=utf-8"
  ".webmanifest" = "application/manifest+json; charset=utf-8"
}

Write-Host ""
Write-Host "  PC review — локальный предпросмотр" -ForegroundColor Green
Write-Host "  http://localhost:$port/" -ForegroundColor Cyan
Write-Host "  Остановить: Ctrl+C" -ForegroundColor DarkGray
Write-Host "  Форма заявки без backend покажет запасной вариант связи." -ForegroundColor DarkGray
Write-Host ""

Start-Process "http://localhost:$port/"

$rootFull = [System.IO.Path]::GetFullPath($root)

while ($listener.IsListening) {
  try {
    $context = $listener.GetContext()
    $response = $context.Response

    $localPath = [System.Uri]::UnescapeDataString($context.Request.Url.LocalPath)
    if ([string]::IsNullOrWhiteSpace($localPath) -or $localPath -eq "/") {
      $localPath = "/index.html"
    }

    $candidate = [System.IO.Path]::GetFullPath(
      (Join-Path $root $localPath.TrimStart("/"))
    )

    if (-not $candidate.StartsWith($rootFull, [System.StringComparison]::OrdinalIgnoreCase)) {
      $response.StatusCode = 403
      $response.Close()
      continue
    }

    if (-not (Test-Path -LiteralPath $candidate -PathType Leaf)) {
      $notFound = Join-Path $root "404.html"
      if (Test-Path -LiteralPath $notFound -PathType Leaf) {
        $candidate = $notFound
        $response.StatusCode = 404
      } else {
        $response.StatusCode = 404
        $response.Close()
        continue
      }
    }

    $bytes = [System.IO.File]::ReadAllBytes($candidate)
    $extension = [System.IO.Path]::GetExtension($candidate).ToLowerInvariant()
    if ($types.ContainsKey($extension)) {
      $response.ContentType = $types[$extension]
    }

    $response.ContentLength64 = $bytes.Length
    $response.OutputStream.Write($bytes, 0, $bytes.Length)
    $response.Close()
  } catch {
    Write-Host $_.Exception.Message -ForegroundColor DarkGray
    try { $response.Close() } catch { }
  }
}
