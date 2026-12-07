---
title: "NewGuidString"
description: "NewGuidString requests a new Windows UUID and returns Velox's uppercase brace-wrapped string form."
sidebar_position: 7
classification: public
status: review-required
owner: Cam Hart
keywords:
  - velox
  - scripting
  - guid
  - uuid
  - string
  - braces
  - windows
---

```Delphi
Function NewGuidString: string
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
begin
  Value := NewGuidString;
  // Shape: {XXXXXXXX-XXXX-XXXX-XXXX-XXXXXXXXXXXX}
end;
```

### Usage

`NewGuidString` requests a new Windows UUID and returns Velox's uppercase brace-wrapped string form.

**Returns**

A string shaped as `{XXXXXXXX-XXXX-XXXX-XXXX-XXXXXXXXXXXX}`, with uppercase hexadecimal, four hyphens and two braces.

**Important usage notes**

- Output shape is deterministic; output value is not.
- The string always contains braces and uppercase hex in Velox.
- A successful string allocation does not prove that Windows reported `RPC_S_OK` because status was discarded earlier.
- The UUID is an identifier, not a secret or authentication credential.
- No collision check is performed against Velox configuration or database contents.
- Do not assume lexical sort order represents creation order.

### Additional Technical Info

`NewGuidString` requests a Windows UUID through [`NewGuid`](NewGuid.md) and formats the resulting record in 38-character uppercase brace-wrapped form.

Even an all-zero or otherwise unexpected record has a valid 38-character text representation.

**Side effects and errors**

Calls Windows UUID services and allocates a string. Velox performs no persistence.

**Related entries**

- [`NewGuid`](NewGuid.md) documents the ignored status.
- [`NewGuidStringNoBraces`](NewGuidStringNoBraces.md) removes the generated braces.
- [`EmptyGuidString`](EmptyGuidString.md) is the fixed all-zero text sentinel.
- [`SafeStringToGuid`](SafeStringToGuid.md) parses this exact shape.

**Further reading**

- [Microsoft `UuidCreate`](https://learn.microsoft.com/en-us/windows/win32/api/rpcdce/nf-rpcdce-uuidcreate)

### Additional AI Info

When choosing a companion entry for `NewGuidString`, consider [NewGuid](NewGuid.md) — requests a new Windows UUID as a TGuid but discards the operating-system status.

<small>Created 2026-07-15</small>
