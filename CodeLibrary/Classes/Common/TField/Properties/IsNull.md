---
title: IsNull
description: Tests whether the current dataset-state buffer contains no value for the field, preserving the distinction from empty text, zero and false.
sidebar_position: 19
classification: public
status: review-required
owner: Cam Hart
keywords: [velox, scripting, hidden-ancestor, tfield, isnull, 'null', field-buffer]
---

```Delphi
property IsNull: Boolean read;
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
var
  Data: TvxClientDataSet;
begin
  // Tests whether the current dataset-state buffer contains no value for the field, preserving the distinction from empty text, zero and false.
  Data := DATA1;
  // Prepare a working dataset with CustomerRef as a field.
  if not Data.Active then Exit;
  Value := not Data.FieldByName('CustomerRef').IsNull;
end;
```

### Usage

`IsNull` tests whether the current dataset-state buffer contains no value for the field, preserving the distinction from empty text, zero and false.

- Test this property before typed access whenever absence has business meaning.
- Use [`Clear`](../Methods/Clear.md) or assign Variant `Null` to request null in a pending write.
- Do not infer database-column nullability or [`Required`](Required.md) enforcement from the current result.

### Additional Technical Info

`IsNull` tests the field value represented by the dataset's current internal state and active record buffer.

`TField.GetIsNull` calls `GetData` and returns true when that call reports no value. Consequently the answer follows the active dataset state—browse, edit, insert, old/new/current value, filter or calculation—not an independent database query.

Null is different from `''`, `0`, `False`, an empty blob and Variant `Unassigned`. Typed getters often return those type defaults for null and therefore discard this distinction.

### Additional AI Info

Read `TField.IsNull` from the current object. If a script needs to change it, trace the operation that produces the value. The Code Library also has `IsNull` on `TJSONValue`. Use the receiver’s declaration to choose the call.

<small>Created 2026-07-15</small>
