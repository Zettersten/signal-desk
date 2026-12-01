param([Parameter(Mandatory)][string]$FilePath)
$ErrorActionPreference = 'Stop'
& $env:SIGNAL_SIGNTOOL sign /fd SHA256 /td SHA256 /tr http://timestamp.acs.microsoft.com /dlib $env:SIGNAL_SIGNING_DLIB /dmdf $env:SIGNAL_SIGNING_METADATA $FilePath
if ($LASTEXITCODE -ne 0) { throw "Authenticode signing failed: $LASTEXITCODE" }
$signature = Get-AuthenticodeSignature -LiteralPath $FilePath
if ($signature.Status -ne 'Valid' -or !$signature.TimeStamperCertificate -or $signature.SignerCertificate.GetNameInfo('SimpleName', $false) -ne 'Nenvy LLC') {
  throw "Expected a valid timestamped Nenvy LLC signature on $FilePath; got $($signature.Status)."
}
Write-Host "Verified timestamped Nenvy LLC signature: $(Split-Path $FilePath -Leaf)"
