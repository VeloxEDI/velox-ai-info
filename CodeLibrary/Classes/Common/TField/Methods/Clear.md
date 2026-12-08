---
title: Clear
description: Assigns database null to a stored field in the current writable record buffer, subject to the concrete field and dataset validation path.
sidebar_position: 1
classification: public
status: review-required
owner: Cam Hart
keywords: [velox, scripting, hidden-ancestor, tfield, clear, 'null', dataset-edit]
---

```Delphi
procedure Clear;
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
var
  Data: TvxClientDataSet;
begin
  // Clear assigns database null to a stored field in the current writable record buffer, subject to the field and dataset validation path.
  Data := DATA1;
  // Prepare a working dataset with Comment as a field.
  if not Data.Active then Exit;
  Data.Edit;
  Data.FieldByName('Comment').Clear;
  Data.Post;
end;
```

### Usage

`Clear` assigns database null to a stored field in the current writable record buffer, subject to the field and dataset validation path.

- Call `Edit`, `Append` or `Insert` before clearing an ordinary stored field.
- Test [`IsNull`](../Properties/IsNull.md) after the call when later logic distinguishes null from an empty string or zero.
- Do not assume [`Required`](../Properties/Required.md) rejects the null: Velox disables that base post check and gives the flag a persistence-specific meaning.

### Additional Technical Info

`Clear` is declared by hidden ancestor `TField` and is used through a concrete field returned by a dataset such as [`TvxClientDataSet`](../../../Data/TvxClientDataSet.md). It clears one pending field value; it does not remove a field, erase a dataset or by itself persist a database update.

The compiled modified `TField.Clear` checks whether the field's `FieldKind` is in its dataset's `StoredFieldKinds`. If so, it calls `SetData` with a nil value buffer. For a client dataset that reaches `TCustomClientDataSet.SetFieldData`, the dataset must be in a write mode, read-only and field validation rules are applied, DSBase verifies the field, the active record buffer is set to null and a field-change event is emitted.

A detached base field is not a useful script object: the implementation dereferences its dataset before it can issue the normal missing-dataset error.

### Additional AI Info

Generate `TField.Clear` as a procedure call. Check its effect on the object or destination before using it as evidence of success. The Code Library also has `Clear` on `TIdMIMEBoundary`, `TIdMessage`. Use the receiver’s declaration to choose the call.

Test [`IsNull`](../Properties/IsNull.md) after the call when later logic distinguishes null from an empty string or zero.

<small>Created 2026-07-15</small>
