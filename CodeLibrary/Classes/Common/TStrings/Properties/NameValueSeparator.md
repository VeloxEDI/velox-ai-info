---
title: NameValueSeparator
description: Specifies the single character separating names from values and defaults to equals.
sidebar_position: 7
classification: public
status: review-required
owner: Cam Hart
keywords: [velox, scripting, hidden-ancestor, tstrings, namevalueseparator, configuration]
---

```Delphi
property NameValueSeparator: Char read write;
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
var
  Items: TStringList;
begin
  // NameValueSeparator specifies the single character separating names from values and defaults to equals.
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

`NameValueSeparator` specifies the single character separating names from values and defaults to equals.

- Set the separator before name/value access and keep it stable for the list's lifetime.
- Choose a non-null character and define escaping at a higher layer if names themselves can contain it.
- Duplicate names remain possible.

### Additional Technical Info

`NameValueSeparator` is declared by hidden ancestor `TStrings` and is normally used through a concrete visible descendant such as [`TStringList`](../../../Lists/TStringList.md). Changing it changes how existing strings are interpreted; it does not rewrite them.

`TStrings.Create` initializes the separator to `=` and the property stores a `Char` directly. [`Names`](Names.md), [`Values`](Values.md), [`ValueFromIndex`](ValueFromIndex.md) and [`IndexOfName`](../Methods/IndexOfName.md) use the first occurrence in each string.

A value can contain further separator characters because only the first is structural.

#### Related members

[`Names`](Names.md) and [`Values`](Values.md) interpret entries using this character. [`Strings`](Strings.md) exposes the original text.

### Additional AI Info

Bind `NameValueSeparator` to the `TStrings` instance used by the surrounding operation. Use [Char](../../../../Types/DataTypes/Char.md) for the value type when composing the next expression.

<small>Created 2026-07-15</small>
