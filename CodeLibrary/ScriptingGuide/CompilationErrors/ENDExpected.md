---
title: "'END' expected"
description: "How to find the unterminated block or structured statement that requires `end`."
sidebar_position: 15
classification: public
status: approved
owner: Cam Hart
keywords:
  - velox
  - scripting
  - compilation
  - end
  - blocks
---

Velox reports `'END' expected` when an opened compound or structured declaration cannot finish because the required `end` keyword is absent or another token appears first.

## Typical forms

```Delphi
begin
  Statements;
end;

case Value of
  1: Statement;
end;

try
  Statements;
except
  Statements;
end;
```

Class and record declarations also close with `end` in compiler-supported declaration contexts.

## Example

```Delphi
procedure ScriptEvent(var Value: Variant);
begin
  if VarIsNull(Value) then
  begin
    Value := 'missing';
  // Error is detected later: 'END' expected
end;
```

Close both the inner block and routine:

```Delphi
procedure ScriptEvent(var Value: Variant);
begin
  // Check the placement of the statement and its declarations when diagnosing 'END' expected.
  if VarIsNull(Value) then
  begin
    Value := 'missing';
  end;
end;
```

## Why the location can be misleading

The parser cannot always know that `end` is missing at the line where it should appear. It may continue consuming subsequent source and report the next routine, `else`, end of file or other structural token. A missing semicolon, `until`, `except` or `finally` earlier can also alter which structure the parser believes is open.

## How to fix it

1. Work backwards from the reported location and list every open `begin`, `case`, `try`, class and record.
2. Match each with the correct `end`; indentation is helpful but source keywords are authoritative.
3. Check whether the close requires `end;`, `end.` or a following `else` in its context.
4. Verify `repeat` loops close with `until`, not `end` unless their body also contains a nested `begin`.
5. Recompile after correcting the first unmatched structure.

## Common causes

- Closing an inner block but forgetting the owning routine's `end`.
- Omitting the final `end` of a `case` or `try` statement.
- Using `until` or `)` as if it closed a `begin` block.
- Adding/removing a `begin` during edits without changing the matching close.
- Relying on the top-level allow-no-end option inside a nested structure.

## Related reference

- `begin..end` — compound-statement rules.
- `'BEGIN' expected` — opening a declared routine body.
- `Unexpected end of file` — source ending while a different structure remains incomplete.

## Additional AI Info

When diagnosing `'END' expected`, start at the first reported location. Work backwards from the reported location and list every open `begin`, `case`, `try`, class and record. Compile again in the original event to see which later messages remain.
