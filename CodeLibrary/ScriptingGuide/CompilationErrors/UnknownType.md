---
title: "Unknown type"
description: "Why a declared or referenced type name is unavailable to the Velox compiler."
sidebar_position: 47
classification: public
status: approved
owner: Cam Hart
keywords:
  - velox
  - scripting
  - compilation
  - types
  - declarations
  - code-library
---

Velox reports `Unknown type '<name>'` when a declaration requires a type but the compiler cannot find that type in the current script declarations or registered scripting type table.

## Example

```Delphi
procedure ScriptEvent(var Value: Variant);
var
  Count: TWholeNumber; // Error: Unknown type 'TWholeNumber'
begin
  Value := Count;
end;
```

Use a type that is declared or exposed to Velox scripting:

```Delphi
procedure ScriptEvent(var Value: Variant);
var
  Count: Integer;
begin
  // Check the placement of the statement and its declarations when diagnosing Unknown type.
  Count := 3;
  Value := Count;
end;
```

## Where Velox resolves types

The current compiler emits this diagnostic while parsing:

- procedure/function parameter and result declarations, including registration declaration strings;
- array element types and other compound declarations;
- ordinary aliases, variables, fields and type references;
- an interface's nominated ancestor type; and
- general type expressions handled by the compiler's type reader.

Script declarations and host registrations both use the compiler's type table.

## How to fix it

1. Read the missing type name from the full message and inspect the highlighted declaration.
2. Check spelling. Type identifiers are case-insensitive, so changing only letter case is not normally sufficient.
3. Confirm that a script-defined type is declared before the declaration that uses it and remains in scope.
4. Confirm that a product type appears in the current Code Library or is otherwise explicitly registered for the relevant compiler context.
5. Check included source order if the type is declared in an include.
6. If the error names a type from a generated/host declaration rather than user source, retain the complete compile output and escalate the import-registration mismatch.

## Edge cases and quirks

- `Unknown type` means lookup found no type. `Type mismatch` means the compiler resolved types but they are not compatible with the requested operation.
- A same-named variable, routine or constant is not a substitute for a type. Velox may describe that case as “not a type identifier”; Velox often reports the same practical fault as `Unknown type`.
- Interface inheritance first resolves the nominated ancestor and then verifies that its base type is an interface. A missing ancestor produces `Unknown type`; an existing non-interface produces `Type mismatch`.
- Host method-registration declarations are parsed from text and can emit this message when an import names a type it did not register. That is a product/import issue rather than a type the script can safely invent.
- Custom parser paths can record the current token while normal source paths often record the original token. The name can therefore be a detection token after an earlier malformed declaration.
Current Velox registrations remain authoritative.

## Related reference

- `Unknown identifier` - a value, routine, member or other name cannot be resolved.
- `Type mismatch` - known types are incompatible.
- `Identifier expected` - the declaration does not contain a valid name token.

## Additional AI Info

Look up the type in the installed Code Library before declaring a replacement. Check for a missing local type declaration earlier in the same script.
