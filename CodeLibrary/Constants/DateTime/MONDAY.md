---
title: MONDAY
description: "Represents Monday as 1 in Velox's Monday-first weekday numbering."
sidebar_position: 7
classification: public
status: review-required
owner: Cam Hart
keywords: [velox, scripting, constant, monday, weekday, iso]
---

```Delphi
MONDAY = 1
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
var
  SampleValue: TDateTime;
begin
  // Represents Monday as 1 in Velox's Monday-first weekday numbering.
  SampleValue := EncodeDate(2026, 7, 20);
  Value := DayOfTheWeek(SampleValue) = MONDAY;
end;
```

### Usage

Represents Monday as 1 in Velox's Monday-first weekday numbering.

### Additional Technical Info

The Velox date-tools importer registers `MONDAY` as a signed `LongInt`. It begins the fixed Monday-first sequence used by [`DayOfTheWeek`](../../Functions/DateTime/DayOfTheWeek.md) and ISO-style weekday fields.

SysUtils [`DayOfWeek`](../../Functions/DateTime/DayOfWeek.md) instead represents Monday as `2`, because it begins with Sunday=1. Use the constant only with a field/function whose numbering contract is Monday-first; never infer compatibility merely from a 1..7 range.

The value is independent of locale preferences about the first displayed day of a calendar. The source date retains its existing local/UTC interpretation.

### Additional AI Info

Before comparing a weekday result with `MONDAY`, check the numbering used by [DayOfWeek](../../Functions/DateTime/DayOfWeek.md) and [DayOfTheWeek](../../Functions/DateTime/DayOfTheWeek.md). Use a known Sunday and Monday to check the selected convention.

<small>Created 2026-07-15</small>
