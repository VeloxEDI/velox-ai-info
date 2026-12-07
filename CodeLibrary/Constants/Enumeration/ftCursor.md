---
title: ftCursor
description: Identifies an Oracle stored-procedure output cursor parameter rather than a normal field value.
sidebar_position: 95
classification: public
status: review-required
owner: Cam Hart
keywords: [velox, scripting, constant, dataset, oracle, cursor, parameter]
---

```Delphi
ftCursor = 22
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
var
  Field: TField;
begin
  // Check the field type before reading this field from the current record.
  if not DATA1.Active then Exit;
  Field := DATA1.FindField('Payload');
  if Field = nil then Exit;
  Value := Field.DataType = ftCursor;
end;
```

### Usage

`ftCursor` identifies an Oracle stored-procedure output cursor parameter rather than a normal field value.

### Additional Technical Info

`ftCursor` is ordinal 22 of [`TFieldType`](../../Types/Enumerations/TFieldType.md). The installed default field-class table contains no ordinary field class for it.

The value is a result-set handle contract, not a numeric cursor position or a dataset row. The Oracle driver controls when the returned dataset becomes available, who owns it, whether it is forward-only and how long it remains valid relative to the command, transaction and connection.

Do not persist the ordinal as an external type code or assume the output can be read after closing its command/connection. Validate direction and provider support before execution, and fully process/close the cursor according to the calling API.

### Additional AI Info

When generating a field definition, select `ftCursor` only after matching the external field to the required Velox type. To inspect an existing field, compare its DataType with this named member of [TFieldType](../../Types/Enumerations/TFieldType.md).

<small>Created 2026-07-15</small>
