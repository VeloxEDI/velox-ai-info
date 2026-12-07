---
title: Char
description: "Stores one Velox scripting 8-bit AnsiChar code unit, not one Unicode character from the script String type."
sidebar_position: 4
classification: public
status: review-required
owner: Cam Hart
keywords: [velox, scripting, type, char, ansichar, unicode, narrowing]
---

```Delphi
Char
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
var
  Delimiter: Char;
begin
  // Stores one Velox scripting 8-bit AnsiChar code unit, not one Unicode character from the script String type.
  Delimiter := ',';
  Value := Delimiter;
end;
```

### Usage

Stores one Velox scripting 8-bit AnsiChar code unit, not one Unicode character from the script String type.

### Additional Technical Info

In the current Velox script compiler, public `Char` maps to internal `btChar`, backed by `AnsiChar`. It stores one 8-bit code unit with ordinal `0..255`.

A String can therefore contain text that a public Char variable cannot represent.

Use Char for ASCII delimiters, tokens and protocol markers. For arbitrary user text, keep values as String. A Unicode String position is a UTF-16 code unit; copying it into Char can narrow or depend on conversion behavior for values above 255. A supplementary Unicode character is two UTF-16 code units and cannot fit in one Char.

Char is also distinct from [`Byte`](Byte.md): both occupy one byte internally, but Char participates in character/string operations while Byte is numeric/binary. Do not use either as a promise that data is valid UTF-8.

### Additional AI Info

For a real script declaration that uses `Char`, start with [LeftPad](../../Functions/String/LeftPad.md), [RightPad](../../Functions/String/RightPad.md). Match the parameter or result type there before choosing a conversion or assigning a literal.

<small>Created 2026-07-15</small>
