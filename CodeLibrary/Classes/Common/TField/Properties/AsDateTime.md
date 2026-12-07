---
title: AsDateTime
description: "AsDateTime reads or writes the field as a Velox TDateTime value without adding time-zone information or applying display formatting."
sidebar_position: 3
classification: public
status: review-required
owner: Cam Hart
keywords: [velox, scripting, hidden-ancestor, tfield, tdatetime, date, time]
---

```Delphi
property AsDateTime: TDateTime read write;
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
var
  SampleSource: TvxClientDataSet;
  Target: TvxClientDataSet;
begin
  // AsDateTime reads or writes the field as a Velox TDateTime value without adding time-zone information or applying display formatting.
  SampleSource := DATA1;
  // Prepare a working dataset with CreatedAt as a field.
  if not SampleSource.Active then Exit;
  Target := DATA2;
  // Prepare a working dataset with CreatedAt as a field.
  if not Target.Active then Exit;
  Target.FieldByName('CreatedAt').AsDateTime :=
    SampleSource.FieldByName('CreatedAt').AsDateTime;
end;
```

### Usage

`AsDateTime` reads or writes the field as a Velox TDateTime value without adding time-zone information or applying display formatting.

- Confirm `DataType` is date/time compatible before access.
- Keep time-zone interpretation in the integration contract; this property cannot preserve an offset.
- Use [`Text`](Text.md) or [`DisplayText`](DisplayText.md) only for presentation, not lossless transfer.

### Additional Technical Info

`AsDateTime` exposes the concrete field's conversion to `TDateTime`, whose integral part is a date and fractional part is a time of day. It carries no time-zone or UTC-offset metadata.

A null date/time field generally reads `0.0`, which is a valid date value rather than a null marker. Check [`IsNull`](IsNull.md) before reading when absence matters.

Assignment writes the numeric Velox value to the pending dataset record. It does not parse a mask, use `DisplayFormat`, or convert between local time and UTC. String-field conversion can use runtime locale parsing, so it should not be used as a substitute for an explicit governed parser. `TvxField.AsDateTime` is an API overlay that casts the underlying object to `TDateTimeField`; using it on a non-date field is unsafe even if the symbol is visible.

### Additional AI Info

Bind `AsDateTime` to the `TField` instance used by the surrounding operation. The Code Library also has `AsDateTime` on `TJSONValue`, `TvxField`. Use the receiver’s declaration to choose the call.

<small>Created 2026-07-15</small>
