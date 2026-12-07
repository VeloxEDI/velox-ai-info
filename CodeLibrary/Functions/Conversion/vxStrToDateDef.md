---
title: "vxStrToDateDef"
description: "Parses a system-locale date, returning a supplied TDateTime value when conversion fails."
sidebar_position: 52
classification: public
status: review-required
owner: Cam Hart
keywords:
  - velox
  - scripting
  - conversion
  - date
  - fallback
  - locale
  - object-pascal
---

```Delphi
function vxStrToDateDef(
  const S: string;
  const Default: TDateTime): TDateTime;
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
var
  MissingDate: TDateTime;
begin
  // VxStrToDateDef parses a system-locale date, returning a supplied TDateTime value when conversion fails.
  MissingDate := 0;
  Value := vxStrToDateDef('not a date', MissingDate);
end;
```

### Usage

`vxStrToDateDef` parses a system-locale date, returning a supplied TDateTime value when conversion fails.

**Parameters**

| Name | Type | Description |
|---|---|---|
| `S` | `string`, `const` | Date text interpreted with the system `ShortDateFormat`, date separator, names and two-digit-year window. |
| `Default` | `TDateTime`, `const` | Value returned when the locale scanner does not consume a valid complete date. It is not required to contain a date-only value. |

**Returns**

The parsed midnight date on success; otherwise exactly `Default`. The return alone does not distinguish failure from a valid parsed date equal to the fallback.

**Behaviour**

Successful input follows the same contract as [`vxStrToDate`](vxStrToDate.md): locale field order and separator, current year for an omitted year, `TwoDigitYearCenturyWindow` for short years, complete consumption and a date-only result.

**Errors**

Normal conversion failures return `Default`.

**Usage notes**

Use [`vxTryStrToDate`](vxTryStrToDate.md) when downstream logic needs a reliable success indicator. A fallback should encode an explicit optional-data rule rather than hide malformed mandatory dates.

### Additional Technical Info

`vxStrToDateDef` parses a complete Windows system-locale date and returns a caller-supplied `Default` value when parsing or date validation fails.

The fictional example deliberately chooses zero as its fallback.

**Edge cases and quirks**

- A fallback collision is indistinguishable. This is especially common with `Default=0`, because 30 December 1899 is a valid parsed date.
- Every ordinary failure selects the same value: wrong locale order, wrong separator, invalid leap day, missing field, time suffix and unrelated trailing text are not differentiated.
- Omitting a year makes successful output depend on the current year. Two-digit-year output depends on the moving century window.
- The settings record comes from Windows `LOCALE_SYSTEM_DEFAULT`, not a service account or interactive user's regional preference.

**Side effects**

None beyond local locale/scanner state. The call does not mutate `Default` or persistent Velox data.

Local settings avoid Velox global-format races; host locale changes can alter subsequent calls.

**Related entries**

- [`vxStrToDate`](vxStrToDate.md) raises for the same invalid input.
- [`vxTryStrToDate`](vxTryStrToDate.md) returns a Boolean and an output date.
- [`vxStringtoDateTimeValid`](vxStringtoDateTimeValid.md) accepts a caller-supplied Velox mask and reports the custom parser's final encoder state.

### Additional AI Info

Choose a fallback that the destination can distinguish from a valid result. Use [vxStrToDate](vxStrToDate.md) when invalid input should follow the conversion-error path.

<small>Created 2026-07-15</small>
