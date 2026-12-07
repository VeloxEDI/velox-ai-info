---
title: "AppDataCertificatePath"
description: "Returns the shared Velox Certificate directory, creating the directory tree when it is missing."
sidebar_position: 1
classification: public
status: review-required
owner: Cam Hart
keywords:
  - velox
  - scripting
  - config
  - certificate
  - path
---

```Delphi
Function AppDataCertificatePath : string
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
begin
  // AppDataCertificatePath returns the shared Velox Certificate directory, creating the directory tree when it is missing.
  Value := AppDataCertificatePath + 'partner-ca.pem';
end;
```

### Usage

`AppDataCertificatePath` returns the shared Velox Certificate directory, creating the directory tree when it is missing.

### Additional Technical Info

`AppDataCertificatePath` returns the machine-wide directory in which Velox certificate material is stored.

For the default installation the result is normally `C:\ProgramData\Velox\Certificate\`. The result includes a trailing backslash.

Reading this value can therefore touch the filesystem and attempt to create directories.

Do not put private keys directly in this parent merely because its name mentions certificates; use [`AppDataPrivateCertPath`](AppDataPrivateCertPath.md) and apply operating-system permissions appropriate to secrets.

### Additional AI Info

Resolve `AppDataCertificatePath` in the execution context that will use the path. For a file operation, combine it with the intended filename and check that location under the service account. A path observed in Designer may belong to a different computer or user.

<small>Created 2026-07-19</small>
<small>Created 2026-07-15</small>
