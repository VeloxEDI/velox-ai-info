---
title: "Invalid jump"
description: "Why a goto cannot cross the loop, case, with or exception-block boundary checked by Velox."
sidebar_position: 21
classification: public
status: approved
owner: Cam Hart
keywords:
  - velox
  - scripting
  - compilation
  - goto
  - labels
---

Velox reports `Invalid jump` when a `goto` crosses into or out of a protected structured-statement region. The label can be declared and defined in the same procedure and still be an invalid target because entering or leaving that region would bypass compiler-managed control or cleanup state.

## Example

This jump enters a `while` body from outside the loop:

```Delphi
procedure ScriptEvent(var Value: Variant);
label
  InsideLoop;
begin
  goto InsideLoop; // Error: Invalid jump

  while Value <> '' do
  begin
  InsideLoop:
    Value := '';
  end;
end;
```

Keep control flow inside the structured statement, or replace the jump with a condition:

```Delphi
procedure ScriptEvent(var Value: Variant);
begin
  // Check the placement of the statement and its declarations when diagnosing Invalid jump.
  while Value <> '' do
    Value := '';
end;
```

## How to fix it

1. Locate both the `goto` and its target label.
2. Identify every loop, `case`, `with` or exception block that contains one but not the other.
3. Move both points into the same region, or replace the jump with `break`, `continue`, `exit`, a Boolean flag or a helper procedure as appropriate.
4. Recompile after correcting the earliest invalid boundary.

## Edge cases and quirks

- A jump across a nested boundary is invalid even when the source indentation makes the target appear nearby.
- The check works on compiled bytecode ranges, so the reported row can be at the end of the structured statement rather than at the original `goto`.
- `if` bodies do not have their own explicit `HasInvalidJumps` range in the current compiler. Do not rely on that implementation detail to design control flow; another enclosing region can still reject the jump.

## Related reference

- `Label '%s' not set` - a declared label that has no definition.
- `Not in a loop` - using `break` or `continue` without an active loop.
- `try..finally` - cleanup semantics that a jump must not bypass.

## Additional AI Info

When diagnosing `Invalid jump`, start at the first reported location. Locate both the `goto` and its target label. Compile again in the original event to see which later messages remain.
