window.DOCTOR_DATA = {
  config: {
    appName: 'KiberБАЗА | Доктор',
    version: 'v1.0',
    logoPath: 'assets/logo-doctor.jpg',
    yandexMetrikaId: '115580233',
    smartScreenHint: 'Если Windows покажет синее окно SmartScreen: нажмите «Подробнее» -> «Выполнить в любом случае».',
    adminHint: 'Скрипты с меткой «Администратор» запускайте через ПКМ по файлу -> «Запуск от имени администратора».',
    ecosystemLinks: [
      {
        label: 'База знаний',
        url: 'https://guidekiberone.kaiten.site',
        iconPath: 'assets/eco-kb.png',
        external: true
      },
      {
        label: 'Отчеты',
        url: 'https://kiberbaza.github.io/otchety/',
        iconPath: 'assets/eco-otchety.png',
        external: true
      }
    ],
    workstations: [
      'ПК-1',
      'ПК-2',
      'ПК-3',
      'ПК-4',
      'ПК-5',
      'ПК-6',
      'ПК-7',
      'ПК-8',
      'ПК-9',
      'ПК-10',
      'ПК-11',
      'ПК-12',
      'Ноут тьютора',
      'Проектор / Общее'
    ],
    urgencies: [
      {
        id: 'urgent',
        label: 'Срывается урок',
        tag: '[СРОЧНО]',
        tone: 'danger'
      },
      {
        id: 'break',
        label: 'Терпит до перерыва',
        tag: '[ДО ПЕРЕРЫВА]',
        tone: 'warning'
      },
      {
        id: 'after',
        label: 'После смены',
        tag: '[ПОСЛЕ СМЕНЫ]',
        tone: 'neutral'
      }
    ],
    quickSearchTags: [
      'ютуб не грузит',
      'нет картинки',
      'тишина в наушниках',
      'уборка смены'
    ],
    scriptFilters: [
      { id: 'all', label: 'Все' },
      { id: 'network', label: 'Сеть и Zapret' },
      { id: 'system', label: 'Система и звук' },
      { id: 'software', label: 'Учебный софт' },
      { id: 'cleanup', label: 'Уборка' }
    ],
    defaultTriedSteps: [
      'Перезагрузили компьютер или устройство',
      'Проверили кабели, питание и разъемы',
      'Запустили подходящий .bat-скрипт из Доктора',
      'Проверили, повторяется ли проблема на соседнем ПК'
    ]
  },

  scripts: [
    {
      id: 'fix-zapret',
      filename: 'kiber-fix-zapret.bat',
      title: 'Сброс Zapret и WinDivert',
      shortTitle: 'Сброс Zapret',
      category: 'network',
      categoryLabel: 'Сеть и Zapret',
      requiresAdmin: true,
      featured: true,
      description: 'Снимает зависший процесс winws.exe, удаляет драйвер WinDivert и сбрасывает кэш DNS без перезагрузки ноутбука.',
      keywords: [
        'zapret',
        'запрет',
        'windivert',
        'winws',
        'ютуб',
        'youtube',
        'дискорд',
        'discord',
        'роблокс',
        'roblox',
        'обход'
      ],
      code: [
        '@chcp 65001 >nul',
        '@echo off',
        'net session >nul 2>&1 || (echo Ошибка: запустите файл через ПКМ -^> «Запуск от имени администратора» & pause & exit /b 1)',
        'title KiberБАЗА Доктор - Сброс Zapret и WinDivert',
        'echo [1/3] Останавливаем зависший процесс winws.exe...',
        'taskkill /F /IM winws.exe >nul 2>&1',
        'echo [2/3] Останавливаем и удаляем драйвер WinDivert...',
        'sc stop WinDivert >nul 2>&1',
        'sc delete WinDivert >nul 2>&1',
        'sc stop WinDivert14 >nul 2>&1',
        'sc delete WinDivert14 >nul 2>&1',
        'echo [3/3] Очищаем кэш DNS...',
        'ipconfig /flushdns >nul',
        'echo.',
        'echo Готово! Перезагрузка не требуется. Запустите нужную стратегию Zapret заново.',
        'pause'
      ].join('\n')
    },
    {
      id: 'fix-audio',
      filename: 'kiber-fix-audio.bat',
      title: 'Перезапуск службы звука Windows',
      shortTitle: 'Перезапуск звука',
      category: 'system',
      categoryLabel: 'Система и звук',
      requiresAdmin: true,
      featured: true,
      description: 'Перезапускает системные аудиослужбы Audiosrv и AudioEndpointBuilder и открывает выбор устройства вывода.',
      keywords: [
        'звук',
        'наушники',
        'колонки',
        'тишина',
        'микрофон',
        'audiosrv',
        'динамики',
        'аудио'
      ],
      code: [
        '@chcp 65001 >nul',
        '@echo off',
        'net session >nul 2>&1 || (echo Ошибка: запустите файл через ПКМ -^> «Запуск от имени администратора» & pause & exit /b 1)',
        'title KiberБАЗА Доктор - Перезапуск службы звука',
        'echo [1/3] Останавливаем аудиослужбы Windows...',
        'net stop Audiosrv /y >nul 2>&1',
        'net stop AudioEndpointBuilder /y >nul 2>&1',
        'echo [2/3] Запускаем службы заново...',
        'net start AudioEndpointBuilder >nul 2>&1',
        'net start Audiosrv >nul 2>&1',
        'echo [3/3] Открываем параметры звука для проверки выхода...',
        'start "" ms-settings:sound',
        'echo.',
        'echo Готово! Выберите наушники или динамики в открывшемся окне и проверьте звук.',
        'pause'
      ].join('\n')
    },
    {
      id: 'fix-wifi',
      filename: 'kiber-fix-wifi.bat',
      title: 'Сброс сети, DNS и Wi-Fi',
      shortTitle: 'Сброс Wi-Fi и DNS',
      category: 'network',
      categoryLabel: 'Сеть и Zapret',
      requiresAdmin: true,
      featured: false,
      summary: 'Обновляет IP-адрес (release/renew), очищает кэш DNS и перезапускает службу Wi-Fi (WlanSvc) без перезагрузки Windows.',
      description: 'Обновляет IP-адрес (release/renew), очищает кэш DNS и перезапускает службу Wi-Fi (WlanSvc) без перезагрузки Windows.',
      keywords: [
        'вайфай',
        'wifi',
        'wi-fi',
        'интернет',
        'сеть',
        'dns',
        'без доступа',
        'сайты не открываются'
      ],
      code: [
        '@chcp 65001 >nul',
        '@echo off',
        'net session >nul 2>&1 || (echo Ошибка: запустите файл через ПКМ -^> «Запуск от имени администратора» & pause & exit /b 1)',
        'title KiberБАЗА Доктор - Сброс сети и Wi-Fi',
        'echo [1/3] Обновляем IP-адрес (release / renew)...',
        'ipconfig /release >nul 2>&1',
        'ipconfig /renew >nul 2>&1',
        'echo [2/3] Очищаем кэш DNS...',
        'ipconfig /flushdns >nul',
        'echo [3/3] Перезапускаем службу автонастройки Wi-Fi (WlanSvc)...',
        'net stop WlanSvc /y >nul 2>&1',
        'net start WlanSvc >nul 2>&1',
        'echo.',
        'echo Готово! Перезагрузка не требуется. Проверьте подключение к школьному Wi-Fi.',
        'pause'
      ].join('\n')
    },
    {
      id: 'kill-soft',
      filename: 'kiber-kill-soft.bat',
      title: 'Снять зависший учебный софт',
      shortTitle: 'Снять зависший софт',
      category: 'software',
      categoryLabel: 'Учебный софт',
      requiresAdmin: false,
      featured: false,
      description: 'Мягко и быстро снимает зависшие процессы Roblox Studio, Minecraft, Blender, Unity, Scratch, VS Code и PyCharm.',
      keywords: [
        'завис',
        'roblox',
        'роблокс',
        'minecraft',
        'майнкрафт',
        'blender',
        'блендер',
        'unity',
        'scratch',
        'скретч',
        'vscode',
        'pycharm',
        'программа не отвечает'
      ],
      code: [
        '@chcp 65001 >nul',
        '@echo off',
        'title KiberБАЗА Доктор - Снятие зависшего учебного софта',
        'echo Закрываем зависшие учебные программы...',
        'for %%P in (',
        '  RobloxStudioBeta.exe',
        '  RobloxPlayerBeta.exe',
        '  Blender.exe',
        '  Unity.exe',
        '  "Unity Hub.exe"',
        '  "Scratch 3.exe"',
        '  "Scratch Desktop.exe"',
        '  Code.exe',
        '  pycharm64.exe',
        '  javaw.exe',
        '  TLauncher.exe',
        '  Minecraft.Windows.exe',
        ') do (',
        '  taskkill /F /IM %%~P >nul 2>&1',
        ')',
        'echo.',
        'echo Готово! Зависшие процессы закрыты. Можно запускать программу заново.',
        'pause'
      ].join('\n')
    },
    {
      id: 'shift-cleanup',
      filename: 'kiber-cleanup-shift.bat',
      title: 'Полная уборка и восстановление ПК после смены',
      shortTitle: 'Уборка ПК',
      category: 'cleanup',
      categoryLabel: 'Уборка',
      requiresAdmin: false,
      featured: true,
      summary: 'Закрывает браузеры, удаляет мусорное ПО, чистит Загрузки и Корзину, возвращает стандартные обои, экран блокировки, названия и сортировку иконок.',
      description: 'Закрывает браузеры, удаляет мусорное ПО (Мир Танков/Lesta, VK Play, Zona, MediaGet, uTorrent, BlueStacks, Amigo, Opera GX и др.), чистит Загрузки и Корзину, возвращает стандартные названия значков (Этот компьютер, Корзина), случайные стандартные обои, экран блокировки и автосортировку иконок.',
      keywords: [
        'уборка',
        'смена',
        'загрузки',
        'корзина',
        'очистка',
        'после урока',
        'cleanup',
        'закрыть браузеры',
        'обои',
        'экран блокировки',
        'иконки',
        'сортировка',
        'мой компьютер',
        'этот компьютер',
        'переименовали',
        'мир танков',
        'lesta',
        'мусор',
        'bluestacks',
        'zona',
        'mediaget',
        'utorrent',
        'amigo',
        'opera gx'
      ],
      code: [
        '@chcp 65001 >nul',
        '@echo off',
        'title KiberБАЗА Доктор - Полная уборка и восстановление ПК после смены',
        'set "BAT_FILE=%~f0"',
        'powershell -NoProfile -ExecutionPolicy Bypass -Command "$c = ((Get-Content -LiteralPath $env:BAT_FILE -Encoding UTF8 -Raw) -split \'(?m)^:KIBER_PS_BEGIN\\r?$\', 2)[1]; Invoke-Expression $c"',
        'echo.',
        'pause',
        'exit /b 0',
        '',
        ':KIBER_PS_BEGIN',
        '$ErrorActionPreference = "SilentlyContinue"',
        '',
        'Write-Host "[1/8] Закрываем браузеры и лишние игровые/мусорные процессы..."',
        '$procsToKill = @(',
        '  "chrome","msedge","browser","firefox","opera","amigo","atom","wavebrowser",',
        '  "lgc","wgc","WorldOfTanks","WorldOfWarships","GameCenter","VKPlay",',
        '  "Zona","mediaget","uTorrent","BitTorrent","Shareman",',
        '  "HD-Player","BlueStacks","dnplayer","Nox","MailRuUpdater","guardmailru",',
        '  "DriverPack","cheatengine-x86_64","cheatengine-i386"',
        ')',
        'foreach ($p in $procsToKill) { Stop-Process -Name $p -Force }',
        '',
        'Write-Host "[2/8] Ищем и удаляем мусорные программы (Мир Танков, Zona, эмуляторы, adware)..."',
        '$junkPattern = "Мир танков|Мир кораблей|World of Tanks|World of Warships|Lesta Game Center|Wargaming|War Thunder|Gaijin|Crossout|Warface|VK Play|MY\\.GAMES|Mail\\.Ru|Спутник@Mail|GameCenter|BlueStacks|LDPlayer|NoxPlayer|BigNox|GameLoop|MEmu|MediaGet|Zona|uTorrent|µTorrent|BitTorrent|Shareman|Amigo|Амиго|Opera GX|WaveBrowser|OneBrowser|WebCompanion|Lavasoft|DriverPack|Driver Booster|IObit|Advanced SystemCare|360 Total Security|Cheat Engine|AutoClicker|OP Auto Clicker"',
        '$safePattern = "Roblox|Minecraft|Scratch|Unity|Blender|Visual Studio|VS Code|PyCharm|Python|Node\\.js|Git|Figma|Microsoft|Windows|Intel|AMD|NVIDIA|Realtek"',
        '$uninstallPaths = @(',
        '  "HKLM:\\SOFTWARE\\Microsoft\\Windows\\CurrentVersion\\Uninstall\\*",',
        '  "HKLM:\\SOFTWARE\\WOW6432Node\\Microsoft\\Windows\\CurrentVersion\\Uninstall\\*",',
        '  "HKCU:\\SOFTWARE\\Microsoft\\Windows\\CurrentVersion\\Uninstall\\*"',
        ')',
        '$foundJunk = Get-ItemProperty $uninstallPaths | Where-Object {',
        '  $name = [string]$_.DisplayName',
        '  $pub = [string]$_.Publisher',
        '  ($name -match $junkPattern -or $pub -match $junkPattern) -and ($name -notmatch $safePattern)',
        '}',
        'foreach ($app in $foundJunk) {',
        '  Write-Host ("  - Удаляем: " + $app.DisplayName)',
        '  $cmd = if ($app.QuietUninstallString) { $app.QuietUninstallString } else { $app.UninstallString }',
        '  if ($cmd) {',
        '    if ($cmd -match "\\{[0-9A-Fa-f-]{36}\\}") {',
        '      $proc = Start-Process "msiexec.exe" -ArgumentList ("/x " + $Matches[0] + " /qn /norestart") -PassThru',
        '    } else {',
        '      $exe = $null; $args = ""',
        '      if ($cmd -match \'^"([^"]+)"\\s*(.*)$\') { $exe = $Matches[1]; $args = $Matches[2] }',
        '      elseif ($cmd -match \'^(\\S+)\\s*(.*)$\') { $exe = $Matches[1]; $args = $Matches[2] }',
        '      if ($exe -and (Test-Path -LiteralPath $exe)) {',
        '        if ($args -notmatch "(/S|/SILENT|/VERYSILENT|--silent|-s|/quiet|/qn)") { $args = ($args + " /S /VERYSILENT /NORESTART").Trim() }',
        '        $proc = Start-Process -FilePath $exe -ArgumentList $args -PassThru',
        '      }',
        '    }',
        '    if ($proc) {',
        '      if (-not $proc.WaitForExit(25000)) { $proc.Kill() }',
        '    }',
        '  }',
        '}',
        '$runKeys = @(',
        '  "HKCU:\\Software\\Microsoft\\Windows\\CurrentVersion\\Run",',
        '  "HKLM:\\Software\\Microsoft\\Windows\\CurrentVersion\\Run",',
        '  "HKLM:\\Software\\WOW6432Node\\Microsoft\\Windows\\CurrentVersion\\Run"',
        ')',
        'foreach ($rk in $runKeys) {',
        '  $item = Get-Item -Path $rk',
        '  if ($item) {',
        '    foreach ($valName in $item.GetValueNames()) {',
        '      $valData = [string](Get-ItemPropertyValue -Path $rk -Name $valName)',
        '      if (($valName -match $junkPattern -or $valData -match $junkPattern) -and ($valName -notmatch $safePattern)) {',
        '        Remove-ItemProperty -Path $rk -Name $valName -Force',
        '      }',
        '    }',
        '  }',
        '}',
        '$shortcutDirs = @(',
        '  (Join-Path $env:USERPROFILE "Desktop"),',
        '  "C:\\Users\\Public\\Desktop",',
        '  (Join-Path $env:APPDATA "Microsoft\\Windows\\Start Menu\\Programs"),',
        '  "C:\\ProgramData\\Microsoft\\Windows\\Start Menu\\Programs"',
        ')',
        'foreach ($dir in $shortcutDirs) {',
        '  if (Test-Path -LiteralPath $dir) {',
        '    Get-ChildItem -LiteralPath $dir -Recurse -File | Where-Object {',
        '      ($_.Extension -eq ".url") -or ($_.Extension -eq ".lnk" -and $_.BaseName -match $junkPattern)',
        '    } | Remove-Item -Force',
        '  }',
        '}',
        '',
        'Write-Host "[3/8] Очищаем папку «Загрузки», временные файлы и Корзину..."',
        '$dlPath = Join-Path $env:USERPROFILE "Downloads"',
        'if (Test-Path -LiteralPath $dlPath) { Get-ChildItem -LiteralPath $dlPath -Force | Remove-Item -Recurse -Force }',
        'if (Test-Path -LiteralPath $env:TEMP) { Get-ChildItem -LiteralPath $env:TEMP -Force | Remove-Item -Recurse -Force }',
        'Clear-RecycleBin -Force',
        '',
        'Write-Host "[4/8] Возвращаем стандартные названия системных значков (Этот компьютер, Корзина и др.)..."',
        '$sysClsids = @(',
        '  "{20D04FE0-3AEA-1069-A2D8-08002B30309D}",',
        '  "{645FF040-5081-101B-9F08-00AA002F954E}",',
        '  "{F02C1A0D-BE21-4350-88B0-7367FC96EF3C}",',
        '  "{5399E694-6CE5-4D6C-8FCE-1D8870FDCBA0}",',
        '  "{59031A47-3F72-44A7-89C5-5595FE6B30EE}",',
        '  "{031E4825-7B94-4DC3-B131-E946B44C8DD5}"',
        ')',
        'foreach ($clsid in $sysClsids) {',
        '  $keyPath = "HKCU:\\Software\\Microsoft\\Windows\\CurrentVersion\\Explorer\\CLSID\\" + $clsid',
        '  if (Test-Path -LiteralPath $keyPath) { Remove-Item -LiteralPath $keyPath -Recurse -Force }',
        '}',
        '',
        'Write-Host "[5/8] Устанавливаем случайные стандартные обои Windows..."',
        '$wallpapers = Get-ChildItem -Path "C:\\Windows\\Web\\Wallpaper" -Recurse -File | Where-Object { $_.Extension -match "^\\.(jpg|jpeg|png)$" -and $_.Length -gt 50KB }',
        'if (-not $wallpapers) { $wallpapers = Get-ChildItem -Path "C:\\Windows\\Web\\4K\\Wallpaper" -Recurse -File | Where-Object { $_.Extension -match "^\\.(jpg|jpeg|png)$" } }',
        'if ($wallpapers) {',
        '  $pickedWp = ($wallpapers | Get-Random).FullName',
        '  Set-ItemProperty -Path "HKCU:\\Control Panel\\Desktop" -Name "WallpaperStyle" -Value "10"',
        '  Set-ItemProperty -Path "HKCU:\\Control Panel\\Desktop" -Name "TileWallpaper" -Value "0"',
        '  Set-ItemProperty -Path "HKCU:\\Control Panel\\Desktop" -Name "WallPaper" -Value $pickedWp',
        '  if (-not ("KiberWall" -as [type])) { Add-Type -TypeDefinition \'using System.Runtime.InteropServices; public class KiberWall { [DllImport("user32.dll", CharSet=CharSet.Unicode)] public static extern int SystemParametersInfo(int uAction, int uParam, string lpvParam, int fuWinIni); }\' }',
        '  [KiberWall]::SystemParametersInfo(0x0014, 0, $pickedWp, 3) | Out-Null',
        '  Write-Host ("  - Новые обои: " + (Split-Path $pickedWp -Leaf))',
        '}',
        '',
        'Write-Host "[6/8] Возвращаем стандартный экран блокировки Windows..."',
        '$lockImgs = Get-ChildItem -Path "C:\\Windows\\Web\\Screen" -Recurse -File | Where-Object { $_.Extension -match "^\\.(jpg|jpeg|png)$" }',
        '$pickedLock = if ($lockImgs) { ($lockImgs | Get-Random).FullName } else { "C:\\Windows\\Web\\Wallpaper\\Windows\\img0.jpg" }',
        'if (Test-Path -LiteralPath "HKCU:\\Software\\Microsoft\\Windows\\CurrentVersion\\Lock Screen") {',
        '  Remove-ItemProperty -Path "HKCU:\\Software\\Microsoft\\Windows\\CurrentVersion\\Lock Screen" -Name "SlideshowEnabled" -Force',
        '}',
        'if (Test-Path -LiteralPath "HKCU:\\Software\\Microsoft\\Windows\\CurrentVersion\\ContentDeliveryManager") {',
        '  Set-ItemProperty -Path "HKCU:\\Software\\Microsoft\\Windows\\CurrentVersion\\ContentDeliveryManager" -Name "RotatingLockScreenEnabled" -Value 0 -Type DWord',
        '}',
        'if (Test-Path -LiteralPath $pickedLock) {',
        '  try {',
        '    Add-Type -AssemblyName System.Runtime.WindowsRuntime',
        '    $null = [Windows.Storage.StorageFile,Windows.Storage,ContentType=WindowsRuntime]',
        '    $null = [Windows.System.UserProfile.LockScreen,Windows.System.UserProfile,ContentType=WindowsRuntime]',
        '    $asTaskGeneric = ([System.WindowsRuntimeSystemExtensions].GetMethods() | Where-Object { $_.Name -eq "AsTask" -and $_.GetParameters().Count -eq 1 -and $_.GetParameters()[0].ParameterType.Name -eq \'IAsyncOperation`1\' })[0]',
        '    $asTaskAction = ([System.WindowsRuntimeSystemExtensions].GetMethods() | Where-Object { $_.Name -eq "AsTask" -and $_.GetParameters().Count -eq 1 -and $_.GetParameters()[0].ParameterType.Name -eq "IAsyncAction" })[0]',
        '    $op = [Windows.Storage.StorageFile]::GetFileFromPathAsync($pickedLock)',
        '    $fileTask = $asTaskGeneric.MakeGenericMethod([Windows.Storage.StorageFile]).Invoke($null, @($op))',
        '    $fileTask.Wait(5000) | Out-Null',
        '    if ($fileTask.IsCompleted -and $fileTask.Result) {',
        '      $setOp = [Windows.System.UserProfile.LockScreen]::SetImageFileAsync($fileTask.Result)',
        '      $setTask = $asTaskAction.Invoke($null, @($setOp))',
        '      $setTask.Wait(5000) | Out-Null',
        '    }',
        '  } catch {}',
        '  if (Test-Path -LiteralPath "HKLM:\\SOFTWARE\\Microsoft\\Windows\\CurrentVersion\\PersonalizationCSP") {',
        '    Set-ItemProperty -Path "HKLM:\\SOFTWARE\\Microsoft\\Windows\\CurrentVersion\\PersonalizationCSP" -Name "LockScreenImagePath" -Value $pickedLock',
        '    Set-ItemProperty -Path "HKLM:\\SOFTWARE\\Microsoft\\Windows\\CurrentVersion\\PersonalizationCSP" -Name "LockScreenImageUrl" -Value $pickedLock',
        '    Set-ItemProperty -Path "HKLM:\\SOFTWARE\\Microsoft\\Windows\\CurrentVersion\\PersonalizationCSP" -Name "LockScreenImageStatus" -Value 1 -Type DWord',
        '  }',
        '  Write-Host ("  - Экран блокировки: " + (Split-Path $pickedLock -Leaf))',
        '}',
        '',
        'Write-Host "[7/8] Включаем автоупорядочивание и сортировку иконок рабочего стола..."',
        'Stop-Process -Name "explorer" -Force',
        'Start-Sleep -Milliseconds 700',
        '$bagPath = "HKCU:\\Software\\Microsoft\\Windows\\Shell\\Bags\\1\\Desktop"',
        'if (-not (Test-Path -LiteralPath $bagPath)) { New-Item -Path $bagPath -Force | Out-Null }',
        '$curFlags = (Get-ItemProperty -Path $bagPath -Name "FFlags").FFlags',
        'if ($null -eq $curFlags) { $curFlags = 0x40200220 }',
        '$newFlags = ([int]$curFlags) -bor 5',
        'Set-ItemProperty -Path $bagPath -Name "FFlags" -Value $newFlags -Type DWord',
        '$bagItem = Get-Item -Path $bagPath',
        'if ($bagItem) {',
        '  foreach ($vn in $bagItem.GetValueNames()) {',
        '    if ($vn -like "ItemPos*" -or $vn -eq "Sort") { Remove-ItemProperty -Path $bagPath -Name $vn -Force }',
        '  }',
        '}',
        '',
        'Write-Host "[8/8] Перезапускаем Проводник Windows для применения изменений..."',
        'Start-Process "explorer.exe"',
        'Write-Host ""',
        'Write-Host "Готово! ПК очищен, мусор удален, иконки, обои и экран блокировки приведены к стандарту."'
      ].join('\n')
    }
  ],

  categories: [
    {
      id: 'zapret',
      icon: 'shield',
      mode: 'troubleshoot',
      timeEstimate: '~2 мин',
      title: 'Zapret, YouTube и Discord',
      description: 'Не грузятся видео, Roblox, Discord или завис драйвер WinDivert',
      keywords: [
        'ютуб',
        'ютуб не грузит',
        'youtube',
        'дискорд',
        'discord',
        'роблокс',
        'roblox',
        'zapret',
        'запрет',
        'windivert',
        'winws',
        'видео не грузится',
        'обход'
      ],
      branches: [
        {
          id: 'youtube-blocked',
          title: 'YouTube, Discord или Roblox бесконечно грузятся',
          summary: 'Обычные сайты открываются, а видео или учебные сервисы висят на загрузке',
          keywords: ['ютуб не грузит', 'youtube', 'discord', 'бесконечная загрузка', 'видео', 'роблокс'],
          steps: [
            {
              title: 'Проверьте, открываются ли обычные сайты',
              reportLabel: 'Проверили открытие обычных сайтов (интернет в классе есть)',
              description: 'Откройте в новой вкладке любой локальный или российский сайт. Если не открывается вообще ничего, проблема в Wi-Fi - вернитесь в категорию «Интернет и Wi-Fi».'
            },
            {
              title: 'Сбросьте зависший процесс Zapret и драйвер WinDivert',
              reportLabel: 'Выполнили скрипт сброса Zapret и WinDivert (kiber-fix-zapret.bat)',
              description: 'Часто старое окно `winws.exe` остается висеть в фоне и блокирует новую стратегию. Скачайте и запустите скрипт от имени администратора.',
              scriptId: 'fix-zapret'
            },
            {
              title: 'Запустите рабочую стратегию из папки Zapret заново',
              reportLabel: 'Перезапустили стратегию Zapret (ALT / general) от администратора',
              description: 'Откройте папку с Zapret на компьютере (обычно на диске `C:\\` или на рабочем столе) и запустите актуальный `general (ALT).bat` или `general.bat` через ПКМ -> «Запуск от имени администратора».',
              callout: {
                type: 'tip',
                title: 'Какую стратегию выбрать',
                text: 'Не запускайте два файла Zapret одновременно. Если первая стратегия не сработала - снова выполните kiber-fix-zapret.bat и попробуйте соседний пресет ALT.'
              }
            },
            {
              title: 'Обновите страницу со сбросом кэша браузера',
              reportLabel: 'Обновили страницу со сбросом кэша (Ctrl + Shift + R) и проверили QUIC',
              description: 'Нажмите горячие клавиши на вкладке с YouTube или перезапустите браузер. В Chrome/Edge также помогает отключить протокол QUIC на странице `chrome://flags/#enable-quic` -> `Disabled`.',
              keys: [['Ctrl', 'Shift', 'R']]
            }
          ]
        },
        {
          id: 'zapret-broke-sites',
          title: 'После Zapret перестали открываться обычные сайты или ошибка WinDivert',
          summary: 'Консоль закрывается с ошибкой доступа или «отвалился» весь браузер',
          keywords: ['windivert', 'ошибка', 'сломал сайты', 'не открываются сайты', 'winws', 'консоль'],
          steps: [
            {
              title: 'Полностью очистите службы WinDivert скриптом',
              reportLabel: 'Остановили и удалили службы WinDivert через kiber-fix-zapret.bat',
              description: 'Зависший сетевой фильтр перехватывает пакеты даже после закрытия черного окна. Запустите скрипт очистки от имени администратора.',
              scriptId: 'fix-zapret'
            },
            {
              title: 'Проверьте, не включен ли забытый VPN или прокси',
              reportLabel: 'Проверили, что в браузере и Windows отключены VPN и прокси',
              description: 'Отключите расширения VPN в правом верхнем углу браузера и проверьте в параметрах Windows: `Параметры -> Сеть и интернет -> Прокси-сервер` (ручная настройка должна быть выключена).',
              callout: {
                type: 'warning',
                title: 'Конфликт с VPN и антивирусом',
                text: 'Одновременная работа VPN-расширения и Zapret почти всегда ломает загрузку страниц. Оставьте активным только один инструмент.'
              }
            },
            {
              title: 'Проверьте дату, время и перезапустите браузер',
              reportLabel: 'Сверили системное время Windows и перезапустили браузер',
              description: 'Если на ноутбуке сбились дата или часовой пояс, браузер будет блокировать HTTPS-сайты с ошибкой сертификата. Нажмите ПКМ по часам в правом нижнем углу -> «Настроить дату и время» -> «Синхронизировать».'
            }
          ]
        }
      ]
    },
    {
      id: 'projector',
      icon: 'projector',
      mode: 'troubleshoot',
      timeEstimate: '~1 мин',
      manualLabel: 'клавиши',
      title: 'Проектор и экран',
      description: 'Синий экран, «Нет сигнала», обрезанная картинка или мигает HDMI',
      keywords: [
        'проектор',
        'экран',
        'нет картинки',
        'нет сигнала',
        'синий экран',
        'hdmi',
        'win p',
        'дублировать',
        'мигает',
        'доска',
        'презентация'
      ],
      branches: [
        {
          id: 'no-signal',
          title: 'На проекторе синий экран или «Нет сигнала»',
          summary: 'Проектор включен, но изображение с ноутбука тьютора не выводится',
          keywords: ['нет картинки', 'нет сигнала', 'синий экран', 'hdmi', 'проектор'],
          steps: [
            {
              title: 'Переключите режим вывода экрана',
              reportLabel: 'Переключили режим вывода экрана (Win + P)',
              description: 'Нажмите комбинацию клавиш на ноутбуке тьютора и выберите пункт «Повторяющийся» (Дублировать). Подождите 3-4 секунды, пока экран мигнет.',
              keys: [['Win', 'P']]
            },
            {
              title: 'Переподключите кабель HDMI с обеих сторон',
              reportLabel: 'Переподключили кабель HDMI с обеих сторон и проверили переходник',
              description: 'Аккуратно вытащите и плотно вставьте HDMI-штекер в ноутбук (и в переходник Type-C/VGA, если он используется). Проверьте, не отошел ли разъем в настенной розетке или у самого проектора.',
              callout: {
                type: 'tip',
                title: 'Быстрый тест переходника',
                text: 'Если в классе есть переходник Type-C -> HDMI, переткните его в соседний порт Type-C на ноутбуке - не все порты поддерживают вывод видео.'
              }
            },
            {
              title: 'Выберите правильный вход (Source / Input) на пульте проектора',
              reportLabel: 'Переключили источник сигнала (Source / HDMI 1-2) на пульте проектора',
              description: 'Нажмите кнопку `Source` или `Input` на пульте проектора и переключитесь на нужный порт (`HDMI 1` или `HDMI 2`). Часто кто-то случайно нажимает `VGA` или `USB`.'
            },
            {
              title: 'Перезапустите видеодрайвер Windows без перезагрузки',
              reportLabel: 'Перезапустили видеодрайвер сочетанием Win + Ctrl + Shift + B',
              description: 'Нажмите сочетание клавиш ниже: экран ноутбука на секунду погаснет и пискнет - Windows заново определит подключенный проектор.',
              keys: [['Win', 'Ctrl', 'Shift', 'B']]
            }
          ]
        },
        {
          id: 'wrong-display',
          title: 'Пустой рабочий стол на проекторе или обрезана картинка',
          summary: 'На проекторе видна только заставка Windows либо часть окна уходит за край',
          keywords: ['пустой экран', 'обрезана картинка', 'расширить', 'дублировать', 'разрешение', 'презентация'],
          steps: [
            {
              title: 'Смените режим с «Расширить» на «Дублировать»',
              reportLabel: 'Перевели проектор из режима «Расширить» в «Повторяющийся» (Win + P)',
              description: 'Если на проекторе видно только обои рабочего стола без окон, включен режим второго монитора. Нажмите комбинацию клавиш и выберите «Повторяющийся».',
              keys: [['Win', 'P']]
            },
            {
              title: 'Выставьте единое разрешение экрана 1920x1080 или 1280x720',
              reportLabel: 'Проверили разрешение и масштаб в параметрах дисплея Windows',
              description: 'Нажмите ПКМ по пустому месту рабочего стола -> «Параметры экрана». Установите масштаб `100%` или `125%` и выберите рекомендованное разрешение (обычно `1920 x 1080`).'
            },
            {
              title: 'Проверьте режим Freeze / A/V Mute на пульте проектора',
              reportLabel: 'Проверили, что на проекторе не включена пауза (Freeze / Blank)',
              description: 'Если картинка замерла на одном кадре или экран стал полностью черным при работающей лампе, нажмите на пульте кнопку `Freeze` или `Blank` / `A/V Mute`.'
            }
          ]
        }
      ]
    },
    {
      id: 'audio',
      icon: 'volume',
      mode: 'troubleshoot',
      timeEstimate: '~2 мин',
      title: 'Звук и наушники',
      description: 'Тишина в наушниках, звук идет из проектора или не слышно микрофон',
      keywords: [
        'звук',
        'тишина',
        'тишина в наушниках',
        'наушники',
        'колонки',
        'динамики',
        'микрофон',
        'не слышно',
        'аудио'
      ],
      branches: [
        {
          id: 'no-sound',
          title: 'Полная тишина в наушниках или колонках',
          summary: 'Видео идет, но звука нет вообще или значок динамика с крестиком',
          keywords: ['тишина в наушниках', 'нет звука', 'не слышно', 'наушники', 'колонки'],
          steps: [
            {
              title: 'Проверьте колесико громкости на проводе и штекер',
              reportLabel: 'Проверили штекер 3.5 мм / USB и регулятор громкости на кабеле наушников',
              description: 'В 7 из 10 случаев ученик случайно выкручивает колесико громкости на проводе наушников в ноль или нажимает кнопку `Mute`. Также дожмите штекер в разъем до легкого щелчка.'
            },
            {
              title: 'Выберите нужное устройство вывода в трее Windows',
              reportLabel: 'Выбрали наушники/динамики в списке устройств вывода (Win + Ctrl + V)',
              description: 'Нажмите горячие клавиши ниже (или кликните по значку динамика возле часов) и переключите вывод на `Наушники` / `Динамики (Realtek)`. Проверьте, не выключен ли звук на вкладке браузера (перечеркнутый динамик на вкладке).',
              keys: [['Win', 'Ctrl', 'V']]
            },
            {
              title: 'Перезапустите службу звука Windows скриптом',
              reportLabel: 'Перезапустили службы звука Windows через kiber-fix-audio.bat',
              description: 'Если ползунок громкости не двигается или Windows не реагирует на подключение наушников, перезапустите аудиослужбы от имени администратора.',
              scriptId: 'fix-audio'
            },
            {
              title: 'Проверьте исправность самих наушников на соседнем ПК',
              reportLabel: 'Проверили наушники на соседнем рабочем месте',
              description: 'Подключите эти же наушники к соседнему ноутбуку (или другие заведомо рабочие наушники к этому ПК), чтобы сразу понять: сломан порт ноутбука или сама гарнитура.'
            }
          ]
        },
        {
          id: 'sound-from-projector',
          title: 'Звук идет из проектора или ноутбука вместо наушников/колонок',
          summary: 'После подключения HDMI Windows автоматически переключила вывод аудио',
          keywords: ['звук из проектора', 'hdmi звук', 'колонки', 'динамики', 'переключить звук'],
          steps: [
            {
              title: 'Переключите аудиовыход обратно с HDMI на динамики или колонки',
              reportLabel: 'Переключили вывод звука с HDMI-проектора на динамики/колонки (Win + Ctrl + V)',
              description: 'При подключении кабеля HDMI Windows часто считает проектор главной колонкой. Нажмите горячие клавиши и выберите `Динамики (Realtek High Definition Audio)` или подключенные USB-колонки.',
              keys: [['Win', 'Ctrl', 'V']]
            },
            {
              title: 'Откройте микшер громкости для конкретного приложения',
              reportLabel: 'Проверили уровень громкости приложения в микшере Windows',
              description: 'Нажмите ПКМ по значку динамика возле часов -> «Открыть микшер громкости». Убедитесь, что у браузера, Roblox или Scratch ползунок не опущен вниз и не замучен.'
            }
          ]
        }
      ]
    },
    {
      id: 'network',
      icon: 'wifi',
      mode: 'troubleshoot',
      timeEstimate: '~2 мин',
      title: 'Интернет и Wi-Fi',
      description: 'Пропал Wi-Fi, «Без доступа к интернету» или не открываются никакие сайты',
      keywords: [
        'интернет',
        'вайфай',
        'wifi',
        'wi-fi',
        'сеть',
        'без доступа',
        'не подключается',
        'роутер',
        'dns'
      ],
      branches: [
        {
          id: 'wifi-no-internet',
          title: 'Подключено к Wi-Fi, но «Без доступа к интернету»',
          summary: 'Значок сети есть, но ни один сайт не открывается',
          keywords: ['без доступа', 'нет интернета', 'сайты не открываются', 'dns', 'wifi'],
          steps: [
            {
              title: 'Проверьте, работает ли интернет на соседнем ПК или телефоне',
              reportLabel: 'Сверили наличие интернета на соседнем ноутбуке в классе',
              description: 'Если интернета нет на всех компьютерах класса одновременно, проблема в роутере или провайдере - перезагрузите роутер (выключить питание на 15 секунд) или сразу отправьте заявку.'
            },
            {
              title: 'Переподключитесь к школьной сети Wi-Fi',
              reportLabel: 'Отключились и заново подключились к школьной сети Wi-Fi',
              description: 'Откройте панель быстрых настроек, нажмите «Отключиться» от текущей сети, подождите 5 секунд и подключитесь заново. Убедитесь, что ноутбук не перепрыгнул на гостевую сеть.',
              keys: [['Win', 'A']]
            },
            {
              title: 'Выполните сброс DNS, IP и службы Wi-Fi скриптом',
              reportLabel: 'Запустили скрипт сброса сети и Wi-Fi (kiber-fix-wifi.bat)',
              description: 'Скрипт очистит DNS, перезапустит службу WlanSvc и запросит новый IP-адрес у роутера. Запустите от имени администратора.',
              scriptId: 'fix-wifi'
            },
            {
              title: 'Сбросьте зависший Zapret, если его запускали раньше',
              reportLabel: 'Проверили и очистили драйвер WinDivert (kiber-fix-zapret.bat)',
              description: 'Если до пропажи интернета на ПК включали Zapret, его драйвер мог заблокировать трафик. Выполните сброс Zapret.',
              scriptId: 'fix-zapret'
            }
          ]
        },
        {
          id: 'wifi-missing',
          title: 'Ноутбук вообще не видит сети Wi-Fi (режим «В самолете»)',
          summary: 'Значок глобуса в трее, список сетей пустой или пропала кнопка Wi-Fi',
          keywords: ['не видит wifi', 'режим в самолете', 'глобус', 'пропал вайфай', 'адаптер'],
          steps: [
            {
              title: 'Проверьте режим «В самолете» и функциональную клавишу Wi-Fi',
              reportLabel: 'Проверили режим «В самолете» и клавишу Wi-Fi (Fn + F2/F8/F12)',
              description: 'Откройте быстрые настройки и убедитесь, что режим «В самолете» выключен, а плитка Wi-Fi активна. На некоторых ноутбуках дети случайно нажимают `Fn` + клавишу со значком антенны или самолета.',
              keys: [['Win', 'A']]
            },
            {
              title: 'Перезапустите службу Wi-Fi скриптом',
              reportLabel: 'Перезапустили службу WlanSvc через kiber-fix-wifi.bat',
              description: 'Запустите сетевой скрипт от имени администратора, чтобы поднять зависший Wi-Fi адаптер.',
              scriptId: 'fix-wifi'
            },
            {
              title: 'Выполните полную перезагрузку ноутбука (не «Завершение работы»)',
              reportLabel: 'Выполнили полную перезагрузку ноутбука через Пуск -> Перезагрузка',
              description: 'В Windows кнопка «Завершение работы» не сбрасывает драйверы из-за быстрого запуска. Нажмите именно `Пуск -> Выключение -> Перезагрузка`, чтобы адаптер Wi-Fi инициализировался заново.',
              callout: {
                type: 'tip',
                title: 'Почему именно «Перезагрузка»',
                text: 'Обычное выключение в Windows 10/11 сохраняет состояние драйверов на диск. Только пункт «Перезагрузка» полностью сбрасывает зависший Wi-Fi модуль.'
              }
            }
          ]
        }
      ]
    },
    {
      id: 'software',
      icon: 'code',
      mode: 'troubleshoot',
      timeEstimate: '~2 мин',
      title: 'Учебный софт и ПК',
      description: 'Завис Roblox Studio, Minecraft, Blender, Unity, Scratch или тормозит ноутбук',
      keywords: [
        'софт',
        'программа',
        'завис',
        'тормозит',
        'лагает',
        'roblox',
        'роблокс',
        'minecraft',
        'майнкрафт',
        'blender',
        'блендер',
        'unity',
        'scratch',
        'скретч',
        'vscode',
        'мышь',
        'клавиатура'
      ],
      branches: [
        {
          id: 'app-frozen',
          title: 'Учебная программа зависла, не отвечает или не открывается повторно',
          summary: 'Белый экран в Roblox Studio, Blender, Unity, Scratch или Minecraft',
          keywords: ['завис', 'не отвечает', 'роблокс', 'блендер', 'юнити', 'майнкрафт', 'скретч'],
          steps: [
            {
              title: 'Подождите 10-15 секунд при сохранении тяжелого проекта',
              reportLabel: 'Выждали паузу при сохранении тяжелого проекта',
              description: 'Roblox Studio, Unity и Blender могут на несколько секунд показывать «Не отвечает» во время компиляции или рендера. Не кликайте по окну много раз подряд, чтобы не вызвать вылет.'
            },
            {
              title: 'Снимите зависший учебный процесс одним кликом',
              reportLabel: 'Сняли зависший процесс через скрипт kiber-kill-soft.bat',
              description: 'Часто закрытая программа остается в памяти и не дает открыть новое окно. Запустите скрипт - он закроет зависшие учебные процессы без перезагрузки ПК.',
              scriptId: 'kill-soft'
            },
            {
              title: 'Закройте лишние вкладки через Диспетчер задач',
              reportLabel: 'Проверили нагрузку ЦП и памяти в Диспетчере задач (Ctrl + Shift + Esc)',
              description: 'Откройте Диспетчер задач, найдите процессы с загрузкой памяти или диска под 100% (часто это 20+ вкладок Chrome или забытый рендер) и нажмите «Снять задачу».',
              keys: [['Ctrl', 'Shift', 'Esc']]
            },
            {
              title: 'Проверьте свободное место на диске C:',
              reportLabel: 'Проверили свободное место на диске C:',
              description: 'Нажмите горячие клавиши и перейдите в «Этот компьютер». Если полоска диска `C:` красная (меньше 2-3 ГБ), Roblox Studio и Unity не смогут распаковать кэш - очистите папку «Загрузки» и Корзину.',
              keys: [['Win', 'E']]
            }
          ]
        },
        {
          id: 'pc-slow',
          title: 'Ноутбук намертво завис, черный экран или пропал тачпад/клавиатура',
          summary: 'Система не реагирует на клики или пропала панель задач',
          keywords: ['черный экран', 'тормозит', 'тачпад', 'клавиатура', 'мышь', 'намертво завис'],
          steps: [
            {
              title: 'Перезапустите видеодрайвер при черном экране',
              reportLabel: 'Перезапустили графический драйвер (Win + Ctrl + Shift + B)',
              description: 'Если экран стал черным, но индикаторы ноутбука горят, нажмите комбинацию для сброса графики.',
              keys: [['Win', 'Ctrl', 'Shift', 'B']]
            },
            {
              title: 'Перезапустите проводник (если пропала панель задач)',
              reportLabel: 'Перезапустили процесс «Проводник» через Диспетчер задач',
              description: 'Откройте Диспетчер задач, найдите в списке `Проводник` (Explorer), нажмите по нему ПКМ и выберите «Перезапустить».',
              keys: [['Ctrl', 'Shift', 'Esc']]
            },
            {
              title: 'Проверьте блокировку тачпада и USB-приемник мыши',
              reportLabel: 'Проверили USB-приемник мыши и клавишу блокировки тачпада',
              description: 'Переткните проводную мышь или донгл в другой USB-порт. На клавиатуре проверьте, не нажата ли случайно клавиша отключения тачпада (`Fn + F6` / `Fn + F7` / `Fn + F9` со значком перечеркнутого прямоугольника).'
            },
            {
              title: 'Принудительная перезагрузка в крайнем случае',
              reportLabel: 'Выполнили принудительную перезагрузку удержанием кнопки питания',
              description: 'Если ноутбук не реагирует ни на какие клавиши более 2 минут, удерживайте кнопку питания 7-10 секунд до полного выключения, подождите 5 секунд и включите снова.',
              callout: {
                type: 'warning',
                title: 'Несохраненные данные',
                text: 'Используйте принудительное выключение только как последний шаг: несохраненные изменения в открытых проектах пропадут.'
              }
            }
          ]
        }
      ]
    },
    {
      id: 'cleanup',
      icon: 'clipboard-check',
      title: 'Уборка после смены',
      badge: 'Чек-лист',
      mode: 'checklist',
      timeEstimate: '~3 мин',
      description: '5 обязательных шагов закрытия класса: аккаунты, очистка ПК, зарядка и проектор',
      keywords: [
        'уборка',
        'уборка смены',
        'чек-лист',
        'чеклист',
        'закрытие класса',
        'после смены',
        'выключить проектор',
        'зарядка',
        'обои',
        'экран блокировки',
        'иконки',
        'мир танков',
        'мусор',
        'мой компьютер',
        'корзина'
      ],
      branches: [
        {
          id: 'shift-end',
          title: 'Чек-лист уборки класса после смены',
          summary: 'Прогресс сохраняется автоматически в этом браузере. Отмечайте шаги по порядку.',
          mode: 'checklist',
          keywords: ['уборка смены', 'чек-лист', 'после смены', 'закрытие класса', 'обои', 'мир танков', 'иконки'],
          steps: [
            {
              title: 'Проверьте выход из аккаунтов учеников',
              reportLabel: 'Проверили выход из аккаунтов учеников',
              description: 'Убедитесь, что ученики вышли из своих профилей в Roblox, Scratch, Google, GitHub, Figma и почте. Закройте вкладки с личными переписками и сохраненными паролями.'
            },
            {
              title: 'Очистите рабочий стол ноутбуков',
              reportLabel: 'Очистили рабочий стол от временных файлов',
              description: 'Убедитесь, что нужные проекты сохранены в учебные папки или облако, а лишние скриншоты, картинки и временные архивы удалены с рабочего стола.'
            },
            {
              title: 'Запустите скрипт уборки kiber-cleanup-shift.bat',
              reportLabel: 'Запустили скрипт kiber-cleanup-shift.bat',
              description: 'Обычный запуск двойным кликом (для системного мусора из Program Files можно запустить от администратора). Скрипт закроет браузеры, удалит мусорное ПО (Мир Танков/Lesta, VK Play, Zona, MediaGet, uTorrent, BlueStacks, Amigo, Opera GX и др.), очистит Загрузки и Корзину, вернет стандартные названия системных значков, случайные стандартные обои, экран блокировки и автосортировку иконок.',
              callout: {
                type: 'warning',
                title: 'Скрипт закроет браузеры и перезапустит Проводник',
                text: 'Запуск kiber-cleanup-shift.bat принудительно закроет все открытые браузеры (включая эту вкладку Доктора) и на пару секунд перезапустит панель задач. Отметьте этот шаг заранее или держите чек-лист открытым на телефоне.'
              },
              scriptId: 'shift-cleanup'
            },
            {
              title: 'Поставьте ноутбуки на зарядку и проверьте периферию',
              reportLabel: 'Поставили ноутбуки на зарядку и сложили периферию',
              description: 'Подключите блоки питания до плотного контакта и убедитесь, что на каждом ноутбуке горит индикатор зарядки. Аккуратно сложите мышки, коврики и наушники, задвиньте стулья.'
            },
            {
              title: 'Выключите проектор и дождитесь остывания лампы',
              reportLabel: 'Корректно выключили проектор и дождались остановки вентилятора',
              description: 'Нажмите кнопку питания на пульте или корпусе проектора (обычно дважды для подтверждения). Отключите удлинители и свет только после полного остывания лампы.',
              callout: {
                type: 'warning',
                title: 'Не выдергивайте проектор из розетки сразу',
                text: 'После нажатия кнопки выключения вентилятор охлаждает лампу еще 1-2 минуты. Резкое отключение питания резко сокращает срок службы лампы и может вывести проектор из строя.'
              }
            }
          ]
        }
      ]
    }
  ]
};
