---
title: ftOraInterval
description: "ftOraInterval identifies an Oracle interval value that the Velox field table exposes through provider-formatted string data."
sidebar_position: 117
classification: public
status: review-required
owner: Cam Hart
keywords: [velox, scripting, constant, dataset, oracle, interval, duration]
---

```Delphi
ftOraInterval = 41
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
  Value := Field.DataType = ftOraInterval;
end;
```

### Usage

`ftOraInterval` identifies an Oracle interval value that the Velox field table exposes through provider-formatted string data.

### Additional Technical Info

`ftOraInterval` is declaration ordinal 41 of [`TFieldType`](../../Types/Enumerations/TFieldType.md). It marks an Oracle interval, not a timestamp or a `TDateTime` instant.

Therefore the concrete Oracle/provider layer supplies the interval grammar, precision and sign, and script code normally receives provider-formatted text. Do not assume that every driver emits the same representation or that date parsing can consume it.

Oracle distinguishes year-to-month intervals from day-to-second intervals. Months are calendar units rather than fixed day counts; elapsed seconds cannot preserve a year/month interval without a reference date. Conversely, converting a day/second interval to a `TDateTime` obscures its duration semantics and can introduce epoch/timezone mistakes.

Parse only against the exact column/provider contract, preserve sign and fractional precision, and define overflow/range handling. When moving the value to another system, transmit structured components or a mutually agreed standard representation rather than field display text. Null remains distinct from a textual zero interval.

### Additional AI Info

When generating a field definition, select `ftOraInterval` only after matching the external field to the required Velox type. To inspect an existing field, compare its DataType with this named member of [TFieldType](../../Types/Enumerations/TFieldType.md).

<small>Created 2026-07-15</small>
