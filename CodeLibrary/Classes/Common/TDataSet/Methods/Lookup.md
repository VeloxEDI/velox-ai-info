---
title: Lookup
description: Searches descendant data without intentionally moving the live cursor and returns one or more result-field values.
sidebar_position: 21
classification: public
status: review-required
owner: Cam Hart
keywords: [velox, scripting, hidden-ancestor, tdataset, lookup, key-search, variant]
---

```Delphi
function Lookup(const KeyFields: string; const KeyValues: Variant; const ResultFields: string): Variant;
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
var
  Data: TvxClientDataSet;
  OrderNo: string;
  Status: Variant;
begin
  // Lookup searches dataset data without intentionally moving the live cursor and returns one or more result-field values.
  Data := DATA1;
  // Use a working dataset with the fields referenced below.
  if not Data.Active then Exit;
  OrderNo := 'ORD-1001';
  Status := Value;
  Status := Data.Lookup('OrderNo', OrderNo, 'Status');
  Value := Status;
end;
```

### Usage

`Lookup` searches dataset data without intentionally moving the live cursor and returns one or more result-field values.

- For `TvxClientDataSet`, use `VarIsNull(Result)` to detect no match; do not rely on generic base False.
- Treat multiple-result ordering as the order in `ResultFields`.
- Lookup can resolve pending edits via browse mode and can fetch provider data.

### Additional Technical Info

`Lookup` is declared by hidden ancestor `TDataSet` and is normally used through a visible descendant such as [`TvxClientDataSet`](../../../Data/TvxClientDataSet.md). The returned Variant can be a scalar, array or no-match sentinel depending on result fields and descendant.

Compiled modified base `TDataSet.Lookup` returns Boolean `False` in a Variant.

Semicolon-separated multiple result fields return the dataset default property's Variant-array form. Multiple key fields require a corresponding Variant array.

#### Related members

[`Locate`](Locate.md) moves the cursor and returns Boolean. [`Fields`](../Properties/Fields.md) reads the current live record.

### Additional AI Info

Use `Data.Lookup` with the `TDataSet` receiver illustrated here. The example obtains `Data` from [DATA1](../../../../Variables/Data/DATA1.md).

<small>Created 2026-07-15</small>
