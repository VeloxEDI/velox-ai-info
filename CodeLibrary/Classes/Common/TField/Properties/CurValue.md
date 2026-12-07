---
title: CurValue
description: Reads the client dataset's current reconciled state value for a stored field, distinguishing an unavailable or unchanged value from explicit database Null.
sidebar_position: 9
classification: public
status: review-required
owner: Cam Hart
keywords: [velox, scripting, hidden-ancestor, tfield, curvalue, change-log, variant]
---

```Delphi
property CurValue: Variant read;
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
var
  Data: TvxClientDataSet;
begin
  // Reads the client dataset's current reconciled state value for a stored field, distinguishing an unavailable or unchanged value from explicit database Null.
  Data := DATA1;
  // Prepare a working dataset with Status as a field.
  if not Data.Active then Exit;
  Value := Data.FieldByName('Status').CurValue;
end;
```

### Usage

`CurValue` reads the client dataset's current reconciled state value for a stored field, distinguishing an unavailable or unchanged value from explicit database Null.

- Test `VarIsEmpty`/`VarIsClear` for `Unassigned` separately from [`VarIsNull`](../../../../Functions/Variant/VarIsNull.md).
- Use ordinary `Value` for the active pending record; use this member only in change-log/reconciliation logic that understands client-dataset state buffers.
- Do not assume it performs a new database query or reflects a concurrent server change.

### Additional Technical Info

`CurValue` reads a field using dataset state `dsCurValue`. It is a client-dataset change/reconciliation view, not a synonym for the current record's ordinary [`Value`](Value.md).

The base dataset temporarily changes its internal state, calls the concrete field's `AsVariant`, then restores the previous state; non-stored field kinds return `Null`. `TCustomClientDataSet` adds DSBase blank-state handling: `BLANK_NOTCHANGED` becomes `Unassigned`, `BLANK_NULL` becomes `Null`, and only a present value is converted through the field.

When no current-value buffer is available, the client override also yields `Unassigned`. Therefore callers must not interpret every non-value as database null. The temporary state change is internal and restored with `finally`, but descendant getters and conversion exceptions can still propagate.

### Additional AI Info

Read `TField.CurValue` from the current object. If a script needs to change it, trace the operation that produces the value. Use [Variant](../../../../Types/DataTypes/Variant.md) for the value type when composing the next expression.

<small>Created 2026-07-15</small>
