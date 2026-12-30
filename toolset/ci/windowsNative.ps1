[CmdletBinding(DefaultParameterSetName = 'Verify')]
param(
    [Parameter(Mandatory, ParameterSetName = 'CheckCertificate')][switch]$CheckCertificate,
    [Parameter(Mandatory, ParameterSetName = 'Sign')][switch]$Sign,
    [Parameter(ParameterSetName = 'Sign')][string]$UnsignedManifest,
    [Parameter(Mandatory, ParameterSetName = 'Verify')][string]$VerifyDirectory
)

$ErrorActionPreference = 'Stop'
$expectedThumbprint = 'EBA26D463ED955D2BFEDC32D77DDC8EA08898A77'
$native = Get-Content -Raw -LiteralPath (Join-Path $PSScriptRoot 'windowsNative.json') | ConvertFrom-Json
$prebuilt = $native.prebuilt
if (!$native.rust -or !$prebuilt.name -or $prebuilt.sha256 -cnotmatch '^[a-f0-9]{64}$') { throw 'Missing PulseSync native signing targets.' }
$targets = @($native.rust) + $prebuilt.name
if ($UnsignedManifest) {
    $unsigned = Get-Content -Raw -LiteralPath $UnsignedManifest | ConvertFrom-Json -AsHashtable
    if ($unsigned.Count -ne $native.rust.Count) { throw 'Unexpected unsigned manifest.' }
}

# Use the embedded Authenticode signature, including for PE files with a .node extension.
if (!$CheckCertificate) {
    Add-Type -TypeDefinition @'
using System;
using System.Runtime.InteropServices;
public static class PulseSyncWinTrust {
    [StructLayout(LayoutKind.Sequential, CharSet = CharSet.Unicode)]
    struct FileInfo {
        public uint size;
        [MarshalAs(UnmanagedType.LPWStr)] public string path;
        public IntPtr file, subject;
    }
    [StructLayout(LayoutKind.Sequential)]
    struct TrustData {
        public uint size;
        public IntPtr policy, sip;
        public uint ui, revocation, choice;
        public IntPtr file;
        public uint stateAction;
        public IntPtr state, url;
        public uint flags, context;
    }
    [DllImport("wintrust.dll", ExactSpelling = true)]
    static extern int WinVerifyTrust(IntPtr window, ref Guid action, ref TrustData data);
    public static int Verify(string path) {
        var file = new FileInfo { size = (uint)Marshal.SizeOf<FileInfo>(), path = path };
        var pointer = Marshal.AllocHGlobal(Marshal.SizeOf<FileInfo>());
        try {
            Marshal.StructureToPtr(file, pointer, false);
            var data = new TrustData { size = (uint)Marshal.SizeOf<TrustData>(), ui = 2, choice = 1, file = pointer, flags = 0x1010 };
            var action = new Guid("00AAC56B-CD44-11D0-8CC2-00C04FC295EE");
            return WinVerifyTrust(new IntPtr(-1), ref action, ref data);
        } finally {
            Marshal.DestroyStructure<FileInfo>(pointer);
            Marshal.FreeHGlobal(pointer);
        }
    }
}
'@
}

function Test-PulseSyncSignature([string]$FilePath) {
    # CERT_E_UNTRUSTEDROOT is expected only for the pinned self-signed client certificate.
    $result = [PulseSyncWinTrust]::Verify($FilePath)
    if ($result -notin 0, -2146762487) { return $false }
    $signer = [Security.Cryptography.X509Certificates.X509Certificate]::CreateFromSignedFile($FilePath)
    try { return $signer.GetCertHashString() -ceq $expectedThumbprint } finally { $signer.Dispose() }
}

$certificate = $null
$pfx = $null
try {
    if ($Sign -or $CheckCertificate) {
        if (!$env:PULSESYNC_WINDOWS_PFX_BASE64 -or !$env:PULSESYNC_WINDOWS_PFX_PASSWORD) {
            throw 'Windows signing requires PULSESYNC_WINDOWS_PFX_BASE64 and PULSESYNC_WINDOWS_PFX_PASSWORD.'
        }
        try {
            $pfx = [Convert]::FromBase64String($env:PULSESYNC_WINDOWS_PFX_BASE64)
            $certificate = [Security.Cryptography.X509Certificates.X509Certificate2]::new(
                $pfx, $env:PULSESYNC_WINDOWS_PFX_PASSWORD, [Security.Cryptography.X509Certificates.X509KeyStorageFlags]::EphemeralKeySet)
        } catch {
            throw 'Failed to load the PulseSync Windows signing certificate.'
        } finally {
            $env:PULSESYNC_WINDOWS_PFX_BASE64 = $null
            $env:PULSESYNC_WINDOWS_PFX_PASSWORD = $null
            if ($pfx) { [Array]::Clear($pfx, 0, $pfx.Length) }
        }
        if ($certificate.Thumbprint -cne $expectedThumbprint -or !$certificate.HasPrivateKey -or
            $certificate.NotAfter -le [DateTime]::Now -or $certificate.NotBefore -gt [DateTime]::Now) {
            throw 'A valid private key for the pinned PulseSync client certificate is required.'
        }
        if ($CheckCertificate) {
            Write-Host "Verified PulseSync signing certificate [$expectedThumbprint]"
            return
        }
        $root = (Get-Item -LiteralPath (Join-Path $PSScriptRoot '../..')).FullName
    } else {
        $root = (Get-Item -LiteralPath $VerifyDirectory).FullName
    }
    foreach ($name in $targets) {
        if ($name -cnotmatch '^[a-z0-9_]+\.(exe|node)$') { throw 'Invalid native signing target.' }
        $file = $root
        $parts = if (!$Sign) {
            $name
        } elseif ($name -ceq $prebuilt.name) {
            if ($prebuilt.directory -cne 'node_modules/@pulsesync/electron-taskbar-thumbnail/prebuilds/win32-x64') { throw 'Unexpected thumbnail package path.' }
            @('src') + $prebuilt.directory.Split('/') + $name
        } else {
            'src', 'main', 'native_modules', [IO.Path]::GetFileNameWithoutExtension($name), $name
        }
        foreach ($part in $parts) {
            $item = Get-Item -LiteralPath (Join-Path $file $part)
            if ($item.Attributes -band [IO.FileAttributes]::ReparsePoint) { throw "Unexpected link in native path for $name." }
            $file = $item.FullName
        }
        if ($Sign -and $name -ceq $prebuilt.name) {
            if ((Get-FileHash -LiteralPath $file -Algorithm SHA256).Hash -ne $prebuilt.sha256) { throw 'Unsigned thumbnail prebuild changed before signing.' }
        } elseif ($UnsignedManifest -and (Get-FileHash -LiteralPath $file -Algorithm SHA256).Hash -ne $unsigned[$name].sha256) {
            throw "Unsigned file changed before signing: $name."
        }
        if ($Sign -and !(Test-PulseSyncSignature $file)) {
            Set-AuthenticodeSignature -LiteralPath $file -Certificate $certificate -HashAlgorithm SHA256 -IncludeChain Signer | Out-Null
        }
        if (!(Test-PulseSyncSignature $file)) { throw "Invalid PulseSync Authenticode signature for $name." }
        Write-Host "Verified $name [$expectedThumbprint]"
    }
    if ($Sign -and $env:GITHUB_ENV) {
        "PULSESYNC_SIGNED_SOURCE=$(Join-Path $root 'src')" | Out-File -LiteralPath $env:GITHUB_ENV -Encoding utf8 -Append
    }
} finally {
    if ($certificate) { $certificate.Dispose() }
}
