---
title: fmOpenRead
description: Opens an existing file read-only, with an explicit share mode required when concurrent readers or writers must be allowed.
sidebar_position: 2
classification: public
status: review-required
owner: Cam Hart
keywords: [velox, scripting, constant, file, stream, read, access-mode]
---

```Delphi
fmOpenRead = 0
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

`fmOpenRead` opens an existing file read-only, with an explicit share mode required when concurrent readers or writers must be allowed.

### Additional Technical Info

`fmOpenRead` selects read-only access to an existing file. [`TFileStream.Create`](../../Classes/Stream/TFileStream/Methods/Create.md) calls the `FileOpen` path, which opens with `OPEN_EXISTING`; it does not create a missing file. Reads are allowed, while Write or resizing operations can fail through the read-only handle.

The value is zero because access is encoded in the low two bits. It is normally OR-ed with exactly one share-mode alternative. A subtle consequence is that bare `fmOpenRead` contains no explicit sharing bits. On the current Windows RTL, zero sharing grants no read or write sharing to other opens, so it behaves like exclusive sharing for the handle lifetime.

Use [`fmShareDenyNone`](fmShareDenyNone.md) only when concurrent writes are acceptable and the reader can tolerate observing changing content.

The file cursor starts at byte 0. The returned stream must be freed in `finally`. Opening and reading remain separate non-atomic steps: permissions, replacement, truncation by permitted writers, short reads and storage errors can still matter according to the chosen sharing policy.

### Additional AI Info

When opening a file with `fmOpenRead`, specify whether the task needs to create, read or update existing contents and whether another process needs access. Match both choices to the [stream constructor](../../Classes/Stream/TFileStream/Methods/Create.md).

<small>Created 2026-07-15</small>
