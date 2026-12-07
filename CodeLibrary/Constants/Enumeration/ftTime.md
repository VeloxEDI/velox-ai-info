---
title: ftTime
description: Identifies time-only field metadata exposed through TTimeField without a date, timezone or guaranteed duration interpretation.
sidebar_position: 127
classification: public
status: review-required
owner: Cam Hart
keywords: [velox, scripting, constant, dataset, time, tdatetime]
---

```Delphi
ftTime = 10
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
  Value := Field.DataType = ftTime;
end;
```

### Usage

`ftTime` identifies time-only field metadata exposed through TTimeField without a date, timezone or guaranteed duration interpretation.

### Additional Technical Info

`ftTime` is declaration ordinal 10 of [`TFieldType`](../../Types/Enumerations/TFieldType.md). Velox maps it to `TTimeField`, a `TDateTimeField` descendant with a four-byte provider data size and a public `TDateTime` conversion surface.

The field contains no date or timezone. A clock time such as 09:00 is not an instant until a date and zone are supplied, and daylight-saving rules cannot be applied correctly without both. It is also not automatically a duration.

The installed string setter accepts a leading minus and stores the negative result of `StrToTime`; display adds the minus sign back. That RTL capability is unusual for a time-of-day field and provider support can differ. Do not use negative values as portable elapsed durations without an explicit schema contract.

Text parsing uses current host `FormatSettings`; display defaults to the long-time format. Empty text clears the field. Null and midnight both produce `AsDateTime = 0`, so test `IsNull` or use `AsVariant` when that distinction matters. Provider precision may round fractional seconds.

### Additional AI Info

When generating a field definition, select `ftTime` only after matching the external field to the required Velox type. To inspect an existing field, compare its DataType with this named member of [TFieldType](../../Types/Enumerations/TFieldType.md).

<small>Created 2026-07-15</small>
