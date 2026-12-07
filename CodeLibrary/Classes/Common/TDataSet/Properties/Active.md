---
title: Active
description: Reports or controls whether the concrete dataset cursor is open and available for field and record operations.
sidebar_position: 1
classification: public
status: review-required
owner: Cam Hart
keywords: [velox, scripting, hidden-ancestor, tdataset, active, open, close]
---

```Delphi
property Active: Boolean read write;
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
var
  Data: TvxClientDataSet;
begin
  // Active reports or controls whether the dataset cursor is open and available for field and record operations.
  Data := DATA1;
  // Use a working dataset with the fields referenced below.
  if not Data.Active then Exit;
  if not Data.Active then
    Data.Active := True;
end;
```

### Usage

`Active` reports or controls whether the dataset cursor is open and available for field and record operations.

- Opening can execute external SQL/provider work and allocate the full result; constrain source data first.
- Do not hold fields/record buffers across deactivation.
- Setting the current value is normally a no-op because the Velox override checks equality.

### Additional Technical Info

`Active` is declared by hidden ancestor `TDataSet` and is normally used through a visible descendant such as [`TvxClientDataSet`](../../../Data/TvxClientDataSet.md). Writing it is the same lifecycle operation as [`Open`](../Methods/Open.md) or [`Close`](../Methods/Close.md).

`TvxClientDataSet` can attach/fetch through its provider when activating. In normal non-edit mode it then disables change logging and constraints, detaches the provider and closes the SQL dataset while retaining client rows.

#### Related members

[`Open`](../Methods/Open.md) and [`Close`](../Methods/Close.md) are procedural aliases. [`IsEmpty`](../Methods/IsEmpty.md) distinguishes active datasets with no current row.

### Additional AI Info

Use `Data.Active` with the `TDataSet` receiver illustrated here. The example obtains `Data` from [DATA1](../../../../Variables/Data/DATA1.md). The Code Library also has `Active` on `TvxActionItem`. Use the receiver’s declaration to choose the call.

<small>Created 2026-07-15</small>
