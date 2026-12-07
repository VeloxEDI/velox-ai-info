---
title: "Unexpected end of file"
description: "Why the compiler reached the end of source before the current declaration or block was complete."
sidebar_position: 43
classification: public
status: approved
owner: Cam Hart
keywords:
  - velox
  - scripting
  - compilation
  - end-of-file
  - blocks
---

Velox reports `Unexpected end of file` when it reaches the end of the compiled source while a statement block or required outer source structure is still open. The reported end position is where the compiler proved that more source was required; the missing token is usually earlier.

## Example

```Delphi
procedure ScriptEvent(var Value: Variant);
begin
  if Value = '' then
  begin
    Value := 'missing end';
end; // Error: the procedure block is still open at end of source
```

Close every nested block before closing the routine:

```Delphi
procedure ScriptEvent(var Value: Variant);
begin
  // Check the placement of the statement and its declarations when diagnosing Unexpected end of file.
  if Value = '' then
  begin
    Value := 'complete';
  end;
end;
```

## How to fix it

1. Repair the first diagnostic in the compiler output before this one.
2. Starting at the reported routine, pair every `begin` with `end`.
3. Check structured terminators such as `until`, `except` and `finally`, and the `end` belonging to `case`, `try`, class or record declarations.
4. Check included source as part of the same compilation; the opening construct and EOF can be in different physical inputs.
5. Recompile after the structural correction. Do not append `end` repeatedly without identifying which construct owns it.

## Edge cases and quirks

- An unterminated string or block comment is normally detected by the lexer as `String error` or `Comment error`, not this parser diagnostic.
- Missing closing parentheses, brackets or required punctuation can produce their specific diagnostic before EOF. Fix that earlier message first.
- A missing `end` can make the parser treat later valid statements as part of the wrong block; the last line is not necessarily defective.
- `if` and loop bodies consisting of one statement do not require an extra `begin..end`, but any `begin` that is present must be closed.
- Compiler options that accept a shortened outer wrapper do not make nested blocks optional.
- This is a compile-time error. No part of the event executes.

## Related reference

- `END expected` - the parser reached a token where a specific `end` was required.
- `BEGIN expected` - a required block body did not start.
- `Comment error` - a block comment reached end of source without closing.
- `String error` - a quoted string reached a line or source boundary without closing.

## Additional AI Info

Work backwards from the last complete block. Check for an unfinished string, comment or block before adding an end at the reported position.
