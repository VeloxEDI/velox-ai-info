---
title: CommaText
description: Gets or replaces all strings using comma delimiters and double-quote escaping while preserving the configured delimiter and quote settings.
sidebar_position: 2
classification: public
status: review-required
owner: Cam Hart
keywords: [velox, scripting, hidden-ancestor, tstrings, commatext, csv, quoting]
---

```Delphi
property CommaText: string read write;
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
var
  Items: TStringList;
begin
  // Gets or replaces all strings using comma delimiters and double-quote escaping while preserving the configured delimiter and quote settings.
  Items := TStringList.Create;
  try
    Items.Add('Ready');
    Items.CommaText := 'Alpha,"Beta, Inc.",""';
  finally
    Items.Free;
  end;
end;
```

### Usage

`CommaText` gets or replaces all strings using comma delimiters and double-quote escaping while preserving the configured delimiter and quote settings.

- Do not treat this as an RFC-defined multi-record CSV reader: it represents one list record and has no row/header/schema model.
- Set `StrictDelimiter` deliberately before parsing significant whitespace.
- Assignment is destructive and not rollback-safe after the old entries are cleared.

### Additional Technical Info

`CommaText` is declared by hidden ancestor `TStrings` and is normally used through a concrete visible descendant such as [`TStringList`](../../../Lists/TStringList.md). It is a convenience view over [`DelimitedText`](DelimitedText.md), not a complete CSV file parser.

[`StrictDelimiter`](StrictDelimiter.md) is **not** changed, so its current value still controls whitespace treatment.

The getter quotes fields containing delimiter, quote or—when strict mode is false—characters `#1` through space, and doubles embedded quote characters. One empty entry becomes `""`; an empty list becomes an empty string. The setter clears and reparses the list, including trailing/repeated comma empty fields.

#### Related members

[`DelimitedText`](DelimitedText.md) uses configurable characters. [`Text`](Text.md) is line-oriented. [`Strings`](Strings.md) accesses the parsed fields.

### Additional AI Info

Bind `CommaText` to the `TStrings` instance used by the surrounding operation. Use [String](../../../../Types/DataTypes/String.md) for the value type when composing the next expression.

<small>Created 2026-07-15</small>
