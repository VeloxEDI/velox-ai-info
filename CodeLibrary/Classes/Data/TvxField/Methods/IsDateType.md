---
title: IsDateType
description: Reports whether the field DataType belongs to Velox's fixed four-member date/time set.
sidebar_position: 2
classification: public
status: review-required
owner: Cam Hart
keywords: [velox, scripting, field, date, time, datatype]
---

```Delphi
function IsDateType: Boolean
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
begin
  // IsDateType reports whether the field DataType belongs to Velox's fixed four-member date/time set.
  Value := Field.IsDateType;
end;
```

### Usage

`IsDateType` reports whether the field DataType belongs to Velox's fixed four-member date/time set.

### Additional Technical Info

`IsDateType` compares the live field's inherited `DataType` with a hard-coded set.

It returns true only for:

| `TFieldType` | Meaning |
|---|---|
| `ftDate` | date |
| `ftTime` | time |
| `ftDateTime` | combined date/time |
| `ftTimeStamp` | SQL timestamp |

It returns false for every other value, including `ftTimeStampOffset`. This is an exact implementation list, not a test of whether the concrete field can convert through `AsDateTime`.

All four date types also occur in Velox [`IsNumericType`](IsNumericType.md), so callers should not treat the two predicates as mutually exclusive. The overlap is intentional in zero-sentinel helpers because dates/times are represented numerically and zero is a meaningful sentinel.

The field/dataset remains externally owned and unsynchronised.

### Additional AI Info

Use `Field.IsDateType` with the `TvxField` receiver illustrated here. The example accesses it through [Field](../../../../Variables/Data/Field.md).

<small>Created 2026-07-15</small>
