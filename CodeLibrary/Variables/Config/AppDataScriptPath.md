---
title: "AppDataScriptPath"
description: "Locates the Script folder used by the running Velox instance or isolated Test candidate."
sidebar_position: 11
classification: public
status: review-required
owner: Cam Hart
keywords:
  - velox
  - scripting
  - config
  - script
  - defaultdir
---

```Delphi
Function AppDataScriptPath : string
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
begin
  // Locates the Script folder used by the running Velox instance or isolated Test candidate.
  Value := AppDataScriptPath + 'Includes\Common.inc';
end;
```

### Usage

`AppDataScriptPath` returns the `Script\` directory with a trailing backslash. Use it to locate script files supplied for the running instance. If two runs use different script text, compare this result in each executing process. An isolated Test candidate can use a separate resource root. Read the value in the process that performs the work.

### Additional Technical Info

`GetAppDataPath` uses the instance root by default. For a process started with `-test` or `-testonly` and a valid adjacent `TestResourcesFolder.cfg`, it uses the candidate’s resource root for this folder. It attempts to create the subdirectory when missing.

The normal default is `C:\ProgramData\Velox\Script\`, with a trailing backslash.

The registered function calls `GetAppDataPath('Script\')`, which checks and attempts to create the directory. Separately, the product's action manager replaces the `<DEFAULTDIR>` tag in script-related text with this same `AppDataScriptPath`.

Appending `Includes\` or another child does not create that child. Treat deployed scripts/includes as executable configuration: use controlled filenames and permissions, and do not form include paths from untrusted data.

Velox ignores the Boolean [`ForceDirectories`](../../Functions/File/ForceDirectories.md) result, so actual file operations must handle missing path and access errors.

### Additional AI Info

Resolve `AppDataScriptPath` in the execution context that will use the path. For a file operation, combine it with the intended filename and check that location under the service account. A path observed in Designer may belong to a different computer or user.

<small>Created 2026-07-19</small>
<small>Created 2026-07-15</small>
