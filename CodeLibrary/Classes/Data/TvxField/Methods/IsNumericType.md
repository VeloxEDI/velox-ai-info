---
title: IsNumericType
description: Reports whether the field DataType belongs to Velox's fixed numeric and date/time set.
sidebar_position: 5
classification: public
status: review-required
owner: Cam Hart
keywords: [velox, scripting, field, numeric, datatype, boolean, date]
---

```Delphi
function IsNumericType: Boolean
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
begin
  // IsNumericType reports whether the field DataType belongs to Velox's fixed numeric and date/time set.
  Value := Field.IsNumericType;
end;
```

### Usage

`IsNumericType` reports whether the field DataType belongs to Velox's fixed numeric and date/time set.

### Additional Technical Info

`IsNumericType` performs a fixed `DataType in [...]` membership test.

It returns true for:

```text
ftSmallint, ftInteger, ftWord, ftBoolean, ftFloat, ftCurrency,
ftBCD, ftDate, ftTime, ftDateTime, ftAutoInc, ftLargeint,
ftFMTBcd, ftSingle, ftExtended, ftShortint, ftByte, ftLongWord,
ftTimeStamp
```

The source lists `ftLongWord` twice; set membership makes the duplicate harmless. Boolean and date/time values are deliberately included because [`IsNullZero`](IsNullZero.md) and [`SetIfZero`](SetIfZero.md) compare this group with zero. All [`IsDateType`](IsDateType.md) values are therefore also numeric by this method.

This is not a general conversion-capability test. Unlisted field types return false, including `ftTimeStampOffset` and any later/specialised numeric-like types. Check the concrete field and intended conversion separately.

The Velox Scripting compiler registration string contains an extra final `)` after `boolean`. Its method parser completes the return type before that trailing token, while the runtime importer binds `TvxField.IsNumericType` under the expected name.

### Additional AI Info

Use `Field.IsNumericType` with the `TvxField` receiver illustrated here. The example accesses it through [Field](../../../../Variables/Data/Field.md).

<small>Created 2026-07-15</small>
