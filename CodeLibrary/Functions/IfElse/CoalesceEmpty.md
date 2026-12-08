---
title: "CoalesceEmpty"
description: "Returns the first value as text unless Velox considers it null, empty or blank; otherwise converts the fallback to text."
sidebar_position: 2
classification: public
status: review-required
owner: Cam Hart
keywords:
  - velox
  - scripting
  - coalesce
  - 'null'
  - empty
  - blank
  - variant
  - fallback
---

```Delphi
Function CoalesceEmpty(const v1, v2: variant): string
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
var
  OptionalLabel: variant;
begin
  OptionalLabel := '   ';
  Value := CoalesceEmpty(OptionalLabel, 'Not supplied');
  // Not supplied
end;
```

### Usage

`CoalesceEmpty` returns the first value as text unless Velox considers it null, empty or blank; otherwise converts the fallback to text.

**Parameters**

| Name | Type | Description |
|---|---|---|
| `v1` | `variant`, `const` | Preferred value tested by Velox `IsNullorEmpty`. |
| `v2` | `variant`, `const` | Fallback converted to text when the predicate is true. Null normally becomes empty text. |

Both expressions are evaluated before the call. `v2` is not lazy and cannot be used to defer a costly, failing or state-changing fallback expression.

**Returns**

The selected value converted to `string`, or `''` for a selected Null fallback under the installed default Variant rules.

**Errors**

There is no catch, default-on-error behavior or conversion-success result.

**Usage notes**

Use this function when whitespace-only text should count as absent but numeric zero must remain meaningful. If callers need to preserve the selected Variant type, perform an explicit predicate and assignment rather than using this string-returning helper.

### Additional Technical Info

`CoalesceEmpty` converts `v1` to text unless `IsNullorEmpty(v1)` is true. A Null, unassigned/Empty, clear interface value or whitespace-only string selects `v2`; numeric zero explicitly does not. A selected Null fallback becomes `''` under default null-equality rule.

When false, assign `v1` to the string result.
When true, compare `v2 = Null`; return `''` if true, otherwise assign `v2` to the string result.

The first test is a type-aware predicate.

**What `IsNullorEmpty` means here**

| First-value category | Empty? | Detail |
|---|---:|---|
| Null Variant | Yes | Tested with [`VarIsNull`](../Variant/VarIsNull.md). |
| Unassigned/Empty Variant | Yes | Tested with `VarIsEmpty`/`VarIsClear`. |
| Nil dispatch or unknown interface Variant | Yes | `VarIsClear` treats these as clear. |
| String `''` or only trim characters | Yes | `Trim(v1) = ''`; surrounding whitespace on a nonblank string is not removed from the returned value. |
| Numeric value, including `0` | No | The implementation explicitly exits false for every `VarIsNumeric` value. |
| Other Variant kind | Depends | It calls `Trim(VarToStr(v1))`; an empty conversion selects the fallback and a failed conversion raises. |

This is broader than [`IfEmpty`](IfEmpty.md), which compares the exact untrimmed [`VarToStr`](../Variant/VarToStr.md) result with `''`. It is also broader than [`Coalesce`](Coalesce.md), which selects only for Null.

**Fallback and conversion quirks**

- The selected result is always text, even when `v1` or `v2` was numeric, Boolean or a date.
- Numeric zero is preserved and converted; it is never a missing-value signal.
- A nonblank string is returned with its original whitespace, because trimming is used only for the predicate.
- Arrays, objects and custom Variants can fail during the predicate's `VarToStr` or the final string cast.
- Date, numeric and Boolean text can depend on installed conversion rules and host locale.
- A Null `v2` is recognized by `v2 = Null` only while `NullEqualityRule` is `ncrLoose` (the installed default). `ncrStrict` can lead to a Null-to-string cast error; `ncrError` raises during comparison.

**Side effects**

The function itself reads no Velox configuration and mutates no argument. Both argument expressions are evaluated eagerly, and Variant/interface conversion code may execute outside this function.

**Related entries**

- [`Coalesce`](Coalesce.md) tests only Variant Null.
- [`CoalesceString`](CoalesceString.md) tests exact empty text only.
- [`IfEmpty`](IfEmpty.md) tests exact `VarToStr` output and returns a Variant.
- [`IfNull`](IfNull.md) preserves the selected Variant type and does not treat Empty/blank as Null.

### Additional AI Info

Use distinguishable sample values for `v1`, `v2` when checking `CoalesceEmpty`. They share the `variant` type, so a successful compile alone cannot detect reversed arguments.

**Result** The selected value converted to `string`, or `''` for a selected Null fallback under the installed default Variant rules.

<small>Created 2026-07-15</small>
