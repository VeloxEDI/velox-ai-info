---
title: Query
description: Returns the view's borrowed live child dataset; the exposed setter is unsafe and must not be used.
sidebar_position: 1
classification: public
status: review-required
owner: Cam Hart
keywords: [velox, scripting, data, data-view, client-dataset, ownership, unsafe]
---

```Delphi
property Query: TvxClientDataSet read write
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
var
  Rows: TvxClientDataSet;
begin
  Rows := Dataview.Query;
  if Rows.Active then
    Value := Rows.RecordCount
  else
    Value := 0;

  // Never assign Dataview.Query or free Rows.
end;
```

### Usage

`Query` returns the view's borrowed live child dataset; the exposed setter is unsafe and must not be used.

**Behaviour**

- The returned dataset and the view share Active state, schema, records, indexes and cursor. Navigating either reference moves both.
- View activation, SQL/field changes and Reset can close/recreate dataset storage and invalidate fields/bookmarks while the object reference remains live.
- Record edits through Query affect the view's current in-memory record. Posting to the client dataset is not the same as saving a destination file or committing external data.

**Errors**

Normal dataset operations can raise for inactive state, invalid records/fields, wrong edit state, indexes, constraints and allocation. Unsafe assignment can cause nil dereferences, invalid casts, use-after-free and processing against a different dataset than the pipeline, often later rather than at the assignment statement.

**Usage notes**

Treat the effective contract as read-only despite the generated setter. Obtain Query when needed, use it within the current view lifecycle and never store it across view reset/destruction. The writable configuration is future product work to remove or guard.

### Additional Technical Info

`Query` returns the live in-memory dataset owned by this data view. Use it as a borrowed reference to inspect or operate on the view's records. **Do not assign this property and do not free the returned dataset.**

The compiler-visible type is `TvxClientDataSet`. The native property and runtime helpers actually use its more specialised descendant `TdaChildClientDataSet`.

The view constructor creates `TdaChildClientDataSet(Self)`, optionally copies the file definition's string-trimming setting, and assigns that original object to an owned DataSource.

The normal getter simply returns that pointer. Dataset/schema refresh closes or recreates the data *inside* the same object; it does not normally replace the pointer.

It does not close/free the old Query, change component ownership, reconnect the DataSource or pipeline, validate the specialised runtime class, relink master/detail state or transfer settings.

**Edge cases and quirks**

- Although the declaration is read/write, assignment is an implementation hazard. Assigning nil makes view methods dereference nil while the DataSource/pipeline still points to the original dataset.
- Assigning another `TvxClientDataSet` creates a compiler/native type mismatch: the view expects child-only parent/file-field behaviour but the script declaration accepts the base Velox type.
- After any replacement, the DataSource/pipeline remains connected to the original view-owned dataset while view methods use the replacement, so two different cursors can silently drive processing and reporting.
- On view destruction, the replacement currently in FQuery is freed even if it belongs to another owner. The original dataset remains owned by the view and is freed separately during inherited component cleanup. Every retained external reference can become dangling.
- Assigning the existing Query back to itself is unnecessary but does not split the pointers.

**Side effects**

Reading has no direct side effect, although subsequent dataset calls can navigate/edit shared state. Assignment changes the view's internal pointer immediately without repairing any dependent object graph.

### Additional AI Info

Use `Dataview.Query` with the `TdaCDSQueryDataView` receiver illustrated here. The example accesses it through [Dataview](../../../../Variables/Data/Dataview.md). The Code Library also has `Query` on `TdaSQLQueryDataView`, `TvxAPIRequest`. Use the receiver’s declaration to choose the call.

<small>Created 2026-07-15</small>
