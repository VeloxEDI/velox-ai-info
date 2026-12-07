---
title: "MD5Hash"
description: "Returns a Base64-encoded MD5 digest of non-empty UTF-8 text."
sidebar_position: 14
classification: public
status: review-required
owner: Cam Hart
keywords:
  - velox
  - scripting
  - md5
  - hash
  - base64
---

```Delphi
Function MD5Hash( const Input : String) : String
```

### Example

```Delphi
procedure ScriptEvent(var Value: Variant);
begin
  Value := MD5Hash('fictional integration payload');
  // Non-empty input produces a 24-character padded Base64 value.
end;
```

### Usage

`MD5Hash` returns a Base64-encoded MD5 digest of non-empty UTF-8 text.

**Parameters**

| Name | Type | Description |
|---|---|---|
| `Input` | `String`, `const` | Text to hash. Non-empty text is encoded as UTF-8 without Unicode normalisation. |

**Returns**

For non-empty input, a 24-character standard Base64 representation of the 16-byte MD5 digest, including `==` padding. Empty input returns `''` instead of the Base64 form of the standard empty-byte MD5 digest.

**Behaviour**

- Equal strings with identical code-point sequences produce equal results.
- Output uses the standard Base64 alphabet `A-Z`, `a-z`, `0-9`, `+`, `/`, with `=` padding and no line wrapping.
- The hash is deterministic, unkeyed and unsalted.
- The return value represents digest bytes directly. It is not Base64 of hexadecimal text.

**Errors**

The function has no separate error return.

**Usage notes**

Store the algorithm, UTF-8 input contract and Base64 representation alongside persistent values. Use a modern keyed construction when authenticity is required. Use [`MD5HashHex`](MD5HashHex.md) only when the receiving interface requires hexadecimal rather than Base64.

### Additional Technical Info

`MD5Hash` converts a string to UTF-8, calculates its 16-byte MD5 digest and returns that digest as padded standard Base64. It exists for compatibility with integrations that specify this exact algorithm, input encoding and representation.

The Velox wrapper first initialises the result to an empty string and exits immediately when `Input = ''`. That record creates an MD5 state, converts the string with `TEncoding.UTF8.GetBytes`, updates and finalises the state, and returns 16 bytes.

**Edge cases and quirks**

- Empty input is a Velox shortcut and returns `''`. A system that hashes an empty byte sequence normally will produce a non-empty 24-character Base64 value, so callers must align this special case explicitly.
- MD5 is collision-broken. Do not use it for signatures, password storage, tamper resistance, authentication or security-sensitive uniqueness.
- Unicode normalisation is not applied. Visually identical composed and decomposed strings can hash differently.
- Base64 is only a representation of the digest; it does not strengthen or encrypt MD5.

**Related entries**

- [`MD5HashHex`](MD5HashHex.md) uses the same UTF-8/MD5 algorithm with lowercase hexadecimal output.
- [`MD5HashStream`](MD5HashStream.md) hashes exact stream bytes through shipped Indy and returns uppercase hexadecimal.
- [`SHA1Hash`](SHA1Hash.md) is the analogous legacy SHA-1/Base64 helper.
- [`HashString`](HashString.md) returns an unkeyed SHA-384 text fingerprint.

### Additional AI Info

Check a normal input and this documented boundary before mapping the result of `MD5Hash`. Empty input is a Velox shortcut and returns `''`. A system that hashes an empty byte sequence normally will produce a non-empty 24-character Base64 value, so callers must align this special case explicitly.

<small>Created 2026-07-15</small>
