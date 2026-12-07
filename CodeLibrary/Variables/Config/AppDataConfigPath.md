---
title: "AppDataConfigPath"
description: "Returns the shared Velox Config directory and attempts to create it when it is missing."
sidebar_position: 2
classification: public
status: review-required
owner: Cam Hart
keywords:
  - velox
  - scripting
  - config
  - path
  - machine-wide
---

```Delphi
Function AppDataConfigPath : string
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
begin
  // AppDataConfigPath returns the shared Velox Config directory and attempts to create it when it is missing.
  Value := AppDataConfigPath + 'Integration.cfg';
end;
```

### Usage

`AppDataConfigPath` returns the shared Velox Config directory and attempts to create it when it is missing.

### Additional Technical Info

`AppDataConfigPath` returns the `Config\` directory under Velox's machine-wide application-data root.

The normal default is `C:\ProgramData\Velox\Config\`; the exact root can be changed by the process installation's `AppDataFolder.cfg`. The result includes a trailing backslash.

It delegates to `GetAppDataPath('Config\')`, which concatenates the cached [`AppDataPath`](AppDataPath.md), checks the directory, and invokes [`ForceDirectories`](../../Functions/File/ForceDirectories.md) if it is absent.

A Manager installation can use a shared `Connections.json` catalogue outside it. The catalogue resolver checks the shared Manager location first and falls back to `Config\Connections.json` when the shared file is absent. Use [UserDataConfigPath](UserDataConfigPath.md) for per-user Designer state.

### Additional AI Info

Resolve `AppDataConfigPath` in the execution context that will use the path. For a file operation, combine it with the intended filename and check that location under the service account. A path observed in Designer may belong to a different computer or user.

<small>Created 2026-07-19</small>
<small>Created 2026-07-15</small>
