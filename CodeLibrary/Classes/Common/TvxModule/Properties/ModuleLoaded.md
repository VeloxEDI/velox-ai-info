---
title: ModuleLoaded
description: "ModuleLoaded gets or changes the value Velox uses to indicate that a module completed a load, add or save operation."
sidebar_position: 9
classification: public
status: review-required
owner: Cam Hart
last_updated_by: Kevin Tobias
last_updated: "2026-11-16T23:15:15Z"
keywords: [velox, scripting, hidden-ancestor, module, loaded, lifecycle, internal-state]
---

```Delphi
property ModuleLoaded: Boolean read write;
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
var
  Data: TvxDBCon;
begin
  // This helper returns False after logging failure. The calling event must check the result and Exit before doing further work; an Exit inside the helper does not exit its caller. Follow mandatory script failure handling.
  // Gets or directly overwrites the internal flag that native Velox sets after successful load/add/save operations and widely uses as a readiness guard.
  Data := DBCon;
  if Data = nil then Exit;
  Value := False;
  if Data = nil then
  begin
    LogError('No module is available.');
    Exit;
  end;
  if not Data.ModuleLoaded then
  begin
    LogError('The module has not completed its native load.');
    Exit;
  end;
  Value := True;
end;
```

### Usage

`ModuleLoaded` gets or changes the value Velox uses to indicate that a module completed a load, add or save operation. Treat it as read-only in scripts; setting it does not perform the missing load or save work.

- Use false as a signal to stop and let the owning Velox workflow load the module; scripts do not gain a supported load operation by toggling the flag.
- Do not use true as sole proof that every referenced child connection/module is loaded; validate the dependency as well.

### Additional Technical Info

`ModuleLoaded` is Velox's internal success/readiness flag. Although useful to read, the scripting surface also exposes a direct writer.

`New` and the start of `LoadModule` set the field false. Successful native load, add and save paths set it true after their database/template work completes. Numerous product call sites use it to decide whether to proceed, retry loading or release an object.

The script setter changes only `FModuleLoaded`.

#### Related entries

- [`Active`](Active.md) is the separate enabled flag.
- [`FileCon`](../../TvxDataDef/Properties/FileCon.md) is an example where a non-nil object can still be unloaded.

### Additional AI Info

Use `Data.ModuleLoaded` with the `TvxModule` receiver illustrated here. The example obtains `Data` from [DBCon](../../../../Variables/Modules/DBCon.md).

<small>Created 2026-07-15</small>
