---
title: "FormatDateTime"
description: "Formats a TDateTime using date and time tokens and the host’s Windows system-default locale."
sidebar_position: 2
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
  - date-time-formatting
---

```Delphi
Function FormatDateTime(const Format: string; DateTime: TDateTime): string
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
var
  InputValue: TDateTime;
begin
  InputValue := EncodeDateTime(2026, 7, 19, 14, 30, 45, 125);
  Value := FormatDateTime('yyyy-mm-dd hh":"nn":"ss"."zzz', InputValue);
  // 2026-07-19 14:30:45.125
end;
```

### Usage

Use `FormatDateTime` when a script needs to turn a `TDateTime` into display, filename, log or message text using Velox date/time pattern tokens. Quote literal separators when the output must be stable across machines; for example, `yyyy-mm-dd hh":"nn":"ss"` keeps the colon characters literal instead of using locale-specific separators.

The function formats the value exactly as supplied and does not convert between local time and UTC. Establish the intended time basis before formatting, especially for data exchanged with another system, and use an explicit interchange format when a timezone or offset is required.

**Parameters**

| Name | Type | Description |
|---|---|---|
| `Format` | `string`, `const` | Velox pattern containing date/time tokens, literal characters and optional locale separator placeholders. |
| `DateTime` | `TDateTime` | Serial date/time to format. It carries no timezone metadata. |

**Returns**

Formatted text. Exact names, AM/PM text and unquoted `/` or `:` separators can vary with the Velox host's Windows system-default locale.

### Additional Technical Info

`FormatDateTime` formats a `TDateTime` with date/time tokens.

The [Date & Time entry](../DateTime/FormatDateTime.md) describes the same formatter.

**Pattern behavior**

- `yyyy`, `mm` and `dd` produce numeric year, month and day.
- `ddd`/`dddd` and `mmm`/`mmmm` produce locale day/month names.
- `hh`, `nn`, `ss` and `zzz` produce hour, minute, second and milliseconds.
- `m`/`mm` immediately after an hour token means minutes; elsewhere it means month. `n`/`nn` is unambiguous.
- `am/pm`, `a/p` or `ampm` selects 12-hour output and locale marker text.
- Unquoted `/` and `:` are locale placeholders. Quote them when a literal separator is required.

**Edge cases and quirks**

- No UTC/local conversion is performed. Identical serial values format identically regardless of the business meaning assigned to them.
- Locale is the machine system default, not necessarily the logged-in account's regional configuration.
- Velox generally copies unrecognised pattern characters and treats the remainder after an unmatched quote as literal text. The formatter is not a strict pattern validator.
- Windows era tokens use current-thread-locale operating-system calls, a specialised dependency that can differ from the local `TFormatSettings` record.
- Both Help paths resolve to the same scripting name. The group you browse has no effect on the formatter used by your script.
Those differences are compatibility context only.

**Side effects**

Locale reads and result allocation only. No global settings or input value are changed.

**Errors**

Permissive pattern parsing means many malformed-looking masks produce literal output rather than an exception.

**Remarks**

For the difference between locale-sensitive separators and quoted literals, see the worked example on the [Date & Time page](../DateTime/FormatDateTime.md).

**Related entries**

- [Canonical indexed `FormatDateTime`](../DateTime/FormatDateTime.md) documents the same symbol.
- [`vxFormatDateTime`](vxFormatDateTime.md) is the underlying Velox wrapper.
- [`SQLDateTime`](SQLDateTime.md) applies the wrapper with a fixed legacy SQL mask.

### Additional AI Info

When choosing a companion entry for `FormatDateTime`, consider [FormatDateTime](../DateTime/FormatDateTime.md) — formatDateTime formats a TDateTime with Velox format tokens using a fresh snapshot of the Windows system-default locale.

**Result** Formatted text. Exact names, AM/PM text and unquoted `/` or `:` separators can vary with the Velox host's Windows system-default locale.

<small>Created 2026-07-15</small>
