---
title: DataSize
description: Returns the concrete field's native value-buffer size in bytes, which is an implementation measure rather than its display width or database character limit.
sidebar_position: 10
classification: public
status: review-required
owner: Cam Hart
keywords: [velox, scripting, hidden-ancestor, tfield, datasize, buffer, bytes]
---

```Delphi
property DataSize: Integer read;
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
var
  Data: TvxClientDataSet;
  Name: string;
begin
  // Use DataSize for diagnostics that need the current field type's low-level value-buffer size in bytes.
  Data := DATA1;
  // Use a working dataset with the fields referenced below.
  if not Data.Active then Exit;
  Name := 'Order';
  Value := Data.FieldByName(Name).DataSize;
end;
```

### Usage

Use `DataSize` for diagnostics that need the current field type's low-level value-buffer size in bytes. It is not the display width, maximum character count or database precision.

- Use the property for diagnostics and capacity awareness, not to infer maximum user characters or database precision.
- Do not allocate or decode raw record buffers in normal Velox scripts; the scripting surface does not provide a safe typed buffer contract.
- Re-read it after using a different field object/type rather than assuming all values of one database family share a size.

### Additional Technical Info

`DataSize` reports the byte count used by the concrete field's native data representation.

Base `TField.GetDataSize` returns zero; descendants override it. Fixed-width integer fields return their native storage size, while string, byte, date/time, BCD and other descendants calculate sizes according to their buffer representation.

### Additional AI Info

Read `TField.DataSize` from the current object. If a script needs to change it, trace the operation that produces the value. Use [Integer](../../../../Types/DataTypes/Integer.md) for the value type when composing the next expression.

<small>Created 2026-07-15</small>
