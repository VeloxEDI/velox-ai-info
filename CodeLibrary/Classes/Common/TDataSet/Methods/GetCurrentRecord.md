---
title: GetCurrentRecord
description: Copies the current record into a caller-supplied native record buffer; the exposed PChar binding is unsafe for normal scripts.
sidebar_position: 14
classification: public
status: review-required
owner: Cam Hart
keywords: [velox, scripting, hidden-ancestor, tdataset, getcurrentrecord, raw-buffer, unsafe]
---

```Delphi
function GetCurrentRecord(Buffer: PChar): Boolean;
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
var
  Data: TvxClientDataSet;
  Code: string;
begin
  // Copies the current record into a caller-supplied native record buffer.
  Data := DATA1;
  // Prepare a working dataset with Code as a field.
  if not Data.Active then Exit;
  Code := 'ORD';
  // Use typed fields; do not pass a script String as a native record buffer.
  Code := Data.FieldByName('Code').AsString;
  Value := Code;
end;
```

### Usage

`GetCurrentRecord` copies the current record into a caller-supplied Velox record buffer; the exposed PChar binding is unsafe for normal scripts.

- Do not call from ordinary Velox scripts. Use [`Fields`](../Properties/Fields.md), [`FieldByName`](FieldByName.md) or higher-level export APIs.
- A false result only means no current record/copy; it does not make an invalid buffer safe.
- Never treat output as null-terminated text.

### Additional Technical Info

`GetCurrentRecord` is declared by hidden ancestor `TDataSet` and is normally used through a visible descendant such as [`TvxClientDataSet`](../../../Data/TvxClientDataSet.md). This is a binary internal-buffer API, not a text serialization function.

#### Related members

[`Fields`](../Properties/Fields.md) provides typed current-record access. [`IsEmpty`](IsEmpty.md) checks whether a current record exists.

### Additional AI Info

Resolve `GetCurrentRecord` on `TDataSet` before selecting the arguments and return type. Use [Boolean](../../../../Types/DataTypes/Boolean.md) for the value type when composing the next expression.

<small>Created 2026-07-15</small>
