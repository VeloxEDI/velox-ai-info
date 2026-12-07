---
title: ftTimeStampOffset
description: Identifies a structured SQL timestamp that retains separate timezone-hour and timezone-minute offset components.
sidebar_position: 129
classification: public
status: review-required
owner: Cam Hart
keywords: [velox, scripting, constant, dataset, timestamp, timezone, offset, sqltimestamp]
---

```Delphi
ftTimeStampOffset = 49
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
  Value := Field.DataType = ftTimeStampOffset;
end;
```

### Usage

`ftTimeStampOffset` identifies a structured SQL timestamp that retains separate timezone-hour and timezone-minute offset components.

### Additional Technical Info

`ftTimeStampOffset` is declaration ordinal 49 of [`TFieldType`](../../Types/Enumerations/TFieldType.md). Velox maps it to `TSQLTimeStampOffsetField`. Its structured value extends the calendar/clock/millisecond components with signed `TimeZoneHour` and `TimeZoneMinute` fields.

Preserve the structured value or its custom Variant when the original offset matters. `AsDateTime` converts the represented instant into the current host's local civil time and discards the original offset components. The same stored row can therefore yield a different wall-clock `TDateTime` on hosts in different zones. Conversely, assigning a plain `TDateTime` attaches the host-local UTC offset for that date. A plain `TDateTime` has no zone flag, so this inference can be wrong for values intended as UTC or another locality.

Current Velox paths use inconsistent minute-sign conventions for west-of-UTC fractional-hour offsets. Text parsing of `-03:30` stores hour `-3` and minute `+30`; formatting reproduces `-03:30`, but instant conversion combines those as `-150` rather than `-210` minutes. `-00:30` loses its negative sign entirely. In the other direction, host-local offset inference obtains both negative hour and negative minute components from a negative `TTimeSpan`; the formatter passes that negative minute to [`EncodeTime`](../../Functions/DateTime/EncodeTime.md), which can raise instead of formatting it. Avoid the affected text/`AsDateTime` round trips, retain and validate the structured/original value, and test the actual provider for any west-of-UTC fractional-hour zone.

Null is separate from the all-zero record. Fractional precision can be rounded by provider conversions. An offset identifies an instant but not a named timezone or its daylight-saving history; store a zone identifier separately when future civil-time rules matter.

### Additional AI Info

When generating a field definition, select `ftTimeStampOffset` only after matching the external field to the required Velox type. To inspect an existing field, compare its DataType with this named member of [TFieldType](../../Types/Enumerations/TFieldType.md).

<small>Created 2026-07-15</small>
