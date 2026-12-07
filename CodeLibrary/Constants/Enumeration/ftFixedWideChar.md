---
title: ftFixedWideChar
description: Identifies fixed-width Unicode character data whose declared character length and padding rules are supplied by the provider.
sidebar_position: 102
classification: public
status: review-required
owner: Cam Hart
keywords: [velox, scripting, constant, dataset, unicode, fixed-width, padding]
---

```Delphi
ftFixedWideChar = 38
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
  Value := Field.DataType = ftFixedWideChar;
end;
```

### Usage

`ftFixedWideChar` identifies fixed-width Unicode character data whose declared character length and padding rules are supplied by the provider.

### Additional Technical Info

`ftFixedWideChar` is declaration ordinal 38 of [`TFieldType`](../../Types/Enumerations/TFieldType.md). It is the fixed-width member of wide-string field family, commonly corresponding to a fixed Unicode database character column.

The field stores Velox Unicode strings; conversions to ANSI remain potentially lossy. `Size` normally describes provider-level character capacity rather than a portable byte count. Supplementary Unicode characters, database collation and driver encoding can make code-unit, character and storage-byte counts differ.

Fixed-width providers can return or suppress trailing padding, and comparison behavior can be controlled by the database collation rather than Velox. Do not trim, normalise Unicode, compare case-insensitively or calculate wire lengths solely from this enum. Apply the explicit source and destination contracts.

Use [`ftFixedChar`](ftFixedChar.md) only for a genuinely narrow encoded field, [`ftWideString`](ftWideString.md) for variable Unicode text, and [`ftWideMemo`](ftWideMemo.md) for large Unicode text. Null is independent of an empty or space-filled string.

### Additional AI Info

When generating a field definition, select `ftFixedWideChar` only after matching the external field to the required Velox type. To inspect an existing field, compare its DataType with this named member of [TFieldType](../../Types/Enumerations/TFieldType.md).

<small>Created 2026-07-15</small>
