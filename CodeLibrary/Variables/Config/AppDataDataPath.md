---
title: "AppDataDataPath"
description: "Locates the Data folder used by the running Velox instance or isolated Test candidate."
sidebar_position: 4
classification: public
status: review-required
owner: Cam Hart
keywords:
  - velox
  - scripting
  - config
  - data
  - path
---

```Delphi
Function AppDataDataPath : string
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
begin
  // Locates the Data folder used by the running Velox instance or isolated Test candidate.
  Value := AppDataDataPath + 'ReferenceData.json';
end;
```

### Usage

`AppDataDataPath` returns the `Data\` directory with a trailing backslash. Use it for files stored under the instance’s Data directory. A VxData database connection and a `DATA_*` script dataset are separate objects. An isolated Test candidate can use a separate resource root. Read the value in the process that performs the work.

### Additional Technical Info

`GetAppDataPath` uses the instance root by default. For a process started with `-test` or `-testonly` and a valid adjacent `TestResourcesFolder.cfg`, it uses the candidate’s resource root for this folder. It attempts to create the subdirectory when missing.

The default installation normally produces `C:\ProgramData\Velox\Data\`. The string ends in a backslash so it can be concatenated with a filename.

The helper checks the composed directory and invokes [`ForceDirectories`](../../Functions/File/ForceDirectories.md) when necessary under a process-local critical section.

The function does not connect to a database, choose a transaction, create a file or validate a filename. Designer, VeloxService and VeloxAPIService can share the directory when configured to use the same application-data root.

Since Velox ignores `ForceDirectories`' return value, the path can be returned even after a non-exceptional creation failure. File operations must handle missing-directory, permission, sharing and disk errors themselves.

### Additional AI Info

Resolve `AppDataDataPath` in the execution context that will use the path. For a file operation, combine it with the intended filename and check that location under the service account. A path observed in Designer may belong to a different computer or user.

<small>Created 2026-07-19</small>
<small>Created 2026-07-15</small>
