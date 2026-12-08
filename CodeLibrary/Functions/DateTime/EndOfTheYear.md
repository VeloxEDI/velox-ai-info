---
title: "EndOfTheYear"
description: "Returns the final millisecond of the calendar year containing a supplied TDateTime value."
sidebar_position: 44
classification: public
status: review-required
owner: Cam Hart
keywords:
  - velox
  - scripting
  - date
  - year
  - boundary
  - calendar
---

```Delphi
Function EndOfTheYear(const AValue: TDateTime): TDateTime
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
var
  EventTime: TDateTime;
begin
  // Use the date or time from the record being processed.
  EventTime := EncodeDate(2026, 7, 18);
  Value := EndOfTheYear(EventTime); // 31 December 2026, 23:59:59.999
end;
```

### Usage

`EndOfTheYear` returns the final millisecond of the calendar year containing a supplied TDateTime value.

**Parameters**

| Name | Type | Description |
|---|---|---|
| `AValue` | `TDateTime`, `const` | Supported date/time whose calendar year is selected; its month, day and time are discarded. |

**Returns**

31 December in `AValue`'s calendar year at `23:59:59.999`.

**Important usage notes**

- This is a calendar-year boundary, not the end of the ISO week-numbering year.
- All original fields except the year are discarded.
- The final-millisecond output can be unsuitable as an inclusive boundary for stores with finer precision; an exclusive next-year start avoids that gap.
- The value has no inherent UTC/local interpretation.

**Errors**

Unsupported raw values can cause year decoding or subsequent encoding to fail. No function catches the exception.

### Additional Technical Info

`EndOfTheYear` extracts the calendar year from `AValue` and returns 31 December of that year at its final millisecond.

**Related entries**

- [`EndOfAYear`](EndOfAYear.md) accepts the calendar year explicitly.
- [`EndOfTheMonth`](EndOfTheMonth.md) returns a month boundary.

### Additional AI Info

For an inclusive year filter, use the final timestamp returned here. If the database uses an exclusive upper bound, use the start of the next year instead. Check a record exactly at that next boundary.

<small>Created 2026-07-15</small>
