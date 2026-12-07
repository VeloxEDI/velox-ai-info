---
title: FRIDAY
description: "Represents Friday as 5 in Velox's Monday-first weekday numbering."
sidebar_position: 6
classification: public
status: review-required
owner: Cam Hart
keywords: [velox, scripting, constant, friday, weekday, iso]
---

```Delphi
FRIDAY = 5
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
var
  SampleValue: TDateTime;
begin
  // Represents Friday as 5 in Velox's Monday-first weekday numbering.
  SampleValue := EncodeDate(2026, 7, 20);
  Value := DayOfTheWeek(SampleValue) = FRIDAY;
end;
```

### Usage

Represents Friday as 5 in Velox's Monday-first weekday numbering.

### Additional Technical Info

The Velox date-tools importer registers `FRIDAY` as a signed `LongInt`. It belongs to the fixed Monday-first sequence Monday=1 through Sunday=7 and matches [`DayOfTheWeek`](../../Functions/DateTime/DayOfTheWeek.md).

Do not compare it directly with SysUtils [`DayOfWeek`](../../Functions/DateTime/DayOfWeek.md): that function represents Friday as `6` because its sequence starts with Sunday=1. Both results are in 1..7, so a mismatch will not produce a range error.

The constant contains no date, timezone or locale. `DayOfTheWeek` evaluates the date as encoded without converting local/UTC basis.

### Additional AI Info

Before comparing a weekday result with `FRIDAY`, check the numbering used by [DayOfWeek](../../Functions/DateTime/DayOfWeek.md) and [DayOfTheWeek](../../Functions/DateTime/DayOfTheWeek.md). Use a known Sunday and Monday to check the selected convention.

<small>Created 2026-07-15</small>
