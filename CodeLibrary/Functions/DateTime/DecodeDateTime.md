---
title: "DecodeDateTime"
description: "Writes all calendar-date and millisecond-resolution time components of a TDateTime value."
sidebar_position: 25
classification: public
status: review-required
owner: Cam Hart
keywords:
  - velox
  - scripting
  - date
  - time
  - decoding
  - milliseconds
  - var-parameters
  - object-pascal
---

```Delphi
Procedure DecodeDateTime(const AValue: TDateTime;
  var AYear, AMonth, ADay, AHour, AMinute, ASecond, AMilliSecond: Word)
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
var
  Y, Mo, D, H, Mi, S, MS: Word;
begin
  DecodeDateTime(EncodeDate(2026, 7, 18) + EncodeTime(14, 30, 45, 125),
    Y, Mo, D, H, Mi, S, MS);
  // Outputs: 2026, 7, 18, 14, 30, 45, 125
  Value := MS;
end;
```

### Usage

`DecodeDateTime` writes all calendar-date and millisecond-resolution time components of a TDateTime value.

**Parameters**

| Name | Type | Description |
|---|---|---|
| `AValue` | `TDateTime`, `const` | Encoded date/time to decompose. |
| `AYear` | `Word`, `var` | Overwritten with the calendar year. |
| `AMonth` | `Word`, `var` | Overwritten with month `1..12`. |
| `ADay` | `Word`, `var` | Overwritten with the valid day in that month. |
| `AHour` | `Word`, `var` | Overwritten with hour `0..23`. |
| `AMinute` | `Word`, `var` | Overwritten with minute `0..59`. |
| `ASecond` | `Word`, `var` | Overwritten with second `0..59`. |
| `AMilliSecond` | `Word`, `var` | Overwritten with millisecond `0..999`. |

**Behaviour**

All seven output variables are overwritten. The routine does not attach or return a timezone; the components describe the calendar and clock fields already encoded in `AValue`.

**Errors**

Valid values do not raise.

### Additional Technical Info

`DecodeDateTime` decomposes one `TDateTime` into seven calendar and clock components, down to milliseconds. It is a convenience wrapper over separate date and time decoders.

**Edge cases and quirks**

- Sub-millisecond information in the underlying `Double` is not represented in the outputs.
- Velox decodes date and time independently. For a raw value before the supported year-1 boundary, date outputs can become zero while `DecodeTime` still writes a time-of-day. Treat `AYear = 0` as invalid input rather than a partially useful timestamp.
- Negative but valid pre-1899 values decode correctly under special negative time convention.
- The script declaration represents `out` parameters as `var`; incoming values are ignored.

**Side effects**

Only the seven caller variables are changed.

**Related entries**

- [`DecodeDate`](DecodeDate.md) returns only year/month/day.
- [`DecodeTime`](DecodeTime.md) returns only time fields.
- [`DecodeDateWeek`](DecodeDateWeek.md) returns ISO week fields rather than calendar month/day.

### Additional AI Info

For a round-trip check, feed the components from `DecodeDateTime` into [EncodeDateTime](EncodeDateTime.md). Compare the portion of the original timestamp represented by those components.

<small>Created 2026-07-15</small>
