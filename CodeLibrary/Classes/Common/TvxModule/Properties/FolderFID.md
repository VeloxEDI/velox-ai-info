---
title: FolderFID
description: Gets or sets the raw GUID of the module's configuration folder without resolving or synchronising the cached folder name.
sidebar_position: 5
classification: public
status: review-required
owner: Cam Hart
keywords: [velox, scripting, hidden-ancestor, module, folder, fid, guid]
---

```Delphi
property FolderFID: TGuid read write;
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
var
  SampleSource: TvxDBCon;
  Target: TvxDBCon;
begin
  // FolderFID gets or sets the raw GUID of the module's configuration folder without resolving or synchronising the cached folder name.
  SampleSource := DBCon;
  if SampleSource = nil then Exit;
  Target := DBCon;
  if Target = nil then Exit;
  Target.FolderFID := SampleSource.FolderFID;
  { FolderName is independent and is not changed by this assignment. }
end;
```

### Usage

`FolderFID` gets or sets the raw GUID of the module's configuration folder without resolving or synchronising the cached folder name.

- Treat folder placement as a governed configuration operation, not a pair of casual property assignments.
- Do not assign an arbitrary or customer-supplied GUID; validate the target folder and use the supported Velox move workflow.
- Use [`FolderFIDS`](FolderFIDS.md) for textual interchange, with the same persistence and synchronisation limits.

### Additional Technical Info

`FolderFID` is the module's parent-folder identifier as a `TGuid`.

Unlike [`FID`](FID.md), reading an empty value does not create a GUID and no monitor lock is used.

This separation matters because native relationship saving can reuse a non-empty cached folder name. Changing only the GUID while leaving an old non-empty name can produce inconsistent live metadata and, if a later native save occurs, inconsistent relationship descriptions.

#### Official type reference

### Additional AI Info

Use `Target.FolderFID` with the `TvxModule` receiver illustrated here. The example obtains `Target` from [DBCon](../../../../Variables/Modules/DBCon.md).

<small>Created 2026-07-15</small>
