---
title: fmCreate
description: Creates or immediately truncates a file through TFileStream, using Velox's legacy all-bits-set value and forced exclusive sharing.
sidebar_position: 1
classification: public
status: review-required
owner: Cam Hart
keywords: [velox, scripting, constant, file, stream, create, truncate]
---

```Delphi
fmCreate = 65535
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
var
  OutputFile: TFileStream;
  Contents: TStringStream;
begin
  // Choose an output file whose contents can be replaced.
  Contents := TStringStream.Create('Order accepted');
  try
    OutputFile := TFileStream.Create('C:\Example\Outbound\status.txt', fmCreate);
    try
      OutputFile.CopyFrom(Contents, 0, 65536);
      Value := OutputFile.Size;
    finally
      OutputFile.Free;
    end;
  finally
    Contents.Free;
  end;
end;
```

### Usage

Use `fmCreate` with `TFileStream.Create` when you want a new file or intend to replace an existing file. Opening an existing file in this mode immediately clears its contents. The destination folder must exist. Use [ForceDirectories](../../Functions/File/ForceDirectories.md) when the script should create it.

### Additional Technical Info

The stream has exclusive access until you free it. Use a `try..finally` block to release it. Use [fmOpenWrite](fmOpenWrite.md) to open an existing file for writing while preserving its contents, or [fmOpenReadWrite](fmOpenReadWrite.md) for both reading and writing.

### Additional AI Info

When opening a file with `fmCreate`, specify whether the task needs to create, read or update existing contents and whether another process needs access. Match both choices to the [stream constructor](../../Classes/Stream/TFileStream/Methods/Create.md).

<small>Created 2026-07-15</small>
