---
title: Filter
description: Gets or sets the descendant's local dataset filter expression; it is not SQL and does not itself authorize or query source data.
sidebar_position: 6
classification: public
status: review-required
owner: Cam Hart
keywords: [velox, scripting, hidden-ancestor, tdataset, filter, expression, local-data]
---

```Delphi
property Filter: string read write;
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
var
  Data: TvxClientDataSet;
begin
  // Gets or sets the descendant's local dataset filter expression.
  Data := DATA1;
  // Use a working dataset with the fields referenced below.
  if not Data.Active then Exit;
  Data.Filter := 'Status = ''Ready''';
  Data.Filtered := True;
end;
```

### Usage

Gets or sets the dataset's local dataset filter expression; it is not SQL and does not itself authorize or query source data.

- Build expressions only from governed field names and correctly quoted typed literals.
- Do not copy SQL WHERE syntax blindly; validate against client-dataset filter syntax.
- Expect cursor reposition and record-visibility changes when active filtering is on.

### Additional Technical Info

`Filter` is declared by hidden ancestor `TDataSet` and is normally used through a visible descendant such as [`TvxClientDataSet`](../../../Data/TvxClientDataSet.md). Expression syntax and supported field operations are concrete-dataset concerns.

Modified base `TDataSet.SetFilterText` checks bidirectional capability and stores the string. `TCustomClientDataSet` overrides it: when active and already Filtered, it resolves browse mode, rebuilds the expression filter when changed, destroys lookup cursor state and calls First before storing the inherited value. When Filtered is false, it stores the expression for future filtering/find use without restricting the live view.

#### Related members

[`Filtered`](Filtered.md) controls whether the expression restricts the live view. [`FindFirst`](../Methods/FindFirst.md) can use the filter as a search criterion.

### Additional AI Info

Use `Data.Filter` with the `TDataSet` receiver illustrated here. The example obtains `Data` from [DATA1](../../../../Variables/Data/DATA1.md).

<small>Created 2026-07-15</small>
