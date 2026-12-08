---
title: "vxStringtoDateTimeValid"
description: "Parses a Velox date/time mask and reports through aSuccess whether the returned value is valid."
sidebar_position: 47
classification: public
status: review-required
owner: Cam Hart
keywords:
  - velox
  - scripting
  - conversion
  - date
  - time
  - validation
  - format mask
---

```Delphi
function vxStringtoDateTimeValid(
  const DateTimeFormat: string;
  const DateTimeStr: string;
  var aSuccess: Boolean): TDateTime;
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
var
  Parsed: TDateTime;
  IsValid: Boolean;
begin
  // VxStringtoDateTimeValid parses a Velox date/time mask and reports through aSuccess whether the returned value is valid.
  Parsed := vxStringtoDateTimeValid(
    'YYYY-MM-DD HH:NN:SS',
    '2026-07-16 14:30:00',
    IsValid);

  if IsValid then
    Value := Parsed
  else
    Value := Null;
end;
```

### Usage

`vxStringtoDateTimeValid` parses a Velox date/time mask and reports through aSuccess whether the returned value is valid.

**Parameters**

| Name | Type | Description |
|---|---|---|
| `DateTimeFormat` | `string`, `const` | Velox parsing mask, trimmed and uppercased before scanning. |
| `DateTimeStr` | `string`, `const` | Input text, trimmed and uppercased before scanning. |
| `aSuccess` | `Boolean`, `var` | Overwritten to `True` at entry and set to `False` only when a component is explicitly invalid or the final `TryEncodeDateTime` call fails. Inspect it after the call. |

**Returns**

The assembled `TDateTime` when `aSuccess=True`; otherwise `0.0`. The pair `(0.0, True)` is possible for the valid Velox epoch date 30 December 1899 midnight, whereas `(0.0, False)` reports final validation failure.

**Behaviour**

Time-only input is combined with the current local date. Velox rejects hour `24`; valid hours are `0` through `23`.

**Errors**

Normal component and range failures return `(0.0, False)` without raising.

**Usage notes**

Test `aSuccess` before using the return. If format conformance matters, separately validate separators, full input consumption and the permitted year/date range; `aSuccess=True` alone proves only that the fields retained by this permissive scanner formed an encodable date/time.

### Additional Technical Info

`vxStringtoDateTimeValid` runs Velox's custom mask-driven date/time parser and returns its final range-validation state separately in `aSuccess`. This makes a valid `TDateTime` value of zero distinguishable from ordinary parser failure, but it does not make the parser strict about separators, suffixes or every token.

1. assign `aSuccess := True` before any parsing;
2. after scanning, set the return to `0.0` and `aSuccess := False` when hour/minute/second/millisecond is `-1` or `TryEncodeDateTime` returns `False`; and
3. leave `aSuccess=True` for every result accepted by that final encoder, even if input text or mask content was ignored.

**Edge cases and quirks**

- `aSuccess` reports final component encoding, not complete conformance to `DateTimeFormat`. Unchecked separator substitutions, ignored suffixes and an omitted trailing time section can still yield `True`.
- The loop never processes a token starting at the final mask character and stops as soon as input becomes empty.
- Literal format characters are positional wildcards, quote characters consume no input, and a final one-character literal can remain unconsumed.
- `Y` and `YYY` do not set a year. Invalid `YY` text is converted through zero and can become the first year of the current century.
- Weekday tokens are not checked against the assembled date. Long weekday/month matching uses only the first three letters; month matching uses the system long-name array even for `MMM`.
- A single `H` can parse the leading `2` from input `24` and leave the `4` unchecked. `HH=24` reaches the installed encoder and fails.
- The last time field overwrites, rather than accumulates, the `timePartSpecified` flag. Any explicit `-1` component still causes final failure.
- AM/PM text other than exact `AM` is generally interpreted as PM.
- `O`/`OO` never changes the result because `IncHour` returns a value and that return is discarded. `aSuccess` does not reveal this semantic no-op.
- The incoming value of `aSuccess` has no effect; it is always overwritten at function entry.

**Side effects**

The caller's `aSuccess` variable is always mutated. No persistent Velox state is changed. Current date and system locale are observable inputs to some masks.

**Related entries**

- [`vxStringtoDateTime`](vxStringtoDateTime.md) has the same parser but no success output.
- [`StringtoDateTime`](StringtoDateTime.md) is the unprefixed alias of that no-success variant.

### Additional AI Info

Branch on the success output before using the returned date. If the destination distinguishes a failed parse from a real zero date, keep that success flag through the mapping.

<small>Created 2026-07-15</small>
