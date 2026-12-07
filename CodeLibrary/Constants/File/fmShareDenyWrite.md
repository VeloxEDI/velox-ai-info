---
title: fmShareDenyWrite
description: Allows compatible readers while denying compatible writers, the common Velox mode for a stable shared file read.
sidebar_position: 8
classification: public
status: review-required
owner: Cam Hart
keywords: [velox, scripting, constant, file, stream, sharing, deny-write]
---

```Delphi
fmShareDenyWrite = 32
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
  FileData := TFileStream.Create(FileName, fmOpenRead or fmShareDenyWrite);
  try
    Value := FileData.Size;
  finally
    FileData.Free;
  end;
end;
```

### Usage

`fmShareDenyWrite` allows compatible readers while denying compatible writers, the common Velox mode for a stable shared file read.

### Additional Technical Info

`fmShareDenyWrite` permits compatible competing readers and denies compatible competing writers for the lifetime of the handle. The current Windows RTL passes `FILE_SHARE_READ` to `CreateFile`.

Velox uses this pattern for script loading, file-engine input, XML/dataset loading and several transport/file readers.

This is sharing at open-handle level, not a transaction or content signature. It cannot undo a mutation completed before open, guarantee remote/network filesystem semantics, prevent a process using incompatible low-level behavior, or ensure that a path is still the same object after the handle closes. Always free the stream in `finally` so writers are not blocked longer than necessary.

OR this share value with one access-mode alternative. Do not OR it with another share constant; the high-nibble encodings are mutually exclusive choices.

### Additional AI Info

When opening a file with `fmShareDenyWrite`, specify whether the task needs to create, read or update existing contents and whether another process needs access. Match both choices to the [stream constructor](../../Classes/Stream/TFileStream/Methods/Create.md).

<small>Created 2026-07-15</small>
