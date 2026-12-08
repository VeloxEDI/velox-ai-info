---
title: "VarIsEmpty"
description: "Tests whether a Variant contains exactly the Empty or Unassigned state."
sidebar_position: 6
classification: public
status: review-required
owner: Cam Hart
keywords:
  - velox
  - scripting
  - variant
  - empty
  - unassigned
---

```Delphi
function VarIsEmpty(const V: Variant): Boolean;
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
var
  Candidate: Variant;
begin
  Candidate := Unassigned;
  Value := VarIsEmpty(Candidate); // True
end;
```

### Usage

`VarIsEmpty` tests whether a Variant contains exactly the Empty or Unassigned state.

**Parameters and result**

| Item | Type | Description |
|---|---|---|
| `V` | `Variant` (`const`) | Value to inspect. Velox resolves nested Variant/by-reference Variant indirection for the predicate. |
| Result | `Boolean` | `True` only when the resolved stored type is `varEmpty`; otherwise `False`. |

### Additional Technical Info

`VarIsEmpty` returns `True` only when `V` contains the Variant Empty state represented by `varEmpty` and normally produced by `Unassigned` or an uninitialised Variant.

- `Null` is not Empty;
- `''`, zero and `False` are not Empty;
- a nil interface Variant is not Empty, even though [`VarIsClear`](VarIsClear.md) can regard it as clear;
- an allocated array with no meaningful business values is still not Empty; and
- a custom Variant's clear semantics are not consulted.

Use this predicate when the distinction between never-assigned and explicitly missing/Null is meaningful. Do not use it as a general blank-value test.

**Related entries**

- [`VarIsClear`](VarIsClear.md) also recognises nil interfaces and custom clear values.
- [`VarIsNull`](VarIsNull.md) recognises the explicit Null state.
- [`VarType`](VarType.md) returns the actual type code rather than a Boolean classification.

### Additional AI Info

For a worked use of `VarIsEmpty` inside another operation, see the example for [Variant](../../Types/DataTypes/Variant.md).

Use this predicate when the distinction between never-assigned and explicitly missing/Null is meaningful. Do not use it as a general blank-value test.

<small>Created 2026-07-15</small>
