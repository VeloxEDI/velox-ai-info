---
title: "AppDataTempPath"
description: "Locates the Temp folder used by the running Velox instance or isolated Test candidate."
sidebar_position: 12
classification: public
status: review-required
owner: Cam Hart
keywords:
  - velox
  - scripting
  - config
  - temp
  - path
---

```Delphi
Function AppDataTempPath : string
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
begin
  // Locates the Temp folder used by the running Velox instance or isolated Test candidate.
  Value := AppDataTempPath + 'job-' + GetComputerNameExHostName + '.tmp';
end;
```

### Usage

`AppDataTempPath` returns the `Temp\` directory with a trailing backslash. Use it as the base for temporary work. Give concurrent attempts distinct file names and clean up only files owned by the calling operation. An isolated Test candidate can use a separate resource root. Read the value in the process that performs the work.

### Additional Technical Info

`GetAppDataPath` uses the instance root by default. For a process started with `-test` or `-testonly` and a valid adjacent `TestResourcesFolder.cfg`, it uses the candidate’s resource root for this folder. It attempts to create the subdirectory when missing.

The default is normally `C:\ProgramData\Velox\Temp\`, including the final backslash.

The function delegates to `GetAppDataPath('Temp\')`, which checks the directory and calls [`ForceDirectories`](../../Functions/File/ForceDirectories.md) when absent.

Scripts must generate collision-resistant names, close/delete temporary artifacts in `finally` logic, and avoid assuming secrecy. Multiple Designer and service processes can use this directory concurrently. For handoff to another process, use an atomic publication convention rather than writing directly to a final observable filename.

Reading the path may create directories.

### Additional AI Info

Resolve `AppDataTempPath` in the execution context that will use the path. For a file operation, combine it with the intended filename and check that location under the service account. A path observed in Designer may belong to a different computer or user.

<small>Created 2026-07-19</small>
<small>Created 2026-07-15</small>
