---
title: "String Expected"
description: "The interface-GUID and external-routine declaration points where Velox requires a string literal token."
sidebar_position: 38
classification: public
status: approved
owner: Cam Hart
keywords:
  - velox
  - scripting
  - compilation
  - strings
  - interfaces
---

Velox reports `String Expected` at exactly two current compiler sites: the GUID clause of an interface declaration and the library/name argument of an `external` routine declaration. The parser found a valid token, but not a single-quoted string token.

## Interface example

```Delphi
type
  IExample = interface(IInterface)
    [11111111-1111-1111-1111-111111111111] // Error: String Expected
  end;
```

Quote the complete GUID text inside the brackets:

```Delphi
type
  IExample = interface(IInterface)
    ['{11111111-1111-1111-1111-111111111111}']
  end;
```

The GUID is fictional. After accepting the token, Velox still validates its text through `StringToGUID`; quoting malformed GUID text therefore produces a different custom error.

## External declaration context

The other parser shape is:

```Delphi
function ImportedRoutine(...): ResultType; external 'LibraryOrBinding';
```

The standard Velox engine installs the shipped DLL external-procedure plugin on Windows. External calls can load native code, are architecture-dependent and can have arbitrary side effects, so this diagnostics page deliberately does not provide a runnable DLL-call example. Use only declarations and native libraries approved for the deployment environment.

## How to fix it

1. Identify whether the source is declaring an interface or an external routine.
2. Use a single-quoted literal in the exact grammar position.
3. For a GUID, retain the braces and canonical hexadecimal grouping inside the string.
4. For an external routine, confirm deployment approval, architecture, calling convention, library availability and exact exported name before use.
5. Resolve any following conversion, resolver or semicolon error separately.

## Edge cases and quirks

- `String error` means the literal itself is unclosed; `String Expected` means another token was found where a complete literal was required.
- The external resolver is host/platform functionality, not evidence that every `external` declaration or library is safe or available in Velox Service and Velox API Service contexts.

## Related reference

- `Opening square brackets ('[') expected` - the interface GUID clause did not begin.
- `String error` - a quoted token was started but not closed.
- `Semicolon (';') expected` - an external routine declaration boundary is incomplete.

## Additional AI Info

For `String Expected`, isolate the smallest statement that reproduces the message. Check the operand types and the expression surrounding the reported position against [Operators](../Operators.md). Compile the corrected statement in the same event before changing the surrounding mapping.
