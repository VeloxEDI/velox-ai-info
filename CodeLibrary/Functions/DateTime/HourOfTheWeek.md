---
title: "HourOfTheWeek"
description: "Returns the zero-based encoded hour index since Monday at the start of the containing ISO week."
sidebar_position: 54
classification: public
status: review-required
owner: Cam Hart
keywords:
  - velox
  - scripting
  - date
  - hour
  - iso-8601
  - week
  - calendar-index
---

```Delphi
Function HourOfTheWeek(const AValue: TDateTime): Word
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
var
  EventTime: TDateTime;
begin
  // Use the date or time from the record being processed.
  EventTime := EncodeDateTime(2026, 7, 15, 5, 0, 0, 0);
  // Wednesday at 05:00: two complete days plus five hours.
  Value := HourOfTheWeek(EventTime); // 53
end;
```

### Usage

`HourOfTheWeek` returns the zero-based encoded hour index since Monday at the start of the containing ISO week.

**Parameters**

| Name | Type | Description |
|---|---|---|
| `AValue` | `TDateTime`, `const` | Encoded date/time whose ISO weekday and hour fields are used. |

**Returns**

`HourOf(AValue) + (DayOfTheWeek(AValue) - 1) * 24`, in the range `0..167`.

**Important usage notes**

- Monday `00:00` begins at 0; Sunday `23:xx` returns 167.
- This is an encoded calendar index, not elapsed real-world hours. A daylight-saving transition does not make the week contain 167 or 169 indexed hours.
- Minutes, seconds and milliseconds are discarded.
- The week definition is fixed to ISO Monday-to-Sunday and is not locale-configurable.
- No UTC/local conversion occurs.

**Errors**

Unsupported raw values can fail during weekday/time decoding. No function catches the exception.

### Additional Technical Info

`HourOfTheWeek` returns a zero-based index within an ISO Monday-to-Sunday week. It combines the Monday-based weekday number with the current hour field.

**Related entries**

- [`DayOfTheWeek`](DayOfTheWeek.md) supplies the ISO weekday component.
- [`EndOfTheWeek`](EndOfTheWeek.md) returns the Sunday boundary for the same week model.

### Additional AI Info

Before mapping `HourOfTheWeek`, establish which period the receiver counts from. Compare [HourOf](HourOf.md) with this entry using a timestamp just after a week boundary and one later in the same period.

<small>Created 2026-07-15</small>
