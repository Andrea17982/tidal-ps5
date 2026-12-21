$ErrorActionPreference = 'Stop'
$build = Join-Path $PSScriptRoot 'build/windows'
cmake -S $PSScriptRoot -B $build -G 'Visual Studio 17 2022' -A x64
if ($LASTEXITCODE) { throw 'Configurazione fallita' }
cmake --build $build --config Release
if ($LASTEXITCODE) { throw 'Compilazione fallita' }
ctest --test-dir $build -C Release -V
if ($LASTEXITCODE) { throw 'Test falliti' }
