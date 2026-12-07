---
title: Sets
description: Select and safely combine the five fixed membership and flag-set types exposed to Velox scripts.
sidebar_position: 4
classification: public
status: approved
owner: Cam Hart
keywords: [velox, scripting, sets, flags, membership, operators]
---

## Select a set type

A set holds zero or more members from one ordinal element type. Unlike an array, a set has no ordering, duplicates or numeric indexes.

| Type | Element domain | Primary use | Important boundary |
|---|---|---|---|
| [`TComponentState`](Sets/TComponentState.md) | Eleven component lifecycle/design flags | Inspect inherited component state | Read-only snapshot controlled by the component framework. |
| [`TIdMessageFlagsSet`](Sets/TIdMessageFlagsSet.md) | [`TIdMessageFlags`](Enumerations/TIdMessageFlags.md) | IMAP/message state | Local replacement is not an atomic mailbox update. |
| [`TLocateOptions`](Sets/TLocateOptions.md) | [`TLocateOption`](Enumerations/TLocateOption.md) | Dataset Locate matching options | Provider behavior varies and success moves the cursor. |
| [`TvxChars`](Sets/TvxChars.md) | 8-bit [`Char`](DataTypes/Char.md) values | Allowed/removed character membership | Cannot represent arbitrary Unicode characters. |
| [`TvxSeparators`](Sets/TvxSeparators.md) | 8-bit [`Char`](DataTypes/Char.md) values | Token separator membership | Each member is an independent one-character separator. |

## Set syntax and operators

```Delphi
procedure ScriptEvent(var Value: variant);
var
  Flags: TIdMessageFlagsSet;
begin
  // Keep the answered flag and mark the message for follow-up.
  Flags := [mfSeen, mfAnswered];
  Exclude(Flags, mfSeen);
  Include(Flags, mfFlagged);
  Value := mfFlagged in Flags;  // True
end;
```

The modified Velox Scripting compiler/runtime supports:

- `[]` for the empty set and `[A, B]` for a set constructor;
- `Element in Value` for membership;
- `Include(Value, Element)` and `Exclude(Value, Element)` for in-place mutation;
- `+`, `-` and `*` for union, difference and intersection;
- `=`, `<>`, `<=` and `>=` for equality and subset/superset comparisons.

Both operands of a set operation must be the same set type. Set assignment copies the fixed bit field; it does not share backing storage like a dynamic array. Use named members rather than persisting the internal bit pattern, because ordinal changes at the element-type boundary change that representation.

## Boundary rules

- A set member's ordinal must fit the type's registered range. The current public types use no more than 256 possible ordinals.
- `const` set parameters prevent reassignment through that parameter; `var` parameters and writable properties can replace the caller's complete set.
- Test flags individually when semantics are independent. Equality with a one-member constructor rejects any additional flags.
- An empty set means no selected flags/options; it is not Null and carries no unknown state by itself.
- Character sets are limited to the 8-bit public `Char` domain even though the current script `String` is Unicode.

## Additional AI Info

Find the element type for the set and use its named members. Check an empty set and one containing two members before relying on a filter that combines options.
