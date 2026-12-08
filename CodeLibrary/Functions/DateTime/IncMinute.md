---
title: "IncMinute"
description: "Adds a signed count of whole minutes to a `TDateTime` through DateUtils timestamp arithmetic."
sidebar_position: 61
classification: public
status: review-required
owner: Cam Hart
keywords:
  - velox
  - scripting
  - date
  - time
  - minutes
  - increment
---

```Delphi
Function IncMinute(const AValue: TDateTime; const ANumberOfMinutes: Int64): TDateTime
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
var
  InputValue: TDateTime;
begin
  InputValue := EncodeDateTime(2026, 7, 18, 23, 10, 0, 0);
  Value := IncMinute(InputValue, 95); // 19 July 2026 at 00:45
end;
```

### Usage

`IncMinute` adds a signed count of whole minutes to a `TDateTime` through DateUtils timestamp arithmetic.

**Parameters**

| Name | Type | Description |
|---|---|---|
| `AValue` | `TDateTime`, `const` | Encoded date/time to adjust. The original variable is not modified. |
| `ANumberOfMinutes` | `Int64`, `const` | Signed number of whole minutes to add. Pass a negative value to subtract. |

**Returns**

A newly encoded `TDateTime` after the requested adjustment.

**Behaviour**

- The adjustment can cross minute, hour, date, month and year boundaries.
- A zero count returns the same logical date/time, subject to the millisecond normalisation described below.
- The operation treats `TDateTime` as an untagged numeric value. It does not discover or apply a timezone, daylight-saving transition or calendar-zone rule.
- Velox exposes the exact two-argument declaration shown above. The count argument is required even if an upstream library documents a default or one-argument overload.

**Usage notes**

Use this routine when the required rule is an encoded fixed minute offset. For a business rule expressed in local civil time, establish the timezone and daylight-saving policy outside this routine.

### Additional Technical Info

`IncMinute` returns a new encoded date/time after adding a signed number of minutes. Positive counts move forward and negative counts move backward.

**Edge cases and quirks**

- This is fixed-duration arithmetic: each minute represents a fixed encoded minute. It is not a timezone-aware local-calendar adjustment.
- Because the terminal converts through a millisecond timestamp, the incoming value is rounded to the nearest millisecond. Even a zero increment can therefore normalise sub-millisecond precision.
- Intermediate scaling is performed before the timestamp terminal. An extreme `ANumberOfMinutes` can overflow during multiplication even when its declared type accepted the original argument.
- Negative/pre-epoch `TDateTime` values use sign-sensitive encoding. The timestamp conversion is designed to preserve chronological arithmetic, but direct numeric comparisons with the result need the normal pre-epoch precautions.
- Floating-point `TDateTime` representation means the returned `Double` should not be tested for exact binary equality when a tolerance or component comparison is more appropriate.

**Related entries**

- [`IncSecond`](IncSecond.md) is the next routine in the implementation chain.
- [`IncHour`](IncHour.md) provides a related date/time operation.

### Additional AI Info

When choosing a companion entry for `IncMinute`, consider [IncSecond](IncSecond.md) — adds a signed count of whole seconds to a `TDateTime` through DateUtils timestamp arithmetic.

Use this routine when the required rule is an encoded fixed minute offset. For a business rule expressed in local civil time, establish the timezone and daylight-saving policy outside this routine.

<small>Created 2026-07-15</small>
