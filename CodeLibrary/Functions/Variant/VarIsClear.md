---
title: "VarIsClear"
description: "Tests whether a Variant is Empty, contains a nil interface or reports a custom clear state."
sidebar_position: 5
classification: public
status: review-required
owner: Cam Hart
keywords:
  - velox
  - scripting
  - variant
  - clear
  - unassigned
---

```Delphi
function VarIsClear(const V: Variant): Boolean;
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
var
  Candidate: Variant;
begin
  Candidate := Unassigned;
  Value := VarIsClear(Candidate); // True
end;
```

### Usage

`VarIsClear` tests whether a Variant is Empty, contains a nil interface or reports a custom clear state.

**Parameters and result**

| Item | Type | Description |
|---|---|---|
| `V` | `Variant` (`const`) | Value to inspect without conversion. Variant indirection is resolved by the Velox helper. |
| Result | `Boolean` | `True` for Empty, a nil `varDispatch`/`varUnknown` interface, or a custom Variant whose `IsClear` handler returns `True`; otherwise `False`. |

**Important distinctions**

- Null is assigned and therefore is not clear. Use [`VarIsNull`](VarIsNull.md) when Null means missing in the data contract.
- Empty text, zero, false and an empty but allocated Variant array are not clear.
- [`VarIsEmpty`](VarIsEmpty.md) is narrower: it recognises only `varEmpty`, not a nil interface or custom clear value.
- `VarIsClear` does not coerce a value before testing. Text such as `'NULL'` or `'0'` remains ordinary non-clear text.

### Additional Technical Info

`VarIsClear` returns `True` when `V` has no usable assigned value under broader clear-state test. It includes Empty/Unassigned Variants, nil interface Variants and custom Variant types whose handler reports that the value is clear.

Built-in `varEmpty` is clear. Built-in `varDispatch` and `varUnknown` values are clear only when their interface pointer is nil.

**Related entries**

- [`VarIsEmpty`](VarIsEmpty.md) tests exactly Empty/Unassigned.
- [`VarIsNull`](VarIsNull.md) tests exactly Null.
- [`VarType`](VarType.md) exposes the raw type code when the distinction must be handled explicitly.

### Additional AI Info

Check a normal input and this documented boundary before mapping the result of `VarIsClear`. Empty text, zero, false and an empty but allocated Variant array are not clear.

<small>Created 2026-07-15</small>
