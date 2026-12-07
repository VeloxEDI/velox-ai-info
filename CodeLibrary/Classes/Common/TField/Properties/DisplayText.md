---
title: DisplayText
description: Produces the field's display-formatted text by invoking OnGetText in display mode or the concrete field's display conversion.
sidebar_position: 14
classification: public
status: review-required
owner: Cam Hart
keywords: [velox, scripting, hidden-ancestor, tfield, displaytext, formatting, callback]
---

```Delphi
property DisplayText: string read;
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
var
  Data: TvxClientDataSet;
begin
  // DisplayText produces the field's display-formatted text by invoking OnGetText in display mode or the field's display conversion.
  Data := DATA1;
  // Prepare a working dataset with Amount as a field.
  if not Data.Active then Exit;
  Value := Data.FieldByName('Amount').DisplayText;
end;
```

### Usage

`DisplayText` produces the field's display-formatted text by invoking OnGetText in display mode or the field's display conversion.

- Use typed `As...` or `Value` members for machine-to-machine transfer.
- Use this property for logs/reports only when configured formatting is intended.
- Do not parse the result back as a canonical value without an explicit matching format and locale contract.

### Additional Technical Info

`DisplayText` returns presentation text for the current value. It can differ from [`AsString`](AsString.md) and [`Text`](Text.md).

`TField.GetDisplayText` starts with an empty string. If `OnGetText` is assigned, it calls that handler with `DisplayText=True` and returns the text supplied by the callback.

A null field commonly produces an empty string, but the callback can choose another representation.

### Additional AI Info

Read `TField.DisplayText` from the current object. If a script needs to change it, trace the operation that produces the value. Use [String](../../../../Types/DataTypes/String.md) for the value type when composing the next expression.

<small>Created 2026-07-15</small>
