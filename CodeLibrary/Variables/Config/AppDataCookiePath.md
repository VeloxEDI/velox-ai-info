---
title: "AppDataCookiePath"
description: "Locates the Cookies folder used by the running Velox instance or isolated Test candidate."
sidebar_position: 3
classification: public
status: review-required
owner: Cam Hart
keywords:
  - velox
  - scripting
  - config
  - cookies
  - security
---

```Delphi
Function AppDataCookiePath : string
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
begin
  // Locates the Cookies folder used by the running Velox instance or isolated Test candidate.
  Value := AppDataCookiePath + 'PartnerPortal.cookies';
end;
```

### Usage

`AppDataCookiePath` returns the `Cookies\` directory with a trailing backslash. Use it to locate the instance’s cookie files. Treat their contents as credentials when handling support evidence. An isolated Test candidate can use a separate resource root. Read the value in the process that performs the work.

### Additional Technical Info

`GetAppDataPath` uses the instance root by default. For a process started with `-test` or `-testonly` and a valid adjacent `TestResourcesFolder.cfg`, it uses the candidate’s resource root for this folder. It attempts to create the subdirectory when missing.

With the default root it normally returns `C:\ProgramData\Velox\Cookies\`, including the final backslash.

That helper appends the folder name to the cached [`AppDataPath`](AppDataPath.md), tests for the directory and calls [`ForceDirectories`](../../Functions/File/ForceDirectories.md) while holding Velox's process-wide path lock when it is missing.

Cookie files may contain authenticated session state. A script must choose unambiguous filenames, avoid cross-partner reuse, protect the directory with appropriate ACLs and avoid exposing cookie content in logs or errors.

Reading the value may create directories.

### Additional AI Info

Resolve `AppDataCookiePath` in the execution context that will use the path. For a file operation, combine it with the intended filename and check that location under the service account. A path observed in Designer may belong to a different computer or user.

<small>Created 2026-07-19</small>
<small>Created 2026-07-15</small>
