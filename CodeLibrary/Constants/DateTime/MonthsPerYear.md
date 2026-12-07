---
title: MonthsPerYear
description: "Defines the twelve calendar-month components in a year without treating a month or year as a fixed duration."
sidebar_position: 8
classification: public
status: review-required
owner: Cam Hart
keywords: [velox, scripting, constant, months, year, calendar]
---

```Delphi
MonthsPerYear = 12
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
var
  StartDate: TDateTime;
  Years: Integer;
  FinishDate: TDateTime;
begin
  // MonthsPerYear defines the twelve calendar-month components in a year without treating a month or year as a fixed duration.
  StartDate := EncodeDate(2026, 7, 20);
  Years := 2;
  FinishDate := EncodeDate(2026, 7, 20);
  FinishDate := IncMonth(StartDate, Years * MonthsPerYear);
  Value := FinishDate;
end;
```

### Usage

`MonthsPerYear` defines the twelve calendar-month components in a year without treating a month or year as a fixed duration.

### Additional Technical Info

`MonthsPerYear` is registered from DateUtils as a signed `LongInt`. It is the exact count of named calendar months in one year and is used by current DateUtils year-increment logic.

It is not a fixed-duration conversion. Months contain 28 through 31 civil days, years contain 365 or 366 days, and month-end rules determine how dates such as 29 February or the 31st are adjusted. Use `IncMonth`, `IncYear` or a Recode/TryRecode function so those rules and invalid results are explicit.

Multiplying by 12 can overflow for an unbounded Integer year count before the calendar function sees it. Validate business ranges first. The constant does not define fiscal calendars, 4-4-5 periods, ISO weeks or partner accounting periods.

**Related Code Library entries**

- [IncMonth](../../Functions/DateTime/IncMonth.md) - month-based calendar increment.
- [IncYear](../../Functions/DateTime/IncYear.md) - direct year increment.

### Additional AI Info

When choosing a companion entry for `MonthsPerYear`, consider [IncMonth](../../Functions/DateTime/IncMonth.md) — moves a `TDateTime` by a signed number of calendar months, clamping the day when necessary and preserving its time.

<small>Created 2026-07-15</small>
