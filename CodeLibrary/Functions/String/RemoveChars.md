---
title: "RemoveChars"
description: "Removes every occurrence of each character listed in a string by applying repeated case-sensitive replace-all passes."
sidebar_position: 43
classification: public
status: review-required
owner: Cam Hart
keywords:
  - velox
  - scripting
  - string
  - remove
  - characters
---

```Delphi
Function RemoveChars( const s : string; const aCharsToRemove : string) : string
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
var
  InputText: String;
begin
  // Use the text from the incoming record.
  InputText := 'INV-2026/0042';
  Value := RemoveChars(InputText, '-/'); // INV20260042
end;
```

### Usage

`RemoveChars` removes every occurrence of each character listed in a string by applying repeated case-sensitive replace-all passes.

**Parameters and return value**

| Item | Meaning |
|---|---|
| `s` | Source string. It is not mutated. |
| `aCharsToRemove` | String whose individual characters are to be removed. It is not interpreted as a substring or regex. |
| Result | A new string with the selected characters removed. |

**Important behavior and quirks**

- An empty removal list returns the original text.
- Duplicate characters in the removal list do not change the result, but cause redundant full-string passes.
- `RemoveChars('AaA', 'A')` returns `a`; lowercase and uppercase are distinct.
- The routine removes UTF-16 code units, not user-perceived grapheme clusters. Supplying one half of a surrogate pair can create invalid Unicode text.
- Unlike [`RemoveChars2`](RemoveChars2.md), Velox is length-based and does not stop merely because the source contains an embedded NUL.

### Additional Technical Info

`RemoveChars` returns `s` after removing every occurrence of every code unit listed in `aCharsToRemove`. The removal list is a string, so each of its positions is processed independently and in order.

**How it works**

Velox starts with `Result := s`. For each one-based position in `aCharsToRemove`, it runs `StringReplace(Result, aCharsToRemove[i], '', [rfReplaceAll])`. Search is case-sensitive because `rfIgnoreCase` is not supplied.

For a long source or large removal list, a set-based single pass can be substantially cheaper.

### Additional AI Info

Check a normal input and this documented boundary before mapping the result of `RemoveChars`. An empty removal list returns the original text.

<small>Created 2026-07-15</small>
