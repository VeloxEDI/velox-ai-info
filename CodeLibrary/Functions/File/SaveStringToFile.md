---
title: "SaveStringToFile"
description: Save text to a new file or replace the contents of an existing file using the Windows default encoding.
sidebar_position: 44
classification: public
status: review-required
owner: Cam Hart
keywords:
  - velox
  - scripting
  - files
  - text
  - encoding
  - Windows default encoding
---

```Delphi
Procedure SaveStringToFile( const aContents, aFileName : string)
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

  SaveStringToFile('Export complete', OutputFile);
  // status.txt now contains the text 'Export complete'.
end;
```

### Usage

Use `SaveStringToFile` when your script has the complete text for a file, such as an acknowledgement or a status message. Pass the text first and the destination filename, including its path, second.

Velox creates the file if it is missing. If the file exists, Velox replaces all its contents. Passing an empty string creates an empty file or clears an existing one.

The destination folder must exist, and the Windows account running the script needs write access. If you have a full filename, [ExtractFileDir](ExtractFileDir.md) gives you the folder path. Use [FolderExists](FolderExists.md) to check whether the folder exists. Use [ForceDirectories](ForceDirectories.md) when the script should create any missing folders.

### Additional Technical Info

The file uses the default text encoding on the Windows computer that runs the script. If the receiving system requires UTF-8, use [SaveStringToFileUTF8](SaveStringToFileUTF8.md).

### Additional AI Info

Both arguments accept text, so reversing them can still compile. For an export, trace the payload to the first argument and the resolved path to the second. For a history file that must keep earlier entries, choose an append operation. For a snapshot, read the destination back after a controlled write and compare its contents.

<small>Created 2026-07-15</small>
