---
title: "IntToStr"
description: "Formats the script runtime's signed Int64 value as decimal text."
sidebar_position: 13
classification: public
status: review-required
owner: Cam Hart
keywords:
  - velox
  - scripting
  - conversion
  - integer
  - decimal
  - pascalscript
---

```Delphi
function IntToStr(I: Int64): String;
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
begin
  Value := IntToStr(-1234567890);  // '-1234567890'
end;
```

### Usage

`IntToStr` formats Velox's signed Int64 value as decimal text.

**Parameters**

| Name | Type | Description |
|---|---|---|
| `I` | `Int64` | Signed 64-bit value to format. Smaller integer types are converted by the script call rules. |

**Returns**

Only the decimal digits required to represent the magnitude, with a leading ASCII minus sign for a negative value. There is no plus sign, leading padding, thousands separator or locale-specific formatting.

**Errors**

Every valid `Int64` itself has a representation.

**Usage notes**

Use this function for stable machine-readable decimal integer text. If the receiving field requires padding or a sign for positive values, apply that separate format contract explicitly rather than expecting `IntToStr` to do it.

### Additional Technical Info

`IntToStr` returns the base-10 text for a signed integer. In the current Velox script build its declaration accepts `Int64`, so the full signed 64-bit range is supported despite the shorter function name.

terminal handles the complete signed range, including the minimum `Int64` value.

**Edge cases and quirks**

- Zero returns `0`; positive values have no `+` prefix.
- Output is locale-independent and contains no grouping separators.
- The current [`Int64ToStr`](Int64ToStr.md) standard function selects a separate Velox Scripting dispatch case but the same `Int64` formatter, so its output is identical.
- In a Velox Scripting build compiled without `Int64` support, the installed declaration and runtime argument width would differ. That is not the reviewed Velox configuration.

**Related entries**

- [`Int64ToStr`](Int64ToStr.md) is the explicit 64-bit alias in the current Velox Scripting runtime.
- [`IntToHex`](IntToHex.md) returns uppercase hexadecimal bit-pattern text.
- [`FloatToStr`](FloatToStr.md) has locale and precision behaviour that does not apply here.

### Additional AI Info

For a worked use of `IntToStr` inside another operation, see the example for [I1220](../../Constants/Velox/I1220.md).

Use this function for stable machine-readable decimal integer text. If the receiving field requires padding or a sign for positive values, apply that separate format contract explicitly rather than expecting `IntToStr` to do it.

<small>Created 2026-07-15</small>
