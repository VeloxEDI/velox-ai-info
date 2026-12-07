---
title: "LetterToDecimalNumber"
description: "Maps a lowercase ASCII letter to the fractional value 0.01 through 0.26 without validating the character."
sidebar_position: 8
classification: public
status: review-required
owner: Cam Hart
keywords:
  - velox
  - scripting
  - numeric
  - character
  - version
---

```Delphi
function LetterToDecimalNumber(aLetter: Char): Double;
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
begin
  Value := LetterToDecimalNumber('c'); // approximately 0.03
end;
```

### Usage

`LetterToDecimalNumber` maps a lowercase ASCII letter to the fractional value 0.01 through 0.26 without validating the character.

**Parameters**

| Name | Type | Description |
|---|---|---|
| `aLetter` | `Char` | Intended as a single lowercase ASCII letter. It is not converted to lower case. |

**Returns**

The `Double` result of:

```Delphi
(Ord(aLetter) - 96) / 100
```

| Input | Result |
|---|---|
| `'a'` | approximately `0.01` |
| `'z'` | approximately `0.26` |
| `'A'` | approximately `-0.31` |
| `'0'` | approximately `-0.48` |
| `'{'` | approximately `0.27` |

### Additional Technical Info

`LetterToDecimalNumber` maps lowercase ASCII `a`..`z` to the fractions `0.01`..`0.26`. Velox uses the helper when incorporating a letter-based minor product version into a numeric version value.

The function does not validate or normalize the character. Its name can be misleading: it returns a fraction, not `1` through `26`.

`Ord` returns the character's ordinal code, 96 is subtracted, and the integer difference is divided by 100 as floating point.

- Passing a multi-character string is not allowed by the `Char` declaration; explicitly select/validate one character.

### Additional AI Info

Check a normal input and this documented boundary before mapping the result of `LetterToDecimalNumber`. Passing a multi-character string is not allowed by the `Char` declaration; explicitly select/validate one character.

<small>Created 2026-07-15</small>
