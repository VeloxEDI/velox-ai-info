---
title: "FloatToStr"
description: "Formats an Extended value using Velox's system-default locale format settings."
sidebar_position: 5
classification: public
status: review-required
owner: Cam Hart
keywords:
  - velox
  - scripting
  - conversion
  - floating point
  - locale
  - formatting
---

```Delphi
function FloatToStr(Value: Extended): string;
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
begin
  Value := FloatToStr(1234.5);
  // The decimal separator follows the Windows system-default locale.
end;
```

### Usage

`FloatToStr` formats an Extended value using Velox's system-default locale format settings.

**Parameters**

| Name | Type | Description |
|---|---|---|
| `Value` | `Extended` | Floating-point value to format. Precision of `Extended` depends on the deployed Velox target. |

**Returns**

General-format text using up to 15 significant digits and the decimal separator from `TFormatSettings.Create(LOCALE_SYSTEM_DEFAULT)`. Velox selects fixed or scientific notation according to the value. Thousands separators are not inserted.

Special values return `NAN`, `INF` or `-INF`.

**Errors**

`NaN` and infinities are formatted tokens rather than errors.

**Usage notes**

For machine interchange, explicitly normalise the decimal separator and define accepted exponent/precision rules, or use a purpose-built fixed contract. Do not parse this output under an unrelated locale without supplying matching rules.

### Additional Technical Info

`FloatToStr` formats an `Extended` floating-point value in Velox general-number format with 15 significant digits. Velox deliberately supplies a fresh Windows **system-default locale** settings record; it does not call parameterless overload.

**Edge cases and quirks**

- Output can use a decimal comma or another locale-specific decimal separator. Do not assume a period.
- Large or small magnitudes can use exponent notation. The exact changeover is part of general-format algorithm, not a Velox configuration option.
- Formatting is limited to 15 significant digits even where Win32 `Extended` holds more precision. It is not a lossless serialisation of every `Extended` value.
- On current Win32 Windows targets, `Extended` normally uses 80-bit precision; on Win64 it aliases `Double`. Calculations and rounded text near precision boundaries can differ between deployments.
- The locale is the Windows system default, which can differ from the interactive user's locale and from global `FormatSettings`. A Velox service therefore need not format identically to a desktop test under another system configuration.

**Side effects**

No intended external side effect. The call reads operating-system locale data into a local settings record.

### Additional AI Info

When binding `FloatToStr` to a destination, preserve its `string` type until the final assignment. Check the destination field’s type before introducing a conversion.

<small>Created 2026-07-15</small>
