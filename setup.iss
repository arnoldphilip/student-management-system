#define MyAppName "Student Management System"
#define MyAppVersion "1.0"
#define MyAppPublisher "Your Company"
#define MyAppURL "http://www.yourwebsite.com"
#define MyAppExeName "setup.exe"

[Setup]
AppId={{YOUR-APP-ID}}
AppName={#MyAppName}
AppVersion={#MyAppVersion}
AppPublisher={#MyAppPublisher}
AppPublisherURL={#MyAppURL}
AppSupportURL={#MyAppURL}
AppUpdatesURL={#MyAppURL}
DefaultDirName={autopf}\{#MyAppName}
DefaultGroupName={#MyAppName}
AllowNoIcons=yes
LicenseFile=LICENSE.txt
OutputDir=output
OutputBaseFilename=StudentManagementSetup
Compression=lzma
SolidCompression=yes
WizardStyle=modern

[Languages]
Name: "english"; MessagesFile: "compiler:Default.isl"

[Files]
Source: "student-management\*"; DestDir: "{app}"; Flags: ignoreversion recursesubdirs createallsubdirs
Source: "xampp-installer.exe"; DestDir: "{tmp}"; Flags: deleteafterinstall

[Icons]
Name: "{group}\{#MyAppName}"; Filename: "{app}\{#MyAppExeName}"
Name: "{group}\{cm:UninstallProgram,{#MyAppName}}"; Filename: "{uninstallexe}"

[Run]
Filename: "{tmp}\xampp-installer.exe"; Parameters: "/S"; StatusMsg: "Installing XAMPP..."; Check: not IsXAMPPInstalled
Filename: "{app}\setup.bat"; Description: "Setting up the application..."; Flags: runhidden
Filename: "http://localhost/student-management/"; Description: "Launch Application"; Flags: postinstall shellexec

[Code]
var
  XAMPPPath: string;
  XAMPPInstalled: Boolean;

function InitializeSetup(): Boolean;
begin
  XAMPPPath := 'C:\xampp';
  XAMPPInstalled := DirExists(XAMPPPath);
  
  if not XAMPPInstalled then
  begin
    if MsgBox('XAMPP is not installed. Would you like to download and install it now?', mbConfirmation, MB_YESNO) = IDYES then
    begin
      Result := True;
    end
    else
    begin
      MsgBox('XAMPP is required to run this application. Setup will now exit.', mbError, MB_OK);
      Result := False;
    end;
  end
  else
  begin
    Result := True;
  end;
end;

function IsXAMPPInstalled(): Boolean;
begin
  Result := XAMPPInstalled;
end;

function PrepareToInstall(var NeedsRestart: Boolean): String;
var
  ResultCode: Integer;
begin
  if not XAMPPInstalled then
  begin
    if not Exec(ExpandConstant('{tmp}\xampp-installer.exe'), '/S', '', SW_SHOW, ewWaitUntilTerminated, ResultCode) then
    begin
      Result := 'Failed to install XAMPP. Error code: ' + IntToStr(ResultCode);
    end;
  end;
end;

function NextButtonClick(CurPageID: Integer): Boolean;
begin
  Result := True;
  
  if CurPageID = wpReady then
  begin
    if not XAMPPInstalled then
    begin
      if not FileExists(ExpandConstant('{tmp}\xampp-installer.exe')) then
      begin
        MsgBox('XAMPP installer not found. Please download it manually from https://www.apachefriends.org/', mbError, MB_OK);
        Result := False;
      end;
    end;
  end;
end;
