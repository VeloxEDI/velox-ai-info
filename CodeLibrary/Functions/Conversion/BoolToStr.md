---
title: "BoolToStr"
description: "BoolToStr converts a Boolean to numeric or configured Boolean text through Velox's SysUtils rules."
sidebar_position: 3
classification: public
status: review-required
owner: Cam Hart
keywords:
  - velox
  - scripting
  - conversion
  - boolean
  - text
  - sysutils
---

```Delphi
function BoolToStr(B: Boolean; UseBoolStrs: Boolean): string;
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
begin
  Value := BoolToStr(True, False);  // '-1'
end;
```

### Usage

`BoolToStr` converts a Boolean to numeric or configured Boolean text through Velox's SysUtils rules.

**Parameters**

| Name | Type | Description |
|---|---|---|
| `B` | `Boolean` | Value to format. |
| `UseBoolStrs` | `Boolean` | `False` selects `-1` or `0`. `True` selects the first configured true or false string. |

**Returns**

| `B` | `UseBoolStrs` | Result |
|---|---|---|
| `True` | `False` | `-1` |
| `False` | `False` | `0` |
| `True` | `True` | `TrueBoolStrs[0]`, initially `True` unless changed by the host process |
| `False` | `True` | `FalseBoolStrs[0]`, initially `False` unless changed by the host process |

**Usage notes**

Use `UseBoolStrs = False` for a stable Velox numeric representation. For an interchange contract that requires `true`/`false`, `Y`/`N` or another exact token, select it explicitly in script rather than relying on shared across the Velox process Boolean strings.

### Additional Technical Info

`UseBoolStrs` selects either fixed numeric text or the first entries in process-wide Boolean-string arrays.

With `UseBoolStrs = True`, it ensures the global `TrueBoolStrs` and `FalseBoolStrs` arrays have defaults when empty, then reads element zero from the applicable array.

**Edge cases and quirks**

- numeric text for `True` is `-1`, not `1`.
- The text form is not guaranteed to remain the English literal `True` or `False`. Host code can replace or reorder the process-wide arrays.
- Initialisation of empty Boolean-string arrays and later host mutation are shared process state. Treat a configured text result as environment-dependent.
- The function does not accept a `Variant` directly. Normal Velox Scripting parameter conversion must first produce a `Boolean`; unsupported values can fail before the call.

**Side effects**

It does not modify Velox flow data or configuration directly.

### Additional AI Info

When binding `BoolToStr` to a destination, preserve its `string` type until the final assignment. Check the destination field’s type before introducing a conversion.

<small>Created 2026-07-15</small>
