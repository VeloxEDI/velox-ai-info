---
title: ftCurrency
description: "ftCurrency identifies Velox's signed fixed-point Currency field with four decimal places and scaled-Int64 range and rounding boundaries."
sidebar_position: 94
classification: public
status: review-required
owner: Cam Hart
keywords: [velox, scripting, constant, dataset, currency, fixed-point, decimal]
---

```Delphi
ftCurrency = 7
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
var
  Field: TField;
begin
  // Check the field type before reading this field from the current record.
  if not DATA1.Active then Exit;
  Field := DATA1.FindField('Payload');
  if Field = nil then Exit;
  Value := Field.DataType = ftCurrency;
end;
```

### Usage

`ftCurrency` identifies Velox's signed fixed-point Currency field with four decimal places and scaled-Int64 range and rounding boundaries.

### Additional Technical Info

`ftCurrency` is declaration ordinal 7 of [`TFieldType`](../../Types/Enumerations/TFieldType.md). Velox Currency is a signed fixed-point value stored as an Int64 scaled by 10,000, giving four decimal places and an approximate range of -922,337,203,685,477.5808 through 922,337,203,685,477.5807.

It provides exact four-decimal arithmetic within range, but does not carry an ISO currency code. Values with more than four fractional digits require an explicit rounding rule; wider precision requires formatted BCD/provider decimal handling. Avoid routing amounts through binary Float or locale-formatted text.

### Additional AI Info

When generating a field definition, select `ftCurrency` only after matching the external field to the required Velox type. To inspect an existing field, compare its DataType with this named member of [TFieldType](../../Types/Enumerations/TFieldType.md).

<small>Created 2026-07-15</small>
