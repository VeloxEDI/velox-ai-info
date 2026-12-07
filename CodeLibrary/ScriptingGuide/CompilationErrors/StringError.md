---
title: "String error"
description: "Cause and correction of a single-quoted Velox string literal that reaches a line ending or file end unclosed."
sidebar_position: 37
classification: public
status: approved
owner: Cam Hart
keywords:
  - velox
  - scripting
  - compilation
  - strings
  - lexer
---

Velox reports `String error` when its lexer starts a single-quoted string and reaches a carriage return, line feed or end of source before a closing apostrophe. String literals cannot span physical source lines.

## Example

```Delphi
procedure ScriptEvent(var Value: Variant);
begin
  Value := 'Unclosed text; // Error: String error
end;
```

Close the literal on the same line:

```Delphi
Value := 'Closed text';
```

Represent an apostrophe by doubling it:

```Delphi
Value := 'Cameron''s mapping';
```

## How to fix it

1. Start at the reported line and find the unmatched opening apostrophe.
2. Add its closing apostrophe before the physical line ending.
3. Double any apostrophe that belongs inside the text.
4. Use `+` and explicit line-break character values when constructing multi-line text; do not place a literal newline inside one quoted token.
5. Recompile and reassess later errors only after this lexer error is gone.

## Edge cases and quirks

- A backslash does not escape an apostrophe in Velox Pascal syntax.
- An empty string is `''` and is valid.
- Two separate quoted strings divided by whitespace are not implicit concatenation in this compiler; they reach the separate `Syntax error` path.
- The lexer operates on source characters before runtime encoding or Variant conversion. This error says nothing about the eventual string's code page or destination encoding.

## Related reference

- `Syntax error` - adjacent complete quoted-string tokens without an operator.
- `Char error` - malformed `#` numeric character-code syntax.
- `String Expected` - a grammar position requires a string token but receives another valid token.

## Additional AI Info

When diagnosing `String error`, start at the first reported location. Start at the reported line and find the unmatched opening apostrophe. Compile again in the original event to see which later messages remain.
