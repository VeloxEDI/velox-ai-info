---
title: AsDateTime
description: "Reads or writes the field using Velox date/time conversion rules."
sidebar_position: 1
classification: public
status: review-required
owner: Cam Hart
keywords: [velox, scripting, field, datetime, conversion, virtual-dispatch]
---

```Delphi
property AsDateTime: TDateTime read write
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
begin
  // Reads or writes the field using Velox date/time conversion rules.
  if Field.IsDateType and Field.NotNull then
    Value := Field.AsDateTime
  else
    Value := Null;
end;
```

### Usage

Reads or writes the field using Velox date/time conversion rules.

### Additional Technical Info

`AsDateTime` exposes a read/write `TDateTime` value.

Velox implements both accessors as `TDateTimeField(Self).AsDateTime`. That is a static cast only: it performs no runtime `is TDateTimeField` check and does not change the object. `TField.AsDateTime` accessors are virtual, so the actual field descendant still determines what happens.

For date/time descendants, reads and writes use their normal date/time representation. Other descendants may supply a supported conversion—for example a string field can parse/format date text—or may raise the inherited field access/conversion error. Locale and field formatting can affect text-backed conversion. [`IsDateType`](../Methods/IsDateType.md) is a prudent guard when only Velox's four recognized date/time types should be accepted, but it is not a universal conversion-capability test.

Null reads follow the actual typed-field behavior; typed reads commonly return type default `0`, so test `IsNull` when database null must remain distinct from the date/time zero value.

Writing invokes the concrete field setter, can require edit/insert state, perform parsing/range/validation work, mark the record modified or raise. It does not post or commit. The operation acts on the current cursor record and the dataset owns the field.

### Additional AI Info

Use `Field.AsDateTime` with the `TvxField` receiver illustrated here. The example accesses it through [Field](../../../../Variables/Data/Field.md). The Code Library also has `AsDateTime` on `TJSONValue`, `TvxVariable`. Use the receiver’s declaration to choose the call.

<small>Created 2026-07-15</small>
