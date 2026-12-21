param([string]$Python="$HOME/AppData/Local/Programs/Python/Python314/python.exe")
$ErrorActionPreference='Stop'
function Check-Result { if ($LASTEXITCODE -ne 0) {throw "Comando terminato con codice $LASTEXITCODE"} }
Push-Location $PSScriptRoot
try {
    ./verify-browser.ps1
    $dir='build/browser/BrowserPS5-1.0.0-rc17'
    if (!(Test-Path "$dir/BrowserPS5.elf")) {Expand-Archive "$dir.zip" build/browser}
    if (!(Test-Path build/browser/source/.git)) {
        git clone --quiet --depth 1 --branch v1.0.0-rc17 https://github.com/ramalhoboss/BrowserPS5.git build/browser/source
        Check-Result
    }
    if ((git -C build/browser/source rev-parse HEAD) -ne '67e3ff598b33f209710d6d673d30cef806a9d39e') {throw 'Versione BrowserPS5 imprevista'}
    node headers.cjs
    Check-Result
    & $Python prepare-browser.py
    Check-Result
    if (!(Test-Path build/deps/ispc_texcomp) -or !(Test-Path build/deps/PIL)) {
        & $Python -m pip install --target build/deps --only-binary=:all: pillow==13.0.0 ispc_texcomp==1.0.1
        Check-Result
    }
    node pack.mjs
    Check-Result
    docker run --rm --network none --mount "type=bind,source=$PWD,target=/in,readonly" --mount "type=bind,source=$PWD/build,target=/out" evo-player/ps5-dev:llvm18-sdk-v0.42 bash /in/build-signal.sh
    Check-Result
    & $Python package.py
    Check-Result
    & $Python -c "import shutil;shutil.make_archive('build/Signal-0.3-PS5','zip','build/package','PPSA97386')"
    Check-Result
    Get-FileHash build/Signal-0.3-PS5.zip
} finally {Pop-Location}
