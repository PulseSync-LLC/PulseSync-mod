param([Parameter(Mandatory)][ValidateSet('Start', 'Install', 'Wait')][string]$Phase)

$ErrorActionPreference = 'Stop'
$root = Join-Path $env:RUNNER_TEMP 'pulsesync-rust'
$status = Join-Path $root 'status'
$log = Join-Path $root 'install.log'

if ($Phase -eq 'Start') {
    New-Item -ItemType Directory -Path $root | Out-Null
    $worker = Start-Process -FilePath (Join-Path $PSHOME 'pwsh.exe') -WindowStyle Hidden -PassThru `
        -ArgumentList '-NoProfile', '-NonInteractive', '-File', ('"' + $PSCommandPath + '"'), 'Install'
    Add-Content -LiteralPath $env:GITHUB_OUTPUT -Value "worker=$($worker.Id)"
    Write-Host 'Installing pinned Rust toolchains alongside cache restore and Yarn setup.'
    return
}

if ($Phase -eq 'Install') {
    $result = 'failed'
    $timer = [Diagnostics.Stopwatch]::StartNew()
    try {
        $versions = Get-ChildItem 'native/*/rust/rust-toolchain.toml' | ForEach-Object {
            $match = [regex]::Match((Get-Content -Raw -LiteralPath $_.FullName), 'channel\s*=\s*"([\d.]+)"')
            if (!$match.Success) { throw 'Missing pinned Rust toolchain.' }
            $match.Groups[1].Value
        } | Sort-Object -Unique
        foreach ($version in $versions) {
            rustup toolchain install $version --profile minimal --target x86_64-pc-windows-msvc --no-self-update --no-update *>> $log
            if ($LASTEXITCODE -ne 0) { throw 'Rust toolchain installation failed.' }
        }
        $result = 'ok'
    } finally {
        Add-Content -LiteralPath $log -Value "Rust installation took $($timer.ElapsedMilliseconds) ms."
        Set-Content -LiteralPath $status -Value $result
    }
    return
}

$worker = Get-Process -Id ([int]$env:RUST_WORKER) -ErrorAction SilentlyContinue
if ($worker -and !$worker.WaitForExit(300000)) { throw 'Timed out preparing Rust.' }
if (Test-Path -LiteralPath $log) { Get-Content -LiteralPath $log }
if (!(Test-Path -LiteralPath $status) -or (Get-Content -LiteralPath $status) -ne 'ok') { throw 'Rust toolchain installation failed.' }
