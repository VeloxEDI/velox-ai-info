---
title: "DateTimeToModifiedJulianDate"
description: "Converts a TDateTime value to a Modified Julian date by applying the 2400000.5 offset."
sidebar_position: 7
classification: public
status: review-required
owner: Cam Hart
keywords:
  - velox
  - scripting
  - date
  - modified-julian-date
  - conversion
  - precision
  - object-pascal
---

```Delphi
Function DateTimeToModifiedJulianDate(const AValue: TDateTime): Double
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
var
  EventTime: TDateTime;
begin
  // Use the date or time from the record being processed.
  EventTime := EncodeDate(2000, 1, 1);
  Value := DateTimeToModifiedJulianDate(EventTime);
  // Result: 51544.0
end;
```

### Usage

`DateTimeToModifiedJulianDate` converts a TDateTime value to a Modified Julian date by applying the 2400000.5 offset.

**Parameters**

| Name | Type | Description |
|---|---|---|
| `AValue` | `TDateTime`, `const` | Gregorian date/time to convert. No timezone is attached or inferred. |

**Returns**

A `Double` equal to `DateTimeToJulianDate(AValue) - 2400000.5`. MJD `0.0` corresponds to midnight at the start of 17 November 1858.

**Behaviour**

Civil midnight produces an integral Modified Julian value; later times appear as the fractional part of that day. The operation is purely numeric and leaves the input's local/UTC interpretation to the caller.

**Errors**

Valid Velox dates do not raise. Conversion errors are raised unchanged to the script.

### Additional Technical Info

`DateTimeToModifiedJulianDate` returns the Modified Julian Date (MJD) for a `TDateTime`. MJD is the ordinary Julian date minus `2400000.5`, which moves the day boundary from noon to midnight and produces smaller day numbers.

**Edge cases and quirks**

- Every Julian conversion caveat applies: no timezone conversion, floating precision limits, `Abs(Frac(AValue))` for negative dates and no local input validation.
- MJD is not a Unix timestamp. Its unit is a day and its epoch is in 1858, not 1970.
- Values derived by floating arithmetic may need tolerance-based comparison.

**Related entries**

- [`DateTimeToJulianDate`](DateTimeToJulianDate.md) returns the unmodified noon-boundary value.
- [`DateTimeToUnix`](DateTimeToUnix.md) returns seconds from the 1970 epoch instead of fractional days.

### Additional AI Info

When choosing a companion entry for `DateTimeToModifiedJulianDate`, consider [DateTimeToJulianDate](DateTimeToJulianDate.md) — converts a TDateTime value to a Julian date whose day boundary is noon.

**Result** A `Double` equal to `DateTimeToJulianDate(AValue) - 2400000.5`. MJD `0.0` corresponds to midnight at the start of 17 November 1858.

<small>Created 2026-07-15</small>
