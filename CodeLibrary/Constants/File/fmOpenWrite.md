---
title: fmOpenWrite
description: Opens an existing file write-only and writes in place; the compiled RTL does not truncate it during construction.
sidebar_position: 4
classification: public
status: review-required
owner: Cam Hart
keywords: [velox, scripting, constant, file, stream, write, access-mode]
---

```Delphi
fmOpenWrite = 1
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
var
  FileName: string;
  FileData: TFileStream;
begin
  // Use an existing file for modes that open a file for reading or writing.
  FileName := 'C:\Example\Work\sample.txt';
  FileData := TFileStream.Create(FileName, fmOpenWrite or fmShareExclusive);
  try
    Value := FileData.Size;
  finally
    FileData.Free;
  end;
end;
```

### Usage

`fmOpenWrite` opens an existing file write-only and writes in place; the compiled RTL does not truncate it during construction.

### Additional Technical Info

`fmOpenWrite` selects write-only access to an existing file. It neither creates a missing file nor truncates an existing file when the stream is constructed.

If fewer bytes are written than the old length, the untouched trailing bytes remain unless Size is explicitly reduced. Use [`fmCreate`](fmCreate.md) for immediate replacement/truncation.

OR the value with exactly one share mode; the example denies all compatible competing opens.

The returned stream must be freed by its caller.

### Additional AI Info

When opening a file with `fmOpenWrite`, specify whether the task needs to create, read or update existing contents and whether another process needs access. Match both choices to the [stream constructor](../../Classes/Stream/TFileStream/Methods/Create.md).

<small>Created 2026-07-15</small>
