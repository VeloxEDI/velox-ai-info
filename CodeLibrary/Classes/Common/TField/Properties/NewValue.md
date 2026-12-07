---
title: NewValue
description: Reads or writes the client dataset's pending change-buffer value for an ordinary data field, distinguishing unchanged from explicit Null.
sidebar_position: 20
classification: public
status: review-required
owner: Cam Hart
keywords: [velox, scripting, hidden-ancestor, tfield, newvalue, delta, change-log]
---

```Delphi
property NewValue: Variant read write;
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
var
  Data: TvxClientDataSet;
begin
  // Reads or writes the client dataset's pending change-buffer value for an ordinary data field, distinguishing unchanged from explicit Null.
  Data := DATA1;
  // Prepare a working dataset with Status as a field.
  if not Data.Active then Exit;
  Value := Data.FieldByName('Status').NewValue;
end;
```

### Usage

`NewValue` reads or writes the client dataset's pending change-buffer value for an ordinary data field, distinguishing unchanged from explicit Null.

- Use only in code that explicitly understands client-dataset delta/reconciliation semantics.
- Distinguish `Unassigned` (not changed/not available) from `Null` (changed to database null).
- Use ordinary [`Value`](Value.md) for normal map processing of the active pending record.

### Additional Technical Info

`NewValue` addresses dataset state `dsNewValue`, used by client datasets to represent a pending/delta value rather than the ordinary active-record view.

`TCustomClientDataSet` selects its new-value buffer (or temporarily uses the active buffer), asks DSBase for the blank status, returns `Unassigned` for `BLANK_NOTCHANGED`, `Null` for `BLANK_NULL`, and otherwise converts the value through the concrete field. Non-stored field kinds return `Null`.

Client `SetFieldData` suppresses the normal field-change event in `dsNewValue`, but conversion/provider errors still propagate. This is low-level change-log behaviour and does not itself apply an update to a database.

### Additional AI Info

Bind `NewValue` to the `TField` instance used by the surrounding operation. Use [Variant](../../../../Types/DataTypes/Variant.md) for the value type when composing the next expression.

<small>Created 2026-07-15</small>
