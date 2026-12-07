---
title: fmOpenReadWrite
description: Opens an existing file for in-place reading and writing without creating or truncating it at construction.
sidebar_position: 3
classification: public
status: review-required
owner: Cam Hart
keywords: [velox, scripting, constant, file, stream, read-write, access-mode]
---

```Delphi
fmOpenReadWrite = 2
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
  FileData := TFileStream.Create(FileName, fmOpenReadWrite or fmShareExclusive);
  try
    Value := FileData.Size;
  finally
    FileData.Free;
  end;
end;
```

### Usage

`fmOpenReadWrite` opens an existing file for in-place reading and writing without creating or truncating it at construction.

### Additional Technical Info

`fmOpenReadWrite` selects both read and write access to an existing file. The current Windows RTL requests `GENERIC_READ or GENERIC_WRITE` with `OPEN_EXISTING`, so a missing file is not created and an existing file is not truncated by construction.

Reads and writes share one byte cursor, initially at position 0. Writes replace bytes in place and can extend the file, but bytes beyond the last write remain unless script code deliberately changes Size. Use [`fmCreate`](fmCreate.md) when replacement/truncation is intended, recognizing its immediate destructive effect.

OR this access value with one share-mode alternative. A more permissive share mode increases concurrency but does not make multi-step updates atomic or protect data from interleaved writers.

The returned stream is owned by the caller and must be freed. Invalid paths, missing files, permissions and incompatible handles raise during construction; read/write/resize failures can occur later and leave an in-place update partially applied.

### Additional AI Info

When opening a file with `fmOpenReadWrite`, specify whether the task needs to create, read or update existing contents and whether another process needs access. Match both choices to the [stream constructor](../../Classes/Stream/TFileStream/Methods/Create.md).

<small>Created 2026-07-15</small>
