---
title: "SaveStringToFileASCII"
description: "Write a text file using seven-bit ASCII."
sidebar_position: 46
classification: public
status: review-required
owner: Cam Hart
keywords:
  - velox
  - scripting
  - files
  - text
  - ascii
  - destructive
---

```Delphi
Procedure SaveStringToFileASCII( const aContents, aFileName : string)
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

  SaveStringToFileASCII('Export complete', OutputFile);
  // status.txt now contains the text 'Export complete'.
end;
```

### Usage

Use `SaveStringToFileASCII` when the receiving system expects seven-bit ASCII. Pass the complete text first and the destination filename second. Velox creates the file or replaces its contents. An empty string leaves the file empty.

### Additional Technical Info

The folder must exist and the account running the script must have write access. Use [ExtractFileDir](ExtractFileDir.md) to get the folder name and [ForceDirectories](ForceDirectories.md) to create missing folders. The output has no byte-order mark. Choose [SaveStringToFileUTF8](SaveStringToFileUTF8.md) if the receiver accepts UTF-8 and the text includes characters beyond the ASCII character set.

### Additional AI Info

For an export, identify the text payload and the destination filename in that order. Confirm the containing folder exists. Match the chosen encoding and byte-order mark to the receiver before replacing a file it may already be reading.

<small>Created 2026-07-15</small>
