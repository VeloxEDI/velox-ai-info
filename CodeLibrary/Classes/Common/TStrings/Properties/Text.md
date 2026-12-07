---
title: Text
description: Gets all entries joined by the current line break or replaces the list by splitting managed text into lines.
sidebar_position: 12
classification: public
status: review-required
owner: Cam Hart
keywords: [velox, scripting, hidden-ancestor, tstrings, text, linebreak, replacement]
---

```Delphi
property Text: string read write;
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
var
  Items: TStringList;
begin
  // Gets all entries joined by the current line break or replaces the list by splitting managed text into lines.
  Items := TStringList.Create;
  try
    Items.Add('Ready');
    Items.Text := 'First'#13#10'Second';
  finally
    Items.Free;
  end;
end;
```

### Usage

Gets all entries joined by the current line break or replaces the list by splitting managed text into lines.

- Assignment replaces all entries and is not rollback-safe.
- Do not use Text when individual entries can contain line breaks that must round-trip unchanged.
- Large joins require a complete managed output string; large assignments can create many strings.

### Additional Technical Info

`Text` is declared by hidden ancestor `TStrings` and is normally used through a concrete visible descendant such as [`TStringList`](../../../Lists/TStringList.md). It is the normal managed-string alternative to raw [`GetText`](../Methods/GetText.md) and [`SetText`](../Methods/SetText.md).

The setter begins an update, clears the list and splits text. With the default line break it recognises CRLF, lone CR and lone LF. A trailing line break does not create a final empty entry; empty text clears the list.

#### Related members

[`GetText`](../Methods/GetText.md) allocates an unmanaged PChar and should generally be avoided. [`LoadFromFile`](../Methods/LoadFromFile.md) and [`SaveToFile`](../Methods/SaveToFile.md) encode/decode this representation.

### Additional AI Info

Bind `Text` to the `TStrings` instance used by the surrounding operation. The Code Library also has `Text` on `TIdEMailAddressItem`. Use the receiver’s declaration to choose the call.

<small>Created 2026-07-15</small>
