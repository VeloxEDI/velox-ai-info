---
title: String
description: Stores managed UnicodeString text as 1-based UTF-16 code units, distinct from ANSI Char, PChar and UTF8String aliases.
sidebar_position: 14
classification: public
status: review-required
owner: Cam Hart
keywords: [velox, scripting, type, string, unicode, utf16, managed]
---

```Delphi
String
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
var
  Code: String;
  Name: String;
  LabelText: String;
begin
  // Stores managed UnicodeString text as 1-based UTF-16 code units, distinct from ANSI Char, PChar and UTF8String aliases.
  Code := 'ORD';
  Name := 'Order';
  LabelText := Code + ' - ' + Name;
  Value := LabelText;
end;
```

### Usage

Stores managed UnicodeString text as 1-based UTF-16 code units, distinct from ANSI Char, PChar and UTF8String aliases.

### Additional Technical Info

String indexing is 1-based and Length counts UTF-16 code units, not Unicode grapheme clusters. A supplementary Unicode code point uses a surrogate pair (two positions), and a user-perceived character can contain multiple code points. Avoid cutting arbitrary international text at unchecked code-unit positions.

The public script [`Char`](Char.md) remains an 8-bit AnsiChar. Assigning a non-ASCII String code unit to Char can narrow. [`PChar`](PChar.md) is an ANSI NUL-terminated pointer, not a durable pointer to String's UTF-16 storage.

Some importer surfaces deliberately declare `UTF8String` as `AnsiString`. Those values contain encoded UTF-8 bytes, while String contains Unicode text. Use explicit UTF-8 conversion at that boundary; implicit ANSI casts can use the server code page and lose characters.

Strings are managed, reference-counted values and may contain embedded NUL characters. Assignment normally shares storage until mutation but that is an implementation detail, not an interchange contract. Do not expose their memory address or retain a PChar across changes.

Stream Read/Write methods are a special unsafe adapter: their String argument is treated as untyped bytes and is not resized or encoded. Follow those member pages; do not generalize that behavior to normal text.

### Additional AI Info

For a real script declaration that uses `String`, start with [Zip](../../Functions/Compression/Zip.md), [Pos](../../Functions/String/Pos.md). Match the parameter or result type there before choosing a conversion or assigning a literal.

<small>Created 2026-07-15</small>
