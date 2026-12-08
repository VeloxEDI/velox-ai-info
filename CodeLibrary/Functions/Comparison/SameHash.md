---
title: "SameHash"
description: "Returns true only when two hash strings are exactly equal and at least one is non-empty."
sidebar_position: 26
classification: public
status: review-required
owner: Cam Hart
keywords:
  - velox
  - scripting
  - comparison
  - hash
  - string
  - equality
---

```Delphi
Function SameHash(const aHash1, aHash2 : string) : boolean;
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
begin
  // SameHash returns true only when two hash strings are exactly equal and at least one is non-empty.
  Value := SameHash('A1B2C3', 'A1B2C3');
end;
```

### Usage

`SameHash` returns true only when two hash strings are exactly equal and at least one is non-empty.

**Parameters**

| Name | Type | Description |
|---|---|---|
| `aHash1` | `string`, `const` | First already-calculated hash representation. |
| `aHash2` | `string`, `const` | Second already-calculated hash representation. |

**Returns**

`True` only when the strings are exactly equal and are not both empty. Because equal strings have the same emptiness, this is equivalent to requiring two equal non-empty strings.

**Behaviour**

`SameHash('', '')` returns `False`. Empty versus non-empty returns `False`. Matching case, whitespace and prefix characters are all required for a `True` result.

**Errors**

There is no normal content-dependent exception path. Values that cannot be converted to `string` can fail before the function is entered.

**Usage notes**

Standardise the algorithm and textual encoding before calling.

### Additional Technical Info

`SameHash` compares two supplied strings exactly, but deliberately refuses to treat two empty strings as a successful hash comparison. It does not calculate, decode or validate a hash.

```text
((aHash1 <> '') or (aHash2 <> '')) and (aHash1 = aHash2)
```

The managed-string comparisons are case-sensitive and include every character.

**Edge cases and quirks**

- Textual encodings of the same bytes can compare different, for example upper- versus lower-case hexadecimal or padded versus unpadded Base64.
- Leading/trailing whitespace and embedded null characters remain significant managed-string content.
- The function cannot tell whether the strings came from the same hash algorithm, salt, encoding or input canonicalisation process.
- A matching hash is not proof that the original values are trustworthy, nor does this routine prevent deliberate collision or replay scenarios.
Do not use this helper as a timing-resistant credential or message-authentication verifier.

**Related entries**

- [`SameText`](SameText.md) performs case-insensitive text equality and is not suitable for normal hash encodings.
- [`IsNullorEmpty`](IsNullorEmpty.md) tests absence without implying a valid comparison.

### Additional AI Info

Use distinguishable sample values for `aHash1`, `aHash2` when checking `SameHash`. They share the `string` type, so a successful compile alone cannot detect reversed arguments.

**Result** `True` only when the strings are exactly equal and are not both empty. Because equal strings have the same emptiness, this is equivalent to requiring two equal non-empty strings.

<small>Created 2026-07-15</small>
