---
title: "StrToInt"
description: "StrToInt parses a signed LongInt through Velox scripting, returning -1 when the text is invalid."
sidebar_position: 34
classification: public
status: review-required
owner: Cam Hart
keywords:
  - velox
  - scripting
  - conversion
  - integer
  - pascalscript
  - sentinel
---

```Delphi
function StrToInt(S: string): LongInt;
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
var
  InputText: String;
begin
  // Use the text from the incoming record.
  InputText := '2048';
  Value := StrToInt(InputText);  // 2048
end;
```

### Usage

`StrToInt` parses a signed LongInt through Velox scripting, returning -1 when the text is invalid.

**Parameters**

| Name | Type | Description |
|---|---|---|
| `S` | `string` | Text for a signed 32-bit integer. Velox `Val` accepts signed decimal and the `$` or `0x` hexadecimal prefixes; decimal and thousands separators are not valid for an integer destination. |

**Returns**

The parsed value in the `LongInt` range `-2147483648..2147483647`. It returns the sentinel `-1` whenever `Val` reports an error.

**Errors**

Conversion errors are swallowed and represented as `-1`. Other failures, such as allocation/runtime faults while moving the script string, are not part of that sentinel contract.

**Usage notes**

Prefer [`StrToIntDef`](StrToIntDef.md) with a domain-impossible fallback when validation is required. Even then, the fallback can collide with valid data if chosen from the accepted range. Use [`StrToInt64`](StrToInt64.md) when 64-bit range and exception-based failure are required.

### Additional Technical Info

`StrToInt` parses a signed 32-bit `LongInt` with Pascal's intrinsic `Val` conversion.

A zero error position returns the parsed value; any non-zero error position is discarded and replaced by `-1`.

**Edge cases and quirks**

- `-1` is both a valid parsed value and the failure sentinel. The caller cannot distinguish `StrToInt('-1')` from `StrToInt('invalid')` by examining the result.
- Overflow and underflow are treated like syntax errors and also return `-1`.
- Parsing is whole-value: a valid numeric prefix followed by an invalid character does not return the prefix.
- Integer parsing is locale-independent. Decimal points, grouping characters and currency symbols are errors.
- The `Val` terminal documents decimal plus `$` and `0x` hexadecimal forms.
- Hexadecimal input is converted into the 32-bit destination's representation. Use explicit range-aware logic when a text protocol defines unsigned values.

**Related entries**

- [`StrToIntDef`](StrToIntDef.md) lets the caller choose the failure value.
- [`StrToUInt64`](StrToUInt64.md) parses the unsigned 64-bit range.

### Additional AI Info

When an input can be malformed, decide how the destination should represent it. [StrToIntDef](StrToIntDef.md) lets the script supply a fallback. A fallback that is also a valid result can hide a rejected input.

<small>Created 2026-07-15</small>
