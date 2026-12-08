---
title: EmptyDataSet
description: Resets all records and local change state in the active client dataset without row-by-row deletion.
sidebar_position: 7
classification: public
status: review-required
owner: Cam Hart
keywords: [velox, scripting, data, emptydataset, client-dataset, destructive, reset]
---

```Delphi
procedure EmptyDataSet
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
begin
  // EmptyDataSet resets all records and local change state in the active client dataset without row-by-row deletion.
  DATA1.EmptyDataSet;
  Value := DATA1.BOF and DATA1.EOF;
end;
```

### Usage

`EmptyDataSet` resets all records and local change state in the active client dataset without row-by-row deletion.

**Usage notes**

Treat it as irreversible disposal of the local packet unless a separate source can reload it. Do not use when row-level delete validation, auditing or database deletion is required.

**Errors and side effects**

Inactive state, inability to post or validate a pending edit, reset or resynchronisation failure, and dataset events can raise errors. The method does not disable controls, so use `DeleteAll` when controls should be suppressed during deletion.

### Additional Technical Info

`EmptyDataSet` is the inherited `TCustomClientDataSet` bulk reset explicitly re-exposed on `TvxClientDataSet`. It removes all local records without invoking Delete for each row.

`DeleteAll` wraps this same method with controls disabled and is normally clearer Velox intent.

The method calls `CheckBrowseMode`, so an outstanding insert/edit can be posted before the reset.

Bookmarks, row positions and current field values become invalid/empty.

**Change log and external persistence**

The reset removes the current record store and its prior pending change history. This is not equivalent to producing one delete delta per original row. Normal Velox non-edit datasets have LogChanges disabled in any event.

No provider ApplyUpdates, SQL DELETE or transaction commit is performed here. An external database remains unchanged unless the owning workflow performs a separate supported persistence operation.

### Additional AI Info

Use `DATA1.EmptyDataSet` with the `TvxClientDataSet` receiver illustrated here. The example accesses it through [DATA1](../../../../Variables/Data/DATA1.md).

Treat it as irreversible disposal of the local packet unless a separate source can reload it. Do not use when row-level delete validation, auditing or database deletion is required.

<small>Created 2026-07-15</small>
