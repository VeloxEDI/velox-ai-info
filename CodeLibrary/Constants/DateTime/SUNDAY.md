---
title: SUNDAY
description: "Represents Sunday as 7 in Velox's Monday-first weekday numbering."
sidebar_position: 13
classification: public
status: review-required
owner: Cam Hart
keywords: [velox, scripting, constant, sunday, weekday, iso]
---

```Delphi
SUNDAY = 7
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
var
  SampleValue: TDateTime;
begin
  // Represents Sunday as 7 in Velox's Monday-first weekday numbering.
  SampleValue := EncodeDate(2026, 7, 20);
  Value := DayOfTheWeek(SampleValue) = SUNDAY;
end;
```

### Usage

Represents Sunday as 7 in Velox's Monday-first weekday numbering.

### Additional Technical Info

The Velox date-tools importer registers `SUNDAY` as a signed `LongInt`. It closes the Monday-first sequence and matches [`DayOfTheWeek`](../../Functions/DateTime/DayOfTheWeek.md).

This is the most obvious numbering trap: SysUtils [`DayOfWeek`](../../Functions/DateTime/DayOfWeek.md) returns `1` for Sunday. Comparing that result to `SUNDAY` is always wrong even though both values are individually valid weekday numbers.

The constant does not define week boundaries for reporting, fiscal periods or locale display. State the numbering convention at every external/configuration boundary.

### Additional AI Info

Before comparing a weekday result with `SUNDAY`, check the numbering used by [DayOfWeek](../../Functions/DateTime/DayOfWeek.md) and [DayOfTheWeek](../../Functions/DateTime/DayOfTheWeek.md). Use a known Sunday and Monday to check the selected convention.

<small>Created 2026-07-15</small>
