---
title: "SetLength"
description: "Call SetLength(S, NewLength) to resize a writable AnsiString."
sidebar_position: 52
classification: public
status: review-required
owner: Cam Hart
keywords:
  - velox
  - scripting
  - string
  - length
  - intrinsic
---

```Delphi
procedure SetLength;
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
var
  S: AnsiString;
begin
  S := 'ABCDE';
  SetLength(S, 3);
  Value := S; // ABC
end;
```

### Usage

Call `SetLength(S, NewLength)` to resize a writable `AnsiString`. Shrinking removes the suffix, while zero or a negative length clears the string.

This entry does not accept the normal Unicode `String` type or dynamic arrays in Velox. Declare `AnsiString` explicitly when it is required, and use [`SetArrayLength`](../Arrays/SetArrayLength.md) for arrays.

**Effective script syntax**

```Delphi
procedure SetLength(var S; NewLength: Integer);
```

**Parameters**

| Parameter | Meaning |
|---|---|
| `S` | Mutable `var` argument. Runtime selector 14 accepts only the Velox scripting `btString` base type, represented by `AnsiString` in the current Velox build. An ordinary `String` has base type `btUnicodeString` and is rejected. |
| `NewLength` | Requested signed length. Zero or a negative value clears the current ANSI string in Velox. |

**Behavior**

- Shrinking preserves positions `1..NewLength` and discards the suffix.
- Setting the same length leaves the string unchanged.
- Clearing releases the managed string reference.
- Extending preserves the old prefix, but the newly allocated tail does not have a documented content contract. Assign every new position before reading or exposing it.
- Managed-string copy-on-write semantics prevent an ordinary shared string reference from being unintentionally resized as the same storage.

### Additional Technical Info

`SetLength` changes the length of a mutable script `AnsiString`. The generated Code Library declaration is incomplete: the modified Velox Scripting compiler creates the required parameters programmatically. In the current Velox build, an ordinary script `String` is `UnicodeString` and fails this entry's runtime type check.

**Important limitations**

- Despite the untyped compiler-injected first parameter, this runtime entry is ANSI-string-only. Dynamic arrays use [`SetArrayLength`](../Arrays/SetArrayLength.md); passing an array or other base type fails the runtime type check.
- The wrapper does not dispatch `WideString` or `UnicodeString` actual types as the modified `Length` function does. This includes the normal `String` type in the current build. Declare `AnsiString` explicitly when this intrinsic is required, and account for code-page conversion.
- `S` must be a writable variable, not a literal, constant or expression.
- Very large lengths can raise integer-overflow or memory-allocation exceptions.
- A string extended with NUL/unspecified tail data can behave differently in pointer-based helpers even though `Length` reports the full allocation.

### Additional AI Info

For a worked use of `SetLength` inside another operation, see the example for [Zip](../Compression/Zip.md).

<small>Created 2026-07-15</small>
