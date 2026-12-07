---
title: Active
description: Gets or sets the live module enabled flag that is loaded from and saved to configuration but is not persisted by assignment alone.
sidebar_position: 1
classification: public
status: review-required
owner: Cam Hart
keywords: [velox, scripting, hidden-ancestor, module, active, enabled, persistence]
---

```Delphi
property Active: Boolean read write;
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
var
  Module: TvxDBCon;
begin
  // Active gets or sets the live module enabled flag that is loaded from and saved to configuration but is not persisted by assignment alone.
  Module := DBCon;
  if Module = nil then Exit;
  Module.Active := False;
  { This changes the object only; it does not call the native save workflow. }
end;
```

### Usage

`Active` gets or sets the live module enabled flag that is loaded from and saved to configuration but is not persisted by assignment alone.

- Do not use assignment as a supported enable/disable deployment operation unless the surrounding Velox flow explicitly saves and refreshes configuration.
- Treat it as mutable shared object state; restore intentional values when a script temporarily changes it.
- On a data definition, do not infer whether datasets or connections are open from this property.

### Additional Technical Info

`Active` is the module's configuration-level enabled flag. Assignment directly changes the current object field.

New modules default to true. `LoadModule` replaces the value from the module table's `ACTIVE` column; native add/save paths write it back.

`TvxDataDef` also declares a separate native read-only property named `Active` for whether its data source is open; that descendant property is not registered here and should not be confused with this value.

#### Related entries

- [`ModuleLoaded`](ModuleLoaded.md) is a separate lifecycle-success flag.
- [`ModuleName`](ModuleName.md) has the same live-object-versus-persistence boundary.

### Additional AI Info

Use `Module.Active` with the `TvxModule` receiver illustrated here. The example obtains `Module` from [DBCon](../../../../Variables/Modules/DBCon.md). The Code Library also has `Active` on `TvxActionItem`. Use the receiver’s declaration to choose the call.

<small>Created 2026-07-15</small>
