<# : 1v9 PIRATE SPACEGLIDE MAFFIA - 2. monitor tracker
@echo off
title 1v9 PIRATE MAFFIA tracker
powershell -NoProfile -ExecutionPolicy Bypass -Command "iex ([IO.File]::ReadAllText('%~f0', [Text.Encoding]::UTF8))"
pause
exit /b
#>

# Mit csinal: egy kis helyi weboldalt indit (http://localhost:8765), ami a guide-ot mutatja
# a masodik monitoron. Csak azt figyeli, hogy lenyomtad-e az F7/F8/F9 gombot (mint egy Discord
# vagy OBS hotkey). A Fortnite-hoz nem nyul, a kepernyot nem olvassa, gombot nem nyom helyetted.

$PORT = 8765
$SITE = 'https://nagylevy.github.io/tuzvedelem/fortnite/'
# Windows virtual-key kodok: F7 = 0x76, F8 = 0x77, F9 = 0x78
$KEYS = [ordered]@{ next = 0x77; prev = 0x76; reset = 0x78 }

$ErrorActionPreference = 'Stop'
try { [Console]::OutputEncoding = [Text.Encoding]::UTF8 } catch {}
Add-Type -Namespace Trk -Name Kb -MemberDefinition '[DllImport("user32.dll")] public static extern short GetAsyncKeyState(int vKey);'

Write-Host ''
Write-Host '  1v9 PIRATE SPACEGLIDE MAFFIA  -  2. monitor tracker' -ForegroundColor Yellow
Write-Host ''
$who = Read-Host '  Ki vagy?  1 = nowaybeni   2 = Benec   3 = dagi'
if ($who -notmatch '^[123]$') { $who = '1' }

try {
  [Net.ServicePointManager]::SecurityProtocol = [Net.SecurityProtocolType]::Tls12
  $wc = New-Object Net.WebClient
  $wc.Encoding = [Text.Encoding]::UTF8
  $html = $wc.DownloadString($SITE + 'index.html?v=' + [DateTime]::UtcNow.Ticks)
} catch {
  Write-Host '  Nem tudtam letolteni a guide-ot. Van net?' -ForegroundColor Red
  return
}
$page = [Text.Encoding]::UTF8.GetBytes($html.Replace('<head>', '<head><base href="' + $SITE + '">'))

$listener = New-Object Net.HttpListener
$listener.Prefixes.Add("http://localhost:$PORT/")
try { $listener.Start() } catch {
  Write-Host "  A $PORT-es port foglalt. Fut mar egy tracker? Zard be, es inditsd ujra." -ForegroundColor Red
  return
}

$boot = [string][DateTime]::UtcNow.Ticks
$count = @{ next = 0; prev = 0; reset = 0 }
$down = @{ next = $false; prev = $false; reset = $false }
$label = @{ next = 'F8  kovetkezo chest'; prev = 'F7  vissza'; reset = 'F9  elolrol' }

Start-Process "http://localhost:$PORT/?p=$who"
Write-Host ''
Write-Host '  Megnyitottam a bongeszoben. Huzd at a 2. monitorra, es nyomj F11-et (teljes kepernyo).' -ForegroundColor Green
Write-Host '  F8 = kovetkezo chest    F7 = vissza    F9 = elolrol'
Write-Host ''
Write-Host '  OBS-hez (widget a minimap melle):' -ForegroundColor Yellow
Write-Host '    Forrasok -> + -> Bongeszo (Browser)'
Write-Host "    URL:  http://localhost:$PORT/?p=$who&mini=1" -ForegroundColor Cyan
Write-Host '    Szelesseg 420, magassag 600. Huzd a minimap melle a Display Capture fole.'
Write-Host ''
Write-Host '  Ezt az ablakot hagyd nyitva. Kilepes: zard be az ablakot.'
Write-Host ''

$task = $listener.GetContextAsync()
while ($true) {
  foreach ($k in $KEYS.Keys) {
    $isDown = ([Trk.Kb]::GetAsyncKeyState($KEYS[$k]) -band 0x8000) -ne 0
    if ($isDown -and -not $down[$k]) {
      $count[$k]++
      Write-Host ('  ' + (Get-Date -Format 'HH:mm:ss') + '  ' + $label[$k])
    }
    $down[$k] = $isDown
  }
  if (-not $task.Wait(15)) { continue }
  $ctx = $task.Result
  $task = $listener.GetContextAsync()
  $res = $ctx.Response
  $path = $ctx.Request.Url.AbsolutePath
  if ($path -eq '/state') {
    $body = [Text.Encoding]::UTF8.GetBytes((@{ boot = $boot; next = $count.next; prev = $count.prev; reset = $count.reset } | ConvertTo-Json -Compress))
    $res.ContentType = 'application/json'
  } elseif ($path -eq '/' -or $path -eq '/index.html') {
    $body = $page
    $res.ContentType = 'text/html; charset=utf-8'
  } else {
    $body = [byte[]]@()
    $res.StatusCode = 404
  }
  $res.Headers['Cache-Control'] = 'no-store'
  try { $res.OutputStream.Write($body, 0, $body.Length) } catch {}
  $res.Close()
}
