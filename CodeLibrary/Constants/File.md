---
title: File
description: "File access and sharing mode constants used by TFileStream, including Velox's legacy create value and Windows sharing boundaries."
sidebar_position: 3
classification: public
status: approved
owner: Cam Hart
keywords: [velox, scripting, constants, file, stream, access, sharing, truncate]
---

## Available constants

| Role | Constants | Contract |
|---|---|---|
| Create/truncate | [`fmCreate`](File/fmCreate.md) | Create a missing file or truncate an existing file and open it read/write with exclusive sharing. |
| Access mode | [`fmOpenRead`](File/fmOpenRead.md), [`fmOpenWrite`](File/fmOpenWrite.md), [`fmOpenReadWrite`](File/fmOpenReadWrite.md) | Low two bits select read, write or read/write access to an existing file. |
| Sharing mode | [`fmShareCompat`](File/fmShareCompat.md), [`fmShareExclusive`](File/fmShareExclusive.md), [`fmShareDenyWrite`](File/fmShareDenyWrite.md), [`fmShareDenyRead`](File/fmShareDenyRead.md), [`fmShareDenyNone`](File/fmShareDenyNone.md) | Upper mode bits control which compatible handles other processes may open while this handle remains alive. |

## Building an open mode

For an existing file, combine exactly one access constant with one explicit sharing constant using `or`:

```Delphi
procedure ScriptEvent(var Value: variant);
var
  Input: TFileStream;
begin
  // Read the size of an existing input file.
  Input := TFileStream.Create('C:\Example\Inbound\order.txt', fmOpenRead or fmShareDenyWrite);
  try
    Value := Input.Size;
  finally
    Input.Free;
  end;
end;
```

`fmOpenRead` and `fmShareCompat` are both zero. Omitting the share part therefore silently selects the legacy compatibility slot, which the current Windows RTL treats as restrictive sharing. Use `fmShareDenyWrite` for the common stable shared-read policy or `fmShareDenyNone` only when concurrent mutation is intentionally tolerated.

`fmOpenWrite` and `fmOpenReadWrite` do not create a missing file and do not truncate an existing file during construction. Writes start at the current stream position, initially byte zero, and can leave an old suffix unless the caller changes `Size` or deliberately replaces the file.

## `fmCreate` compatibility quirk

The compiled `TFileStream` recognizes the legacy all-bits-set value and creates/truncates with exclusive sharing. Because every bit is already set, `fmCreate or fmShareDenyNone` is still `$FFFF`; the requested share mode is not honored. Use `fmCreate` alone and treat successful construction as an immediate destructive operation.

## Additional AI Info

Choose the open mode from the required effect on existing bytes. Choose the sharing mode separately from the access other processes require while the stream is open.
