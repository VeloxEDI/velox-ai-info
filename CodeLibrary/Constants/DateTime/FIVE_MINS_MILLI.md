---
title: FIVE_MINS_MILLI
description: "Defines a Velox nominal five-minute interval as 300,000 milliseconds."
sidebar_position: 4
classification: public
status: review-required
owner: Cam Hart
keywords: [velox, scripting, constant, milliseconds, five-minutes, interval]
---

```Delphi
FIVE_MINS_MILLI = 300000
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
var
  ElapsedMilliseconds: Int64;
begin
  // FIVE_MINS_MILLI defines a Velox nominal five-minute interval as 300,000 milliseconds.
  ElapsedMilliseconds := 2;
  Value := (ElapsedMilliseconds >= 0) and
    (ElapsedMilliseconds <= FIVE_MINS_MILLI);
end;
```

### Usage

`FIVE_MINS_MILLI` defines a Velox nominal five-minute interval as 300,000 milliseconds.

### Additional Technical Info

The Velox date-tools importer registers `FIVE_MINS_MILLI` as a signed `LongInt`. It is exactly `5 * 60 * 1000` nominal milliseconds.

The constant is useful for timeout, age or tolerance comparisons only when the measured input uses milliseconds and a compatible clock basis. It is not a `TDateTime` value and has no timezone, locale or calendar semantics. Adding it directly to a `TDateTime` would add 300,000 days, not five minutes.

For a civil calendar increment use [`IncMinute`](../../Functions/DateTime/IncMinute.md). For service timeouts, distinguish wall-clock time from a monotonic elapsed timer: system clock adjustments can make wall-clock differences negative or unexpectedly large.

Scaling many intervals in `LongInt` can overflow; promote to Int64 before multiplication and bound untrusted counts.

**Related Code Library entries**

- [ONE_HOUR_MILLI](ONE_HOUR_MILLI.md) - nominal one-hour milliseconds.
- [MSecPerDay](MSecPerDay.md) - nominal one-day milliseconds.

### Additional AI Info

When choosing a companion entry for `FIVE_MINS_MILLI`, consider [IncMinute](../../Functions/DateTime/IncMinute.md) — adds a signed count of whole minutes to a `TDateTime` through DateUtils timestamp arithmetic.

<small>Created 2026-07-15</small>
