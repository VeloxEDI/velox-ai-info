---
title: QuoteChar
description: Specifies the single quote character used to escape fields in DelimitedText and defaults to a double quote.
sidebar_position: 9
classification: public
status: review-required
owner: Cam Hart
keywords: [velox, scripting, hidden-ancestor, tstrings, quotechar, escaping, delimitedtext]
---

```Delphi
property QuoteChar: Char read write;
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
var
  Items: TStringList;
begin
  // QuoteChar specifies the single quote character used to escape fields in DelimitedText and defaults to a double quote.
  Items := TStringList.Create;
  try
    Items.Add('Ready');
    Items.QuoteChar := '"';
    Items.Delimiter := ',';
  finally
    Items.Free;
  end;
end;
```

### Usage

`QuoteChar` specifies the single quote character used to escape fields in DelimitedText and defaults to a double quote.

- Use a non-null character that the external format defines.
- Do not assume backslash escaping; embedded quote characters are doubled.
- Changing QuoteChar does not reparse existing values until DelimitedText is assigned.

### Additional Technical Info

`QuoteChar` is declared by hidden ancestor `TStrings` and is normally used through a concrete visible descendant such as [`TStringList`](../../../Lists/TStringList.md). It affects delimited formatting only and does not alter stored strings.

`TStrings.Create` initializes QuoteChar to `"`. During [`DelimitedText`](DelimitedText.md) output, fields requiring quotes are wrapped and embedded quote characters are doubled.

That can make delimiter-containing, quote-containing or empty values fail to round-trip distinctly. [`CommaText`](CommaText.md) temporarily uses double quote and restores this value.

#### Related members

[`DelimitedText`](DelimitedText.md) implements quoting. [`CommaText`](CommaText.md) fixes this setting temporarily.

### Additional AI Info

Bind `QuoteChar` to the `TStrings` instance used by the surrounding operation. Use [Char](../../../../Types/DataTypes/Char.md) for the value type when composing the next expression.

<small>Created 2026-07-15</small>
