---
title: Integer
description: "Stores Velox scripting's fixed signed 32-bit LongInt-compatible value rather than a platform-sized integer."
sidebar_position: 9
classification: public
status: review-required
owner: Cam Hart
keywords: [velox, scripting, type, integer, signed, 32-bit, longint]
---

```Delphi
Integer = LongInt
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
var
  Count: Integer;
begin
  // Increase the item count and return the new count.
  Count := 2;
  Count := Count + 1;
  Value := Count;
end;
```

### Usage

Stores Velox scripting's fixed signed 32-bit LongInt-compatible value rather than a platform-sized integer.

### Additional Technical Info

`Integer` is a public copy of hidden `LongInt` base type (`btS32`). It is always signed 32-bit with range `-2,147,483,648..2,147,483,647`, including in Win64 Velox.

Use Integer for ordinary counts and APIs explicitly declared with Integer. Use [`Int64`](Int64.md) for larger stable values and [`NativeInt`](NativeInt.md) only for pointer-sized native contracts.

Validate array/list indexes before use: the type can represent negative values even when the API requires zero-based nonnegative indexes. Also validate counts/lengths before allocation or I/O.

Converting from Cardinal, Int64, UInt64, NativeInt, TDateTime serials or Variant can exceed the range. Do not assume an implicit conversion will safely clamp or reject it; validate first.

### Additional AI Info

For a real script declaration that uses `Integer`, start with [Power](../../Functions/Math/Power.md), [PosEx](../../Functions/String/PosEx.md). Match the parameter or result type there before choosing a conversion or assigning a literal.

<small>Created 2026-07-15</small>
