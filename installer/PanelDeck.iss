; Inno Setup script: installs PanelDeck for the current user (no administrator rights needed),
; so that the in-app updater can replace resources\app.asar later.
[Setup]
AppId={{6E0C1B0A-3D6B-4B1F-9A53-0A5E2B3D9C11}
AppName=PanelDeck
AppVersion=1.0.17
AppPublisher=PanelDeck
DefaultDirName={localappdata}\Programs\PanelDeck
DefaultGroupName=PanelDeck
PrivilegesRequired=lowest
OutputDir=Output
OutputBaseFilename=PanelDeck-Setup
Compression=lzma2/fast
SolidCompression=yes
DisableProgramGroupPage=yes
UninstallDisplayIcon={app}\PanelDeck.exe
ArchitecturesInstallIn64BitMode=x64compatible

[Files]
Source: "..\PanelDeck\*"; DestDir: "{app}"; Flags: recursesubdirs createallsubdirs ignoreversion

[Icons]
Name: "{autoprograms}\PanelDeck"; Filename: "{app}\PanelDeck.exe"
Name: "{autodesktop}\PanelDeck"; Filename: "{app}\PanelDeck.exe"; Tasks: desktopicon

[Tasks]
Name: "desktopicon"; Description: "Create a desktop shortcut"; Flags: unchecked

[Run]
Filename: "{app}\PanelDeck.exe"; Description: "Start PanelDeck"; Flags: nowait postinstall skipifsilent
