---
title: SATURDAY
description: "Represents Saturday as 6 in Velox's Monday-first weekday numbering."
sidebar_position: 11
classification: public
status: review-required
owner: Cam Hart
keywords: [velox, scripting, constant, saturday, weekday, iso]
---

```Delphi
SATURDAY = 6
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
var
  SampleValue: TDateTime;
begin
  // Represents Saturday as 6 in Velox's Monday-first weekday numbering.
  SampleValue := EncodeDate(2026, 7, 20);
  Value := DayOfTheWeek(SampleValue) = SATURDAY;
end;
```

### Usage

Represents Saturday as 6 in Velox's Monday-first weekday numbering.

### Additional Technical Info

The Velox date-tools importer registers `SATURDAY` as a signed `LongInt`. It is value 6 in the Monday-first sequence and matches [`DayOfTheWeek`](../../Functions/DateTime/DayOfTheWeek.md).

SysUtils [`DayOfWeek`](../../Functions/DateTime/DayOfWeek.md) returns `7` for Saturday. Mixing the functions silently classifies the adjacent day because both use valid values 1..7.

The constant does not define whether Saturday is a working day, weekend, holiday or cutoff day. Those are configuration/business-calendar rules.

### Additional AI Info

Before comparing a weekday result with `SATURDAY`, check the numbering used by [DayOfWeek](../../Functions/DateTime/DayOfWeek.md) and [DayOfTheWeek](../../Functions/DateTime/DayOfTheWeek.md). Use a known Sunday and Monday to check the selected convention.

<small>Created 2026-07-15</small>
