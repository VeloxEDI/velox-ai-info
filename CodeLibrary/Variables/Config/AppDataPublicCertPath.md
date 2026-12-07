---
title: "AppDataPublicCertPath"
description: "Returns the Public child path below the shared Velox Certificate directory."
sidebar_position: 9
classification: public
status: review-required
owner: Cam Hart
keywords:
  - velox
  - scripting
  - config
  - public-certificate
  - path
---

```Delphi
Function AppDataPublicCertPath : string
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
begin
  // AppDataPublicCertPath returns the Public child path below the shared Velox Certificate directory.
  Value := AppDataPublicCertPath + 'partner-public.pem';
end;
```

### Usage

`AppDataPublicCertPath` returns the Public child path below the shared Velox Certificate directory.

### Additional Technical Info

`AppDataPublicCertPath` returns the configured machine-wide path for public certificate material.

With the default root the value is normally `C:\ProgramData\Velox\Certificate\Public\`, including its trailing backslash.

The parent call checks and may create `Certificate\`; the resulting `Public\` child is **not** checked or created by this function.

Public certificates are less sensitive than private keys, but their replacement can still change encryption or trust behaviour.

### Additional AI Info

Resolve `AppDataPublicCertPath` in the execution context that will use the path. For a file operation, combine it with the intended filename and check that location under the service account. A path observed in Designer may belong to a different computer or user.

<small>Created 2026-07-19</small>
<small>Created 2026-07-15</small>
