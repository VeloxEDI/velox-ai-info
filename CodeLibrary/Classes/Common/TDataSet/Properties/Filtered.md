---
title: Filtered
description: Enables or disables the concrete dataset's local filter and, for active client datasets, repositions to the first visible record.
sidebar_position: 7
classification: public
status: review-required
owner: Cam Hart
keywords: [velox, scripting, hidden-ancestor, tdataset, filtered, filter, reposition]
---

```Delphi
property Filtered: Boolean read write;
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
var
  Data: TvxClientDataSet;
begin
  // Filtered enables or disables the dataset's local filter and, for active client datasets, repositions to the first visible record.
  Data := DATA1;
  // Use a working dataset with the fields referenced below.
  if not Data.Active then Exit;
  Data.Filtered := True;
end;
```

### Usage

`Filtered` enables or disables the dataset's local filter and, for active client datasets, repositions to the first visible record.

- Treat every active assignment as a cursor-repositioning operation.
- Explicitly resolve pending edits before toggling if auto-Post/Cancel is unacceptable.
- A false setting exposes all already-fetched client rows; it does not refetch the server query.

### Additional Technical Info

`Filtered` is declared by hidden ancestor `TDataSet` and is normally used through a visible descendant such as [`TvxClientDataSet`](../../../Data/TvxClientDataSet.md). It changes the live client view, not the source query or database.

Base `TDataSet.SetFiltered(True)` rejects unidirectional datasets and stores the flag. `TCustomClientDataSet` overrides active changes: it resolves browse mode, destroys lookup cursor, moves the DS cursor to BOF, activates/deactivates filter machinery, clears status filter, stores the flag, and then calls First.

A notable current quirk is that active `TCustomClientDataSet.SetFiltered` calls First even when the assigned Boolean already equals the current value.

#### Related members

[`Filter`](Filter.md) stores the expression. [`First`](../Methods/First.md) describes the positioning side effects.

### Additional AI Info

Use `Data.Filtered` with the `TDataSet` receiver illustrated here. The example obtains `Data` from [DATA1](../../../../Variables/Data/DATA1.md).

<small>Created 2026-07-15</small>
