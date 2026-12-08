---
title: "EndOfTheMonth"
description: "Returns the final millisecond of the calendar month containing a supplied TDateTime value."
sidebar_position: 42
classification: public
status: review-required
owner: Cam Hart
keywords:
  - velox
  - scripting
  - date
  - month
  - boundary
  - leap-year
---

```Delphi
Function EndOfTheMonth(const AValue: TDateTime): TDateTime
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
var
  EventTime: TDateTime;
begin
  // Use the date or time from the record being processed.
  EventTime := EncodeDate(2028, 2, 10);
  Value := EndOfTheMonth(EventTime); // 29 February, 23:59:59.999
end;
```

### Usage

`EndOfTheMonth` returns the final millisecond of the calendar month containing a supplied TDateTime value.

**Parameters**

| Name | Type | Description |
|---|---|---|
| `AValue` | `TDateTime`, `const` | Supported date/time whose containing calendar month is selected; its day and time do not otherwise affect the result. |

**Returns**

The final valid calendar day of `AValue`'s month at `23:59:59.999`.

**Important usage notes**

- The input's original day and clock fields are discarded.
- The month boundary is calendar-based and timezone-neutral.
- The output is millisecond-resolution; use an exclusive next-month start for robust range predicates over higher-precision storage.
- Unsupported raw values can decode to invalid zero fields and fail in the subsequent month-length path.

**Errors**

Valid `TDateTime` dates do not raise.

### Additional Technical Info

`EndOfTheMonth` derives the calendar year and month from `AValue`, selects that month's final valid date and returns its final millisecond.

**Related entries**

- [`EndOfAMonth`](EndOfAMonth.md) accepts a year/month pair.
- [`EndOfTheDay`](EndOfTheDay.md) changes only the time boundary.

### Additional AI Info

For an inclusive month filter, use the final timestamp returned here. If the database uses an exclusive upper bound, use the start of the next month instead. Check a record exactly at that next boundary.

<small>Created 2026-07-15</small>
