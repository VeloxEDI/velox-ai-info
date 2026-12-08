---
title: "RoundAs"
description: "Dispatches to one of three named Velox rounding algorithms or returns the input unchanged for any other token."
sidebar_position: 20
classification: public
status: review-required
owner: Cam Hart
keywords:
  - velox
  - scripting
  - numeric
  - rounding
  - dispatch
---

```Delphi
function RoundAs(const aRountType: string; aValue: Extended; aDP: Integer): Extended;
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
begin
  Value := RoundAs('ROUND2BR', 12.25, 1); // normally 12.2
end;
```

### Usage

`RoundAs` selects one of three named Velox rounding methods or returns the input unchanged for any other token.

**Parameters**

| Name | Type | Description |
|---|---|---|
| `aRountType` | `string`, `const` | Selector. Recognized after upper-casing as exactly `ROUND2UP`, `ROUND2BR` or `ROUND2`. |
| `aValue` | `Extended` | Value passed to the selected helper or returned unchanged. |
| `aDP` | `Integer` | Decimal-place argument passed through unchanged. |

**Selection guidance**

Validate configuration tokens against the three exact names before calling. For a fixed design-time policy, calling the selected helper directly is clearer and avoids silent fallback.

### Additional Technical Info

`RoundAs` selects one of the three Velox rounding helpers by an ASCII token. Comparison is case-insensitive through `UpperCase`, but no trim is performed. Any unrecognized token silently returns `aValue` unchanged.

The public parameter name contains the source typo `aRountType`; scripts must follow the positional/type contract and documentation should preserve that spelling.

**Returns and dispatch table**

| Selector after `UpperCase` | Operation |
|---|---|
| `ROUND2UP` | [`Round2Up(aValue, aDP)`](Round2Up.md) |
| `ROUND2BR` | [`Round2BR(aValue, aDP)`](Round2BR.md) |
| `ROUND2` | [`Round2(aValue, aDP)`](Round2.md) |
| anything else | `aValue` unchanged |

`' ROUND2BR'`, `'ROUND2BR '` and an empty string all take the silent unchanged fallback.
- The function evaluates all three arguments before dispatch, as with any normal Pascal function call.
- An unknown selector avoids all helper arithmetic and returns the original bits/value, including NaN/infinity.

**Side effects**

The function and its three targets have no intended external side effect. Exceptions from token conversion or a selected algorithm propagate.

**Related entries**

- [`Round`](Round.md) is the Velox Scripting whole-number operation and is not selectable here.

### Additional AI Info

When choosing a companion entry for `RoundAs`, consider [Round2Up](Round2Up.md) — rounds decimal text at a requested place with midpoint values away from zero before reparsing it.

Validate configuration tokens against the three exact names before calling. For a fixed design-time policy, calling the selected helper directly is clearer and avoids silent fallback.

<small>Created 2026-07-15</small>
