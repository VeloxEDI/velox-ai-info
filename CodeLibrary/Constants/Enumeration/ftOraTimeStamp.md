---
title: ftOraTimeStamp
description: "ftOraTimeStamp identifies a provider-specific Oracle timestamp mapped by Velox to the structured TSQLTimeStamp field class."
sidebar_position: 118
classification: public
status: review-required
owner: Cam Hart
keywords: [velox, scripting, constant, dataset, oracle, timestamp, sqltimestamp]
---

```Delphi
ftOraTimeStamp = 40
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
  Value := Field.DataType = ftOraTimeStamp;
end;
```

### Usage

`ftOraTimeStamp` identifies a provider-specific Oracle timestamp mapped by Velox to the structured TSQLTimeStamp field class.

### Additional Technical Info

`ftOraTimeStamp` is declaration ordinal 40 of [`TFieldType`](../../Types/Enumerations/TFieldType.md). It is the historic provider-specific marker for an Oracle timestamp.

Its structured value contains year, month, day, hour, minute, second and a fractions field. Current conversion routines use millisecond fractions. The database/driver can support different precision and may round when crossing this boundary.

The member does not say whether the Oracle source column is a plain timestamp, a timestamp with local time zone, or a timestamp with time zone. In particular, `TSQLTimeStamp` itself contains no offset. Confirm the live column and provider mapping; otherwise timezone information can be normalised or lost before script code sees it.

`AsDateTime` converts to a timezone-free Velox serial and can lose structure/precision. Prefer the structured field value/custom Variant when exact components matter. Text parsing and display depend on Velox/provider formatting and should not be treated as a stable wire contract.

### Additional AI Info

When generating a field definition, select `ftOraTimeStamp` only after matching the external field to the required Velox type. To inspect an existing field, compare its DataType with this named member of [TFieldType](../../Types/Enumerations/TFieldType.md).

<small>Created 2026-07-15</small>
