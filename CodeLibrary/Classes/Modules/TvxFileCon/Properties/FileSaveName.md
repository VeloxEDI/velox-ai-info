---
title: FileSaveName
description: Generates a filename from processed FilePattern by deleting question marks and replacing asterisks with one GUID.
sidebar_position: 16
classification: public
status: review-required
owner: Cam Hart
keywords: [velox, scripting, file-connection, save-name, file-pattern, guid]
---

```Delphi
property FileSaveName: String read;
```

### Example

```Delphi
procedure ScriptEvent(var Value: Variant);
begin
  // FileSaveName generates a filename from processed FilePattern by deleting question marks and replacing asterisks with one GUID.
  if FileCon <> nil then
    Value := FileCon.FileSaveName
  else
    Value := '';
end;
```

### Usage

`FileSaveName` generates a filename from processed FilePattern by deleting question marks and replacing asterisks with one GUID.

**Limitations and quirks**

- No directory is included and CurrentFileName is not changed.
- The result is not passed through ProcessFileName safe-character conversion, existence checking or unique-name checking.
- Every `*` receives the same GUID, not a different value; GUID string formatting is the Velox representation.
- Only `?` and `*` are removed/replaced. Other invalid/path characters or unresolved tag text can remain.
- General tag expansion can vary per call, expose secrets or raise for missing/invalid dynamic values.
- It does not write/reserve a file or prove that a transport used the value.

### Additional Technical Info

`FileSaveName` creates a candidate standalone filename from the FileCon's **FilePattern**, primarily for inbound transports that do not supply a remote/source name.

It then removes every literal `?`. If any `*` exists, it creates one GUID string and replaces all asterisks with that same GUID.

**Related entries**

- [`FileSavePath`](FileSavePath.md) — full configured output-path generator.
- [`FilePattern`](FilePattern.md) and [`MatchesSearchPattern`](../Methods/MatchesSearchPattern.md) — source pattern and matching semantics.
- [`ProcessFileName`](../Methods/ProcessFileName.md) — separate name pipeline.

### Additional AI Info

Use `FileCon.FileSaveName` with the `TvxFileCon` receiver illustrated here. The example accesses it through [FileCon](../../../../Variables/Modules/FileCon.md). Read the property when tracing the current value.

<small>Created 2026-07-15</small>
