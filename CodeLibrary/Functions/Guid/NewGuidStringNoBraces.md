---
title: "NewGuidStringNoBraces"
description: "Requests a new Windows UUID and returns uppercase 36-character hyphenated text."
sidebar_position: 8
classification: public
status: review-required
owner: Cam Hart
keywords:
  - velox
  - scripting
  - guid
  - uuid
  - string
  - no-braces
  - windows
---

```Delphi
Function NewGuidStringNoBraces: string
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
begin
  Value := NewGuidStringNoBraces;
  // Shape: XXXXXXXX-XXXX-XXXX-XXXX-XXXXXXXXXXXX
end;
```

### Usage

`NewGuidStringNoBraces` requests a new Windows UUID and returns uppercase 36-character hyphenated text.

**Returns**

`XXXXXXXX-XXXX-XXXX-XXXX-XXXXXXXXXXXX`, with uppercase hex and four hyphens.

**Important usage notes**

- No braces are returned, but hyphens remain; this is not a compact 32-character encoding.
- Casing is uppercase under Velox.
- UUID-generation status is lost before formatting, exactly as for `NewGuid` and `NewGuidString`.
- The output is not validated as nonzero and is not checked against stored identifiers.
- Treat it as an identifier, not a secret, token or creation-time-ordered key.

### Additional Technical Info

`NewGuidStringNoBraces` requests a Windows UUID, formats it through standard brace-wrapped representation, then removes the two generated braces. The final form is 36 uppercase hexadecimal/hyphen characters.

```text
NewGuidStringNoBraces
  -> NewGuidString
  -> GUIDToString(NewGuid)
  -> CreateGUID / Windows UuidCreate (status ignored)
  -> NoBraces(generated 38-character string)
```

[`NoBraces`](NoBraces.md) has unsafe behavior on arbitrary unbalanced strings, but this call path supplies a guaranteed `{...}` result from `GUIDToString`, so its first/last-character removal is well-defined.

**Side effects and errors**

One Windows UUID request and short string allocations. No persistent write.

**Related entries**

- [`NewGuid`](NewGuid.md) documents creation/status behavior.
- [`NewGuidString`](NewGuidString.md) retains braces.
- [`GUIDToStringNoBraces`](GUIDToStringNoBraces.md) converts an existing record to this shape.
- [`SafeStringToGuid`](SafeStringToGuid.md) accepts this 36-character form by adding braces.

**Further reading**

- [Microsoft `UuidCreate`](https://learn.microsoft.com/en-us/windows/win32/api/rpcdce/nf-rpcdce-uuidcreate)

### Additional AI Info

When choosing a companion entry for `NewGuidStringNoBraces`, consider [NoBraces](NoBraces.md) — removes the first and last character whenever a string begins with an opening brace, without validating a GUID or closing brace.

**Result** `XXXXXXXX-XXXX-XXXX-XXXX-XXXXXXXXXXXX`, with uppercase hex and four hyphens.

<small>Created 2026-07-15</small>
