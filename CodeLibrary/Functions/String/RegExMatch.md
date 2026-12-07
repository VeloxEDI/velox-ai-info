---
title: "RegExMatch"
description: "RegExMatch reports whether a Velox regular expression finds any non-empty match within an input string."
sidebar_position: 41
classification: public
status: review-required
owner: Cam Hart
keywords:
  - velox
  - scripting
  - string
  - regex
  - match
---

```Delphi
Function RegExMatch( const ARegExpr, AInputStr : string) : boolean
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
var
  InputText: String;
begin
  // Use the text from the incoming record.
  InputText := '^[A-Z]{2}-[0-9]{4}$';
  Value := RegExMatch(InputText, 'NZ-2048'); // True
end;
```

### Usage

`RegExMatch` reports whether a Velox regular expression finds any non-empty match within an input string.

**Parameters**

| Parameter | Meaning |
|---|---|
| `ARegExpr` | Velox/PCRE regular-expression pattern. |
| `AInputStr` | String searched by the pattern. |

**Return value**

`True` if `TRegEx.IsMatch(AInputStr, ARegExpr)` succeeds; otherwise `False`.

**Important behavior and quirks**

- Parameter order is pattern first, input second, although Velox's method receives input first.
- The default options are used. In the installed runtime these include `roNotEmpty`, so a pattern does not report success solely for an empty match.
- Matching is case-sensitive unless the expression supplies a supported inline case-insensitive option.
- `RegExMatch('cat', 'concatenate')` is `True`; use `^cat$` when the entire input must match.
- A Boolean `False` means no qualifying match, not that the pattern was invalid.

### Additional Technical Info

`RegExMatch` returns whether `ARegExpr` finds a non-empty match in `AInputStr`. The function searches anywhere in the input unless the pattern includes anchors such as `^` and `$`.

Expressions with catastrophic backtracking can consume disproportionate CPU; inputs and patterns from untrusted sources require external size, complexity or timeout controls.

### Additional AI Info

Use distinguishable sample values for `ARegExpr`, `AInputStr` when checking `RegExMatch`. They share the `string` type, so a successful compile alone cannot detect reversed arguments.

<small>Created 2026-07-15</small>
