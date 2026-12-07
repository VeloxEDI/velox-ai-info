---
title: LoadFromFile
description: Replaces the memory buffer from a read/share-deny-write file stream, with full-file allocation and nontransactional failure behavior.
sidebar_position: 2
classification: public
status: review-required
owner: Cam Hart
keywords: [velox, scripting, stream, memory, file, load, filesystem]
---

```Delphi
procedure LoadFromFile(FileName: string);
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
var
  FileName: String;
  Buffer: TMemoryStream;
begin
  // Replaces the memory buffer from a read/share-deny-write file stream, with full-file allocation and nontransactional failure behavior.
  FileName := 'C:\Example\Work\sample.txt';
  Buffer := TMemoryStream.Create;
  try
    Buffer.Size := 16;
    Buffer.Position := 0;
    if Buffer = nil then Exit;

    Buffer.LoadFromFile(FileName);
    Buffer.Position := 0;
  finally
    Buffer.Free;
  end;
end;
```

### Usage

`LoadFromFile` replaces the memory buffer from a read/share-deny-write file stream, with full-file allocation and nontransactional failure behaviour.

### Additional Technical Info

`LoadFromFile` opens `FileName` with `fmOpenRead or fmShareDenyWrite`, calls [`LoadFromStream`](LoadFromStream.md), and frees the temporary file stream in `finally`. It reads the complete file from byte 0 and replaces the destination's logical content.

The method allocates memory equal to the file Size before reading. Enforce an approved maximum file size before loading untrusted or partner-controlled paths; a large file can exhaust the Velox process. The check and subsequent open/read are not atomic, so the file can change between them unless an external workflow controls writers.

If opening fails, the destination has not yet been changed. Once LoadFromStream begins, resizing and reading are nontransactional: an allocation/read error can leave the destination resized with partially replaced data. Position is not reliably reset to zero by the implementation, so set it explicitly before a later read as shown.

The temporary stream denies other writers according to host sharing semantics, but this is not a content-integrity guarantee across all filesystems/platforms. It also does not validate path roots or file type. The Velox process's filesystem permissions apply.

### Additional AI Info

Generate `TMemoryStream.LoadFromFile` as a procedure call. Check its effect on the object or destination before using it as evidence of success. The Code Library also has `LoadFromFile` on `TBlobField`, `TIdAttachment`. Use the receiver’s declaration to choose the call.

<small>Created 2026-07-15</small>
