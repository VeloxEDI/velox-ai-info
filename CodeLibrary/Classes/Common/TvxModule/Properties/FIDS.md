---
title: FIDS
description: "FIDS adapts the module FID to and from Velox's canonical GUID string while retaining read-triggered identity creation and raising parse errors."
sidebar_position: 4
classification: public
status: review-required
owner: Cam Hart
keywords: [velox, scripting, hidden-ancestor, module, fid, guid, string]
---

```Delphi
property FIDS: string read write;
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
var
  Module: TvxDBCon;
begin
  // Read the database connection identifier as text.
  Module := DBCon;
  if Module = nil then Exit;
  Value := Module.FIDS;
end;
```

### Usage

`FIDS` adapts the module FID to and from Velox's canonical GUID string while retaining read-triggered identity creation and raising parse errors.

- Read it for logs, comparisons and interfaces only when creating an identity for a currently empty value is acceptable.
- Validate external text before assignment and treat configured module identity as immutable.
- Do not use the string setter to copy or rename a module; use the supported Velox configuration workflow.

### Additional Technical Info

`FIDS` is the string adapter for [`FID`](FID.md), normally producing the brace-delimited `'{XXXXXXXX-XXXX-XXXX-XXXX-XXXXXXXXXXXX}'` form.

Because it goes through the `FID` getter, reading `FIDS` on a module whose stored identifier is empty first attempts to create and store a new GUID.

The setter calls `StringToGUID(Value)` and assigns the result through `FID`.

Assignment changes the live object only and bypasses cache, relationship and database identity-management workflows. The value is not a friendly module name.

### Additional AI Info

Use `Module.FIDS` with the `TvxModule` receiver illustrated here. The example obtains `Module` from [DBCon](../../../../Variables/Modules/DBCon.md).

<small>Created 2026-07-15</small>
