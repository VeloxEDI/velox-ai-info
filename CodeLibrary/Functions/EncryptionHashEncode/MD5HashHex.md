---
title: "MD5HashHex"
description: "Returns a hexadecimal MD5 digest of non-empty UTF-8 text."
sidebar_position: 15
classification: public
status: review-required
owner: Cam Hart
keywords:
  - velox
  - scripting
  - md5
  - hash
  - hexadecimal
---

```Delphi
Function MD5HashHex( const Input : String) : String
```

### Example

```Delphi
procedure ScriptEvent(var Value: Variant);
begin
  Value := MD5HashHex('fictional integration payload');
  // Non-empty input produces 32 lowercase hexadecimal characters.
end;
```

### Usage

`MD5HashHex` returns a hexadecimal MD5 digest of non-empty UTF-8 text.

**Parameters**

| Name | Type | Description |
|---|---|---|
| `Input` | `String`, `const` | Text to hash. Non-empty input is converted to UTF-8 without trimming or Unicode normalisation. |

**Returns**

For non-empty input, 32 lowercase hexadecimal characters using `0-9` and `a-f`. Empty input returns `''`, not the standard MD5 text for an empty byte sequence.

**Behaviour**

- Output is deterministic, unsalted and unkeyed.
- Input is text encoded as UTF-8; this is not a raw-byte or file hashing helper.
- Casing is part of the public representation: alphabetic digits are lowercase.
- No prefix, separator or line break is added.

**Errors**

There is no error flag or sentinel other than the deliberate empty-input result.

### Additional Technical Info

`MD5HashHex` calculates MD5 over a string's UTF-8 bytes and returns the 16-byte digest as 32 lowercase hexadecimal characters. Use it only when a legacy integration contract explicitly requires MD5 text in this form.

Velox first exits with an empty result when `Input = ''`. Velox creates an MD5 record, feeds it `TEncoding.UTF8.GetBytes(Input)`, finalises the 16-byte digest and converts each nibble through its lowercase hexadecimal table.

**Edge cases and quirks**

- Empty input returns `''` because of the Velox wrapper, even though the terminal can hash an empty string.
- MD5 has practical collision attacks and is unsuitable for security-sensitive identity, integrity, password or authentication decisions.
- [`LoadAndHashFile`](LoadAndHashFile.md) and [`MD5HashStream`](MD5HashStream.md) use shipped Indy and emit uppercase hexadecimal; string comparison is therefore case-sensitive unless the caller normalises a representation intentionally.
Its input bytes can differ from Velox UTF-8 for non-ASCII text.
- Visually identical Unicode strings are not normalised and can produce different results.

**Remarks**

When persisting or comparing the result, record `MD5`, UTF-8 and lowercase hexadecimal as part of the data contract. Hexadecimal casing does not change the digest bytes, but it does affect ordinary string equality.

**Related entries**

- [`MD5Hash`](MD5Hash.md) returns the same digest bytes as padded Base64.
- [`MD5HashStream`](MD5HashStream.md) hashes remaining stream bytes and returns uppercase hexadecimal.
- [`SHA1HashHex`](SHA1HashHex.md) provides the corresponding legacy SHA-1 representation.
- [`HashString`](HashString.md) provides a stronger SHA-384 text fingerprint.

### Additional AI Info

When choosing a companion entry for `MD5HashHex`, consider [LoadAndHashFile](LoadAndHashFile.md) — reads a file and returns an uppercase MD5 hexadecimal digest of its complete byte content.

**Result** For non-empty input, 32 lowercase hexadecimal characters using `0-9` and `a-f`. Empty input returns `''`, not the standard MD5 text for an empty byte sequence.

<small>Created 2026-07-15</small>
