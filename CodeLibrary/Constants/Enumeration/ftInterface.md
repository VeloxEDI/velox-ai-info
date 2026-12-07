---
title: ftInterface
description: "ftInterface identifies an IUnknown interface reference whose contract, lifetime and thread safety are supplied by the host."
sidebar_position: 110
classification: public
status: review-required
owner: Cam Hart
keywords: [velox, scripting, constant, dataset, interface, iunknown, lifetime]
---

```Delphi
ftInterface = 33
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
  Value := Field.DataType = ftInterface;
end;
```

### Usage

`ftInterface` identifies an IUnknown interface reference whose contract, lifetime and thread safety are supplied by the host.

### Additional Technical Info

`ftInterface` is ordinal 33 of [`TFieldType`](../../Types/Enumerations/TFieldType.md). Velox maps it to `TInterfaceField`, which stores an `IUnknown` reference and exposes it through a Variant/interface value.

The member identifies storage mechanics, not a specific interface IID or callable API. Reference counting affects lifetime; the implementation controls thread affinity, reentrancy and mutation. Do not cast blindly, retain the reference beyond its owner, or pass it across threads without the interface's documented contract.

Nil is distinct from a valid interface returning Null/Empty. Use [`ftIDispatch`](ftIDispatch.md) only for Automation-compatible references.

### Additional AI Info

When generating a field definition, select `ftInterface` only after matching the external field to the required Velox type. To inspect an existing field, compare its DataType with this named member of [TFieldType](../../Types/Enumerations/TFieldType.md).

<small>Created 2026-07-15</small>
