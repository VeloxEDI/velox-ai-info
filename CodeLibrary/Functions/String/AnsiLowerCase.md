---
title: "AnsiLowerCase"
description: "AnsiLowerCase returns a locale-aware lowercase copy after the Velox scripting ANSI value passes through Velox Unicode conversion."
sidebar_position: 2
classification: public
status: review-required
owner: Cam Hart
keywords:
  - velox
  - scripting
  - string
  - lowercase
  - locale
  - ansi
---

```Delphi
function AnsiLowerCase(S: String): String;
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
var
  InputText: String;
begin
  // Use the text from the incoming record.
  InputText := 'Velox EDI';
  Value := AnsiLowerCase(InputText); // 'velox edi' in ordinary Latin locales
end;
```

### Usage

`AnsiLowerCase` returns a locale-aware lowercase copy after the Velox scripting ANSI value passes through Velox Unicode conversion.

**Parameters and result**

| Item | Type | Description |
|---|---|---|
| `S` | `String` | ANSI Velox scripting string to convert. |
| Result | `String` | Lowercase ANSI copy. Empty input returns an empty string. |

### Additional Technical Info

`AnsiLowerCase` returns a lowercased copy of a Velox Scripting `String`. Conversion follows the current Windows user locale rather than a fixed, invariant rule. The source value is not changed.

For the current build, the runtime's public `String` value is `AnsiString`.

- results for language-sensitive characters can differ between Designer and a service account;
- the ANSI-to-Unicode-to-ANSI round trip uses the active code page and can lose a mapped character that the code page cannot represent;
- one input character is not guaranteed to have a language-invariant relationship with one output character; and

Use this routine for human text whose locale behaviour is acceptable. Do not use locale-sensitive casing to generate stable identifiers, protocol keys, signatures or cross-machine comparison keys. For ASCII Velox identifiers, use the identifier-specific rules instead.

### Additional AI Info

When binding `AnsiLowerCase` to a destination, preserve its `String` type until the final assignment. Check the destination field’s type before introducing a conversion.

<small>Created 2026-07-15</small>
