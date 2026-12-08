---
title: "DateToStr"
description: "DateToStr formats the date portion of a TDateTime value with the process-wide Velox short-date settings."
sidebar_position: 9
classification: public
status: review-required
owner: Cam Hart
keywords:
  - velox
  - scripting
  - date
  - formatting
  - locale
  - global-state
  - object-pascal
---

```Delphi
function DateToStr(D: TDateTime): string;
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
var
  EventTime: TDateTime;
begin
  // Use the date or time from the record being processed.
  EventTime := EncodeDate(2026, 7, 18);
  Value := DateToStr(EventTime);
  // Exact text depends on the Velox process format settings.
end;
```

### Usage

`DateToStr` formats the date portion of a TDateTime value with the process-wide Velox short-date settings.

**Parameters**

| Name | Type | Description |
|---|---|---|
| `D` | `TDateTime` | Value whose date portion is formatted. Its time is ignored by the short-date pattern. |

**Returns**

A locale-sensitive `string` produced from the current global `FormatSettings.ShortDateFormat`, its date separator and any names referenced by that pattern.

**Behaviour**

The result follows the Velox process's active Velox format settings. Numeric field order, separator, leading zeros and textual month/day elements can differ between hosts or after the process settings change.

**Errors**

Valid dates normally format without exception.

**Usage notes**

Do not parse this output elsewhere unless both sides deliberately share the same locale contract. An explicit numeric format is safer for machine-to-machine values.

### Additional Technical Info

`DateToStr` formats the calendar-date portion of a `TDateTime` using process-wide short-date format settings. It is appropriate for locale-facing display, not for a stable interchange format.

**Edge cases and quirks**

- The function is locale-sensitive and therefore unsuitable as a canonical file, database, API or EDI date representation unless the receiving contract explicitly requires that same format.
- The time component does not appear in the result and no timezone conversion occurs before formatting.
- A value of `0.0` formats as the valid Velox epoch date (30 December 1899), not as blank or failure.

**Side effects**

No state is changed. The function reads process-wide mutable format state.

**Related entries**

- [`Date`](Date.md) obtains the current local date before formatting.
- [`DateOf`](DateOf.md) removes time without converting the value to text.

### Additional AI Info

For a worked use of `DateToStr` inside another operation, see the example for [Date](Date.md).

**Result** A locale-sensitive `string` produced from the current global `FormatSettings.ShortDateFormat`, its date separator and any names referenced by that pattern.

<small>Created 2026-07-15</small>
