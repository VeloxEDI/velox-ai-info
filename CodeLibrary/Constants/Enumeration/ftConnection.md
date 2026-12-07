---
title: ftConnection
description: "ftConnection identifies a connection object in Velox parameter marshalling rather than an ordinary stored dataset column."
sidebar_position: 93
classification: public
status: review-required
owner: Cam Hart
keywords: [velox, scripting, constant, dataset, parameter, connection, object]
---

```Delphi
ftConnection = 46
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
  Value := Field.DataType = ftConnection;
end;
```

### Usage

`ftConnection` identifies a connection object in Velox parameter marshalling rather than an ordinary stored dataset column.

### Additional Technical Info

`ftConnection` is ordinal 46 of [`TFieldType`](../../Types/Enumerations/TFieldType.md). The installed RTL has no default field class for it; it is an object/parameter-marshalling marker rather than a normal scalar column.

The value does not open a database, select a driver or prove that a connection is active. A supplied connection can carry credentials, transactions and mutable shared state. Respect the owning API's exact expected class/interface, lifetime and thread-affinity contract. Do not retain, close, free or reuse it across threads unless ownership explicitly permits that.

Treat unknown values as unsupported rather than casting by ordinal. Never serialize the live object or expose credentials from its properties/logging.

### Additional AI Info

When generating a field definition, select `ftConnection` only after matching the external field to the required Velox type. To inspect an existing field, compare its DataType with this named member of [TFieldType](../../Types/Enumerations/TFieldType.md).

<small>Created 2026-07-15</small>
