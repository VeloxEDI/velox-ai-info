---
title: "AnsiUpperCase"
description: "AnsiUpperCase returns a locale-aware uppercase copy after the Velox scripting ANSI value passes through Velox Unicode conversion."
sidebar_position: 3
classification: public
status: review-required
owner: Cam Hart
keywords:
  - velox
  - scripting
  - string
  - uppercase
  - locale
  - ansi
---

```Delphi
function AnsiUpperCase(S: String): String;
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
var
  InputText: String;
begin
  // Use the text from the incoming record.
  InputText := 'Velox EDI';
  Value := AnsiUpperCase(InputText); // 'VELOX EDI' in ordinary Latin locales
end;
```

### Usage

`AnsiUpperCase` returns a locale-aware uppercase copy after the Velox scripting ANSI value passes through Velox Unicode conversion.

**Parameters and result**

| Item | Type | Description |
|---|---|---|
| `S` | `String` | ANSI Velox scripting string to convert. |
| Result | `String` | Uppercase ANSI copy. Empty input returns an empty string. |

### Additional Technical Info

`AnsiUpperCase` returns an uppercased copy of a Velox Scripting `String`. Conversion follows the current Windows user locale rather than a fixed, invariant rule. The source value is not changed.

- language-sensitive characters can map differently under the Designer user and the Velox service account;

Use it for display or human-text comparison only when the execution account's locale is part of the design. Do not use it for cryptographic material, protocol identifiers, persistent keys or machine-independent canonicalisation.

### Additional AI Info

When binding `AnsiUpperCase` to a destination, preserve its `String` type until the final assignment. Check the destination field’s type before introducing a conversion.

Use it for display or human-text comparison only when the execution account's locale is part of the design. Do not use it for cryptographic material, protocol identifiers, persistent keys or machine-independent canonicalisation.

<small>Created 2026-07-15</small>
