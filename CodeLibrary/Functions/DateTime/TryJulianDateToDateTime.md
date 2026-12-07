---
title: "TryJulianDateToDateTime"
description: "Tries to convert an astronomical Julian date into an encoded Gregorian date and millisecond time."
sidebar_position: 153
classification: public
status: review-required
owner: Cam Hart
keywords:
  - velox
  - scripting
  - date
  - time
  - julian
  - conversion
---

```Delphi
Function TryJulianDateToDateTime(const AValue: Double;
  var ADateTime: TDateTime): Boolean
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
var
  EncodedValue: TDateTime;
begin
  if TryJulianDateToDateTime(2451545.0, EncodedValue) then
    Value := EncodedValue; // 1 January 2000 at 12:00
end;
```

### Usage

`TryJulianDateToDateTime` tries to convert an astronomical Julian date into an encoded Gregorian date and millisecond time.

**Parameters**

| Name | Type | Description |
|---|---|---|
| `AValue` | `Double`, `const` | Julian date number including its noon-based fractional day. |
| `ADateTime` | `TDateTime`, `var` | Receives the converted value when the calendar part is encodable. |

**Returns**

`True` when the derived Gregorian year/month/day can be encoded; otherwise normally `False`. Numeric and post-encode failures are not comprehensively caught.

**Behaviour**

- `2451545.0` maps to 1 January 2000 at 12:00.
- Adding `0.5` advances twelve hours to the following midnight.
- Output is an untagged calendar value; the routine does not retain an astronomical time scale such as UTC or TT.

**Errors**

Unencodable calendar fields normally return `False`.

### Additional Technical Info

`TryJulianDateToDateTime` converts an astronomical Julian date number to proleptic-Gregorian `TDateTime`. Julian integral-day boundaries occur at noon, and the conversion reduces the fractional day to millisecond resolution.

3. converts `Abs(Frac(AValue))` to a millisecond-within-day value;
5. adds the fractional milliseconds with DateUtils timestamp arithmetic.

**Edge cases and quirks**

- The result is limited by encodable years `1..9999`. An unencodable derived date normally returns `False` without assigning `ADateTime`.
- The `Try` contract covers the date-encode decision, not every floating/integer operation. NaN, infinity or extreme magnitudes can raise during `Trunc`, integer arithmetic or later timestamp increments instead of returning `False`.
- Fractional input is quantised through `MilliSecondOfTheDay`; sub-millisecond detail is lost and binary floating-point approximation applies.
- The implementation uses the absolute fractional magnitude. Negative/extreme Julian values should not be extrapolated without confirming the supported convention and range.
- Near the supported date boundaries, the subsequent 12-hour and millisecond adjustments are not wrapped in a second Boolean validation.

**Related entries**

- [`JulianDateToDateTime`](JulianDateToDateTime.md) raises a conversion exception when this routine returns `False`.
- [`TryModifiedJulianDateToDateTime`](TryModifiedJulianDateToDateTime.md) applies the Modified Julian offset first.
- [`DateTimeToJulianDate`](DateTimeToJulianDate.md) performs the inverse conversion.

### Additional AI Info

Branch on the Boolean from `TryJulianDateToDateTime` before using the output variable. Compare the failure contract with [JulianDateToDateTime](JulianDateToDateTime.md) when choosing how invalid input should be handled.

<small>Created 2026-07-15</small>
