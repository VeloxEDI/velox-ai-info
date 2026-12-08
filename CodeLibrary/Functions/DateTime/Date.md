---
title: "Date"
description: "Returns the current local calendar date as a TDateTime value at midnight."
sidebar_position: 4
classification: public
status: review-required
owner: Cam Hart
keywords:
  - velox
  - scripting
  - date
  - local-time
  - clock
  - object-pascal
---

```Delphi
function Date: TDateTime;
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
begin
  // Read the current local calendar date as a TDateTime value at midnight.
  Value := DateToStr(Date);
end;
```

### Usage

Returns the current local calendar date as a TDateTime value at midnight.

**Returns**

The host's current local year, month and day encoded as `TDateTime`, with a time component of `00:00:00.000`.

**Behaviour**

The value represents the calendar date configured for the Windows host. It contains no timezone identifier or UTC offset. Calling it on either side of local midnight can return different dates, including within one long-running flow.

**Usage notes**

Capture `Date` once in a local variable when a multi-step calculation must use one stable "today" value. Use `DateUTC` when the business rule is explicitly based on the UTC calendar date.

### Additional Technical Info

`Date` reads the Velox host's current local calendar date and returns it at midnight. It is a clock operation: the result depends on when and where the script executes.

**Edge cases and quirks**

- This is the machine's local date, which can differ from a user's workstation date and from [`DateUTC`](DateUTC.md).
- A Windows timezone, clock or date change becomes visible on a later call. The routine does not cache the first value used by a map.
- Midnight is a numeric time fraction of zero; no indication remains that the value came from the system clock.

**Side effects**

No persistent state is changed. Reading the operating-system clock is an observable external input.

**Related entries**

- [`DateUTC`](DateUTC.md) reads the UTC rather than local calendar date.
- [`DateOf`](DateOf.md) strips time from an existing value without reading the clock.
- [`DateToStr`](DateToStr.md) formats a date with process-wide settings.

### Additional AI Info

Use Date for the local calendar date on the computer running the script. Use [DateOf](DateOf.md) when the input is an order timestamp. Otherwise a replay after midnight can assign a different business date.

<small>Created 2026-07-15</small>
