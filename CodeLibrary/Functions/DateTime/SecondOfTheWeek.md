---
title: "SecondOfTheWeek"
description: "Returns the zero-based second index within the Monday-based ISO week."
sidebar_position: 129
classification: public
status: review-required
owner: Cam Hart
keywords:
  - velox
  - scripting
  - date
  - seconds
  - iso-week
  - index
---

```Delphi
Function SecondOfTheWeek( const AValue : TDateTime) : LongWord
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
var
  InputValue: TDateTime;
begin
  InputValue := EncodeDateTime(2026, 7, 7, 1, 2, 3, 900); // Tuesday
  Value := SecondOfTheWeek(InputValue); // 90123
end;
```

### Usage

`SecondOfTheWeek` returns the zero-based second index within the Monday-based ISO week.

**Parameters**

| Name | Type | Description |
|---|---|---|
| `AValue` | `TDateTime`, `const` | Value whose position within its ISO week is required. |

**Returns**

A `LongWord` from zero at Monday 00:00:00 through 604,799 at Sunday 23:59:59.

**Behaviour**

- The result resets every Monday at encoded midnight.
- Milliseconds are discarded.
- ISO week-year ownership can differ from calendar-year ownership near New Year, but this index only needs the Monday-based weekday.
- No timezone conversion occurs.

**Usage notes**

Use `StartOfTheWeek` to obtain the encoded Monday boundary itself.

### Additional Technical Info

`SecondOfTheWeek` returns the zero-based whole-second position in the ISO week containing the value. ISO weeks begin on Monday.

**Edge cases and quirks**

- The result is always based on seven encoded 86,400-second days, not real elapsed seconds through DST transitions.
- Invalid values can raise in the decode/timestamp chain.
- The unsigned return type fits the full weekly range.

**Related entries**

- [`StartOfTheWeek`](StartOfTheWeek.md) returns Monday midnight.
- [`MilliSecondOfTheWeek`](MilliSecondOfTheWeek.md) includes milliseconds.

### Additional AI Info

Before mapping `SecondOfTheWeek`, establish which period the receiver counts from. Compare [SecondOf](SecondOf.md) with this entry using a timestamp just after a week boundary and one later in the same period.

<small>Created 2026-07-15</small>
