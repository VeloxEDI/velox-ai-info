---
title: "VarToDateTime"
description: "VarToDateTime converts a Variant to a Velox TDateTime using type-specific and host-locale rules."
sidebar_position: 8
classification: public
status: review-required
owner: Cam Hart
keywords:
  - velox
  - scripting
  - variant
  - datetime
  - conversion
  - locale
---

```Delphi
Function VarToDateTime(const V : Variant) : TDateTime
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
var
  Candidate: Variant;
begin
  // VarToDateTime converts a Variant to a Velox TDateTime using type-specific and host-locale rules.
  Candidate := EncodeDate(2026, 7, 19);
  Value := VarToDateTime(Candidate);
end;
```

### Usage

`VarToDateTime` converts a Variant to a Velox TDateTime using type-specific and host-locale rules.

**Parameters and result**

| Item | Type | Description |
|---|---|---|
| `V` | `Variant` (`const`) | Date/time, numeric, textual, Boolean, interface or custom Variant to convert. |
| Result | `TDateTime` | Velox date/time serial: the integral part represents days relative to the Velox epoch and the fractional part represents time of day. No time-zone identity is carried. |

**Errors**

Unsupported types, invalid text, strict Null conversion, out-of-range Automation dates and failed custom/interface conversions raise `EVariantError` items. There is no fallback parameter and no Boolean success result.

### Additional Technical Info

`VarToDateTime` converts `V` to a `TDateTime` value. The conversion path depends on the Variant's stored type: date Variants are returned directly, integers are treated as date serials, and text or other Automation types use locale-sensitive conversion.

It avoids a locale-dependent date literal.

- `varDate` returns its stored `TDateTime` directly.
- Empty/`varEmpty` returns `0`.
- Text is first passed to the operating-system Variant date parser with the user-default locale. If that reports a type mismatch, Velox tries its current date parser and then its current floating parser.
- Interface, custom and by-reference Variant types use their supported Velox Variant conversion path.

**Edge cases and quirks**

- `0` is a valid `TDateTime` value representing the epoch, not a conversion-failure sentinel.
- Null normally raises under default strict Null-conversion policy. If host code disables `NullStrictConvert`, Null converts to `0`. Test with [`VarIsNull`](VarIsNull.md) when this distinction matters.
- Boolean values are converted numerically. `WordBool` true is normally `-1`, so Boolean-to-date conversion is legal but rarely meaningful.
- Numeric input is a serial value, not a Unix timestamp, YYYYMMDD number or duration. Convert those representations explicitly.
- Text acceptance and day/month order depend on the Velox process host's Windows user locale and format settings. A string accepted on one server may be rejected or interpreted differently on another.
- Numeric text can be accepted by the final floating fallback and treated as a date serial.
- `TDateTime` is a floating representation with no time-zone or daylight-saving metadata. This function does not parse or normalise an offset into a zoned instant.

**Related entries**

- [`VarAsType`](VarAsType.md) with `varDate` returns a date-typed Variant rather than a `TDateTime` result.
- [`VarIsNull`](VarIsNull.md) lets a script define its own Null rule before conversion.
- Date/time conversion functions provide alternatives when the input format is known and should not depend on Variant coercion.

### Additional AI Info

When choosing a companion entry for `VarToDateTime`, consider [VarIsNull](VarIsNull.md) — tests whether a Variant contains exactly the explicit Null state.

<small>Created 2026-07-15</small>
