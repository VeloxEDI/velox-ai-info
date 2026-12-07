---
title: "LeftStr"
description: "LeftStr returns up to ACount leading units from an AnsiString."
sidebar_position: 27
classification: public
status: review-required
owner: Cam Hart
keywords:
  - velox
  - scripting
  - string
  - left
  - substring
  - ansi
---

```Delphi
Function LeftStr(const AText: AnsiString; const ACount: Integer): AnsiString
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
var
  InputText: String;
begin
  // Use the text from the incoming record.
  InputText := 'ABCDEFGHIJ';
  Value := LeftStr(InputText, 4); // ABCD
end;
```

### Usage

`LeftStr` returns up to `ACount` leading units from an `AnsiString`.

**Parameters and result**

| Item | Type | Description |
|---|---|---|
| `AText` | `AnsiString` | Source text. |
| `ACount` | `Integer` | Maximum leading units to return. |
| Result | `AnsiString` | Leading substring, full input if the count exceeds its length, or empty for a non-positive count. |

Empty input returns empty. No trimming, case conversion or padding occurs. Oversized counts truncate safely to the available source.

**Encoding boundary**

An ANSI string length and copy count are byte/code-unit based. If the active code page represents a character with multiple bytes, a boundary can split that encoding. Avoid arbitrary slicing of international text unless its encoding and valid boundaries are known.

[`MidStr`](MidStr.md) performs the same ANSI-unit slicing from a caller-supplied start position.

### Additional Technical Info

`LeftStr` returns the leading portion of `AText`, limited to `ACount` ANSI string units. It leaves the input unchanged and is equivalent to `Copy(AText, 1, ACount)`.

### Additional AI Info

When choosing a companion entry for `LeftStr`, consider [MidStr](MidStr.md) — midStr returns up to ACount AnsiString units from a one-based start position.

<small>Created 2026-07-15</small>
