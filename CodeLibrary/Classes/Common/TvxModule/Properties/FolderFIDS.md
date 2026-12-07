---
title: FolderFIDS
description: "FolderFIDS adapts the raw folder GUID to and from Velox's canonical GUID string without resolving folder existence or its cached name."
sidebar_position: 6
classification: public
status: review-required
owner: Cam Hart
keywords: [velox, scripting, hidden-ancestor, module, folder, guid, string]
---

```Delphi
property FolderFIDS: string read write;
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
var
  Module: TvxDBCon;
begin
  // FolderFIDS adapts the raw folder GUID to and from Velox's canonical GUID string without resolving folder existence or its cached name.
  Module := DBCon;
  if Module = nil then Exit;
  Value := Module.FolderFIDS;
end;
```

### Usage

`FolderFIDS` adapts the raw folder GUID to and from Velox's canonical GUID string without resolving folder existence or its cached name.

### Additional Technical Info

`FolderFIDS` is the string adapter for [`FolderFID`](FolderFID.md), normally using the brace-delimited GUID representation.

The getter returns `GUIDToString(FolderFID)`. It does not lazily create an identifier, so an unassigned folder returns the canonical empty-GUID string.

The setter calls `StringToGUID(Value)` and assigns the result to `FolderFID`.

It does not move or save the module, and a later save can carry forward stale folder-name metadata if callers changed only this property.

### Additional AI Info

Use `Module.FolderFIDS` with the `TvxModule` receiver illustrated here. The example obtains `Module` from [DBCon](../../../../Variables/Modules/DBCon.md).

<small>Created 2026-07-15</small>
