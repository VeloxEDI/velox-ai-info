---
title: "vxFormatDateTime"
description: "vxFormatDateTime formats a TDateTime with Velox tokens using a fresh Windows system-locale settings snapshot."
sidebar_position: 8
classification: public
status: review-required
owner: Cam Hart
keywords:
  - velox
  - scripting
  - format
  - date
  - time
  - locale
  - object-pascal
---

```Delphi
Function vxFormatDateTime(const Format: string; DateTime: TDateTime): string
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
var
  InputValue: TDateTime;
begin
  InputValue := EncodeDateTime(2026, 7, 19, 14, 30, 45, 125);
  Value := vxFormatDateTime('yyyy-mm-dd hh":"nn":"ss"."zzz', InputValue);
  // 2026-07-19 14:30:45.125
end;
```

### Usage

`vxFormatDateTime` formats a TDateTime with Velox tokens using a fresh Windows system-locale settings snapshot.

**Parameters**

| Name | Type | Description |
|---|---|---|
| `Format` | `string`, `const` | Velox date/time pattern. Tokens are case-insensitive; quote literal text where it could be interpreted as a token. |
| `DateTime` | `TDateTime` | Velox serial date/time. The integer part represents a date relative to 1899-12-30 and the fractional magnitude represents time. |

**Returns**

The formatted string. Names, AM/PM text and unquoted separator tokens can depend on the host's Windows system-default locale.

**Common tokens**

| Token | Output |
|---|---|
| `d`, `dd`, `ddd`, `dddd` | Day number, padded day, abbreviated day name or full day name. |
| `m`, `mm`, `mmm`, `mmmm` | Month number/padded number/abbreviated name/full name, except the minute context below. |
| `yy`, `yyyy` | Two- or four-digit year. |
| `h`, `hh` | Hour. Presence of AM/PM tokens selects 12-hour presentation. |
| `n`, `nn` | Minute. |
| `s`, `ss` | Second. |
| `z`, `zz`, `zzz` | Milliseconds with increasing zero padding. |
| `am/pm`, `a/p`, `ampm` | Locale-aware 12-hour marker forms. |
| `/`, `:` | Locale date/time separator placeholders unless quoted. |
| `c`, `ddddd`, `dddddd`, `t`, `tt` | Composite locale-driven date/time forms. |

`m` or `mm` immediately after an hour token is interpreted as minutes. Prefer `n`/`nn` for clarity.

**Usage notes**

For integration output, use numeric fields and quote punctuation that must be literal. Decide the timezone meaning before formatting and record it separately when the target requires one.

### Additional Technical Info

`vxFormatDateTime` converts a `TDateTime` to text using date/time tokens and a fresh snapshot of the Windows system-default locale. It formats the fields already encoded in the number; it does not perform timezone conversion.

The public `FormatDateTime` registration in the same import calls this function, and `SQLDateTime`/`SQLDateTimeString` use it with a fixed legacy mask.

**Literal and locale behavior**

- Text inside single or double pattern quotes is emitted literally.
- Unquoted `/` and `:` are replaced with captured locale separators.
- Month/day names and AM/PM strings come from the captured system-default settings.
- Fully numeric tokens do not make output invariant if the pattern still contains unquoted locale separator placeholders.

**Edge cases and quirks**

- `TDateTime` does not store a timezone or UTC/local marker. This function cannot infer or change one.
- The wrapper uses `LOCALE_SYSTEM_DEFAULT`, not the interactive user's locale, a source file culture or a map option.
- parser is permissive: unknown characters are generally copied, and an unmatched quote treats the remainder as literal text rather than acting as strict validation.
- An empty pattern follows composite `c` behavior rather than always returning an empty string.
- Era tokens (`g`/`gg` and `e`/`ee`) take a specialised Windows path that consults the current thread locale. That can diverge from the wrapper's otherwise system-default settings snapshot.
Those contracts are not exposed by this Velox declaration.
- Very large/invalid raw serial values can fail during field decoding. Normal script-produced `TDateTime` values stay within supported calendar range.

**Side effects**

Reads host locale information and allocates text. It does not mutate the input or global format settings.

**Errors**

Velox catches nothing. Do not use a successful call as evidence that a dynamic pattern was semantically intended; Velox accepts many literal characters.

Ordinary tokens use the local settings record and avoid races on mutable global `FormatSettings`; specialised era handling still depends on thread/OS locale services.

**Related entries**

- [`FormatDateTime`](FormatDateTime.md) exposes the same effective formatter and is also documented at its canonical Date & Time path.
- [`SQLDateTime`](SQLDateTime.md) uses this function but leaves the time-separator colon unquoted.
- [`SQLDateTimeString`](SQLDateTimeString.md) adds a zero-to-`NULL` branch and SQL quotes.
- [`EncodeDateTime`](../DateTime/EncodeDateTime.md) constructs a checked value from individual fields.

### Additional AI Info

Check a normal input and this documented boundary before mapping the result of `vxFormatDateTime`. An empty pattern follows composite `c` behavior rather than always returning an empty string.

<small>Created 2026-07-15</small>
