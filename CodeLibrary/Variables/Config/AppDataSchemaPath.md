---
title: "AppDataSchemaPath"
description: "Locates the Schema folder used by the running Velox instance or isolated Test candidate."
sidebar_position: 10
classification: public
status: review-required
owner: Cam Hart
keywords:
  - velox
  - scripting
  - config
  - schema
  - path
---

```Delphi
Function AppDataSchemaPath : string
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
begin
  // Locates the Schema folder used by the running Velox instance or isolated Test candidate.
  Value := AppDataSchemaPath + 'Orders.xsd';
end;
```

### Usage

`AppDataSchemaPath` returns the `Schema\` directory with a trailing backslash. Use it to locate schema files for the running instance. When a Test candidate and Production read different schemas, check the path and file version on each host. An isolated Test candidate can use a separate resource root. Read the value in the process that performs the work.

### Additional Technical Info

`GetAppDataPath` uses the instance root by default. For a process started with `-test` or `-testonly` and a valid adjacent `TestResourcesFolder.cfg`, it uses the candidate’s resource root for this folder. It attempts to create the subdirectory when missing.

The default path is normally `C:\ProgramData\Velox\Schema\`; it includes a trailing backslash.

The helper checks the composed directory and calls [`ForceDirectories`](../../Functions/File/ForceDirectories.md) if it is missing, protected by the product's process-wide path critical section.

The ignored `ForceDirectories` return means callers must handle an absent/unwritable directory when opening a file.

### Additional AI Info

Resolve `AppDataSchemaPath` in the execution context that will use the path. For a file operation, combine it with the intended filename and check that location under the service account. A path observed in Designer may belong to a different computer or user.

<small>Created 2026-07-19</small>
<small>Created 2026-07-15</small>
