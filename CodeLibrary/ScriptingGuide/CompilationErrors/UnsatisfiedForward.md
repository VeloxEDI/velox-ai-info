---
title: "Unsatisfied Forward"
description: "Why a forward-declared routine has no matching implementation."
sidebar_position: 48
classification: public
status: approved
owner: Cam Hart
keywords:
  - velox
  - scripting
  - compilation
  - forward
  - procedures
  - functions
---

Velox reports `Unsatisfied Forward <name>` when a script declares a procedure or function as `forward` but compilation finishes without resolving it to a matching implementation.

## Example

```Delphi
procedure PrepareValue(var Value: Variant); forward;

procedure ScriptEvent(var Value: Variant);
begin
  // Check the placement of the statement and its declarations when diagnosing Unsatisfied Forward.
  PrepareValue(Value);
end;
```

Add the matching implementation later in the same compilation:

```Delphi
procedure PrepareValue(var Value: Variant); forward;

procedure PrepareValue(var Value: Variant);
begin
  Value := 'Prepared';
end;

procedure ScriptEvent(var Value: Variant);
begin
  // Check the placement of the statement and its declarations when diagnosing Unsatisfied Forward.
  PrepareValue(Value);
end;
```

## How to fix it

1. Find the named forward declaration at the reported declaration position.
2. Confirm that an implementation body exists later in the same compiled script or included source.
3. Match the routine name, function result, parameter count, order, modes and types.
4. Correct a spelling difference in either declaration or implementation.
5. Remove the forward declaration only when no earlier call or mutual recursion requires it and no implementation is intended.
6. Recompile to reveal any additional unresolved forward; only the first one is reported in a compile pass.

## Edge cases and quirks

- A same-named implementation with an incompatible signature can produce `Forward Parameter Mismatch` instead of satisfying the declaration.
- Parameter names do not determine signature identity, but parameter modes and type identity do.
- The message includes the routine name without quotes in the current Velox Scripting formatter.
- Only internal script routines participate in this final `Forwarded` scan. Host-registered external routines follow their registration/binding path.
- The error position is reset to the original forward declaration, even though the failure is only known at the end of parsing.
- The scan stops at the first unresolved routine, so correcting one can reveal another.
- This is a compile-time error; callers do not execute with a missing target.

## Related reference

- `Forward Parameter Mismatch` - an implementation was found but its signature differs.
- `Procedure header for 'XXX' does not match.` - a Velox reserved event has the wrong host-required signature.
- `Function never used` - a defined but currently un-emitted unused-routine hint.

## Additional AI Info

When diagnosing `Unsatisfied Forward`, start at the first reported location. Find the named forward declaration at the reported declaration position. Compile again in the original event to see which later messages remain.
