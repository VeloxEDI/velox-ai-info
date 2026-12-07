---
title: FieldName
description: Gets or renames the field's technical dataset identifier, with inactive-dataset and case-insensitive uniqueness rules for substantive changes.
sidebar_position: 16
classification: public
status: review-required
owner: Cam Hart
keywords: [velox, scripting, hidden-ancestor, tfield, fieldname, rename, schema]
---

```Delphi
property FieldName: string read write;
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
var
  Data: TvxClientDataSet;
  Name: string;
begin
  // Gets or renames the field's technical dataset identifier, with inactive-dataset and case-insensitive uniqueness rules for substantive changes.
  Data := DATA1;
  // Use a working dataset with the fields referenced below.
  if not Data.Active then Exit;
  Name := 'Order';
  Value := Data.FieldByName(Name).FieldName;
end;
```

### Usage

`FieldName` gets or renames the field's technical dataset identifier, with inactive-dataset and case-insensitive uniqueness rules for substantive changes.

- Treat names as schema established before opening and avoid runtime renaming in normal flows.
- Update every external mapping/query/configuration reference if a persistent field is renamed.
- Do not rely on case-only renames generating the same field-list events as substantive changes.

### Additional Technical Info

`FieldName` is the programmatic name used by `FieldByName`, field dictionaries, mappings and many serialization paths.

Every assignment first calls `CheckInactive`; an open or opening dataset normally raises. A change that is not case-insensitively equal to the old name is treated as major: the owning collection rejects blank or duplicate names, removes the old lower-case dictionary key, assigns the new name, adds its lower-case key and reports a field-list change.

If the stored `DisplayLabel` exactly equals the assigned name, the setter clears that label so effective [`DisplayName`](DisplayName.md) still falls back to the field name. Renaming only changes dataset metadata; it does not rename a database column, SQL alias or configured mapping elsewhere.

### Additional AI Info

Bind `FieldName` to the `TField` instance used by the surrounding operation. The Code Library also has `FieldName` on `TvxClientDataSet`. Use the receiver’s declaration to choose the call.

<small>Created 2026-07-15</small>
