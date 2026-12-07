---
title: "StringReplaceFirst"
description: "StringReplaceFirst replaces the first non-overlapping occurrence of a pattern using case-insensitive Velox string comparison."
sidebar_position: 60
classification: public
status: review-required
owner: Cam Hart
keywords:
  - velox
  - scripting
  - string
  - replace-first
  - case-insensitive
---

```Delphi
Function StringReplaceFirst( const S, OldPattern, NewPattern : string) : string
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
var
  InputText: String;
begin
  // Use the text from the incoming record.
  InputText := 'North NORTH north';
  Value := StringReplaceFirst(InputText, 'north', 'South');
  // South NORTH north
end;
```

### Usage

`StringReplaceFirst` replaces the first non-overlapping occurrence of a pattern using case-insensitive Velox string comparison.

**Important behavior and quirks**

- Matching is always case-insensitive; there is no flag for a case-sensitive first replacement.
- Empty source or empty old pattern is returned unchanged.
- The first match is determined from the beginning of the source. Later occurrences remain exactly as supplied.
- `OldPattern` is literal text, not a regex or wildcard expression.
- `NewPattern` can be empty to delete the first match.
- Non-ASCII ignore-case results can depend on Velox's current locale/case-conversion behavior.
- Embedded NUL remains part of the length-counted source.

### Additional Technical Info

`StringReplaceFirst` replaces only the earliest case-insensitive occurrence of `OldPattern` in `S`. It returns a new string and leaves the input unchanged.

**How it works**

Because `rfReplaceAll` is absent, scanning stops after the first match.

### Additional AI Info

Use distinguishable sample values for `S`, `OldPattern`, `NewPattern` when checking `StringReplaceFirst`. They share the `string` type, so a successful compile alone cannot detect reversed arguments.

<small>Created 2026-07-15</small>
