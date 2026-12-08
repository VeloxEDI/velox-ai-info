---
title: "IncWeek"
description: "Adds a signed count of fixed seven-day periods to a `TDateTime`."
sidebar_position: 64
classification: public
status: review-required
owner: Cam Hart
keywords:
  - velox
  - scripting
  - date
  - time
  - weeks
  - increment
---

```Delphi
Function IncWeek(const AValue: TDateTime; const ANumberOfWeeks: Integer): TDateTime
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
var
  InputValue: TDateTime;
begin
  InputValue := EncodeDateTime(2026, 7, 18, 9, 0, 0, 0);
  Value := IncWeek(InputValue, 2); // 1 August 2026 at 09:00
end;
```

### Usage

`IncWeek` adds a signed count of fixed seven-day periods to a `TDateTime`.

**Parameters**

| Name | Type | Description |
|---|---|---|
| `AValue` | `TDateTime`, `const` | Encoded date/time to adjust. The original variable is not modified. |
| `ANumberOfWeeks` | `Integer`, `const` | Signed number of whole weeks to add. Pass a negative value to subtract. |

**Returns**

A newly encoded `TDateTime` after the requested adjustment.

**Behaviour**

- The adjustment can cross minute, hour, date, month and year boundaries.
- A zero count returns the same logical date/time, subject to the millisecond normalisation described below.
- The operation treats `TDateTime` as an untagged numeric value. It does not discover or apply a timezone, daylight-saving transition or calendar-zone rule.
- Velox exposes the exact two-argument declaration shown above. The count argument is required even if an upstream library documents a default or one-argument overload.

**Usage notes**

Use this routine when the required rule is an encoded fixed week offset. For a business rule expressed in local civil time, establish the timezone and daylight-saving policy outside this routine.

### Additional Technical Info

`IncWeek` returns a new encoded date/time after adding a signed number of weeks. Positive counts move forward and negative counts move backward.

**Edge cases and quirks**

- This is fixed-duration arithmetic: each week represents exactly seven fixed 24-hour days. It is not a timezone-aware local-calendar adjustment.
- Because the terminal converts through a millisecond timestamp, the incoming value is rounded to the nearest millisecond. Even a zero increment can therefore normalise sub-millisecond precision.
- Intermediate scaling is performed before the timestamp terminal. An extreme `ANumberOfWeeks` can overflow during multiplication even when its declared type accepted the original argument.
- Negative/pre-epoch `TDateTime` values use sign-sensitive encoding. The timestamp conversion is designed to preserve chronological arithmetic, but direct numeric comparisons with the result need the normal pre-epoch precautions.
- Floating-point `TDateTime` representation means the returned `Double` should not be tested for exact binary equality when a tolerance or component comparison is more appropriate.

**Related entries**

- [`IncDay`](IncDay.md) is the next routine in the implementation chain.
- [`IncYear`](IncYear.md) provides a related date/time operation.

### Additional AI Info

For a worked use of `IncWeek` inside another operation, see the example for [WeeksPerFortnight](../../Constants/DateTime/WeeksPerFortnight.md).

Use this routine when the required rule is an encoded fixed week offset. For a business rule expressed in local civil time, establish the timezone and daylight-saving policy outside this routine.

<small>Created 2026-07-15</small>
