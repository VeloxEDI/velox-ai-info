---
title: GetFieldNames
description: Replaces a supplied TStrings list with current field names or updated field-definition names.
sidebar_position: 15
classification: public
status: review-required
owner: Cam Hart
keywords: [velox, scripting, hidden-ancestor, tdataset, getfieldnames, schema, list]
---

```Delphi
procedure GetFieldNames(List: TStrings);
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
var
  Data: TvxClientDataSet;
  Names: TStringList;
begin
  // GetFieldNames replaces a supplied TStrings list with current field names or updated field-definition names.
  Data := DATA1;
  // Use a working dataset with the fields referenced below.
  if not Data.Active then Exit;
  Names := TStringList.Create;
  try
    Names.Add('Ready');
    Data.GetFieldNames(Names);
  finally
    Names.Free;
  end;
end;
```

### Usage

`GetFieldNames` replaces a supplied TStrings list with current field names or updated field-definition names.

- Pass a caller-owned `TStringList` and free it in the owning scope.
- Expect the target to be cleared.
- Treat names as schema metadata, not trusted SQL fragments.

### Additional Technical Info

`GetFieldNames` is declared by hidden ancestor `TDataSet` and is normally used through a visible descendant such as [`TvxClientDataSet`](../../../Data/TvxClientDataSet.md). The caller owns the target list and must pass a live concrete `TStrings` descendant.

When current field components exist, the modified base calls `List.SetStrings(FieldList)`; otherwise it calls `FieldDefs.Update` and then copies `FieldDefList`. `SetStrings` clears the target and copies names, so prior target contents are replaced rather than appended.

#### Related members

[`FieldCount`](../Properties/FieldCount.md) counts instantiated fields. [`FindField`](FindField.md) and [`FieldByName`](FieldByName.md) resolve a selected name.

### Additional AI Info

Use `Data.GetFieldNames` with the `TDataSet` receiver illustrated here. The example obtains `Data` from [DATA1](../../../../Variables/Data/DATA1.md).

Pass a caller-owned `TStringList` and free it in the owning scope.

<small>Created 2026-07-15</small>
