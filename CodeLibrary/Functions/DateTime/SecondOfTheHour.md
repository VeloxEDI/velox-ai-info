---
title: "SecondOfTheHour"
description: "Returns the zero-based second index within the encoded hour."
sidebar_position: 126
classification: public
status: review-required
owner: Cam Hart
keywords:
  - velox
  - scripting
  - time
  - seconds
  - hour
---

```Delphi
Function SecondOfTheHour( const AValue : TDateTime) : Word
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
var
  InputValue: TDateTime;
begin
  InputValue := EncodeDateTime(2026, 7, 16, 13, 5, 7, 900);
  Value := SecondOfTheHour(InputValue); // 307
end;
```

### Usage

`SecondOfTheHour` returns the zero-based second index within the encoded hour.

**Parameters**

| Name | Type | Description |
|---|---|---|
| `AValue` | `TDateTime`, `const` | Value whose minute and second fields are indexed. |

**Returns**

A `Word` from 0 through 3,599.

**Behaviour**

- The result resets at the start of every encoded hour.
- Hour, date and millisecond fields do not contribute.
- Milliseconds are discarded rather than rounded.
- No timezone conversion is performed.

**Usage notes**

Use `SecondOf` when only the 0-59 second component is required.

### Additional Technical Info

`SecondOfTheHour` returns the zero-based whole-second position within the encoded hour.

**Edge cases and quirks**

- This is an encoded field index, not a duration since a real timezone-aware hour boundary.
- Valid pre-epoch time fields decode normally.
- Invalid raw values can raise during `DecodeTime`.

**Related entries**

- [`SecondOf`](SecondOf.md) returns the second component.
- [`SecondOfTheDay`](SecondOfTheDay.md) includes the hour.

### Additional AI Info

Before mapping `SecondOfTheHour`, establish which period the receiver counts from. Compare [SecondOf](SecondOf.md) with this entry using a timestamp just after a hour boundary and one later in the same period.

<small>Created 2026-07-15</small>
