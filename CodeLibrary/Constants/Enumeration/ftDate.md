---
title: ftDate
description: "ftDate identifies date-only field metadata that Velox exposes through TDateField and the common TDateTime conversion surface."
sidebar_position: 97
classification: public
status: review-required
owner: Cam Hart
keywords: [velox, scripting, constant, dataset, date, tdatetime]
---

```Delphi
ftDate = 9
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
  Value := Field.DataType = ftDate;
end;
```

### Usage

`ftDate` identifies date-only field metadata that Velox exposes through TDateField and the common TDateTime conversion surface.

### Additional Technical Info

`ftDate` is declaration ordinal 9 of [`TFieldType`](../../Types/Enumerations/TFieldType.md). It requests date-only semantics. Velox maps it to `TDateField`, a `TDateTimeField` descendant with a four-byte provider data size, while script access normally uses a `TDateTime` value.

The field/provider is responsible for converting its native date buffer to the public serial value. A `TDateTime` can also contain a time fraction, but that does not make the database column time-capable; verify whether assignment truncates, rounds or rejects a non-zero time for the active provider. Null is independent of the epoch value: `AsDateTime` returns `0` when the field is Null, whereas `AsVariant` preserves Null.

Text assignment uses `StrToDate` with current host `FormatSettings`; display uses the short-date format unless an explicit display format applies. These locale-dependent strings are not stable integration formats. For wire data, use an explicit unambiguous format and validate calendar/date range against the destination.

This member carries no timezone. Treat a business date such as an invoice date as a calendar value, not an instant to convert between UTC and local time.

### Additional AI Info

When generating a field definition, select `ftDate` only after matching the external field to the required Velox type. To inspect an existing field, compare its DataType with this named member of [TFieldType](../../Types/Enumerations/TFieldType.md).

<small>Created 2026-07-15</small>
