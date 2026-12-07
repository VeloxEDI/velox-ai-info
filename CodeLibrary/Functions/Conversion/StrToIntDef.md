---
title: "StrToIntDef"
description: "StrToIntDef parses a signed LongInt through Velox scripting, returning a supplied value when parsing fails."
sidebar_position: 37
classification: public
status: review-required
owner: Cam Hart
keywords:
  - velox
  - scripting
  - conversion
  - integer
  - pascalscript
  - default
---

```Delphi
function StrToIntDef(S: string; def: LongInt): LongInt;
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
var
  InputText: String;
begin
  // Use the text from the incoming record.
  InputText := 'not-an-integer';
  Value := StrToIntDef(InputText, 0);  // 0
end;
```

### Usage

`StrToIntDef` parses a signed LongInt through Velox scripting, returning a supplied value when parsing fails.

**Parameters**

| Name | Type | Description |
|---|---|---|
| `S` | `string` | Signed integer text for a `LongInt` destination. The Velox `Val` Velox accepts decimal and `$`/`0x` hexadecimal forms. |
| `def` | `LongInt` | Value returned whenever `Val` reports invalid syntax, a partial token or a value outside the 32-bit destination. |

**Returns**

The parsed value in `-2147483648..2147483647`, or `def` on conversion failure.

**Errors**

Ordinary conversion errors return `def`.

**Usage notes**

This is the safer 32-bit choice when a fallback is acceptable and is the conversion used in existing Velox scripting guidance. Use [`StrToInt64Def`](StrToInt64Def.md) when values can exceed the `LongInt` range.

### Additional Technical Info

`StrToIntDef` parses a signed 32-bit `LongInt` and returns the caller's `def` value for invalid or out-of-range input.

It returns `def` whenever `Val` reports a non-zero error position.

**Edge cases and quirks**

- `def` is returned for syntax errors and 32-bit range errors alike; the `Val` error position is discarded.
- A valid input equal to `def` is indistinguishable from failed conversion.
- Integer parsing is locale-independent and rejects decimal/grouping separators and currency symbols.
- Parsing does not accept a valid prefix and ignore trailing junk; the complete token must convert.
- Velox documents decimal, `$` hexadecimal and `0x` hexadecimal forms.
- The declaration uses `LongInt`, which is explicitly 32-bit in the reviewed runtime even on a 64-bit host.

**Related entries**

- [`StrToInt`](StrToInt.md) hard-codes `-1` as its failure sentinel.
- [`StrToInt64Def`](StrToInt64Def.md) provides the signed 64-bit equivalent.
- [`StrToUInt64Def`](StrToUInt64Def.md) parses unsigned 64-bit values.

### Additional AI Info

Choose a fallback that the destination can distinguish from a valid result. Use [StrToInt](StrToInt.md) when invalid input should follow the conversion-error path.

<small>Created 2026-07-15</small>
