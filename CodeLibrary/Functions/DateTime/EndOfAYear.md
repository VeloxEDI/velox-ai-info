---
title: "EndOfAYear"
description: "Returns the final millisecond of 31 December in a supplied valid calendar year."
sidebar_position: 40
classification: public
status: review-required
owner: Cam Hart
keywords:
  - velox
  - scripting
  - date
  - year
  - boundary
  - milliseconds
---

```Delphi
Function EndOfAYear(const AYear: Word): TDateTime
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
begin
  Value := EndOfAYear(2026); // 2026-12-31 23:59:59.999
end;
```

### Usage

`EndOfAYear` returns the final millisecond of 31 December in a supplied valid calendar year.

**Parameters**

| Name | Type | Description |
|---|---|---|
| `AYear` | `Word`, `const` | Gregorian year `1..9999`. |

**Returns**

31 December of `AYear` at `23:59:59.999`.

**Important usage notes**

- The function uses a calendar year, not an ISO week-numbering year.
- The output is the last representable millisecond. Prefer an exclusive `StartOfAYear(AYear + 1)`-style boundary in systems that store greater-than-millisecond precision.
- Year zero and years after 9999 are unsupported.
- No timezone is attached or converted.

**Errors**

An out-of-range year raises `EConvertError` through [`EncodeDate`](EncodeDate.md).

### Additional Technical Info

`EndOfAYear` constructs the final millisecond of the supplied Gregorian calendar year.

**Related entries**

- [`EndOfTheYear`](EndOfTheYear.md) derives the year from an existing value.
- [`EndOfAMonth`](EndOfAMonth.md) returns a month boundary.

### Additional AI Info

For an inclusive year filter, use the final timestamp returned here. If the database uses an exclusive upper bound, use the start of the next year instead. Check a record exactly at that next boundary.

<small>Created 2026-07-15</small>
