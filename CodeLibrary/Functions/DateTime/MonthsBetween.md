---
title: "MonthsBetween"
description: "Returns an approximate number of complete 30.4375-day months between two timestamp-normalised values."
sidebar_position: 106
classification: public
status: review-required
owner: Cam Hart
keywords:
  - velox
  - scripting
  - date
  - time
  - months
  - interval
---

```Delphi
Function MonthsBetween(const ANow, AThen: TDateTime): Integer
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
var
  FirstValue, SecondValue: TDateTime;
begin
  FirstValue := EncodeDate(2026, 1, 1);
  SecondValue := EncodeDate(2026, 2, 1);
  Value := MonthsBetween(FirstValue, SecondValue); // 1
end;
```

### Usage

`MonthsBetween` returns an approximate number of complete 30.4375-day months between two timestamp-normalised values.

**Parameters**

| Name | Type | Description |
|---|---|---|
| `ANow` | `TDateTime`, `const` | First encoded date/time. It need not be current or later. |
| `AThen` | `TDateTime`, `const` | Second encoded date/time. Argument order does not affect the result. |

**Returns**

The non-negative number of complete 2,629,800,000-millisecond periods, returned as an `Integer`. A shorter remainder is discarded.

**Behaviour**

- Results are symmetric because direction is discarded.
- Fractional average months are truncated, not rounded.
- A pair of dates in adjacent calendar months can return zero when fewer than 30.4375 days apart; a 31-day interval returns one.
- Timestamp normalisation supports valid pre-epoch chronology at millisecond resolution.

**Errors**

Invalid or non-finite input can raise during timestamp conversion.

**Usage notes**

Use `IncMonth` or field-based comparison for calendar billing or recurrence rules. Use this entry only when an average-length complete-month interval is the intended model.

### Additional Technical Info

`MonthsBetween` returns the absolute number of complete average-length months between two values. A month is fixed at 30.4375 days for this calculation; calendar month boundaries and month-end rules are not counted.

**Edge cases and quirks**

- This is not calendar-month arithmetic. It does not compare year/month fields, preserve a day-of-month or apply month-end clamping.
- The 30.4375-day approximation is the four-year average used by the installed DateUtils unit, not the Gregorian 400-year average.
- Sub-millisecond input precision is rounded during timestamp conversion.
- No timezone or daylight-saving rules are applied to the untagged values.

**Side effects**

None. The terminal reads the DateUtils average-month global but does not modify it.

**Related entries**

- [`MonthSpan`](MonthSpan.md) returns fractional approximate months using raw span arithmetic.
- [`IncMonth`](IncMonth.md) performs calendar-month adjustment with end-of-month clamping.

### Additional AI Info

For a partial unit, compare `MonthsBetween` with [MonthSpan](MonthSpan.md) before mapping the result. Check a pair of timestamps less than one unit apart.

<small>Created 2026-07-15</small>
