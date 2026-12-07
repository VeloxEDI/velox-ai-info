---
title: "StartOfTheYear"
description: "Returns midnight on 1 January of the supplied value's encoded calendar year."
sidebar_position: 140
classification: public
status: review-required
owner: Cam Hart
keywords:
  - velox
  - scripting
  - date
  - year
  - midnight
  - boundary
---

```Delphi
Function StartOfTheYear( const AValue : TDateTime) : TDateTime
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
var
  InputValue: TDateTime;
begin
  InputValue := EncodeDateTime(2026, 7, 16, 14, 30, 5, 125);
  Value := StartOfTheYear(InputValue); // 1 January 2026 00:00:00.000
end;
```

### Usage

`StartOfTheYear` returns midnight on 1 January of the supplied value's encoded calendar year.

**Parameters**

| Name | Type | Description |
|---|---|---|
| `AValue` | `TDateTime`, `const` | Value that supplies the calendar year. |

**Returns**

An encoded `TDateTime` for 1 January of the decoded year at midnight.

**Behaviour**

- Month, day and all time fields from the input are discarded.
- The boundary belongs to the calendar year, not necessarily the ISO week-year.
- Valid pre-epoch dates are decoded using Velox's normal date rules.
- No current-clock or timezone state is involved.

**Usage notes**

Use `StartOfAYear` when the desired calendar year is a separate number.

### Additional Technical Info

`StartOfTheYear` returns midnight on 1 January of the calendar year encoded by `AValue`.

**Edge cases and quirks**

- An early-January date may belong to the previous ISO week-year, but this routine still returns 1 January of its calendar year.
- Invalid raw input can raise while decoding.

**Related entries**

- [`StartOfAYear`](StartOfAYear.md) constructs a supplied year.
- [`EndOfTheYear`](EndOfTheYear.md) returns the final encoded millisecond.

### Additional AI Info

For a date-range filter, compare `StartOfTheYear` with [EndOfTheYear](EndOfTheYear.md). Decide whether the query includes the upper endpoint and test a record exactly at that boundary.

<small>Created 2026-07-15</small>
