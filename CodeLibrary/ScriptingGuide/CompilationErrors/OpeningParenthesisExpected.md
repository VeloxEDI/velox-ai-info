---
title: "Opening parenthesis ('(') expected"
description: "The exact built-in, interface and attribute contexts where Velox requires an opening parenthesis."
sidebar_position: 31
classification: public
status: approved
owner: Cam Hart
keywords:
  - velox
  - scripting
  - compilation
  - parentheses
  - built-ins
---

Velox reports `Opening parenthesis ('(') expected` at a small set of explicit compiler grammar points. In the current compiler these are the built-ins `Ord`, `Chr`, `Succ`, `Pred` and `Assigned`, an interface ancestor declaration, and arguments for a host-registered attribute.

## Example

```Delphi
procedure ScriptEvent(var Value: Variant);
begin
  Value := Ord 'A'; // Error: Opening parenthesis ('(') expected
end;
```

Enclose the built-in argument:

```Delphi
Value := Ord('A');
```

## Exact emission families

| Context | Required shape |
|---|---|
| Ordinal conversion | `Ord(Expression)` |
| Character conversion | `Chr(Expression)` |
| Successor/predecessor | `Succ(Expression)` or `Pred(Expression)` |
| Assignment test | `Assigned(Identifier)` |
| Velox Scripting interface | `interface(AncestorInterface)` |
| Registered attribute | `AttributeName(ConstantArguments)` |

The interface shape is a Velox Scripting compiler rule. Unlike general syntax, this parser path requires an explicit ancestor in parentheses before the GUID brackets.

## How to fix it

1. Identify the exact construct immediately before the reported token.
2. Insert `(` after the built-in, interface keyword or registered attribute name.
3. Balance it with the corresponding `)` and validate the enclosed expression or ancestor.
4. If this is an ordinary registered routine, inspect its own declaration instead of assuming this diagnostic family applies.

## Edge cases and quirks

- `Assigned` reads an identifier-oriented operand in this implementation; a complex calculation can fail after the parenthesis is fixed.
- `Ord`, `Chr`, `Succ` and `Pred` perform separate type checks after parsing the opening delimiter.
- Attribute syntax exists in the compiler, but the standard Velox host currently registers no attribute types, so that emission path is not normally reachable in product scripts.
- The reported token is the item found instead of `(`, not necessarily the first malformed token in a larger expression.

## Related reference

- `Closing parenthesis expected` - the construct opened correctly but was not closed.
- `Invalid number of parameters` - a normal callable has the wrong actual argument count.
- `Class type expected` - an interface/class-related expression has the wrong resolved type.

## Additional AI Info

When diagnosing `Opening parenthesis ('(') expected`, start at the first reported location. Identify the exact construct immediately before the reported token. Compile again in the original event to see which later messages remain.
