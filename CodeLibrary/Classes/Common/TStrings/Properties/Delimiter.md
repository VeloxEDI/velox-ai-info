---
title: Delimiter
description: Specifies the single character separating fields in DelimitedText and defaults to a comma.
sidebar_position: 5
classification: public
status: review-required
owner: Cam Hart
keywords: [velox, scripting, hidden-ancestor, tstrings, delimiter, serialization]
---

```Delphi
property Delimiter: Char read write;
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
var
  Items: TStringList;
begin
  // Delimiter specifies the single character separating fields in DelimitedText and defaults to a comma.
  Items := TStringList.Create;
  try
    Items.Add('Ready');
    Items.Delimiter := '|';
    Items.StrictDelimiter := True;
  finally
    Items.Free;
  end;
end;
```

### Usage

`Delimiter` specifies the single character separating fields in DelimitedText and defaults to a comma.

- Use a non-null character not expected unquoted in data.
- Set [`StrictDelimiter`](StrictDelimiter.md) explicitly when whitespace must be preserved.
- Changing the property does not reparse or transform current entries.

### Additional Technical Info

`Delimiter` is declared by hidden ancestor `TStrings` and is normally used through a concrete visible descendant such as [`TStringList`](../../../Lists/TStringList.md). Changing it configures later delimited reads/writes; it does not immediately alter existing strings.

`TStrings.Create` initializes Delimiter to comma. The value is stored directly with no validation or notification. [`DelimitedText`](DelimitedText.md) uses it for joining and parsing; [`CommaText`](CommaText.md) temporarily overrides it and restores the original value.

If the delimiter appears inside data, correct quoting requires a nonzero [`QuoteChar`](QuoteChar.md).

#### Related members

[`DelimitedText`](DelimitedText.md) consumes the setting. [`QuoteChar`](QuoteChar.md) escapes delimiter-containing fields.

### Additional AI Info

Bind `Delimiter` to the `TStrings` instance used by the surrounding operation. Use [Char](../../../../Types/DataTypes/Char.md) for the value type when composing the next expression.

<small>Created 2026-07-15</small>
