---
title: "RightStr"
description: "Returns up to a requested number of trailing characters through the explicitly imported ANSI StrUtils overload."
sidebar_position: 50
classification: public
status: review-required
owner: Cam Hart
keywords:
  - velox
  - scripting
  - string
  - right
  - ansi
---

```Delphi
Function RightStr( const AText : AnsiString; const ACount : Integer) : AnsiString
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
var
  InputText: String;
begin
  // Use the text from the incoming record.
  InputText := 'INV-0042';
  Value := RightStr(InputText, 4); // 0042
end;
```

### Usage

`RightStr` returns up to a requested number of trailing characters through the explicitly imported ANSI StrUtils overload.

**Important behavior and quirks**

- Conversion into `AnsiString` uses the active code page. Characters not representable in that code page can be lost or substituted before slicing.
- `ACount` is interpreted in ANSI character/index terms of the selected overload. In a multibyte code page, character and byte counts are not interchangeable.
- The function does not trim whitespace and does not mutate the input.
- Use [`Copy`](Copy.md) when the starting position must be explicit.

### Additional Technical Info

`RightStr` returns the rightmost `ACount` characters of `AText`. The generated Velox import explicitly selects the `AnsiString` overload, matching the import comment that `LeftStr`, `RightStr` and `MidStr` must remain ANSI.

**Return rule**

the terminal executes:

```Delphi
Copy(AText, Length(AText) + 1 - ACount, ACount)
```

| Condition | Result |
|---|---|
| `ACount <= 0` | Empty string. |
| `0 < ACount < Length(AText)` | Exactly the requested trailing characters. |
| `ACount >= Length(AText)` | Complete input. |
| Empty input | Empty string. |

### Additional AI Info

When choosing a companion entry for `RightStr`, consider [Copy](Copy.md) — returns up to iCount characters from a one-based string position, truncating safely at the source end.

Use [`Copy`](Copy.md) when the starting position must be explicit.

<small>Created 2026-07-15</small>
