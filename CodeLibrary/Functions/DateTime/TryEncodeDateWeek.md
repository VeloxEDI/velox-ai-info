---
title: "TryEncodeDateWeek"
description: "Tries to construct midnight from an ISO week-year, week number and weekday."
sidebar_position: 150
classification: public
status: review-required
owner: Cam Hart
keywords:
  - velox
  - scripting
  - date
  - iso-8601
  - week-date
  - validation
---

```Delphi
Function TryEncodeDateWeek(const AYear, AWeekOfYear: Word;
  var AValue: TDateTime; const ADayOfWeek: Word): Boolean
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
var
  EncodedDate: TDateTime;
begin
  if TryEncodeDateWeek(2026, 1, EncodedDate, 1) then
    Value := EncodedDate; // Monday 29 December 2025
end;
```

### Usage

`TryEncodeDateWeek` tries to construct midnight from an ISO week-year, week number and weekday.

**Parameters**

| Name | Type | Description |
|---|---|---|
| `AYear` | `Word`, `const` | ISO week-numbering year `1..9999`. |
| `AWeekOfYear` | `Word`, `const` | Week `1..52`, or week 53 when the ISO year has it. |
| `AValue` | `TDateTime`, `var` | Receives the selected date at midnight on success. |
| `ADayOfWeek` | `Word`, `const` | Monday `1` through Sunday `7`; required by the Velox declaration. |

**Returns**

`True` for a valid ISO week-year/week/weekday triplet; otherwise `False`.

**Errors**

Expected range/ISO-combination failures return `False`; the normal path does not raise.

### Additional Technical Info

`TryEncodeDateWeek` converts an ISO 8601 week-numbering year, week and Monday-based weekday into midnight. ISO week 1 contains the year's first Thursday, so the returned calendar year can differ from `AYear`.

**Edge cases and quirks**

- `AYear` is the ISO week year, not necessarily the result's Gregorian calendar year.
- Week 53 is accepted only for an ISO year in which `WeeksInAYear` returns 53.
- Weekdays use Monday `1`; this differs from `DayOfWeek`, where Sunday is `1`.
- `AValue` is assigned only after validation succeeds. Ignore it when the function returns `False`.

**Side effects**

Writes `AValue` on success only.

**Related entries**

- [`EncodeDateWeek`](EncodeDateWeek.md) raises for invalid ISO fields.
- [`DecodeDateWeek`](DecodeDateWeek.md) performs the inverse decomposition.
- [`WeeksInAYear`](WeeksInAYear.md) determines whether week 53 exists.

### Additional AI Info

Use the Boolean to decide whether the date or time output is usable. Route an invalid component combination separately from a successfully encoded timestamp. Test at least one combination that is invalid for the chosen calendar convention.

<small>Created 2026-07-15</small>
