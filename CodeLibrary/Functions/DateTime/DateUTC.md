---
title: "DateUTC"
description: "Returns the current UTC calendar date at midnight by reading the Windows system clock."
sidebar_position: 10
classification: public
status: review-required
owner: Cam Hart
keywords:
  - velox
  - scripting
  - date
  - utc
  - clock
  - windows
---

```Delphi
Function DateUTC: TDateTime
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
begin
  // DateUTC returns the current UTC calendar date at midnight by reading the Windows system clock.
  Value := DateToStr(DateUTC);
end;
```

### Usage

`DateUTC` returns the current UTC calendar date at midnight by reading the Windows system clock.

**Returns**

The current UTC date encoded as `TDateTime` with a zero time component. The returned number contains no timezone marker despite being derived from UTC.

**Behaviour**

The date can differ from [`Date`](Date.md) whenever the host's local timezone is on another side of midnight from UTC. The result changes at UTC midnight, not local midnight.

**Usage notes**

Capture this function once when all records in a flow must share one UTC business date. Use a full UTC timestamp source when ordering events within that date.

### Additional Technical Info

`DateUTC` reads the Windows system clock in UTC and returns its current calendar year, month and day at midnight. It discards the current UTC time of day.

**Edge cases and quirks**

- Time is deliberately discarded. `DateUTC` is not equivalent to a current UTC timestamp and cannot be used alone to calculate an exact Unix time.
- The `TDateTime` result has no timezone metadata. Later formatting treats it as an ordinary calendar value; the caller must retain its UTC meaning.
- The function reads the clock on every call. A flow spanning UTC midnight can receive different values unless it captures one result.
- `DateToStr(DateUTC)` formats with process-wide locale settings; UTC affects the date fields, not their text format.
The external references document the core [`EncodeDate`](EncodeDate.md) helper used after the Windows UTC read.

**Side effects**

No state is changed. The Windows UTC clock is an observable external input.

**Related entries**

- [`Date`](Date.md) returns the current local date.
- [`DateTimeToUnix`](DateTimeToUnix.md) converts an already prepared date/time value to epoch seconds without timezone conversion.

### Additional AI Info

Use this for the current UTC calendar date. If the task is to recover the date on an incoming transaction, take it from that transaction instead. Reprocessing on another day should preserve the transaction date.

<small>Created 2026-07-15</small>
