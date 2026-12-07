---
title: "EncodeDate"
description: "Encodes validated Gregorian year, month and day fields as a midnight TDateTime value."
sidebar_position: 30
classification: public
status: review-required
owner: Cam Hart
keywords:
  - velox
  - scripting
  - date
  - encoding
  - tdatetime
  - object-pascal
---

```Delphi
function EncodeDate(Year, Month, Day: Word): TDateTime;
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
begin
  Value := EncodeDate(2028, 2, 29); // Leap-day midnight
end;
```

### Usage

`EncodeDate` encodes validated Gregorian year, month and day fields as a midnight TDateTime value.

**Parameters**

| Name | Type | Description |
|---|---|---|
| `Year` | `Word` | Gregorian year `1..9999`. |
| `Month` | `Word` | Calendar month `1..12`. |
| `Day` | `Word` | One-based day valid for the supplied month and year; February accepts 29 only in a leap year. |

**Returns**

A `TDateTime` for `00:00:00.000` at the start of the requested date. Dates before Velox's 30 December 1899 epoch have a negative whole-number representation.

**Errors**

An invalid year, month or day raises `EConvertError`.

### Additional Technical Info

`EncodeDate` constructs a `TDateTime` at midnight from calendar year, month and day fields.

**Edge cases and quirks**

- The year range is `1..9999`; year zero is not supported.
- The valid `Day` range depends on both `Month` and leap-year status. The routine does not normalise values such as day 32 into the following month.
- Midnight is a timezone-neutral encoded value. `EncodeDate` does not mean local midnight or UTC midnight until the surrounding integration assigns that interpretation.

**Related entries**

- [`EncodeDateTime`](EncodeDateTime.md) adds time fields to the date.
- [`DecodeDate`](DecodeDate.md) extracts the corresponding calendar fields.

### Additional AI Info

When invalid input is expected, look at [TryEncodeDate](TryEncodeDate.md) before choosing `EncodeDate`. The Try form lets the caller branch on success.

<small>Created 2026-07-15</small>
