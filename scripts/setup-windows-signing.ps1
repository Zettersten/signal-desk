$ErrorActionPreference = 'Stop'
foreach ($name in 'ARTIFACT_SIGNING_ENDPOINT', 'ARTIFACT_SIGNING_ACCOUNT', 'ARTIFACT_SIGNING_PROFILE') {
  if (![Environment]::GetEnvironmentVariable($name)) { throw "Missing $name" }
}
$tools = Join-Path $env:RUNNER_TEMP 'signal-signing-tools'
New-Item -ItemType Directory -Path $tools -Force | Out-Null
nuget install Microsoft.ArtifactSigning.Client -Version 1.0.151 -Source https://api.nuget.org/v3/index.json -OutputDirectory $tools -NonInteractive
if ($LASTEXITCODE -ne 0) { throw 'Artifact Signing client installation failed' }
$dlib = Join-Path $tools 'Microsoft.ArtifactSigning.Client.1.0.151/bin/x64/Azure.CodeSigning.Dlib.dll'
$sdk = Join-Path ${env:ProgramFiles(x86)} 'Windows Kits/10/bin'
$signtool = Get-ChildItem $sdk -Directory | Where-Object { $_.Name -match '^10\.0\.\d+\.\d+$' -and [version]$_.Name -ge [version]'10.0.26100.0' } | Sort-Object { [version]$_.Name } -Descending | ForEach-Object { Join-Path $_.FullName 'x64/signtool.exe' } | Where-Object { Test-Path $_ } | Select-Object -First 1
if (!$signtool -or !(Test-Path $dlib)) { throw 'Artifact Signing dependencies were not found' }
$metadata = Join-Path $tools 'metadata.json'
@{
  Endpoint = $env:ARTIFACT_SIGNING_ENDPOINT
  CodeSigningAccountName = $env:ARTIFACT_SIGNING_ACCOUNT
  CertificateProfileName = $env:ARTIFACT_SIGNING_PROFILE
  CorrelationId = "signal-desk-$env:GITHUB_RUN_ID-$env:GITHUB_RUN_ATTEMPT"
  ExcludeCredentials = @('EnvironmentCredential','WorkloadIdentityCredential','ManagedIdentityCredential','SharedTokenCacheCredential','VisualStudioCredential','VisualStudioCodeCredential','AzurePowerShellCredential','AzureDeveloperCliCredential','InteractiveBrowserCredential','BrokerCredential')
} | ConvertTo-Json | Set-Content -Encoding utf8NoBOM $metadata
@("SIGNAL_SIGNTOOL=$signtool", "SIGNAL_SIGNING_DLIB=$dlib", "SIGNAL_SIGNING_METADATA=$metadata") | Add-Content -Encoding utf8 $env:GITHUB_ENV
$config = @{ bundle = @{ windows = @{ signCommand = @{ cmd = 'pwsh'; args = @('-NoProfile','-NonInteractive','-File', (Join-Path $env:GITHUB_WORKSPACE 'scripts/windows-sign.ps1'), '%1') } } } }
$config | ConvertTo-Json -Depth 6 | Set-Content -Encoding utf8NoBOM 'src-tauri/.windows-signing.json'
