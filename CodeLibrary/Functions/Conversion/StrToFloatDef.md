---
title: "StrToFloatDef"
description: "StrToFloatDef uses the public Velox-compatible alias to parse system-locale text as Extended, returning the supplied fallback on ordinary failure."
sidebar_position: 33
classification: public
status: review-required
owner: Cam Hart
keywords:
  - velox
  - scripting
  - conversion
  - floating-point
  - locale
  - default
---

```Delphi
function StrToFloatDef(const S: string; const Default: Extended): Extended;
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
var
  InputText: String;
begin
  // Use the text from the incoming record.
  InputText := 'not-a-number-value';
  Value := StrToFloatDef(InputText, -1.0);  // -1.0
end;
```

### Usage

`StrToFloatDef` uses the public Velox-compatible alias to parse system-locale text as Extended, returning the supplied fallback on ordinary failure.

**Parameters**

| Name | Type | Description |
|---|---|---|
| `S` | `string` | Floating text interpreted with the Windows system locale's decimal separator. |
| `Default` | `Extended` | Value returned when the complete input cannot be converted. It is returned unchanged and can itself be zero, infinity or NaN. |

**Returns**

The parsed `Extended` value on success; otherwise `Default`. The return alone cannot distinguish a successful conversion from failure when the parsed value equals the fallback.

**Errors**

Ordinary syntax, separator and range failures return `Default`. Allocation failures or other unexpected runtime exceptions are not promised to be swallowed.

**Usage notes**

Use this function when the fallback is part of the data contract. If malformed text must be logged, rejected or distinguished from a legitimate fallback value, use a try-style conversion and handle its Boolean result.

### Additional Technical Info

`StrToFloatDef` parses an `Extended` value with Velox's Windows system-locale policy and returns `Default` if parsing fails. It is the non-raising companion to [`StrToFloat`](StrToFloat.md), with the same accepted grammar and precision constraints.

**Edge cases and quirks**

- Decimal punctuation depends on the Windows system locale. Thousands separators and currency symbols remain invalid even when they are defined by that locale.
- Leading and trailing ASCII spaces are accepted for ordinary numeric forms; partial values or trailing non-space characters fail as a whole.
- Precision and finite range depend on the compiled Windows target's `Extended` representation.
- A fallback such as `0` or `-1` can also be a legitimate parsed value. The API exposes no success flag; use `vxTryStrToFloat` when the distinction is essential.

**Side effects**

None outside local format-settings construction and temporary parsing state.

**Related entries**

- [`StrToFloat`](StrToFloat.md) raises rather than returning a fallback.
- [`FloatToStr`](FloatToStr.md) converts in the other direction with Velox's system-locale settings.
- `vxTryStrToFloat` reports success separately and is documented in its own later Conversion entry.

### Additional AI Info

Choose a fallback that the destination can distinguish from a valid result. Use [StrToFloat](StrToFloat.md) when invalid input should follow the conversion-error path.

<small>Created 2026-07-15</small>
