---
title: "StrToBool"
description: "Converts recognised numeric or Boolean text to a Boolean and raises for unrecognised input."
sidebar_position: 30
classification: public
status: review-required
owner: Cam Hart
keywords:
  - velox
  - scripting
  - conversion
  - boolean
  - parsing
  - object-pascal
---

```Delphi
function StrToBool(const S: string): Boolean;
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
var
  InputText: String;
begin
  // Use the text from the incoming record.
  InputText := 'true';
  Value := StrToBool(InputText);  // True
end;
```

### Usage

`StrToBool` converts recognised numeric or Boolean text to a Boolean and raises for unrecognised input.

**Parameters**

| Name | Type | Description |
|---|---|---|
| `S` | `string` | Numeric or named Boolean text. Named values are matched without regard to case. The default names are `True` and `False`. |

**Returns**

`False` for numeric zero or a recognised false name; `True` for a non-zero number or a recognised true name.

**Errors**

Use [`StrToBoolDef`](StrToBoolDef.md) for a fallback or [`TryStrToBool`](TryStrToBool.md) when failure must remain explicit without an exception.

**Usage notes**

Use named `True`/`False` text for human-readable configuration and numeric `0`/`1` only when that contract is deliberate. Do not treat every non-empty string as true.

### Additional Technical Info

`StrToBool` converts numeric text or a recognised Boolean name to `Boolean`. It tries floating-point conversion first: numeric zero becomes `False`, while any non-zero numeric value becomes `True`. If the text is not numeric, it performs a case-insensitive comparison with process-wide true and false string arrays.

An unrecognised value causes `StrToBool` to raise `EConvertError`.

**Edge cases and quirks**

- Numeric parsing precedes named-value matching. Values such as `-1`, `2.5` or `1E3` are therefore valid and return `True`; this is broader than accepting only `True` and `False`.
A decimal string can consequently be interpreted differently by the two public functions if those settings differ.
They enter the numeric path; the current non-zero comparison produces `True`. Avoid using special floating values as Boolean input.
- Named values are case-insensitive but are not trimmed by the Boolean-name comparison. Numeric parsing accepts its own leading/trailing-space grammar; a spaced named value such as `" true "` is not a match.
- `TrueBoolStrs` and `FalseBoolStrs` are mutable process-wide arrays. Empty arrays are populated lazily with `True` and `False`; host customisation can add other accepted names.

**Side effects**

The first non-numeric Boolean conversion can initialise the two process-wide Boolean string arrays. The function does not change Velox data or module state.

**Related entries**

- [`StrToBoolDef`](StrToBoolDef.md) returns a caller-supplied fallback for unrecognised text.
- [`TryStrToBool`](TryStrToBool.md) reports conversion success separately from the parsed value.
- [`StrToFloat`](StrToFloat.md) exposes Velox's system-locale floating parser directly.

### Additional AI Info

When an input can be malformed, decide how the destination should represent it. [StrToBoolDef](StrToBoolDef.md) lets the script supply a fallback. A fallback that is also a valid result can hide a rejected input.

<small>Created 2026-07-15</small>
