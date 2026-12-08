---
title: "DupeString"
description: "DupeString returns ACount adjacent copies of a string using Velox StrUtils allocation and repeated memory copies."
sidebar_position: 12
classification: public
status: review-required
owner: Cam Hart
keywords:
  - velox
  - scripting
  - string
  - duplicate
  - repeat
  - allocation
---

```Delphi
Function DupeString(const AText: string; ACount: Integer): string
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
var
  InputText: String;
begin
  // Use the text from the incoming record.
  InputText := 'ab';
  Value := DupeString(InputText, 3); // ababab
end;
```

### Usage

`DupeString` returns ACount adjacent copies of a string using Velox StrUtils allocation and repeated memory copies.

**Parameters and result**

| Item | Type | Description |
|---|---|---|
| `AText` | `string` | Text copied into each repetition. |
| `ACount` | `Integer` | Number of copies requested. Use a non-negative value. |
| Result | `string` | Concatenation with intended length `Length(AText) * ACount`. |

`ACount = 0` or empty `AText` produces an empty string. A count of one produces a value equal to the input.

### Additional Technical Info

`DupeString` returns `ACount` adjacent copies of `AText`. It inserts no separator and does not modify the input.

Runtime and storage are proportional to the resulting character count.

Validate any count derived from input and impose a business limit before calling it.

For one repeated character, [`StringOfChar`](StringOfChar.md) expresses the intent directly. To join a collection with separators, use a joining routine instead of embedding separators into `AText` unless a trailing separator is wanted.

### Additional AI Info

When choosing a companion entry for `DupeString`, consider [StringOfChar](StringOfChar.md) — returns a script string filled with a requested number of copies of one character.

Validate any count derived from input and impose a business limit before calling it.

<small>Created 2026-07-15</small>
