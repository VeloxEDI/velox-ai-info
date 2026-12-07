---
title: fmShareDenyNone
description: Allows compatible competing readers and writers while a file handle is open, without providing atomicity or content stability.
sidebar_position: 6
classification: public
status: review-required
owner: Cam Hart
keywords: [velox, scripting, constant, file, stream, sharing, concurrency]
---

```Delphi
fmShareDenyNone = 64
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
  FileData := TFileStream.Create(FileName, fmOpenRead or fmShareDenyNone);
  try
    Value := FileData.Size;
  finally
    FileData.Free;
  end;
end;
```

### Usage

`fmShareDenyNone` allows compatible competing readers and writers while a file handle is open, without providing atomicity or content stability.

### Additional Technical Info

`fmShareDenyNone` requests that compatible competing opens be allowed for both reading and writing. On Windows, the resulting handle passes `FILE_SHARE_READ or FILE_SHARE_WRITE` to the operating system.

This is the most permissive exposed share mode. It is useful when external processes must continue updating or replacing a file, but it provides no stable snapshot: Size and content can change between or during reads, and interleaved writers can overwrite each other. A successful open does not make a later multi-step operation atomic.

Share flags are evaluated against other handles' requested access and sharing. They do not override permissions, make non-cooperating access safe, lock in a path target, prevent rename/delete behavior on every platform, or remove check/open races. Free the stream promptly so the handle does not outlive the intended operation.

OR this value with exactly one existing-file access mode. It cannot make [`fmCreate`](fmCreate.md) permissive in Velox because the script's legacy `$FFFF` create value already has every share bit set and is remapped to exclusive.

### Additional AI Info

When opening a file with `fmShareDenyNone`, specify whether the task needs to create, read or update existing contents and whether another process needs access. Match both choices to the [stream constructor](../../Classes/Stream/TFileStream/Methods/Create.md).

<small>Created 2026-07-15</small>
