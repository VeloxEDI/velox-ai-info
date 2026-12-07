---
title: TSoundexLength
description: "Set the length of a Soundex name-matching code."
sidebar_position: 8
classification: public
status: review-required
owner: Cam Hart
keywords: [velox, scripting, reference, soundex, length, longint, subrange]
---

```Delphi
TSoundexLength = LongInt
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
var
  CodeLength: TSoundexLength;
  Name: String;
  Code: String;
begin
  // Build a four-character sound code for the name.
  Name := 'Order';
  CodeLength := 4;
  Code := Soundex(Name, CodeLength);
  Value := Code;
end;
```

### Usage

Use `TSoundexLength` for the number of characters in the code returned by [Soundex](../../Functions/Comparison/Soundex.md). Four is the usual choice. Use the same length for both names when you compare [similarity](../../Functions/Comparison/SoundexSimilar.md) or [sort their codes](../../Functions/Comparison/SoundexCompare.md).

### Additional Technical Info

Choose a small positive number of at least two. Short codes can group many names together. Long codes can contain extra zero padding. For a packed integer code, use [TSoundexIntLength](TSoundexIntLength.md).

### Additional AI Info

For a real script declaration that uses `TSoundexLength`, start with [Soundex](../../Functions/Comparison/Soundex.md), [SoundexCompare](../../Functions/Comparison/SoundexCompare.md). Match the parameter or result type there before choosing a conversion or assigning a literal.

<small>Created 2026-07-15</small>
