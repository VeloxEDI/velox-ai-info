---
title: "StrToInt64Def"
description: "Parses text as a signed 64-bit integer, returning a supplied value on failure."
sidebar_position: 36
classification: public
status: review-required
owner: Cam Hart
keywords:
  - velox
  - scripting
  - conversion
  - integer
  - int64
  - default
---

```Delphi
function StrToInt64Def(S: string; def: Int64): Int64;
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
var
  InputText: String;
begin
  // Use the text from the incoming record.
  InputText := 'missing';
  Value := StrToInt64Def(InputText, 0);  // 0
end;
```

### Usage

`StrToInt64Def` parses text as a signed 64-bit integer, returning a supplied value on failure.

**Parameters**

| Name | Type | Description |
|---|---|---|
| `S` | `string` | Signed decimal or `$`/`0x` hexadecimal integer text for an `Int64` destination. |
| `def` | `Int64` | Value returned when `S` is syntactically invalid, partially valid or out of range. |

**Returns**

The parsed signed 64-bit value, or `def` after a conversion failure. A return equal to `def` does not indicate which path was taken.

**Errors**

Normal `Val` conversion failures return `def`.

**Usage notes**

Choose `def` outside the valid business domain where possible, even though every `Int64` remains syntactically convertible. If the application must distinguish invalid text from that sentinel, validate separately rather than comparing only the return.

### Additional Technical Info

`StrToInt64Def` parses signed decimal or hexadecimal text into `Int64`, returning `def` when conversion fails. It shares [`StrToInt64`](StrToInt64.md)'s parser and range but suppresses its ordinary conversion exception.

**Edge cases and quirks**

- The fallback covers both malformed input and signed 64-bit overflow/underflow.
- Decimal points, grouping characters and partially valid tokens fail as a whole.
- hexadecimal form is bit-pattern oriented for the signed destination. High-bit-set 16-digit values can produce negative results rather than the fallback; more than 16 hexadecimal digits fail.
- `def` can equal a legitimately parsed value. This API deliberately provides no success flag.
- The function is present in the current Velox build because Velox Scripting 64-bit integer support is enabled.

**Related entries**

- [`StrToInt64`](StrToInt64.md) raises on the same conversion failures.
- [`StrToIntDef`](StrToIntDef.md) provides a 32-bit fallback conversion.
- [`StrToUInt64Def`](StrToUInt64Def.md) covers the unsigned 64-bit range.

### Additional AI Info

Choose a fallback that the destination can distinguish from a valid result. Use [StrToInt64](StrToInt64.md) when invalid input should follow the conversion-error path.

<small>Created 2026-07-15</small>
