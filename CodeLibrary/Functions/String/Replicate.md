---
title: "Replicate"
description: "Returns a script string containing one character repeated a requested number of times."
sidebar_position: 47
classification: public
status: review-required
owner: Cam Hart
keywords:
  - velox
  - scripting
  - string
  - repeat
  - character
---

```Delphi
function Replicate(C: Char; I: LongInt): String;
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
var
  InputText: String;
begin
  // Use the text from the incoming record.
  InputText := '-';
  Value := Replicate(InputText, 5); // -----
end;
```

### Usage

`Replicate` returns a script string containing one character repeated a requested number of times.

**Parameters and return value**

| Item | Meaning |
|---|---|
| `C` | Character to repeat. The runtime retrieves it through its string representation and uses the first character. |
| `I` | Requested signed repetition count. |
| Result | `StringOfChar(C, I)`. A nonpositive count yields empty text in the current Velox. |

**Important behavior and quirks**

- `Replicate` does not repeat a multi-character string. Use [`StringOfString`](StringOfString.md) for that purpose.
- `C = #0` creates a string containing embedded NUL code units. Its Velox length is still `I`, but pointer-based helpers may treat it as empty or stop at the first NUL.
- The result contains code units, not grapheme clusters.
- Very large counts can raise an allocation or integer-overflow exception.

### Additional Technical Info

`Replicate` returns `I` copies of the character `C`.

### Additional AI Info

When choosing a companion entry for `Replicate`, consider [StringOfString](StringOfString.md) — returns a complete source string concatenated with itself a requested number of times using exact preallocation.

<small>Created 2026-07-15</small>
