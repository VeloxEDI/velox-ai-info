---
title: "DecodeSoundexWord"
description: "Decodes a Word produced by SoundexWord into its four-character Soundex code."
sidebar_position: 8
classification: public
status: review-required
owner: Cam Hart
keywords:
  - velox
  - scripting
  - comparison
  - soundex
  - phonetic
  - decoding
---

```Delphi
Function DecodeSoundexWord( AValue : Word) : string
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
var
  Encoded: Word;
begin
  // DecodeSoundexWord decodes a Word produced by SoundexWord into its four-character Soundex code.
  Encoded := SoundexWord('Robert');
  Value := DecodeSoundexWord(Encoded);
end;
```

### Usage

`DecodeSoundexWord` decodes a Word produced by SoundexWord into its four-character Soundex code.

**Parameters**

| Name | Type | Description |
|---|---|---|
| `AValue` | `Word` | Unsigned 16-bit representation created by Velox `SoundexWord`. |

**Returns**

The decoded four-component Soundex string for a valid matching encoding.

**Behaviour**

Values produced by `SoundexWord` are intended to round-trip to its normalised four-character Soundex code. Multiple source words can yield the same result; the code is suitable for candidate matching, not identity proof.

**Errors**

There is no dedicated invalid-encoding exception. Out-of-contract Word values can return meaningless characters rather than failing, so validate provenance at the data boundary.

**Usage notes**

Use the Word form only when a compact four-character Soundex key is required. Store or log the decoded string as well when operational diagnosis needs a human-readable value.

### Additional Technical Info

`DecodeSoundexWord` reconstructs the four-character Soundex code stored in the `Word` returned by [`SoundexWord`](SoundexWord.md). The result is a phonetic code, not the original word.

**Edge cases and quirks**

- The function accepts every `Word` value and performs no validity check. Type range alone does not prove the value came from `SoundexWord`.
- Arbitrary values can create a component outside the expected single Soundex digit or an initial character outside `A` through `Z`; string construction still proceeds.
- The decoder cannot recover the source word, case or punctuation removed by Soundex processing.
- The integer and Word encodings are different layouts. Do not decode a truncated or cast `SoundexInt` value with this function.
Treat persisted values as versioned implementation data rather than a universal Soundex interchange format.

**Side effects**

None. Only a result string is allocated.

**Related entries**

- [`SoundexWord`](SoundexWord.md) creates the matching encoded value.
- [`DecodeSoundexInt`](DecodeSoundexInt.md) handles the variable-length integer representation and has different edge cases.
- [`SoundexInt`](SoundexInt.md) creates that variable-length representation.

### Additional AI Info

When choosing a companion entry for `DecodeSoundexWord`, consider [SoundexWord](SoundexWord.md) — encodes a four-character Soundex code into a Word.

Use the Word form only when a compact four-character Soundex key is required. Store or log the decoded string as well when operational diagnosis needs a human-readable value.

<small>Created 2026-07-15</small>
