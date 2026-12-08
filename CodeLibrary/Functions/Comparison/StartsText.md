---
title: "StartsText"
description: "StartsText reports whether text starts with a substring using Velox's case-insensitive text comparison."
sidebar_position: 35
classification: public
status: review-required
owner: Cam Hart
keywords:
  - velox
  - scripting
  - comparison
  - text
  - prefix
  - case-insensitive
---

```Delphi
Function StartsText( const ASubText, AText : string) : Boolean
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
begin
  // StartsText reports whether text starts with a substring using Velox's case-insensitive text comparison.
  Value := StartsText('ORD-', 'ord-1042');
  // Returns True.
end;
```

### Usage

`StartsText` reports whether text starts with a substring using Velox's case-insensitive text comparison.

**Parameters**

| Name | Type | Description |
|---|---|---|
| `ASubText` | `string`, `const` | Prefix to test. |
| `AText` | `string`, `const` | Complete text whose beginning is inspected. |

**Returns**

`True` when the first `Length(ASubText)` characters of `AText` compare equal without case; otherwise `False`.

**Behaviour**

An empty prefix returns `True`, including for empty text. A non-empty prefix longer than the text returns `False`. A same-length prefix compares the complete strings. No trim or path parsing occurs.

**Errors**

There is no normal content-dependent Velox exception path. A failing Windows comparison becomes `False`, so an environmental API failure is indistinguishable from no match through this Boolean surface.

**Usage notes**

Use this function when linguistic ignore-case prefix matching is intended. For ASCII protocol tokens requiring environment-independent semantics, consider an ordinal comparison and document the accepted character set.

### Additional Technical Info

`StartsText` reports whether `AText` begins with `ASubText` without case sensitivity. Note the parameter order: the prefix is first and the complete text is second.

Because explicit counts are used, the comparison inspects only the prefix region and does not require null-terminated input. A Windows comparison failure returns zero and is surfaced as `False`; the last OS error is not raised or returned.

**Edge cases and quirks**

- Parameter order is `StartsText(ASubText, AText)`, the same as [`EndsText`](EndsText.md) but opposite to [`ContainsText`](ContainsText.md)'s text-then-subtext order.
- Non-ASCII case behaviour follows the user-default Windows locale of the Velox process account. Results can differ between interactive Designer use and a service account with different locale settings.
- Linguistic ignore-case comparison is not byte identity and does not perform explicit Unicode normalisation.
- Embedded null code units are included because the RTL supplies explicit lengths.
- Leading whitespace and punctuation are significant. The function does not establish that a prefix is a safe identifier, path or message type.

**Related entries**

- [`EndsText`](EndsText.md) tests a suffix and currently follows a different system-locale helper path.
- [`ContainsText`](ContainsText.md) searches anywhere in the text.
- [`SameText`](SameText.md) compares complete strings using ordinal ASCII case folding.
- [`MatchPattern`](MatchPattern.md) adds `*` and `?` wildcards with ASCII-only folding.

**Further reading**

- [Microsoft `CompareStringW`](https://learn.microsoft.com/en-us/windows/win32/api/stringapiset/nf-stringapiset-comparestringw) - terminal Windows comparison API used by the current RTL.

### Additional AI Info

Use distinguishable sample values for `ASubText`, `AText` when checking `StartsText`. They share the `string` type, so a successful compile alone cannot detect reversed arguments.

Use this function when linguistic ignore-case prefix matching is intended. For ASCII protocol tokens requiring environment-independent semantics, consider an ordinal comparison and document the accepted character set.

<small>Created 2026-07-15</small>
