---
title: FortnightPerYear
description: "Defines a legacy 26-fortnight approximation for a year rather than an exact calendar or elapsed-time conversion."
sidebar_position: 5
classification: public
status: review-required
owner: Cam Hart
keywords: [velox, scripting, constant, fortnight, year, approximation]
---

```Delphi
FortnightPerYear = 26
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
var
  WeekNumber: Integer;
begin
  // FortnightPerYear defines a legacy 26-fortnight approximation for a year rather than an exact calendar or elapsed-time conversion.
  WeekNumber := 2;
  Value := (WeekNumber - 1) div WeeksPerFortnight + 1;
end;
```

### Usage

`FortnightPerYear` defines a legacy 26-fortnight approximation for a year rather than an exact calendar or elapsed-time conversion.

### Additional Technical Info

The Velox DateUtils importer registers `FortnightPerYear` as a signed `LongInt` literal. It represents `52 div 2`, not the exact duration or complete period count of a civil/ISO year. The singular identifier is the published API spelling.

Twenty-six fortnights contain 364 days. A civil year contains 365 or 366, leaving one or two days outside that simple partition. An ISO week-numbering year can contain 53 weeks, so it can intersect a 27th two-week bucket depending on the chosen anchor and business rule.

The current installed DateUtils source retains `WeeksPerFortnight=2` but no longer declares this approximate `FortnightPerYear` name; Velox continues to expose the explicitly registered literal.

Define the anchor date, partial-period handling and year/week convention before using fortnight numbers for reporting, billing or file routing.

**Related Code Library entries**

- [WeeksPerFortnight](WeeksPerFortnight.md) - exact two-week ratio.
- [WeeksPerYear](WeeksPerYear.md) - related 52-week approximation.

### Additional AI Info

When choosing a companion entry for `FortnightPerYear`, consider [WeeksPerFortnight](WeeksPerFortnight.md) — defines the exact two-week size of a fortnight without choosing a calendar anchor or year-boundary policy.

<small>Created 2026-07-15</small>
