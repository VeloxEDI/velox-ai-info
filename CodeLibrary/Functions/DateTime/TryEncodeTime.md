---
title: "TryEncodeTime"
description: "Tries to encode hour, minute, second and millisecond fields as a time-of-day fraction."
sidebar_position: 152
classification: public
status: review-required
owner: Cam Hart
keywords:
  - velox
  - scripting
  - time
  - encoding
  - validation
  - milliseconds
---

```Delphi
function TryEncodeTime(Hour, Min, Sec, MSec: Word;
  var Time: TDateTime): Boolean;
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
var
  EncodedTime: TDateTime;
begin
  // TryEncodeTime tries to encode hour, minute, second and millisecond fields as a time-of-day fraction.
  if TryEncodeTime(14, 30, 45, 125, EncodedTime) then
    Value := EncodedTime;
end;
```

### Usage

`TryEncodeTime` tries to encode hour, minute, second and millisecond fields as a time-of-day fraction.

**Parameters**

| Name | Type | Description |
|---|---|---|
| `Hour` | `Word` | Hour `0..23`. |
| `Min` | `Word` | Minute `0..59`. |
| `Sec` | `Word` | Second `0..59`; leap-second value 60 is invalid. |
| `MSec` | `Word` | Millisecond `0..999`. |
| `Time` | `TDateTime`, `var` | Receives the encoded fraction on success. |

**Errors**

Any error encountered while encoding returns `False` instead of being raised to the script.

### Additional Technical Info

`TryEncodeTime` exposes a Velox adapter that attempts to encode four clock fields as a time-only `TDateTime` fraction. It catches encoding exceptions and returns a Boolean result.

**Returns**

Inside a broad `try/except`, it assigns `Time := EncodeTime(Hour, Min, Sec, MSec)` and returns `True`; any exception is swallowed and converted to `False`.

**Edge cases and quirks**

- On failure, the assignment never completes and the script's `var Time` retains its previous numeric value. Consume it only after a `True` result.
- The adapter catches every exception, not just the expected `EConvertError`; diagnostic detail is discarded.
- There is no date or timezone information in the returned fraction.
- Precision is one millisecond.

**Side effects**

Writes `Time` on success only. No I/O or shared state.

**Related entries**

- [`EncodeTime`](EncodeTime.md) propagates the conversion exception.
- [`DecodeTime`](DecodeTime.md) decomposes an encoded value.

### Additional AI Info

Use the Boolean to decide whether the date or time output is usable. Route an invalid component combination separately from a successfully encoded timestamp. Test at least one combination that is invalid for the chosen calendar convention.

<small>Created 2026-07-15</small>
