---
title: ExportFileName
description: Gets or sets the exact retained file path used by the next base module export instead of Velox's generated compare-folder filename.
sidebar_position: 2
classification: public
status: review-required
owner: Cam Hart
keywords: [velox, scripting, hidden-ancestor, module, export, filename, filesystem]
---

```Delphi
property ExportFileName: string read write;
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
var
  Module: TvxDBCon;
  TargetFile: string;
begin
  // Gets or sets the exact retained file path used by the next base module export instead of Velox's generated compare-folder filename.
  Module := DBCon;
  if Module = nil then Exit;
  TargetFile := 'C:\Example\Work\sample.txt';
  Module.ExportFileName := TargetFile;
end;
```

### Usage

`ExportFileName` gets or sets the exact retained file path used by the next base module export instead of Velox's generated compare-folder filename.

- Prefer an absolute, access-controlled path with an existing parent directory.
- Do not build this value from untrusted input without canonicalisation and an allow-listed root.
- Clear it deliberately after a one-off export if the object will be reused.

### Additional Technical Info

`ExportFileName` stores the path that the base [`ExportModule`](../Methods/ExportModule.md) uses when it is non-empty.

New module construction sets it to empty. `Reset` and `ExportModule` do not clear it, so repeated exports from the same object continue to target the same path until code changes it or calls `New`.

An empty value selects Velox's generated compare-folder filename. A non-empty value is assigned exactly to the template. The terminal export opens with exclusive sharing and create/truncate semantics, so an existing file can be replaced.

### Additional AI Info

Use `Module.ExportFileName` with the `TvxModule` receiver illustrated here. The example obtains `Module` from [DBCon](../../../../Variables/Modules/DBCon.md).

<small>Created 2026-07-15</small>
