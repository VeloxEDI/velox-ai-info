---
title: DateDelta
description: "DateDelta defines Velox's 693,594-day offset between TDateTime serial dates and TTimeStamp day numbering."
sidebar_position: 1
classification: public
status: review-required
owner: Cam Hart
keywords: [velox, scripting, constant, datedelta, tdatetime, timestamp, ordinal]
---

```Delphi
DateDelta = 693594
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
var
  TimestampDate: Integer;
begin
  // DateDelta defines Velox's 693,594-day offset between TDateTime serial dates and TTimeStamp day numbering.
  TimestampDate := 2;
  Value := TimestampDate = DateDelta;
end;
```

### Usage

`DateDelta` defines Velox's 693,594-day offset between `TDateTime` serial dates and `TTimeStamp` day numbering.

### Additional Technical Info

It is an internal ordinal offset used when converting between a floating [`TDateTime`](../../Types/DataTypes/TDateTime.md) and the `Date` member of millisecond `TTimeStamp` record.

For an ordinary nonnegative value, `DateTimeToTimeStamp` stores `DateDelta + Trunc(DateTime)`. Therefore `TDateTime(0)`, whose civil date is 30 December 1899, maps to timestamp `Date = 693594`. The reverse routine subtracts `DateDelta` before rebuilding the floating serial.

This is not a duration constant for application scheduling, and it is not the Unix epoch offset. In particular:

- adding it to a normal `TDateTime` does not convert local time to UTC;
- it does not convert seconds or milliseconds;
- Unix conversion uses a separate 25,569-day basis plus UTC/local handling; and

The installed SysUtils source contains historically awkward comments: the public declaration describes days through 31 December 1899, while the conversion code identifies `DateDelta` as the timestamp date corresponding to zero day, 30 December 1899. Rely on the value and traced conversion routines, not an inferred inclusive/exclusive calendar count.

Use the public date/time conversion functions unless an external binary/API contract explicitly requires a `TTimeStamp.Date` ordinal.

**Related Code Library entries**

- [TDateTime](../../Types/DataTypes/TDateTime.md) - floating date/time representation.
- [Date & Time constants](../DateTime.md) - unit and calendar constants; none substitutes for this offset.

### Additional AI Info

When choosing a companion entry for `DateDelta`, consider [TDateTime](../../Types/DataTypes/TDateTime.md) — use TDateTime for date and time values passed between Velox fields and scripting functions.

<small>Created 2026-07-15</small>
