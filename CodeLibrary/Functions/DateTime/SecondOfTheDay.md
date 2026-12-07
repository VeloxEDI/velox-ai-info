---
title: "SecondOfTheDay"
description: "Returns the zero-based second index within the encoded day."
sidebar_position: 125
classification: public
status: review-required
owner: Cam Hart
keywords:
  - velox
  - scripting
  - date
  - time
  - seconds
  - day
---

```Delphi
Function SecondOfTheDay( const AValue : TDateTime) : LongWord
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
var
  InputValue: TDateTime;
begin
  InputValue := EncodeDateTime(2026, 7, 16, 13, 5, 7, 900);
  Value := SecondOfTheDay(InputValue); // 47107
end;
```

### Usage

`SecondOfTheDay` returns the zero-based second index within the encoded day.

**Parameters**

| Name | Type | Description |
|---|---|---|
| `AValue` | `TDateTime`, `const` | Value whose hour, minute and second fields are indexed. |

**Returns**

A `LongWord` from 0 at midnight through 86,399 at 23:59:59.

**Behaviour**

- The index resets to zero at each encoded midnight.
- Milliseconds are discarded, not rounded.
- The calendar date does not affect the result.
- The value represents encoded clock fields, not timezone-aware elapsed seconds through a daylight-saving day.

**Usage notes**

Use `SecondsBetween` for an interval between two complete date/time values.

### Additional Technical Info

`SecondOfTheDay` returns the zero-based whole-second position of the encoded clock time within its day.

**Edge cases and quirks**

- Every encoded day is treated as exactly 86,400 field seconds even when a real local day has a daylight-saving transition.
- Invalid raw input can fail while decoding.
- The exposed `LongWord` corresponds to unsigned `Cardinal`.

**Related entries**

- [`SecondOfTheHour`](SecondOfTheHour.md) resets at each hour.
- [`MilliSecondOfTheDay`](MilliSecondOfTheDay.md) includes millisecond precision.

### Additional AI Info

Before mapping `SecondOfTheDay`, establish which period the receiver counts from. Compare [SecondOf](SecondOf.md) with this entry using a timestamp just after a day boundary and one later in the same period.

<small>Created 2026-07-15</small>
