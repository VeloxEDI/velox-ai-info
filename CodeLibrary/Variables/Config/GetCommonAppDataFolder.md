---
title: "GetCommonAppDataFolder"
description: "Re-resolves and attempts to create the configured machine-wide Velox application-data root."
sidebar_position: 20
classification: public
status: review-required
owner: Cam Hart
keywords:
  - velox
  - scripting
  - config
  - programdata
  - windows
---

```Delphi
Function GetCommonAppDataFolder : string
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
begin
  // Re-resolves and attempts to create the configured machine-wide Velox application-data root.
  Value := GetCommonAppDataFolder;
end;
```

### Usage

Use `GetCommonAppDataFolder` to resolve the instance’s configured root and attempt to create it if absent. Use [AppDataPath](AppDataPath.md) when you only need the root remembered at process startup. Both return a directory with a trailing backslash. Check the result of the file operation when write access matters.

### Additional Technical Info

The configured folder text comes from startup. When it is rooted, the function uses its full path directly. For a relative folder, it obtains Windows common application data and appends the folder name. A failed Windows folder lookup returns `C:\ProgramData\Velox\`. A returned path can still be absent or inaccessible to the current Windows account.

**Further reading**

- [Microsoft: SHGetFolderPath](https://learn.microsoft.com/en-us/windows/win32/api/shlobj_core/nf-shlobj_core-shgetfolderpatha)
- [Microsoft: CSIDL_COMMON_APPDATA](https://learn.microsoft.com/en-us/windows/win32/shell/csidl)

### Additional AI Info

Resolve `GetCommonAppDataFolder` in the execution context that will use the path. For a file operation, combine it with the intended filename and check that location under the service account. A path observed in Designer may belong to a different computer or user.

<small>Created 2026-07-19</small>
