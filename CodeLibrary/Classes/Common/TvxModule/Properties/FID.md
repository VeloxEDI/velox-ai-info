---
title: FID
description: Gets or sets the module GUID, with a read of an empty value creating and storing a new identifier as a side effect.
sidebar_position: 3
classification: public
status: review-required
owner: Cam Hart
keywords: [velox, scripting, hidden-ancestor, module, fid, guid, identity]
---

```Delphi
property FID: TGuid read write;
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
var
  Module: TvxDBCon;
  FoundItem: TGuid;
begin
  // FID gets or sets the module GUID, with a read of an empty value creating and storing a new identifier as a side effect.
  Module := DBCon;
  if Module = nil then Exit;
  FoundItem := Module.FID;
  Value := GUIDToString(FoundItem);
end;
```

### Usage

`FID` gets or sets the module GUID, with a read of an empty value creating and storing a new identifier as a side effect.

- Treat FID as immutable for loaded/configured modules. Write only to a deliberately transient object in a documented Velox workflow.
- Do not read it merely to test whether identity exists when creating an identifier would be undesirable; the script surface exposes no non-mutating empty check for this property.
- Prefer [`FIDS`](FIDS.md) for logging or serialisation, remembering that reading either property can create an identifier.

### Additional Technical Info

`FID` is the module's Velox identifier as a `TGuid`. It is mutable, and its getter is not side-effect free.

The setter replaces `FFID` directly, including with an empty or another module's GUID.

Reading an already populated value and direct writes are locked, but related module fields and multi-step identity workflows are not made atomic by that lock.

#### Operational guidance

- Treat FID as immutable for loaded/configured modules. Write only to a deliberately transient object in a documented native workflow.
- Do not read it merely to test whether identity exists when creating an identifier would be undesirable; the script surface exposes no non-mutating empty check for this property.
- Prefer [`FIDS`](FIDS.md) for logging/serialisation, while retaining the same lazy-creation warning.

### Additional AI Info

Use `Module.FID` with the `TvxModule` receiver illustrated here. The example obtains `Module` from [DBCon](../../../../Variables/Modules/DBCon.md).

<small>Created 2026-07-15</small>
