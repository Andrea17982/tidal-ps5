$ErrorActionPreference = 'Stop'
$image = 'evo-player/ps5-dev:llvm18-sdk-v0.42'
docker info --format '{{.ServerVersion}}'
if ($LASTEXITCODE) { throw 'Motore Docker non disponibile' }
docker image inspect $image | Out-Null
if ($LASTEXITCODE) { throw "Immagine locale assente: $image" }
$out = New-Item -ItemType Directory -Force -Path "$PSScriptRoot/build/ps5"
docker run --rm --pull=never --network=none --mount "type=bind,source=$PSScriptRoot,target=/src,readonly" --mount "type=bind,source=$($out.FullName),target=/out" $image bash -lc 'set -e; source /etc/profile.d/ps5-sdk.sh; "$CMAKE" -S /src -B /out -G Ninja -DCMAKE_BUILD_TYPE=Release; cmake --build /out; file /out/check_flac'
if ($LASTEXITCODE) { throw 'Build SDK fallita' }
