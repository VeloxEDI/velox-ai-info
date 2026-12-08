---
title: "MatchText"
description: "MatchText reports whether text equals any value in a string array using Velox's case-insensitive text comparison."
sidebar_position: 20
classification: public
status: review-required
owner: Cam Hart
keywords:
  - velox
  - scripting
  - comparison
  - text
  - array
  - case-insensitive
---

```Delphi
Function MatchText( const AText : string; const AValues : TStringArray) : Boolean
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
var
  Allowed: TStringArray;
begin
  // MatchText reports whether text equals any value in a string array using Velox's case-insensitive text comparison.
  SetLength(Allowed, 2);
  Allowed[0] := 'Ready';
  Allowed[1] := 'Complete';
  Value := MatchText('complete', Allowed);
  // Returns True.
end;
```

### Usage

`MatchText` reports whether text equals any value in a string array using Velox's case-insensitive text comparison.

**Parameters**

| Name | Type | Description |
|---|---|---|
| `AText` | `string`, `const` | Text to find. It is not trimmed or otherwise normalised. |
| `AValues` | `TStringArray`, `const` | Candidate strings inspected from the lowest to the highest array index. |

**Returns**

`True` at the first case-insensitive full-string match; `False` when the array is empty or no element matches.

**Behaviour**

Order affects only how soon the function can return. Duplicate candidates do not change the Boolean result. Empty text can match an empty array element. Whitespace, punctuation and embedded null characters remain part of the managed strings and are compared.

**Errors**

There is no normal content-dependent exception path. An invalid/uninitialised array value or a value that cannot be converted to the declared parameter type can fail in Velox before the Velox function is entered.

**Usage notes**

For stable protocol tokens, prefer a defined ASCII vocabulary and document whether surrounding whitespace is valid. Use [`SameText`](SameText.md) for one candidate or [`MatchPattern`](MatchPattern.md) for Velox wildcard matching.

### Additional Technical Info

`MatchText` reports whether `AText` equals at least one element of `AValues` without case sensitivity. It compares complete strings; it does not search for substrings or patterns.

On Windows, non-ASCII comparison uses the user-default locale with the ignore-case flag; current source has a faster ordinal path for equal/ASCII text.

**Edge cases and quirks**

- A nil or zero-length dynamic array returns `False`.
- Case-insensitive comparison is locale-aware for non-ASCII text on Windows. A mapping can therefore depend on the account and locale under which the Velox process runs.
- The comparison does not perform Unicode normalisation; canonically equivalent sequences can remain different.
- There is no trim, wildcard or substring behaviour. For example, `'Ready '` does not match `'ready'`.

**Side effects**

None. Neither the target text nor the array is modified.

**Related entries**

- [`SameText`](SameText.md) compares one pair using ordinal ASCII case folding.
- [`MatchPattern`](MatchPattern.md) supports `*` and `?` wildcards.
- [`ContainsText`](ContainsText.md) searches within one string.

### Additional AI Info

When choosing a companion entry for `MatchText`, consider [SameText](SameText.md) — sameText reports whether two strings are equal without case sensitivity using Velox's ordinal text rules.

**Result** `True` at the first case-insensitive full-string match; `False` when the array is empty or no element matches.

<small>Created 2026-07-15</small>
