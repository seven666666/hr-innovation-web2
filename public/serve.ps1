$root = $PSScriptRoot
$indexFile = Join-Path $root 'index.html'

if (-not (Test-Path -LiteralPath $indexFile -PathType Leaf)) {
    Write-Host 'index.html not found. Keep this file in the dist directory.'
    Read-Host 'Press Enter to exit'
    exit 1
}

$listener = New-Object System.Net.Sockets.TcpListener([System.Net.IPAddress]::Loopback, 8080)

try {
    $listener.Start()
} catch {
    Write-Host 'Port 8080 is already in use.'
    Read-Host 'Press Enter to exit'
    exit 1
}

Start-Process 'http://127.0.0.1:8080/'

$mime = @{
    '.html' = 'text/html; charset=utf-8'
    '.js'   = 'application/javascript; charset=utf-8'
    '.css'  = 'text/css; charset=utf-8'
    '.json' = 'application/json; charset=utf-8'
    '.svg'  = 'image/svg+xml'
    '.png'  = 'image/png'
    '.jpg'  = 'image/jpeg'
    '.jpeg' = 'image/jpeg'
    '.gif'  = 'image/gif'
    '.ico'  = 'image/x-icon'
    '.woff' = 'font/woff'
    '.woff2' = 'font/woff2'
    '.ttf'  = 'font/ttf'
    '.mp4'  = 'video/mp4'
    '.webm' = 'video/webm'
}

$rootPrefix = [System.IO.Path]::GetFullPath($root).TrimEnd('\') + '\'

while ($true) {
    $client = $listener.AcceptTcpClient()

    try {
        $stream = $client.GetStream()
        $reader = New-Object System.IO.StreamReader(
            $stream,
            [System.Text.Encoding]::ASCII,
            $false,
            8192,
            $true
        )

        $requestLine = $reader.ReadLine()
        if (-not $requestLine) {
            continue
        }

        while (($headerLine = $reader.ReadLine()) -and $headerLine) {}

        $requestUrl = $requestLine.Split(' ')[1]
        $relativePath = [System.Uri]::UnescapeDataString(($requestUrl -split '\?')[0]).TrimStart('/')

        if ([string]::IsNullOrEmpty($relativePath)) {
            $relativePath = 'index.html'
        }

        $relativePath = $relativePath.Replace('/', '\')
        $filePath = [System.IO.Path]::GetFullPath((Join-Path $root $relativePath))

        $status = '200 OK'
        $body = [byte[]]@()

        if (-not $filePath.StartsWith($rootPrefix, [System.StringComparison]::OrdinalIgnoreCase) -or
            -not (Test-Path -LiteralPath $filePath -PathType Leaf)) {
            $status = '404 Not Found'
            $contentType = 'text/plain; charset=utf-8'
        } else {
            $body = [System.IO.File]::ReadAllBytes($filePath)
            $extension = [System.IO.Path]::GetExtension($filePath).ToLower()
            $contentType = 'application/octet-stream'

            if ($mime.ContainsKey($extension)) {
                $contentType = $mime[$extension]
            }
        }

        $header = "HTTP/1.1 $status`r`n" +
                  "Content-Type: $contentType`r`n" +
                  "Content-Length: $($body.Length)`r`n" +
                  "Connection: close`r`n`r`n"

        $headerBytes = [System.Text.Encoding]::ASCII.GetBytes($header)
        $stream.Write($headerBytes, 0, $headerBytes.Length)

        if ($body.Length -gt 0) {
            $stream.Write($body, 0, $body.Length)
        }

        $stream.Flush()
    } catch {
    } finally {
        $client.Close()
    }
}
