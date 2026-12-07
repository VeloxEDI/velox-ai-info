---
title: "SaveStringToFileUTF16BE"
description: "Write a text file using big-endian UTF-16."
sidebar_position: 48
classification: public
status: review-required
owner: Cam Hart
keywords:
  - velox
  - scripting
  - files
  - text
  - utf-16be
  - big endian
  - destructive
---

```Delphi
Procedure SaveStringToFileUTF16BE( const aContents, aFileName : string)
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
var
  OutputFile: string;
  Folder: string;
begin
  // Keep the latest export status in one file.
  OutputFile := 'C:\Example\Outbound\status.txt';
  Folder := ExtractFileDir(OutputFile);
  if not ForceDirectories(Folder) then
  begin
    LogError('Cannot create the output folder: ' + Folder);
    Exit;
  end;

  SaveStringToFileUTF16BE('Export complete', OutputFile);
  // status.txt now contains the text 'Export complete'.
end;
```

### Usage

Use `SaveStringToFileUTF16BE` when the receiving system expects big-endian UTF-16. Pass the complete text first and the destination filename second. Velox creates the file or replaces its contents. An empty string leaves the file empty.

### Additional Technical Info

The folder must exist and the account running the script must have write access. Use [ExtractFileDir](ExtractFileDir.md) to get the folder name and [ForceDirectories](ForceDirectories.md) to create missing folders. The output has no byte-order mark.

### Additional AI Info

Use distinguishable sample values for `aContents`, `aFileName` when checking `SaveStringToFileUTF16BE`. They share the `string` type, so a successful compile alone cannot detect reversed arguments.

<small>Created 2026-07-15</small>
