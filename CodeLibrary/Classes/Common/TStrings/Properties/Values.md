---
title: Values
description: Gets or changes the first name-matched value, adding on nonempty miss and deleting on empty assignment.
sidebar_position: 14
classification: public
status: review-required
owner: Cam Hart
keywords: [velox, scripting, hidden-ancestor, tstrings, values, name-value, configuration]
---

```Delphi
property Values[const Name: string]: string read write;
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
var
  Items: TStringList;
begin
  // Values gets or changes the first name-matched value, adding on nonempty miss and deleting on empty assignment.
  Items := TStringList.Create;
  try
    Items.Add('Ready');
    Items.NameValueSeparator := '=';
    Items.Values['Mode'] := 'Test';
  finally
    Items.Free;
  end;
end;
```

### Usage

`Values` gets or changes the first name-matched value, adding on nonempty miss and deleting on empty assignment.

- Do not use empty read alone to distinguish missing from empty.
- Assigning empty deletes and can shift indexes or detach/free an associated object according to string list ownership.
- Enforce unique/canonical names separately if dictionary semantics are required.

### Additional Technical Info

`Values` is declared by hidden ancestor `TStrings` and is normally used through a concrete visible descendant such as [`TStringList`](../../../Lists/TStringList.md). It is a convenience view over string entries, not a dictionary with unique keys.

The getter calls [`IndexOfName`](../Methods/IndexOfName.md) and returns the substring after `Length(Name) + 1` characters from the first match; no match yields empty.

The setter also targets the first match. A nonempty value adds an empty entry when absent, then replaces the selected entry with `Name + NameValueSeparator + Value`. An empty value deletes the matched entry and does nothing when absent. Therefore explicit empty values cannot be represented through this setter, and duplicate names beyond the first remain. `TStringList` prohibits the replacement step while sorted, so a missing-name assignment can add an empty entry and then raise, leaving that partial mutation behind.

#### Related members

[`IndexOfName`](../Methods/IndexOfName.md) identifies the selected entry. [`Names`](Names.md) and [`ValueFromIndex`](ValueFromIndex.md) expose indexed parts.

### Additional AI Info

Bind `Values` to the `TStrings` instance used by the surrounding operation. The Code Library also has `Values` on `TJSONObject`. Use the receiver’s declaration to choose the call.

<small>Created 2026-07-15</small>
