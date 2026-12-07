---
title: ModuleType
description: "ModuleType returns the Velox runtime class name that Velox uses as the module-type discriminator in configuration and relationship records."
sidebar_position: 11
classification: public
status: review-required
owner: Cam Hart
keywords: [velox, scripting, hidden-ancestor, module, type, class-name, read-only]
---

```Delphi
property ModuleType: string read;
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
var
  Module: TvxDBDef;
begin
  // Use this in a Map with a database source Definition.
  Module := Source;
  if Module = nil then Exit;
  Value := Module.ModuleType = 'TvxDBDef';
end;
```

### Usage

`ModuleType` returns the Velox runtime class name that Velox uses as the module-type discriminator in configuration and relationship records.

### Additional Technical Info

`ModuleType` returns the actual native class name of the current object, for example `TvxDBDef` or `TvxFileCon`.

`TvxModule.GetModuleType` returns `Self.ClassName`, so virtual/runtime type is used even though the property is declared on a hidden ancestor. The value is read-only to scripts.

Native add/save operations write it to the module table's `MODULETYPE` field, and relation rows use it as their parent/child type discriminator.

Prefer the declared script type or supported Velox type helpers when behaviour depends on capabilities rather than maintaining a hard-coded class-name list.

### Additional AI Info

Use `Module.ModuleType` with the `TvxModule` receiver illustrated here. The example obtains `Module` from [Source](../../../../Variables/Modules/Source.md). Read the property when tracing the current value.

<small>Created 2026-07-15</small>
