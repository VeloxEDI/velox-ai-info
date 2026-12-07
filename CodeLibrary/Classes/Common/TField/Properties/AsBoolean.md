---
title: AsBoolean
description: Reads or writes a field through its concrete descendant's Boolean conversion, with null, text and unsupported-type behaviour determined by that field class.
sidebar_position: 1
classification: public
status: review-required
owner: Cam Hart
keywords: [velox, scripting, hidden-ancestor, tfield, boolean, conversion, 'null']
---

```Delphi
property AsBoolean: Boolean read write;
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
var
  Data: TvxClientDataSet;
begin
  // Reads or writes a field through its concrete descendant's Boolean conversion, with null, text and unsupported-type behaviour determined by that field class.
  Data := DATA1;
  // Prepare a working dataset with Enabled as a field.
  if not Data.Active then Exit;
  Value := (not Data.FieldByName('Enabled').IsNull) and
    Data.FieldByName('Enabled').AsBoolean;
end;
```

### Usage

`AsBoolean` reads or writes a field through its field's Boolean conversion, with null, text and unsupported-type behaviour determined by that field class.

- Prefer this member for [`TBooleanField`](../../../Data/TBooleanField.md) or a field whose `DataType` contract explicitly supports Boolean conversion.
- Do not use truthiness assumptions for arbitrary strings; validate the accepted source representation.
- Treat conversion, range, read-only, not-editing and `OnValidate` failures as normal exceptions.

### Additional Technical Info

`AsBoolean` is the Boolean conversion contract declared by hidden `TField`.

Base `TField.GetAsBoolean` and `SetAsBoolean` both raise a field-access `EDatabaseError`, so the property is usable only when the actual descendant implements the conversion. string fields also implement a conversion: reading is true only when the first character is `T`, `t`, `Y` or `y`; other text, including `False`, reads false, while Boolean writes use the descendant's string representation.

A null Boolean-capable field normally reads the descendant's default Boolean (`False`), which loses the distinction between null and false; check [`IsNull`](IsNull.md) first when that distinction matters. Writes require a client dataset write state and can invoke field validation and change notifications.

### Additional AI Info

Bind `AsBoolean` to the `TField` instance used by the surrounding operation. The Code Library also has `AsBoolean` on `TJSONValue`, `TvxVariable`. Use the receiver’s declaration to choose the call.

<small>Created 2026-07-15</small>
