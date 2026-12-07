---
title: YearSpan
description: "YearSpan returns an absolute fractional-year span using a 365.25-day divisor and Velox's raw numeric date/time difference."
sidebar_position: 178
classification: public
status: review-required
owner: Cam Hart
keywords:
  - velox
  - scripting
  - date-time
  - approximate-duration
---

```Delphi
Function YearSpan( const ANow, AThen : TDateTime) : Double
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
var
  EventTime: TDateTime;
begin
  // Use the date or time from the record being processed.
  EventTime := EncodeDate(2020, 1, 1);
  Value := YearSpan(EventTime, EncodeDate(2021, 1, 1));
  // Value is approximately 1.002 because the interval is 366 days.
end;
```

### Usage

`YearSpan` returns an absolute fractional-year span using a 365.25-day divisor and Velox's raw numeric date/time difference.

**Parameters**

| Name | Type | Description |
|---|---|---|
| `ANow` | `TDateTime` | One encoded date/time endpoint; it need not be later than `AThen`. |
| `AThen` | `TDateTime` | The other encoded endpoint. |

**Returns**

A non-negative `Double`: the raw absolute day difference divided by 365.25.

**Behaviour**

For normal non-negative dates, the result is a fractional duration expressed in average four-year Gregorian years. Reversing the inputs does not change it.

**Errors**

The binding has no finite/range validation or exception handler. Invalid floating-point inputs and any resulting arithmetic failures are not normalised by Velox.

### Additional Technical Info

Returns an absolute fractional number of approximate years between `ANow` and `AThen`. One approximate year is 365.25 days.

**Edge cases and quirks**

- The value is approximate and does not describe completed anniversaries or exact calendar years.
- negative `TDateTime` representation stores the pre-30-December-1899 time fraction with a negative sign. Raw subtraction can therefore mismeasure intervals wholly before, or crossing, that epoch. `YearsBetween` uses timestamp-normalised chronology but discards fractions.
- Binary floating-point rounding can put a result slightly above or below a mathematical boundary; avoid exact equality comparisons.
- No timezone or daylight-saving adjustment occurs.

**Related entries**

- [`YearsBetween`](YearsBetween.md) — returns complete timestamp-normalised approximate years.
- [`WithinPastYears`](WithinPastYears.md) — applies an inclusive limit to the complete-year result.
- [`DaySpan`](DaySpan.md) — supplies the raw day span divided here.

### Additional AI Info

When the destination expects a whole-unit count, compare `YearSpan` with [YearsBetween](YearsBetween.md). Use a partial-unit interval to expose the difference.

<small>Created 2026-07-15</small>
