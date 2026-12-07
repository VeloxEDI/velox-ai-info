---
title: OldValue
description: Reads the field through the dataset's original-value state, returning Unassigned during insert/set-key and depending on retained client change-log data.
sidebar_position: 21
classification: public
status: review-required
owner: Cam Hart
keywords: [velox, scripting, hidden-ancestor, tfield, oldvalue, delta, original-value]
---

```Delphi
property OldValue: Variant read;
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
var
  Data: TvxClientDataSet;
begin
  // Reads the field through the dataset's original-value state, returning Unassigned during insert/set-key and depending on retained client change-log data.
  Data := DATA1;
  // Prepare a working dataset with Status as a field.
  if not Data.Active then Exit;
  Value := Data.FieldByName('Status').OldValue;
end;
```

### Usage

`OldValue` reads the field through the dataset's original-value state, returning Unassigned during insert/set-key and depending on retained client change-log data.

- Capture comparison values explicitly before `Post` when a flow depends on them.
- Test Variant state before comparison and distinguish `Unassigned` from `Null`.
- Use governed audit data, not this transient buffer, for historical or compliance questions.

### Additional Technical Info

`OldValue` reads the field using dataset state `dsOldValue`. It is intended for update/change-log comparison, not as a historical database audit.

`TField.GetOldValue` returns `Unassigned` immediately while the dataset is in `dsInsert` or `dsSetKey`. Otherwise it delegates to `GetStateFieldValue(dsOldValue, Self)`, which temporarily changes dataset state, reads `AsVariant` for stored field kinds and restores the previous state. Non-stored field kinds return `Null`.

The value exists only when the concrete dataset retains an old/original buffer. Velox normally opens `TvxClientDataSet` with `LogChanges=False` outside edit mode, and DataView code comments explicitly note cases where `OldValue` is no longer useful after posting. Therefore an apparently current/equal/unavailable result is not evidence that a business value never changed.

### Additional AI Info

Read `TField.OldValue` from the current object. If a script needs to change it, trace the operation that produces the value. Use [Variant](../../../../Types/DataTypes/Variant.md) for the value type when composing the next expression.

<small>Created 2026-07-15</small>
