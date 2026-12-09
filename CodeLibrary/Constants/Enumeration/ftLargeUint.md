---
title: ftLargeUint
description: "Identifies an unsigned 64-bit integer field."
sidebar_position: 209
classification: public
status: review-required
owner: Cam Hart
keywords: [velox, scripting, field-type, unsigned-integer]
---

```Delphi
ftLargeUint = 52
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
begin
  // Check the field type before choosing a mapping for an unsigned identifier.
  Value := DATA_Self.FieldByName('ExternalID').DataType = ftLargeUint;
end;
```

### Usage

Use `ftLargeUint` to recognise an unsigned 64-bit integer field.

### Additional Technical Info

The largest value can exceed the range of a signed Int64. Select a destination that can represent the source value.

### Additional AI Info

Compare the field’s [TFieldType](../../Types/Enumerations/TFieldType.md) with the named constant. Preserve large identifiers exactly when the receiver expects text.

<small>Created 2026-12-09</small>
