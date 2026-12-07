---
title: "Int64ToStr"
description: "Formats a signed 64-bit integer as decimal text through standard runtime dispatch."
sidebar_position: 9
classification: public
status: review-required
owner: Cam Hart
keywords:
  - velox
  - scripting
  - conversion
  - int64
  - decimal
  - pascalscript
---

```Delphi
function Int64ToStr(I: Int64): String;
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
begin
  Value := Int64ToStr(-1234567890);  // '-1234567890'
end;
```

### Usage

**Parameters**

| Name | Type | Description |
|---|---|---|
| `I` | `Int64` | Any value in the signed 64-bit range. |

**Returns**

Only the decimal digits required to represent the magnitude, with a leading ASCII minus sign for negative values. No plus sign, padding, thousands separator or locale-specific digit grouping is added.

**Errors**

Every valid `Int64` itself has a representation.

**Usage notes**

Use this name when the 64-bit intent is useful to a reader. Use [`IntToStr`](IntToStr.md) where existing script conventions prefer it; current Velox accepts an `Int64` there as well.

### Additional Technical Info

`Int64ToStr` returns the base-10 text for a signed 64-bit integer.

The modified Velox Scripting compiler registers this standard declaration when `Int64` support is enabled.

selected overload handles the full signed range, including `-9223372036854775808`, without first requiring that value to be represented as a positive `Int64`.

**Edge cases and quirks**

- Zero returns `0`; positive values have no leading plus sign.
- The result is locale-independent and has no grouping separators.
- `Int64ToStr` and [`IntToStr`](IntToStr.md) currently produce identical text for the same script value. They remain distinct Velox Scripting standard names and runtime dispatch cases.
- The symbol would be unavailable in a Velox Scripting build compiled with `PS_NOINT64`; that option is not enabled in the reviewed Velox build.

### Additional AI Info

Check a normal input and this documented boundary before mapping the result of `Int64ToStr`. Zero returns `0`; positive values have no leading plus sign.

<small>Created 2026-07-15</small>
