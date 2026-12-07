---
title: "AddQuotes"
description: "Wraps text in a chosen quote character and doubles that character unless both outer quotes already exist."
sidebar_position: 1
classification: public
status: review-required
owner: Cam Hart
keywords:
  - velox
  - scripting
  - string
  - quotes
  - escaping
---

```Delphi
Function AddQuotes(const aValue: string; aChar: Char): string
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
var
  InputText: String;
begin
  // Use the text from the incoming record.
  InputText := 'O''Brien';
  Value := AddQuotes(InputText, ''''); // 'O''Brien' enclosed in apostrophes
end;
```

### Usage

`AddQuotes` wraps text in a chosen quote character and doubles that character unless both outer quotes already exist.

**Parameters**

| Name | Type | Description |
|---|---|---|
| `aValue` | `string` | Text to inspect, escape and enclose. |
| `aChar` | `Char` | Character used for both the outer pair and embedded-character doubling. It need not be an apostrophe or quotation mark. |

**Return value**

Returns either the original already-wrapped value or a new string formed as:

```text
aChar + ReplaceEvery(aValue, aChar, aChar + aChar) + aChar
```

An empty value therefore returns two copies of `aChar`.

### Additional Technical Info

`AddQuotes` encloses a string in the supplied character. Before adding the outer pair, it doubles every occurrence of that character so quote-delimited text can represent an embedded quote. If the value already begins **and** ends with the character, the function returns it unchanged.

The Velox helper first tests `aValue[1]` and `aValue[Length(aValue)]`, with an explicit empty-string guard. Only when **both** ends equal `aChar` does it bypass all processing.

Case-insensitive matching has no practical effect when the old pattern is a single punctuation quote, but can matter if a letter is supplied as `aChar`.

For example, an input that has only a leading apostrophe has that existing apostrophe doubled before a new leading and trailing apostrophe are added. Validate or strip one-sided delimiters before calling the function.

Use the format-specific serializer or parameter binding at a trust boundary.

**Related entries**

- [`StripQuotes`](StripQuotes.md) removes one recognised outer quote pair.
- [`SafeSQL`](SafeSQL.md) performs Velox's separate SQL-text escaping operation; database parameters remain preferable.

### Additional AI Info

When choosing a companion entry for `AddQuotes`, consider [StripQuotes](StripQuotes.md) — removes one matching outer character pair and collapses doubled occurrences of that character inside.

<small>Created 2026-07-15</small>
