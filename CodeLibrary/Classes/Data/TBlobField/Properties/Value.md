---
title: Value
description: "Read or write BLOB bytes using one string character per byte."
sidebar_position: 1
classification: public
status: review-required
owner: Cam Hart
keywords: [velox, scripting, data, blob, string, defect, security]
---

```Delphi
property Value: string read write
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
var
  Blob: TBlobField;
  Bytes: string;
begin
  Blob := TBlobField(DATA_Self.FieldByName('Payload'));
  Bytes := Blob.Value;
  // The string length equals the number of bytes in this field.
  Value := Length(Bytes);
end;
```

### Usage

Read `Value` as a string whose character values are the individual bytes, from 0 to 255. Assign a string in the same form to write the field while the dataset is editable.

### Additional Technical Info

Embedded zero bytes and bytes above 127 survive a read and write. A character above 255 cannot represent one byte and is rejected before the field is changed.

### Additional AI Info

For text content, encode the text using the receiver’s required encoding before assigning bytes. Use a stream for file content. Use the field’s null state when the destination distinguishes null from empty.

<small>Created 2026-07-15</small>
