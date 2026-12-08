---
title: FindPrior
description: Continues a descendant filter search backward and moves to the preceding matching record.
sidebar_position: 12
classification: public
status: review-required
owner: Cam Hart
keywords: [velox, scripting, hidden-ancestor, tdataset, findprior, filter, cursor]
---

```Delphi
function FindPrior: Boolean;
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
var
  Data: TvxClientDataSet;
  Found: Boolean;
begin
  // FindPrior continues a dataset filter search backward and moves to the preceding matching record.
  Data := DATA1;
  // Use a working dataset with the fields referenced below.
  if not Data.Active then Exit;
  Found := Data.FindPrior;
  Value := Found;
end;
```

### Usage

`FindPrior` continues a dataset filter search backward and moves to the preceding matching record.

- Use only with a bidirectional dataset and a deliberate filter.
- Normally establish the reverse search with [`FindLast`](FindLast.md).
- Handle false and explicitly restore cursor position if required.

### Additional Technical Info

`FindPrior` is declared by hidden ancestor `TDataSet` and is normally used through a visible descendant such as [`TvxClientDataSet`](../../../Data/TvxClientDataSet.md). It is the reverse continuation partner to [`FindNext`](FindNext.md).

Base modified `TDataSet.FindRecord` is a false-return stub.

Pending edits are resolved first.

#### Related members

[`FindLast`](FindLast.md) restarts backward. [`Prior`](Prior.md) moves one physical visible record without a separate find criterion.

### Additional AI Info

Use `Data.FindPrior` with the `TDataSet` receiver illustrated here. The example obtains `Data` from [DATA1](../../../../Variables/Data/DATA1.md).

Handle false and explicitly restore cursor position if required.

<small>Created 2026-07-15</small>
