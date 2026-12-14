---
title: "GetUserAppDataFolder"
description: "Re-resolves and attempts to create the current Windows account's Velox local application-data root."
sidebar_position: 24
classification: public
status: review-required
owner: Cam Hart
keywords:
  - velox
  - scripting
  - config
  - localappdata
  - user
---

```Delphi
Function GetUserAppDataFolder : string
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
begin
  // GetUserAppDataFolder re-resolves and attempts to create the current Windows account's Velox local application-data root.
  Value := GetUserAppDataFolder;
end;
```

### Usage

`GetUserAppDataFolder` re-resolves and attempts to create the current Windows account's Velox local application-data root.

### Additional Technical Info

`GetUserAppDataFolder` obtains Windows local application data for the executing account. It appends the last directory name from the selected connection’s `DataFolder`. For example, `D:\VeloxInstances\Example` uses `Example\` under the account’s local application data.

Two data folders with the same last directory name share this per-user location for the same account. A service uses the profile of its Windows service identity.

The Windows lookup and directory test occur on each call under Velox's process-local path lock. On success, the helper calls [`ForceDirectories`](../../Functions/File/ForceDirectories.md) if needed but ignores its Boolean result. On `SHGetFolderPath` failure it returns `''`, with no fixed fallback and no raised error. Filesystem exceptions can still propagate.

The folder text comes from the connection’s `DataFolder` selected at startup and is not re-read here. A returned string does not prove the folder exists or is writable. Avoid using per-user storage for files that Velox services must share unless the account and deployment contract explicitly match.

**Further reading**

- [Microsoft: SHGetFolderPath](https://learn.microsoft.com/en-us/windows/win32/api/shlobj_core/nf-shlobj_core-shgetfolderpatha)
- [Microsoft: CSIDL_LOCAL_APPDATA](https://learn.microsoft.com/en-us/windows/win32/shell/csidl)

### Additional AI Info

Resolve `GetUserAppDataFolder` in the execution context that will use the path. For a file operation, combine it with the intended filename and check that location under the service account. A path observed in Designer may belong to a different computer or user.

<small>Created 2026-07-19</small>
