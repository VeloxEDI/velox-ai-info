---
title: FindField
description: Returns the matching field reference or nil when the named field is not present.
sidebar_position: 8
classification: public
status: review-required
owner: Cam Hart
keywords: [velox, scripting, hidden-ancestor, tdataset, findfield, optional-field, nil]
---

```Delphi
function FindField(const FieldName: string): TField;
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
var
  Field: TField;
  Data: TvxClientDataSet;
  SampleValue: string;
begin
  // FindField returns the matching field reference or nil when the named field is not present.
  Data := DATA1;
  // Prepare a working dataset with OptionalCode as a field.
  if not Data.Active then Exit;
  SampleValue := 'Ready';
  Field := Data.FindField('OptionalCode');
  if Field = nil then
    SampleValue := ''
  else
    SampleValue := Field.AsString;
  Value := SampleValue;
end;
```

### Usage

`FindField` returns the matching field reference or nil when the named field is not present.

- Test against nil before dereferencing.
- Use [`FieldByName`](FieldByName.md) when a missing field must raise.
- Do not cache across dataset close/reopen paths that recreate dynamic fields.

### Additional Technical Info

`FindField` is declared by hidden ancestor `TDataSet` and is normally used through a visible descendant such as [`TvxClientDataSet`](../../../Data/TvxClientDataSet.md). It is the non-raising field lookup.

The method searches primary `FFields`, then object-view fields when enabled, then aggregate fields.

A non-nil result is a live `TField` component whose Value represents the dataset's current record and state.

#### Related members

[`GetFieldNames`](GetFieldNames.md) can populate a list of available names. [`FieldCount`](../Properties/FieldCount.md) counts current field components.

### Additional AI Info

Use `Data.FindField` with the `TDataSet` receiver illustrated here. The example obtains `Data` from [DATA1](../../../../Variables/Data/DATA1.md). The Code Library also has `FindField` on `TFields`. Use the receiver’s declaration to choose the call.

Use [`FieldByName`](FieldByName.md) when a missing field must raise.

<small>Created 2026-07-15</small>
