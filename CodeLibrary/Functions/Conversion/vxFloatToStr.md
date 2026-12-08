---
title: "vxFloatToStr"
description: "Formats an Extended value as text with Windows system-locale settings."
sidebar_position: 45
classification: public
status: review-required
owner: Cam Hart
keywords:
  - velox
  - scripting
  - conversion
  - floating-point
  - formatting
  - locale
  - object-pascal
---

```Delphi
function vxFloatToStr(Value: Extended): string;
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
var
  Reading: Extended;
begin
  // VxFloatToStr formats an Extended value as text with Windows system-locale settings.
  Reading := 125.5;
  Value := vxFloatToStr(Reading);
end;
```

### Usage

`vxFloatToStr` formats an Extended value as text with Windows system-locale settings.

**Parameters**

| Name | Type | Description |
|---|---|---|
| `Value` | `Extended` | Floating-point value to format. Actual precision and range depend on the Velox target. |

**Returns**

General-format numeric text with up to 15 significant digits. The result uses fixed notation when appropriate and scientific notation for sufficiently small or large magnitudes.

**Behaviour**

Ordinary finite values use the Windows system decimal separator and never use a thousands separator. Scientific output uses `E` and an exponent sign only when required by Velox's general-format rules.

**Errors**

Normal finite and special `Extended` values are formatable.

**Usage notes**

Use an explicit mask when an integration contract requires a fixed decimal point, exact scale or prohibited exponent notation. General-format output is best treated as human-readable, locale-sensitive numeric text.

### Additional Technical Info

`vxFloatToStr` converts an `Extended` value to Velox general-format text with 15 significant digits and a fresh Windows system-locale settings record. It is the implementation behind both the script names `vxFloatToStr` and [`FloatToStr`](FloatToStr.md).

Its decimal character follows the host system locale.

**Edge cases and quirks**

- The terminal emits `NAN`, `INF` and `-INF` for the corresponding special floating values.
- Fifteen significant output digits can lose information from an 80-bit `Extended`. On targets where `Extended` aliases `Double`, the input itself has Double precision; scripts should not assume identical least-significant digits across build targets.
- General formatting chooses fixed or scientific notation from the decimal exponent and the 15-digit precision. In the installed RTL implementation, exponents greater than 15 or less than -3 select scientific notation; callers should not treat this as a fixed-decimal report formatter.
- Locale is the Windows system default, not a user's display preference and not mutable global `FormatSettings`. Output can differ between Velox hosts.
- The unprefixed [`FloatToStr`](FloatToStr.md) is an exact scripting alias in the current registration. There is no semantic reason to call one name over the other.

**Side effects**

The call creates local settings and allocates the result string but does not mutate script or product state.

Explicit local settings avoid races on global format record; a system-locale change can affect a subsequent call.

**Related entries**

- [`FloatToStr`](FloatToStr.md) is registered to this exact implementation.
- [`vxStrToFloat`](vxStrToFloat.md) parses the corresponding system-locale decimal/scientific grammar.
- [`vxCurrToStr`](vxCurrToStr.md) formats fixed-point `Currency` without reducing it to floating point.

### Additional AI Info

When choosing a companion entry for `vxFloatToStr`, consider [FloatToStr](FloatToStr.md) — formats an Extended value using Velox's system-default locale format settings.

Use an explicit mask when an integration contract requires a fixed decimal point, exact scale or prohibited exponent notation. General-format output is best treated as human-readable, locale-sensitive numeric text.

<small>Created 2026-07-15</small>
