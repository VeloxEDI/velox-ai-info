---
title: "AppDataLogPath"
description: "Locates the Log folder used by the running Velox instance or isolated Test candidate."
sidebar_position: 6
classification: public
status: review-required
owner: Cam Hart
keywords:
  - velox
  - scripting
  - config
  - log
  - path
---

```Delphi
Function AppDataLogPath : string
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
begin
  // Locates the Log folder used by the running Velox instance or isolated Test candidate.
  Value := AppDataLogPath + 'CustomIntegration.log';
end;
```

### Usage

`AppDataLogPath` returns the `Log\` directory with a trailing backslash. Use it to locate filesystem logs for the executing instance. Use the Execution Log when you need the status of a particular Flow attempt. An isolated Test candidate can use a separate resource root. Read the value in the process that performs the work.

### Additional Technical Info

`GetAppDataPath` uses the instance root by default. For a process started with `-test` or `-testonly` and a valid adjacent `TestResourcesFolder.cfg`, it uses the candidate’s resource root for this folder. It attempts to create the subdirectory when missing.

Under the default installation it normally returns `C:\ProgramData\Velox\Log\`, with a trailing backslash.

If the directory does not exist, that helper calls [`ForceDirectories`](../../Functions/File/ForceDirectories.md) while holding the process-wide path critical section. The return value from `ForceDirectories` is not checked, so the returned string is a location convention rather than an availability guarantee.

A script that creates its own log must choose a collision-safe name, define encoding and rotation, avoid logging credentials or payload secrets, and release file handles promptly. This accessor does not use Velox's structured logging services and does not itself create, append, rotate or secure a log file.

### Additional AI Info

Resolve `AppDataLogPath` in the execution context that will use the path. For a file operation, combine it with the intended filename and check that location under the service account. A path observed in Designer may belong to a different computer or user.

<small>Created 2026-07-19</small>
<small>Created 2026-07-15</small>
