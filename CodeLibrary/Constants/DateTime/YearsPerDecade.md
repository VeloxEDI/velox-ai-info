---
title: YearsPerDecade
description: "Defines the exact unit ratio of 10 years per decade without choosing a reporting boundary."
sidebar_position: 20
classification: public
status: review-required
owner: Cam Hart
keywords: [velox, scripting, constant, years, decade, calendar]
---

```Delphi
YearsPerDecade = 10
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
var
  Decades: Integer;
begin
  // YearsPerDecade defines the exact unit ratio of 10 years per decade without choosing a reporting boundary.
  Decades := 2;
  Value := Int64(Decades) * YearsPerDecade;
end;
```

### Usage

`YearsPerDecade` defines the exact unit ratio of 10 years per decade without choosing a reporting boundary.

### Additional Technical Info

`YearsPerDecade` is registered from DateUtils as a signed `LongInt`. It is the exact ratio between the units decade and year.

The value does not select whether a named decade means digit grouping such as 2020..2029 or ordinal grouping such as 2021..2030. It also does not account for variable leap-day counts or define a fixed duration in days/seconds.

Use calendar-year arithmetic for actual dates and define the boundary convention for grouping/reporting. Promote before multiplying large/untrusted counts.

**Related Code Library entries**

- [YearsPerCentury](YearsPerCentury.md) - 100-year unit ratio.
- [YearsPerMillennium](YearsPerMillennium.md) - 1,000-year unit ratio.

### Additional AI Info

When choosing a companion entry for `YearsPerDecade`, consider [YearsPerCentury](YearsPerCentury.md) — defines the exact unit ratio of 100 years per century without imposing century numbering or boundary conventions.

<small>Created 2026-07-15</small>
