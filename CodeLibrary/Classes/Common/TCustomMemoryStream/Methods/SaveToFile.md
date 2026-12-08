---
title: SaveToFile
description: Creates or truncates a file and writes the complete logical buffer of a TCustomMemoryStream descendant to it.
sidebar_position: 1
classification: public
status: review-required
owner: Cam Hart
keywords: [velox, scripting, hidden-ancestor, tcustommemorystream, file, save, overwrite]
---

```Delphi
procedure SaveToFile(FileName: string);
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
var
  Buffer: TMemoryStream;
  FileName: string;
begin
  // SaveToFile creates or truncates a file and writes the complete logical buffer of a memory stream to it.
  Buffer := TMemoryStream.Create;
  try
    FileName := 'C:\Example\Work\sample.txt';
    Buffer.SaveToFile(FileName);
  finally
    Buffer.Free;
  end;
end;
```

### Usage

`SaveToFile` creates or truncates a file and writes the complete logical buffer of a memory stream to it.

- Treat the target as a destructive side effect: an existing file is lost even if a later write fails.
- The parent directory must already exist. File-name, access, sharing, disk-full and device errors propagate.
- The operation is not atomic and does not create a temporary file or rollback. Readers can observe a partial file.

### Additional Technical Info

`SaveToFile` is declared by hidden ancestor `TCustomMemoryStream` and is normally called on a visible [`TMemoryStream`](../../../Stream/TMemoryStream.md). It persists raw bytes; it performs no text encoding, framing or Velox data conversion.

`fmCreate` creates a new file or truncates an existing file before the memory write begins.

It does **not** start at the source stream's current `Position`, and it does not change that position. An empty buffer therefore creates or truncates the file to zero bytes.

#### Related members

Use [`SaveToStream`](SaveToStream.md) when the destination stream and its lifetime are already controlled. See [`TFileStream.Create`](../../../Stream/TFileStream/Methods/Create.md) for explicit file mode and sharing choices.

### Additional AI Info

Generate `TCustomMemoryStream.SaveToFile` as a procedure call. Check its effect on the object or destination before using it as evidence of success. The Code Library also has `SaveToFile` on `TBlobField`, `TIdAttachment`. Use the receiver’s declaration to choose the call.

Use [`SaveToStream`](SaveToStream.md) when the destination stream and its lifetime are already controlled. See [`TFileStream.Create`](../../../Stream/TFileStream/Methods/Create.md) for explicit file mode and sharing choices.

<small>Created 2026-07-15</small>
