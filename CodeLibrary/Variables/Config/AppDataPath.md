---
title: "AppDataPath"
description: "Returns the process-cached machine-wide Velox application-data root selected during startup."
sidebar_position: 7
classification: public
status: review-required
owner: Cam Hart
keywords:
  - velox
  - scripting
  - config
  - programdata
  - path
---

```Delphi
Function AppDataPath : string
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
begin
  // Read the process-cached machine-wide Velox application-data root selected during startup.
  Value := AppDataPath;
end;
```

### Usage

`AppDataPath` returns the filesystem root chosen at startup for the running Velox instance. The result ends in a backslash, for example `C:\ProgramData\Velox\`. Manager can set an absolute instance path. For a file in a particular resource folder, use its dedicated function so an isolated Test candidate resolves the correct location. [Log folder](AppDataLogPath.md) · [Script folder](AppDataScriptPath.md)

### Additional Technical Info

At startup Velox reads `AppDataFolder.cfg` beside the executable. A rooted path is resolved to its full path. A relative folder is appended to Windows common application data. If the setting is absent, Velox uses the default `Velox\` folder. Failure to obtain the Windows common folder on the relative path branch selects `C:\ProgramData\Velox\`.

The result is cached for the life of the process. Returning it does not verify write access. An isolated Test process can redirect individual resource directories while retaining this instance root for configuration and certificates.

**Further reading**

- [Microsoft: SHGetFolderPath](https://learn.microsoft.com/en-us/windows/win32/api/shlobj_core/nf-shlobj_core-shgetfolderpatha)
- [Microsoft: CSIDL_COMMON_APPDATA](https://learn.microsoft.com/en-us/windows/win32/shell/csidl)

### Additional AI Info

Resolve `AppDataPath` in the execution context that will use the path. For a file operation, combine it with the intended filename and check that location under the service account. A path observed in Designer may belong to a different computer or user.

<small>Created 2026-07-19</small>
<small>Created 2026-07-15</small>
