---
title: "StringToGUID"
description: "StringToGUID parses supported Velox GUID text into a TGUID record."
sidebar_position: 23
classification: public
status: review-required
owner: Cam Hart
keywords:
  - velox
  - scripting
  - conversion
  - guid
  - identifier
---

```Delphi
function StringToGUID(const S: string): TGUID;
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
var
  Identifier: TGUID;
begin
  // StringToGUID parses supported Velox GUID text into a TGUID record.
  Identifier := StringToGUID(
    '{8F14E45F-CEEA-4C91-BE45-8B3146A20F10}');
  Value := GUIDToString(Identifier);
end;
```

### Usage

`StringToGUID` parses supported Velox GUID text into a TGUID record.

**Parameters**

| Name | Type | Description |
|---|---|---|
| `S` | `string`, `const` | Exactly 38 characters in `{8-4-4-4-12}` hexadecimal form. |

**Returns**

The binary `TGUID` value represented by `S`.

**Errors**

Any shape or hexadecimal error raises `EConvertError`; no partial GUID is returned.

**Usage notes**

Do not remove braces or accept arbitrary identifiers merely to make an input parse. Validate the integration field and handle conversion failure at the boundary where the external data enters the flow.

### Additional Technical Info

`StringToGUID` converts the canonical braced GUID text form into a `TGUID` record. It validates the complete representation and raises on malformed input.

**Edge cases and quirks**

- Braces and all four hyphens are mandatory. The accepted shape is `{XXXXXXXX-XXXX-XXXX-XXXX-XXXXXXXXXXXX}`.
- Uppercase and lowercase hexadecimal digits are accepted; whitespace, prefixes, missing braces and trailing characters are not.
- Empty input and the all-zero text are different: empty input raises, while `{00000000-0000-0000-0000-000000000000}` returns the valid zero GUID.
- No locale, Unicode normalisation or case conversion is involved.
- Availability is conditional in the embedded Velox Scripting source, but the current Velox build exposes the function and `TGUID` type.

**Side effects**

None outside result assignment and exception allocation.

**Related entries**

- [`GUIDToString`](GUIDToString.md) returns the matching canonical braced representation.

### Additional AI Info

For a worked use of `StringToGUID` inside another operation, see the example for [GUIDToString](GUIDToString.md).

**Result** The binary `TGUID` value represented by `S`.

<small>Created 2026-07-15</small>
