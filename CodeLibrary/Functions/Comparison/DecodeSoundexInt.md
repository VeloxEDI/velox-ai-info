---
title: "DecodeSoundexInt"
description: "Decodes an integer produced by SoundexInt into its Soundex code string."
sidebar_position: 7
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
Function DecodeSoundexInt( AValue : Integer) : string
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
var
  Encoded: Integer;
begin
  // DecodeSoundexInt decodes an integer produced by SoundexInt into its Soundex code string.
  Encoded := SoundexInt('Robert', 4);
  Value := DecodeSoundexInt(Encoded);
end;
```

### Usage

`DecodeSoundexInt` decodes an integer produced by SoundexInt into its Soundex code string.

**Parameters**

| Name | Type | Description |
|---|---|---|
| `AValue` | `Integer` | Encoded integer produced by Velox `SoundexInt`. Arbitrary or negative integers are outside the supported round-trip contract. |

**Returns**

The reconstructed Soundex code. For normal encoded values, the intended length is carried in the value and is between one and eight characters.

**Behaviour**

For valid encodings of ordinary lengths, the result is the normalised Soundex code, not the source spelling. The result can be passed to equality or grouping logic, but Soundex collisions are expected and must not be treated as proof that names are identical.

**Errors**

Valid values produced by `SoundexInt` have no expected exception path. Invalid negative or out-of-contract values can cause range/conversion failures or meaningless output; the function does not report a dedicated validation error.

**Usage notes**

Keep the encoded integer and decoder paired, and avoid the decoder for requested Soundex lengths one and two. If a readable code is required for interchange or diagnosis, storing the Soundex string itself avoids dependence on this integer layout and exposes the short-code quirks directly.

### Additional Technical Info

`DecodeSoundexInt` reconstructs a Soundex code string from the integer representation returned by [`SoundexInt`](SoundexInt.md). It decodes the compact representation; it cannot recover the original input word, and different words can share the same Soundex code.

**Edge cases and quirks**

- `SoundexInt('')` produces zero in the current RTL, while `DecodeSoundexInt(0)` reconstructs `A`. Empty input therefore does not round-trip to an empty code.
- The current upstream decoder has short-code quirks. Its base-26 recovery branch runs only when the encoded length is greater than two, but the following division by 26 is unconditional. A valid one-character encoding therefore decodes as `A` regardless of its encoded initial, and a valid two-character encoding loses its digit and decodes as only the initial letter. Lengths three through eight follow the matching encoder layout.
- Because the encoded length is `AValue mod 9`, arbitrary integers can request nonsensical reconstruction states.
- Arbitrary large positive values can yield multi-character decimal fragments or a first character outside `A` through `Z`; the function does not constrain them to a valid Soundex alphabet.
- Negative values can produce negative remainders and an invalid `Chr` input. The exact failure or output can depend on Velox range-check configuration. Do not pass them.
- This operation is tied to encoding layout. Do not persist the integer as an implementation-independent phonetic data standard without versioning that contract.

**Side effects**

None. The function allocates only its result string.

**Related entries**

- [`SoundexInt`](SoundexInt.md) creates the matching integer representation.
- [`DecodeSoundexWord`](DecodeSoundexWord.md) decodes the fixed four-character Word representation.
- [`SoundexWord`](SoundexWord.md) creates that fixed Word representation.

### Additional AI Info

Check a normal input and this documented boundary before mapping the result of `DecodeSoundexInt`. Negative values can produce negative remainders and an invalid `Chr` input. The exact failure or output can depend on Velox range-check configuration. Do not pass them.

<small>Created 2026-07-15</small>
