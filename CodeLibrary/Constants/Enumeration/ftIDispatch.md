---
title: ftIDispatch
description: Identifies an Automation IDispatch interface reference with COM lifetime, apartment and invocation constraints.
sidebar_position: 108
classification: public
status: review-required
owner: Cam Hart
keywords: [velox, scripting, constant, dataset, idispatch, com, automation, interface]
---

```Delphi
ftIDispatch = 34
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
  Value := Field.DataType = ftIDispatch;
end;
```

### Usage

`ftIDispatch` identifies an Automation IDispatch interface reference with COM lifetime, apartment and invocation constraints.

### Additional Technical Info

`ftIDispatch` is ordinal 34 of [`TFieldType`](../../Types/Enumerations/TFieldType.md). Velox maps it to `TIDispatchField`, an `TInterfaceField` descendant holding an Automation `IDispatch` reference.

This is a live COM interface, not serialized business data. Reference counting governs lifetime, while COM apartment/threading rules govern where it can be invoked. The enum does not prove that a method/property exists or that late-bound calls are safe. Validate the expected automation contract and release references promptly.

Do not retain the reference beyond its dataset/host context, marshal it across threads without COM support, or invoke untrusted automation objects. Null/nil remains distinct from an object whose method returns Empty or Null.

### Additional AI Info

When generating a field definition, select `ftIDispatch` only after matching the external field to the required Velox type. To inspect an existing field, compare its DataType with this named member of [TFieldType](../../Types/Enumerations/TFieldType.md).

<small>Created 2026-07-15</small>
