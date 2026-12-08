---
title: LoadFromFile
description: Replaces the list from a shared-read file using BOM detection or the list's current default encoding.
sidebar_position: 17
classification: public
status: review-required
owner: Cam Hart
keywords: [velox, scripting, hidden-ancestor, tstrings, loadfromfile, encoding, file]
---

```Delphi
procedure LoadFromFile(FileName: string);
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
var
  Items: TStringList;
  FileName: string;
begin
  // LoadFromFile replaces the list from a shared-read file using BOM detection or the list's current default encoding.
  Items := TStringList.Create;
  try
    Items.Add('Ready');
    FileName := 'C:\Example\Work\sample.txt';
    Items.LoadFromFile(FileName);
  finally
    Items.Free;
  end;
end;
```

### Usage

`LoadFromFile` replaces the list from a shared-read file using BOM detection or the list's current default encoding.

- Treat the filename as untrusted input only after applying your workflow's path/access controls.
- File-not-found, access, sharing, decoding, memory and list-event errors propagate.
- The operation is not rollback-safe: old entries may already be cleared when decoding or insertion fails.

### Additional Technical Info

`LoadFromFile` is declared by hidden ancestor `TStrings` and is normally used through a concrete visible descendant such as [`TStringList`](../../../Lists/TStringList.md). It performs external file I/O and replaces current entries; it is not an incremental append.

With the current default line break, inputs of at least `$15000000` bytes use the streaming reader branch; smaller inputs are buffered in memory.

#### Related members

[`LoadFromStream`](LoadFromStream.md) starts from a stream's current position. [`SaveToFile`](SaveToFile.md) creates/truncates and uses retained/default encoding.

### Additional AI Info

Generate `TStrings.LoadFromFile` as a procedure call. Check its effect on the object or destination before using it as evidence of success. The Code Library also has `LoadFromFile` on `TBlobField`, `TIdAttachment`. Use the receiver’s declaration to choose the call.

Treat the filename as untrusted input only after applying your workflow's path/access controls.

<small>Created 2026-07-15</small>
