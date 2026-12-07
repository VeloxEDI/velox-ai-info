---
title: "VarAsType"
description: "Returns a new Variant converted to a specified Variant base type."
sidebar_position: 4
classification: public
status: review-required
owner: Cam Hart
keywords:
  - velox
  - scripting
  - variant
  - conversion
  - vartype
---

```Delphi
Function VarAsType(const V : Variant; AVarType : TVarType) : Variant
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
begin
  Value := VarAsType('42', varInteger); // Integer Variant containing 42
end;
```

### Usage

`VarAsType` returns a new Variant converted to a specified Variant base type.

**Parameters and result**

| Item | Type | Description |
|---|---|---|
| `V` | `Variant` (`const`) | Source value to copy or convert. |
| `AVarType` | `TVarType` | Destination base type code, for example `varInteger`, `varDouble`, `varCurrency`, `varDate`, `varBoolean`, `varOleStr`, `varString`, `varUString`, `varEmpty` or `varNull`. It must not contain `varArray` or `varByRef`. |
| Result | `Variant` | New Variant whose stored type is the requested type when conversion succeeds. |

**Errors**

Invalid type codes and unsupported conversions raise `EVariantError` items. Common failures include `EVariantTypeCastError` for an incompatible representation and `EVariantOverflowError` or `EVariantRangeCheckError` when a numeric value does not fit the target. Null conversion can also raise when Velox's strict Null conversion policy applies.

No fallback is supplied and no conversion error is swallowed. If untrusted input is allowed, handle the exception at the appropriate script boundary and avoid retrying with unrelated type assumptions.

### Additional Technical Info

`VarAsType` explicitly converts `V` to the Variant type code in `AVarType` and returns the converted Variant. The input Variant is not changed.

Nested/by-reference Variant values are resolved where required; standard types use conversion helpers, custom Variant types can supply their own casts, and Automation-compatible conversions can use the operating system's user-locale rules.

It either returns the new value or raises.

**Behaviour**

- A numeric target applies that type's range and rounding rules. A value that fits `varDouble` may overflow `varInteger`, and a floating conversion may lose precision.
- A string-to-number, string-to-date or date/string conversion can depend on the Velox host's locale and current formatting environment.
- Target `varEmpty` produces an Empty/Unassigned result, except that converting Null to Empty follows `NullStrictConvert` policy.
- Target `varNull` produces Null; it does not preserve the source value.
- Interface and custom Variant targets rely on the source/target type's supported conversion paths.
- Array conversion is not supported by adding `varArray` to a base code. Create an array with [`VarArrayCreate`](VarArrayCreate.md) and convert individual elements as needed.

**Related entries**

- [`VarType`](VarType.md) reports the current type code before conversion.
- [`VarToDateTime`](VarToDateTime.md) converts specifically to the non-Variant `TDateTime` result type.
- [`VarToStr`](VarToStr.md) and [`VarToStrDef`](VarToStrDef.md) provide native-string conversion with defined Null handling.

### Additional AI Info

When choosing a companion entry for `VarAsType`, consider [VarArrayCreate](VarArrayCreate.md) — creates a zero-based, one-dimensional Variant array of a specified length and element type.

<small>Created 2026-07-15</small>
