---
title: "SameText"
description: "SameText reports whether two strings are equal without case sensitivity using Velox's ordinal text rules."
sidebar_position: 27
classification: public
status: review-required
owner: Cam Hart
keywords:
  - velox
  - scripting
  - comparison
  - text
  - equality
  - case-insensitive
---

```Delphi
Function SameText( const S1, S2 : string) : Boolean
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
begin
  // Check whether the codes match when their letters have different case.
  Value := SameText('Ready', 'READY');
  // Returns True.
end;
```

### Usage

`SameText` reports whether two strings are equal without case sensitivity using Velox's ordinal text rules.

**Parameters**

| Name | Type | Description |
|---|---|---|
| `S1` | `string`, `const` | First complete string. |
| `S2` | `string`, `const` | Second complete string. |

**Returns**

`True` when the strings have equal length and every UTF-16 code unit compares equal after ASCII `a` through `z` are folded to uppercase; otherwise `False`.

**Behaviour**

Two empty strings are same. Case differences within the ASCII alphabet are ignored. Length, whitespace, punctuation, embedded null code units and all non-ASCII code-unit differences remain significant.

**Errors**

There is no normal content-dependent exception path. Values that cannot convert to `string` can fail before entry.

**Usage notes**

This routine is appropriate for case-insensitive ASCII protocol tokens. Choose an explicitly normalised and locale-defined comparison for international natural-language matching.

### Additional Technical Info

`SameText` compares two complete strings without case sensitivity under ordinal comparison rules. It is equivalent to testing whether the exposed [`CompareText`](CompareText.md) result is zero.

**Edge cases and quirks**

- This overload is ordinal, not user-locale comparison. It intentionally differs from [`MatchText`](MatchText.md), whose current terminal path uses `AnsiSameText` and the user-default locale for non-ASCII text on Windows.
- Non-ASCII case pairs such as accented letters are not generally folded by this implementation.
- Unicode normalisation is not performed. Canonically equivalent strings with different code-unit sequences can compare different.
- Comparison uses UTF-16 code units rather than grapheme clusters.
- The name does not imply trimming: `'READY '` and `'ready'` are different.

**Related entries**

- [`CompareText`](CompareText.md) returns the underlying ordinal relationship.
- [`MatchText`](MatchText.md) searches a candidate array using a different locale-aware terminal path.
- [`SameHash`](SameHash.md) performs case-sensitive non-empty equality.

### Additional AI Info

For a worked use of `SameText` inside another operation, see the example for [TvxHTTPResponse.HeaderName](../../Classes/HTTP/TvxHTTPResponse/Properties/HeaderName.md).

**Result** `True` when the strings have equal length and every UTF-16 code unit compares equal after ASCII `a` through `z` are folded to uppercase; otherwise `False`.

<small>Created 2026-07-15</small>
