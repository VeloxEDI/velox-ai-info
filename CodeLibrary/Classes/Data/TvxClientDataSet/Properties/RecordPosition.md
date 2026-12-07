---
title: RecordPosition
description: "Read or restore the current position in an active client dataset."
sidebar_position: 4
classification: public
status: review-required
owner: Cam Hart
keywords: [velox, scripting, data, recordposition, recno, cursor, cardinal]
---

```Delphi
property RecordPosition: Cardinal read write
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
var
  SavedPosition: Cardinal;
begin
  if not DATA1.Active then Exit;
  if DATA1.IsEmpty then Exit;
  // Save the current row while reading the first row.
  SavedPosition := DATA1.RecordPosition;
  try
    DATA1.First;
    Value := DATA1.RecordPosition;
  finally
    DATA1.RecordPosition := SavedPosition;
  end;
end;
```

### Usage

Use `RecordPosition` to save your place while you read another record in the same dataset. Save the position only while the dataset has a current row. Restore it before the data, filter or index changes. To find a record again after such a change, look it up by its unique key.

### Additional Technical Info

Positions depend on the dataset’s current order. Setting an invalid position raises an error. Moving the cursor can post a pending edit, so finish editing before you move it.

### Additional AI Info

Use `DATA1.RecordPosition` with the `TvxClientDataSet` receiver illustrated here. The example accesses it through [DATA1](../../../../Variables/Data/DATA1.md).

<small>Created 2026-07-15</small>
