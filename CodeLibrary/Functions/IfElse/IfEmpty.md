---
title: "IfEmpty"
description: "Returns the fallback when converting the first Variant to text yields exactly empty text."
sidebar_position: 7
classification: public
status: review-required
owner: Cam Hart
keywords:
  - velox
  - scripting
  - ifempty
  - variant
  - empty
  - vartostr
  - fallback
---

```Delphi
Function IfEmpty(const aValue1, aValue2: Variant): Variant
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
var
  OptionalValue: variant;
begin
  OptionalValue := Null;
  Value := IfEmpty(OptionalValue, 'Not supplied');
  // Not supplied with the installed default NullAsStringValue
end;
```

### Usage

`IfEmpty` returns the fallback when converting the first Variant to text yields exactly empty text.

**Parameters**

| Name | Type | Description |
|---|---|---|
| `aValue1` | `Variant`, `const` | Preferred value converted with Velox [`VarToStr`](../Variant/VarToStr.md) only for the empty test. |
| `aValue2` | `Variant`, `const` | Fallback Variant returned unchanged when the converted first value is exactly empty. |

Both expressions are evaluated before the function starts. The fallback expression is not lazy.

**Returns**

The selected Variant without an explicit result conversion. When `aValue1` is nonempty after `VarToStr`, its original Variant type and value are returned rather than the temporary text.

**Usage notes**

Use this helper only when exact empty conversion is the business rule. For input text where whitespace should count as absent, use [`CoalesceEmpty`](CoalesceEmpty.md) or normalize explicitly. For Null-only selection without conversion, use [`IfNull`](IfNull.md).

### Additional Technical Info

`IfEmpty` returns `aValue2` when `VarToStr(aValue1) = ''` exactly; otherwise it returns the original `aValue1` Variant. Its definition of empty is therefore a conversion result, not a Variant-type predicate and not a trimmed blank test.

With installed default `NullAsStringValue = ''`, both Null and Empty Variants test empty. Whitespace-only strings do not.

```Delphi
if VarToStr(aValue1) = '' then
  Result := aValue2
else
  Result := aValue1;
```

Empty Variant converts to `''`; other types follow installed Variant-to-string rules.

**Selection behavior under installed defaults**

| `aValue1` | Converted test | Selection |
|---|---|---|
| Null Variant | `''` from `NullAsStringValue` | `aValue2` |
| Empty/unassigned Variant | `''` | `aValue2` |
| Empty string | `''` | `aValue2` |
| Whitespace-only string | Original whitespace | `aValue1` |
| Numeric zero | Numeric text, not empty | `aValue1` |
| `False` | Boolean text, not empty | `aValue1` |
| Date/number/string with nonempty conversion | Nonempty text | Original `aValue1` |
| Array/object/unsupported Variant | Conversion can raise | No result/fallback |

**Global-state and conversion quirks**

- Native code can change process-global `NullAsStringValue`. If it is nonempty, Null no longer selects `aValue2`; the original Null Variant is returned.
- The predicate is not trimmed. It differs materially from [`CoalesceEmpty`](CoalesceEmpty.md), whose string test uses [`Trim`](../String/Trim.md) and whose type checks explicitly classify Null/Empty/clear values.
- Conversion occurs even when `aValue1` will be returned unchanged. A value that could otherwise be passed through can still fail because it cannot become text.
- Date, numeric and Boolean conversion text can depend on installed RTL/host settings, although only empty versus nonempty is used.
- The result preserves the selected Variant type, unlike the string-returning coalescers.

**Side effects**

The function changes no Velox state. Both argument expressions are eager, and automation/custom Variant conversion performed by `VarToStr` can execute external conversion code.

**Related entries**

- [`IfNull`](IfNull.md) tests Variant equality with Null and performs no text conversion.
- [`CoalesceEmpty`](CoalesceEmpty.md) uses a broader type-aware and trimmed predicate but returns text.
- [`IfBlank`](IfBlank.md) accepts typed strings and tests only exact empty text.
- [`Coalesce`](Coalesce.md) selects Null and converts the selected value to text.

### Additional AI Info

Use distinguishable sample values for `aValue1`, `aValue2` when checking `IfEmpty`. They share the `Variant` type, so a successful compile alone cannot detect reversed arguments.

**Result** The selected Variant without an explicit result conversion. When `aValue1` is nonempty after `VarToStr`, its original Variant type and value are returned rather than the temporary text.

<small>Created 2026-07-15</small>
