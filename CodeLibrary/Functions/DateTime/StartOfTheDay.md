---
title: "StartOfTheDay"
description: "Returns the encoded date at midnight by truncating the supplied `TDateTime`."
sidebar_position: 137
classification: public
status: review-required
owner: Cam Hart
keywords:
  - velox
  - scripting
  - date
  - day
  - midnight
  - truncation
---

```Delphi
Function StartOfTheDay( const AValue : TDateTime) : TDateTime
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
var
  InputValue: TDateTime;
begin
  InputValue := EncodeDateTime(2026, 7, 16, 14, 30, 5, 125);
  Value := StartOfTheDay(InputValue); // 16 July 2026 00:00:00.000
end;
```

### Usage

`StartOfTheDay` returns the encoded date at midnight by truncating the supplied `TDateTime`.

**Parameters**

| Name | Type | Description |
|---|---|---|
| `AValue` | `TDateTime`, `const` | Value whose time portion is removed. |

**Returns**

`Trunc(AValue)` as a `TDateTime`, representing midnight on the encoded date for valid values.

**Behaviour**

- Hour, minute, second and millisecond information is discarded.
- Ordinary valid pre-epoch values truncate to their encoded midnight integer.
- No calendar lookup, timezone conversion or clock read occurs.
- Reapplying the function to its result is idempotent.

**Errors**

No exception is expected for valid finite values. Core floating conversion behaviour applies to invalid values.

**Usage notes**

Use this for an inclusive encoded lower boundary. `EndOfTheDay` returns 23:59:59.999, not an exclusive next-day boundary.

### Additional Technical Info

`StartOfTheDay` removes the encoded time portion and returns midnight on the same encoded date.

**Edge cases and quirks**

- This is raw floating-point truncation towards zero, relying on `TDateTime` representation.
- The routine does not validate the raw value; arbitrary non-finite values are outside its supported contract.
- A timezone-aware concept of “day start” may differ because the encoded value has no zone or daylight-saving rules.

**Related entries**

- [`EndOfTheDay`](EndOfTheDay.md) returns the day's final encoded millisecond.
- [`DateOf`](DateOf.md) uses the same raw date-part operation.

### Additional AI Info

For a date-range filter, compare `StartOfTheDay` with [EndOfTheDay](EndOfTheDay.md). Decide whether the query includes the upper endpoint and test a record exactly at that boundary.

<small>Created 2026-07-15</small>
