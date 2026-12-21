param([string]$Archive)
$ErrorActionPreference = 'Stop'
$name = 'BrowserPS5-1.0.0-rc17.zip'
$url = "https://github.com/ramalhoboss/BrowserPS5/releases/download/v1.0.0-rc17/$name"
$zipHash = '7d27a7c7f1cc42d40697833a4040646cf9b43854dc214c649681a0283b08d04b'
$elfHash = '61a5cb6848dcb3c145c22e24a1433b66801d7770b8331f00b25a2fea3f80a575'
$base = Join-Path $PSScriptRoot 'build/browser'
New-Item -ItemType Directory -Force -Path $base | Out-Null
if (!$Archive) {
    $Archive = Join-Path $base $name
    if (!(Test-Path -LiteralPath $Archive)) {
        $temp = Join-Path $base ([guid]::NewGuid().ToString()+'.part')
        try {
            Invoke-WebRequest -UseBasicParsing -Uri $url -OutFile $temp -TimeoutSec 180
            if ((Get-FileHash -LiteralPath $temp).Hash -ne $zipHash) { throw 'SHA-256 ZIP errato' }
            Move-Item -LiteralPath $temp -Destination $Archive
        } finally {
            if (Test-Path -LiteralPath $temp) { Remove-Item -LiteralPath $temp }
        }
    }
}
if ((Get-FileHash -LiteralPath $Archive).Hash -ne $zipHash) { throw 'SHA-256 ZIP errato' }
Add-Type -AssemblyName System.IO.Compression.FileSystem
$zip = [IO.Compression.ZipFile]::OpenRead((Get-Item -LiteralPath $Archive).FullName)
try {
    $entries = @($zip.Entries | Where-Object Name -eq 'BrowserPS5.elf')
    if ($entries.Count -ne 1) { throw 'Installer mancante o ambiguo' }
    $stream = $entries[0].Open()
    try {
        if ((Get-FileHash -InputStream $stream -Algorithm SHA256).Hash -ne $elfHash) { throw 'SHA-256 ELF errato' }
    } finally { $stream.Dispose() }
} finally { $zip.Dispose() }
Write-Output "ZIP e installer rc17 verificati in $Archive. Nessun invio alla console."
