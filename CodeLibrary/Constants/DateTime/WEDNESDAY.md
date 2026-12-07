---
title: WEDNESDAY
description: "Represents Wednesday as 3 in Velox's Monday-first weekday numbering."
sidebar_position: 16
classification: public
status: review-required
owner: Cam Hart
keywords: [velox, scripting, constant, wednesday, weekday, iso]
---

```Delphi
WEDNESDAY = 3
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
var
  SampleValue: TDateTime;
begin
  // Represents Wednesday as 3 in Velox's Monday-first weekday numbering.
  SampleValue := EncodeDate(2026, 7, 20);
  Value := DayOfTheWeek(SampleValue) = WEDNESDAY;
end;
```

### Usage

Represents Wednesday as 3 in Velox's Monday-first weekday numbering.

### Additional Technical Info

The Velox date-tools importer registers `WEDNESDAY` as a signed `LongInt`. It is value 3 in the Monday-first sequence used by [`DayOfTheWeek`](../../Functions/DateTime/DayOfTheWeek.md).

SysUtils [`DayOfWeek`](../../Functions/DateTime/DayOfWeek.md) represents Wednesday as `4`. The numeric values require an explicit convention at database, JSON, EDI and configuration boundaries.

The constant does not identify a particular calendar date or business day. Holiday and cutoff rules remain external configuration.

### Additional AI Info

Before comparing a weekday result with `WEDNESDAY`, check the numbering used by [DayOfWeek](../../Functions/DateTime/DayOfWeek.md) and [DayOfTheWeek](../../Functions/DateTime/DayOfTheWeek.md). Use a known Sunday and Monday to check the selected convention.

<small>Created 2026-07-15</small>
