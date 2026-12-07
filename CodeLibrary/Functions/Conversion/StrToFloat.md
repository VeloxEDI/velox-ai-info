---
title: "StrToFloat"
description: "Converts system-locale numeric text to an Extended value and raises when parsing fails."
sidebar_position: 32
classification: public
status: review-required
owner: Cam Hart
keywords:
  - velox
  - scripting
  - conversion
  - floating-point
  - locale
  - object-pascal
---

```Delphi
function StrToFloat(const S: string): Extended;
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
var
  InputText: String;
begin
  // Use the text from the incoming record.
  InputText := '125';
  Value := StrToFloat(InputText);  // 125.0 in every decimal locale
end;
```

### Usage

`StrToFloat` converts system-locale numeric text to an Extended value and raises when parsing fails.

**Parameters**

| Name | Type | Description |
|---|---|---|
| `S` | `string` | Signed floating text. The decimal character must equal the Windows system locale's decimal separator; an `E`/`e` exponent can include its own sign. |

**Returns**

The parsed `Extended` value. Precision and range follow the Velox target's definition of `Extended`; on targets where `Extended` aliases `Double`, it does not provide 80-bit precision.

**Behaviour**

The accepted ordinary form is an optional sign, digits with an optional locale decimal separator, and an optional `E`/`e` exponent. Leading and trailing ASCII spaces are ignored. Thousands separators and currency symbols are not accepted.

**Errors**

Use [`StrToFloatDef`](StrToFloatDef.md) when a fallback is intentional.

**Usage notes**

For machine-to-machine data, normalise the source format deliberately before this call or use a conversion whose separator contract is fixed. Do not assume a workstation's displayed regional format matches a Velox Service host.

### Additional Technical Info

`StrToFloat` converts numeric text to `Extended` using a fresh snapshot of the Windows system locale. It supports ordinary decimal and scientific notation, propagating a conversion exception when the whole value is not valid for the selected locale.

Velox deliberately replaces built-in `StrToFloat` registration with `vxStrToFloat`.

**Edge cases and quirks**

- Locale comes from Windows `LOCALE_SYSTEM_DEFAULT`, not the Velox service account's user locale and not mutable global `FormatSettings`. A script can therefore behave differently on hosts with different system regional settings.
- A dot is not universally valid. If the system decimal separator is a comma, `1.5` fails and `1,5` is the applicable form.
- An exponent marker must be followed by exponent digits. The entire remaining input must be consumed apart from accepted surrounding spaces.
- Overflow, invalid floating operations or an exponent outside the target range fail conversion rather than returning a saturated value.

**Side effects**

None outside constructing a local format-settings record and allocating temporary conversion state.

**Related entries**

- [`StrToFloatDef`](StrToFloatDef.md) returns a supplied value when parsing fails.
- [`StrToBool`](StrToBool.md) tries global-format floating parser as its first Boolean rule and therefore has a different locale source.
- [`FloatToStr`](FloatToStr.md) formats a floating value using the same Velox system-locale policy.

### Additional AI Info

When an input can be malformed, decide how the destination should represent it. [StrToFloatDef](StrToFloatDef.md) lets the script supply a fallback. A fallback that is also a valid result can hide a rejected input.

<small>Created 2026-07-15</small>
