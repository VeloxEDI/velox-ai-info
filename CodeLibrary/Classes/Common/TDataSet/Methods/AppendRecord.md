---
title: AppendRecord
description: "AppendRecord appends a record from an array of values mapped by current field order and posts it before returning."
sidebar_position: 2
classification: public
status: review-required
owner: Cam Hart
keywords: [velox, scripting, hidden-ancestor, tdataset, appendrecord, field-order, immediate-post]
---

```Delphi
procedure AppendRecord(const Values: array of const);
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
var
  Data: TvxClientDataSet;
begin
  // AppendRecord appends a record from an array of values mapped by current field order and posts it before returning.
  Data := DATA1;
  // Use a working dataset with the fields referenced below.
  if not Data.Active then Exit;
  Data.AppendRecord(['A100', 'Ready', 3]);
end;
```

### Usage

`AppendRecord` appends a record from an array of values mapped by current field order and posts it before returning.

- Use only when field order is stable and explicitly known; schema changes can silently remap business values.
- Do not call `Post` afterward—the record has already been posted.
- The method is not a server transaction. On `TvxClientDataSet`, it normally changes the in-memory client dataset; persistence depends on separate edit/apply workflow.

### Additional Technical Info

`AppendRecord` is declared by hidden ancestor `TDataSet` and is normally used through a visible descendant such as [`TvxClientDataSet`](../../../Data/TvxClientDataSet.md). Unlike [`Append`](Append.md), it returns in browse state and does not require a later Post.

The base `AddRecord(..., True)` path performs insert checks/events, disables controls, initializes a buffer, enters temporary insert state, runs new-record and after-insert callbacks, assigns each supplied value to `Fields[I]`, calls before-post, and invokes descendant `InternalAddRecord` with append semantics. It frees field buffers, restores browse state, resynchronizes and invokes after-post before re-enabling controls.

#### Related members

[`InsertRecord`](InsertRecord.md) uses non-append placement. [`Fields`](../Properties/Fields.md) exposes the positional order.

### Additional AI Info

Use `Data.AppendRecord` with the `TDataSet` receiver illustrated here. The example obtains `Data` from [DATA1](../../../../Variables/Data/DATA1.md).

Use only when field order is stable and explicitly known; schema changes can silently remap business values.

<small>Created 2026-07-15</small>
