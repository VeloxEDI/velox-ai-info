---
title: "GUIDToString"
description: "GUIDToString formats a TGUID in Velox's standard braced hexadecimal representation."
sidebar_position: 6
classification: public
status: review-required
owner: Cam Hart
keywords:
  - velox
  - scripting
  - conversion
  - guid
  - identifier
  - hexadecimal
---

```Delphi
function GUIDToString(const Guid: TGUID): string;
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
var
  Id: TGUID;
begin
  // GUIDToString formats a TGUID in Velox's standard braced hexadecimal representation.
  Id := StringToGUID('{00112233-4455-6677-8899-AABBCCDDEEFF}');
  Value := GUIDToString(Id);
end;
```

### Usage

`GUIDToString` formats a TGUID in Velox's standard braced hexadecimal representation.

**Parameters**

| Name | Type | Description |
|---|---|---|
| `Guid` | `TGUID`, `const` | GUID record to format. |

**Returns**

Uppercase hexadecimal text in this layout:

```text
{XXXXXXXX-XXXX-XXXX-XXXX-XXXXXXXXXXXX}
```

The all-zero GUID is returned as `{00000000-0000-0000-0000-000000000000}`.

**Errors**

There is no invalid-record error because every `TGUID` bit pattern has a textual representation.

**Usage notes**

Use the braced form when interoperating with Velox APIs that expect the standard `GUIDToString`/`StringToGUID` pair. Confirm another system's required brace, case and hyphen rules before building keys from GUID text.

### Additional Technical Info

`GUIDToString` converts a typed `TGUID` value to conventional 38-character braced and hyphenated hexadecimal representation.

**Edge cases and quirks**

- Braces are part of the result. A consumer requiring the 36-character unbraced form must remove them explicitly.
GUID comparison should normally be performed on typed values or case-insensitive canonical text rather than on arbitrary spelling.
- The function formats every possible 128-bit record value; it does not test whether the GUID exists in a registry, database or Velox configuration.
- GUID field display follows the conventional textual field order. Do not treat the displayed character pairs as a raw memory dump on little-endian systems.

**Side effects**

None outside allocation of the returned string.

### Additional AI Info

For a worked use of `GUIDToString` inside another operation, see the example for [StringToGUID](StringToGUID.md).

Use the braced form when interoperating with Velox APIs that expect the standard `GUIDToString`/`StringToGUID` pair. Confirm another system's required brace, case and hyphen rules before building keys from GUID text.

<small>Created 2026-07-15</small>
