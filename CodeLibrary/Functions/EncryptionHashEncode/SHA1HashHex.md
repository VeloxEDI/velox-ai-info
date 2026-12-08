---
title: "SHA1HashHex"
description: "Returns a hexadecimal SHA-1 digest of non-empty UTF-8 text."
sidebar_position: 18
classification: public
status: review-required
owner: Cam Hart
keywords:
  - velox
  - scripting
  - sha-1
  - hash
  - hexadecimal
---

```Delphi
Function SHA1HashHex( const Input : String) : String
```

### Example

```Delphi
procedure ScriptEvent(var Value: Variant);
begin
  Value := SHA1HashHex('fictional integration payload');
  // Non-empty input produces 40 lowercase hexadecimal characters.
end;
```

### Usage

`SHA1HashHex` returns a hexadecimal SHA-1 digest of non-empty UTF-8 text.

**Parameters**

| Name | Type | Description |
|---|---|---|
| `Input` | `String`, `const` | Text to hash. Non-empty input is converted to UTF-8 without trimming or Unicode normalisation. |

**Returns**

For non-empty input, 40 lowercase hexadecimal characters using `0-9` and `a-f`. Empty input returns `''`, not the standard SHA-1 text for an empty byte sequence.

**Behaviour**

- Output is deterministic, unkeyed and unsalted.
- The helper hashes UTF-8 text, not arbitrary bytes or file content.
- Alphabetic hexadecimal digits are lowercase and no prefix or separators are included.
- Exact code-point sequences matter; whitespace and casing are not normalised.

**Errors**

There is no error flag or fallback value beyond the deliberate empty-input result.

**Usage notes**

When a stored or exchanged value must remain interoperable, specify `SHA-1`, UTF-8 and lowercase hexadecimal together. Do not infer authenticity merely because a supplied hash matches.

### Additional Technical Info

`SHA1HashHex` calculates SHA-1 over a string's UTF-8 bytes and returns the 20-byte digest as 40 lowercase hexadecimal characters. It is retained for interfaces that explicitly require the legacy SHA-1 representation.

Velox exits with an empty result when `Input = ''`.

**Edge cases and quirks**

- Empty input returns `''` because of the Velox wrapper, although the terminal can calculate the standard empty-byte digest.
- SHA-1 is collision-broken and unsuitable for adversarial integrity, signatures, password storage, authentication or new security protocols.
- Unicode normalisation is not applied, so visually identical text can have different hashes.

**Related entries**

- [`SHA1Hash`](SHA1Hash.md) returns the same digest bytes as padded Base64.
- [`MD5HashHex`](MD5HashHex.md) is the analogous legacy MD5 helper.
- [`HashString`](HashString.md) returns an unkeyed SHA-384 fingerprint.
- [`HMACSHA256Hex`](HMACSHA256Hex.md) returns a keyed SHA-256 MAC as uppercase hexadecimal.

### Additional AI Info

When choosing a companion entry for `SHA1HashHex`, consider [SHA1Hash](SHA1Hash.md) — returns a Base64-encoded SHA-1 digest of non-empty UTF-8 text.

**Result** For non-empty input, 40 lowercase hexadecimal characters using `0-9` and `a-f`. Empty input returns `''`, not the standard SHA-1 text for an empty byte sequence.

<small>Created 2026-07-15</small>
