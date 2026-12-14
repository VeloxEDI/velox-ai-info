---
title: "GetCommonAppDataFolder"
description: "Returns the instance data folder selected at startup."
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
  // Read the data folder selected when Velox started.
  Value := GetCommonAppDataFolder;
end;
```

### Usage

Use `GetCommonAppDataFolder` to read the instance data folder selected at startup. It returns the same directory as [AppDataPath](AppDataPath.md), including the trailing backslash.

### Additional Technical Info

The selected connection’s `DataFolder` must exist at startup. This function returns the saved path without checking whether the folder still exists or whether the current account can write to it.

**Further reading**

- [Microsoft: SHGetFolderPath](https://learn.microsoft.com/en-us/windows/win32/api/shlobj_core/nf-shlobj_core-shgetfolderpatha)
- [Microsoft: CSIDL_COMMON_APPDATA](https://learn.microsoft.com/en-us/windows/win32/shell/csidl)

### Additional AI Info

Resolve `GetCommonAppDataFolder` in the execution context that will use the path. For a file operation, combine it with the intended filename and check that location under the service account. A path observed in Designer may belong to a different computer or user.

<small>Created 2026-07-19</small>
