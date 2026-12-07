---
title: Int64
description: Stores a fixed signed 64-bit integer from -9,223,372,036,854,775,808 through 9,223,372,036,854,775,807.
sidebar_position: 8
classification: public
status: review-required
owner: Cam Hart
keywords: [velox, scripting, type, int64, signed, 64-bit, range]
---

```Delphi
Int64
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
var
  Delta: Int64;
  Total: Int64;
begin
  // Add a signed count to the running total.
  Delta := 2;
  Total := 0;
  Total := Total + Delta;
  Value := Total;
end;
```

### Usage

`Int64` stores a fixed signed 64-bit integer from -9,223,372,036,854,775,808 through 9,223,372,036,854,775,807.

### Additional Technical Info

`Int64` is Velox Scripting base type `btS64`: a fixed signed 64-bit integer with range `-9,223,372,036,854,775,808..9,223,372,036,854,775,807` on both Win32 and Win64 Velox.

Use it for large signed counts, offsets and identifiers whose contract is explicitly 64-bit. It is distinct from [`NativeInt`](NativeInt.md), whose width follows the executable architecture.

Validate before narrowing to [`Integer`](Integer.md), a LongInt property or an API declaration that accidentally exposes only 32 bits. Several class member pages document native Int64 values bound to narrower script types; the called declaration controls the real boundary.

Many JavaScript/JSON consumers preserve integers exactly only through `2^53 - 1`. Serialize larger values as documented decimal strings when exact interchange matters. Database schemas and Variants must also support signed 64-bit without conversion to Double.

Arithmetic can exceed the range. Do not depend on overflow checks or wrapping; test bounds before operations involving untrusted values.

### Additional AI Info

For a real script declaration that uses `Int64`, start with [Low](../../Functions/Numeric/Low.md), [High](../../Functions/Numeric/High.md). Match the parameter or result type there before choosing a conversion or assigning a literal.

<small>Created 2026-07-15</small>
