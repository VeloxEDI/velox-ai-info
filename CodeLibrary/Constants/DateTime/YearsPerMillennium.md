---
title: YearsPerMillennium
description: "Defines the exact unit ratio of 1,000 years per millennium without imposing numbering or date-range support."
sidebar_position: 21
classification: public
status: review-required
owner: Cam Hart
keywords: [velox, scripting, constant, years, millennium, calendar]
---

```Delphi
YearsPerMillennium = 1000
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
var
  Millennia: Integer;
begin
  // YearsPerMillennium defines the exact unit ratio of 1,000 years per millennium without imposing numbering or date-range support.
  Millennia := 2;
  Value := Int64(Millennia) * YearsPerMillennium;
end;
```

### Usage

`YearsPerMillennium` defines the exact unit ratio of 1,000 years per millennium without imposing numbering or date-range support.

### Additional Technical Info

`YearsPerMillennium` is registered from DateUtils as a signed `LongInt`. It is the exact ratio between the named units millennium and year.

The constant does not guarantee that adding the resulting year count stays inside `TDateTime`'s supported calendar range. Nor does it define millennium numbering: in conventional AD numbering without a year zero, the third millennium began in 2001, while colloquial digit-grouping may use 2000.

A millennium is not a fixed number of days or seconds because leap-year rules apply. Use calendar functions, validate the destination range and promote before scaling.

**Related Code Library entries**

- [YearsPerCentury](YearsPerCentury.md) - 100-year unit ratio.
- [YearsPerDecade](YearsPerDecade.md) - ten-year unit ratio.

### Additional AI Info

When choosing a companion entry for `YearsPerMillennium`, consider [YearsPerCentury](YearsPerCentury.md) — defines the exact unit ratio of 100 years per century without imposing century numbering or boundary conventions.

<small>Created 2026-07-15</small>
