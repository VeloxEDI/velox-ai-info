---
title: SaveToFile
description: Creates or truncates a file and writes the list's complete text using retained or default encoding and current BOM settings.
sidebar_position: 20
classification: public
status: review-required
owner: Cam Hart
keywords: [velox, scripting, hidden-ancestor, tstrings, savetofile, encoding, overwrite]
---

```Delphi
procedure SaveToFile(FileName: string);
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
var
  Items: TStringList;
  FileName: string;
begin
  // SaveToFile creates or truncates a file and writes the list's complete text using retained or default encoding and current BOM settings.
  Items := TStringList.Create;
  try
    Items.Add('Ready');
    FileName := 'C:\Example\Work\sample.txt';
    Items.SaveToFile(FileName);
  finally
    Items.Free;
  end;
end;
```

### Usage

`SaveToFile` creates or truncates a file and writes the list's complete text using retained or default encoding and current BOM settings.

- Existing files are truncated before encoding/writing completes; errors can leave a partial or empty file.
- The directory must already exist and access/share/disk errors propagate.
- For deterministic interchange, establish and test the producer/consumer encoding contract outside this limited overload surface.

### Additional Technical Info

`SaveToFile` is declared by hidden ancestor `TStrings` and is normally used through a concrete visible descendant such as [`TStringList`](../../../Lists/TStringList.md). It is a destructive external side effect, not an atomic publish operation.

The registered overload creates `TFileStream(FileName, fmCreate)`, calls [`SaveToStream`](SaveToStream.md) with the list's retained `FEncoding`, and frees the stream. If no encoding was retained by a load, saving falls back to `DefaultEncoding` (`TEncoding.Default` on a new list).

Those controls and explicit encoding overloads are not exposed by this importer, so a new script-created list normally writes a preamble when its default encoding supplies one and terminates every entry with the platform line break.

#### Related members

[`SaveToStream`](SaveToStream.md) exposes destination positioning. [`LoadFromFile`](LoadFromFile.md) can retain a detected encoding for a later save. [`Text`](../Properties/Text.md) defines joined content.

### Additional AI Info

Generate `TStrings.SaveToFile` as a procedure call. Check its effect on the object or destination before using it as evidence of success. The Code Library also has `SaveToFile` on `TBlobField`, `TIdAttachment`. Use the receiver’s declaration to choose the call.

<small>Created 2026-07-15</small>
