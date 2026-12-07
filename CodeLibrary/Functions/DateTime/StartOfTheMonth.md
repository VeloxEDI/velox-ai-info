---
title: "StartOfTheMonth"
description: "Returns midnight on the first day of the supplied value's encoded calendar month."
sidebar_position: 138
classification: public
status: review-required
owner: Cam Hart
keywords:
  - velox
  - scripting
  - date
  - month
  - midnight
  - boundary
---

```Delphi
Function StartOfTheMonth( const AValue : TDateTime) : TDateTime
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
var
  InputValue: TDateTime;
begin
  InputValue := EncodeDateTime(2026, 7, 16, 14, 30, 5, 125);
  Value := StartOfTheMonth(InputValue); // 1 July 2026 00:00:00.000
end;
```

### Usage

`StartOfTheMonth` returns midnight on the first day of the supplied value's encoded calendar month.

**Parameters**

| Name | Type | Description |
|---|---|---|
| `AValue` | `TDateTime`, `const` | Value that supplies the calendar year and month. |

**Returns**

An encoded `TDateTime` for the first day of the decoded month at midnight.

**Behaviour**

- All clock fields and the original day-of-month are discarded.
- Calendar month/year fields are decoded correctly for valid pre-epoch values.
- No timezone or locale operation is performed.
- Reapplying the function is idempotent.

**Usage notes**

Use `StartOfAMonth` when the year and month are supplied independently.

### Additional Technical Info

`StartOfTheMonth` returns midnight on day one of the calendar month encoded by `AValue`.

**Edge cases and quirks**

- The boundary is encoded calendar midnight, not a timezone-aware instant.
- Invalid or non-finite raw input can raise while decoding.

**Related entries**

- [`StartOfAMonth`](StartOfAMonth.md) constructs a supplied month.
- [`EndOfTheMonth`](EndOfTheMonth.md) returns the final encoded millisecond.

### Additional AI Info

For a date-range filter, compare `StartOfTheMonth` with [EndOfTheMonth](EndOfTheMonth.md). Decide whether the query includes the upper endpoint and test a record exactly at that boundary.

<small>Created 2026-07-15</small>
