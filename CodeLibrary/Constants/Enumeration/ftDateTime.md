---
title: ftDateTime
description: "ftDateTime identifies a combined date and time represented through Velox's timezone-free floating TDateTime serial value."
sidebar_position: 98
classification: public
status: review-required
owner: Cam Hart
keywords: [velox, scripting, constant, dataset, datetime, tdatetime, timezone]
---

```Delphi
ftDateTime = 11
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
  Value := Field.DataType = ftDateTime;
end;
```

### Usage

`ftDateTime` identifies a combined date and time represented through Velox's timezone-free floating TDateTime serial value.

### Additional Technical Info

`ftDateTime` is declaration ordinal 11 of [`TFieldType`](../../Types/Enumerations/TFieldType.md). Velox maps it to `TDateTimeField`, whose value is an eight-byte `TDateTime`/Double serial: the integral part represents days around the epoch and the fraction represents time of day.

The value contains no timezone or UTC-offset flag. Whether it represents UTC, server local time, company local time or a timezone-free wall-clock value is an application/schema contract. Never perform timezone conversion solely because this enum is present. Record the interpretation separately and use explicit UTC/offset types at system boundaries.

Binary floating representation limits exact fractional precision. Database/provider precision can be lower and may round fractional seconds. Text assignment uses locale-sensitive `StrToDateTime`; an empty string clears the field. `AsDateTime` returns zero for Null, so use `IsNull` or `AsVariant` when the difference between Null and `1899-12-30 00:00:00` matters.

For higher-structure SQL values use [`ftTimeStamp`](ftTimeStamp.md); to retain an explicit offset use [`ftTimeStampOffset`](ftTimeStampOffset.md). Define an unambiguous output format rather than exporting field display text.

### Additional AI Info

When generating a field definition, select `ftDateTime` only after matching the external field to the required Velox type. To inspect an existing field, compare its DataType with this named member of [TFieldType](../../Types/Enumerations/TFieldType.md).

<small>Created 2026-07-15</small>
