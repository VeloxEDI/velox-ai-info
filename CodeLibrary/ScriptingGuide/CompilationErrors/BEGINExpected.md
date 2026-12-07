---
title: "'BEGIN' expected"
description: "Why a Velox script routine or block requires `begin` at the reported location."
sidebar_position: 3
classification: public
status: approved
owner: Cam Hart
keywords:
  - velox
  - scripting
  - compilation
  - begin
---

Velox reports `'BEGIN' expected` when the compiler has finished reading declarations and requires the executable body of a procedure, function or structured source unit to start with `begin`.

## Required form

```Delphi
procedure DoWork;
var
  Count: Integer;
begin
  Count := 1;
end;
```

Declarations such as `var`, `const`, nested routines and type definitions appear before `begin`. Executable statements appear after it.

## Example

This routine starts executing statements without opening its body:

```Delphi
procedure ScriptEvent(var Value: Variant);
  Value := 'Ready'; // Error: 'BEGIN' expected
end;
```

Add the required compound statement:

```Delphi
procedure ScriptEvent(var Value: Variant);
begin
  // Check the placement of the statement and its declarations when diagnosing 'BEGIN' expected.
  Value := 'Ready';
end;
```

## Common causes

- Omitting `begin` between a routine's declaration section and its first statement.
- Placing an executable statement among `var`, `const` or `type` declarations.
- Ending a routine heading incorrectly, so the parser continues treating following text as declarations.
- Missing `end;` for a preceding nested routine, which changes the context in which the next `begin` is expected.
- Copying a top-level wrapper-free script pattern into a procedure or function body.

## How to fix it

1. Find the procedure, function or source-unit heading that owns the reported location.
2. Complete all declarations before the executable body.
3. Insert `begin` before the first executable statement and ensure there is a matching `end`.
4. Check nearby nested routines and block terminators if `begin` is already present.
5. Recompile from the first diagnostic; structural errors commonly produce follow-on messages.

## Related reference

- `begin..end` — compound statements, separators and the top-level Velox exception.
- `'END' expected` — locating a missing closing keyword.
- `Semicolon (';') expected` — routine headings and statement separation.

## Additional AI Info

For `'BEGIN' expected`, isolate the smallest statement that reproduces the message. Check the enclosing statement and its block boundaries against [Statements](../Statements.md). Compile the corrected statement in the same event before changing the surrounding mapping.
