---
title: IsEmpty
description: Reports whether the dataset currently has no active buffered record.
sidebar_position: 18
classification: public
status: review-required
owner: Cam Hart
keywords: [velox, scripting, hidden-ancestor, tdataset, isempty, current-buffer, active]
---

```Delphi
function IsEmpty: Boolean;
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
var
  Data: TvxClientDataSet;
  HasRows: Boolean;
begin
  // IsEmpty reports whether the dataset currently has no active buffered record.
  Data := DATA1;
  // Use a working dataset with the fields referenced below.
  if not Data.Active then Exit;
  HasRows := Data.Active and not Data.IsEmpty;
  Value := HasRows;
end;
```

### Usage

`IsEmpty` reports whether the dataset currently has no active buffered record.

- Combine with Active when inactive must be distinguished from empty.
- Do not use this as authorisation, source-system existence proof or full-count query.
- For `TvxClientDataSet`, open normally fetches the complete result because fetch-on-demand is disabled; generic datasets can differ.

### Additional Technical Info

`IsEmpty` is declared by hidden ancestor `TDataSet` and is normally used through a visible descendant such as [`TvxClientDataSet`](../../../Data/TvxClientDataSet.md). It is a cursor/buffer test, not a database existence query.

The modified base returns `FActiveRecord >= FRecordCount`. After close/initialization that is also true, so inactive and active-empty datasets are indistinguishable without checking [`Active`](../Properties/Active.md). A normal active `TCustomClientDataSet` returns false when a current buffered record exists.

#### Related members

[`RecordCount`](../Properties/RecordCount.md) is descendant count metadata. [`BOF`](../Properties/BOF.md) and [`EOF`](../Properties/EOF.md) are boundary flags.

### Additional AI Info

Use `Data.IsEmpty` with the `TDataSet` receiver illustrated here. The example obtains `Data` from [DATA1](../../../../Variables/Data/DATA1.md). The Code Library also has `IsEmpty` on `TNativeXML`, `TXMLNode`. Use the receiver’s declaration to choose the call.

<small>Created 2026-07-15</small>
