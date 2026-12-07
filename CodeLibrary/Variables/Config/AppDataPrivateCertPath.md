---
title: "AppDataPrivateCertPath"
description: "Returns the Private child path below the shared Velox Certificate directory."
sidebar_position: 8
classification: public
status: review-required
owner: Cam Hart
keywords:
  - velox
  - scripting
  - config
  - private-key
  - certificate
---

```Delphi
Function AppDataPrivateCertPath : string
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
begin
  // AppDataPrivateCertPath returns the Private child path below the shared Velox Certificate directory.
  Value := AppDataPrivateCertPath + 'partner-private.pem';
end;
```

### Usage

`AppDataPrivateCertPath` returns the Private child path below the shared Velox Certificate directory.

### Additional Technical Info

`AppDataPrivateCertPath` returns the designated location for private certificate/key files.

The default result is normally `C:\ProgramData\Velox\Certificate\Private\`, including the trailing backslash.

Evaluating the parent accessor checks and may create the `Certificate\` directory, but this function does **not** check or create the `Private\` child itself. Code that writes a private-key file must therefore be prepared for the child directory to be absent.

Restrict access to the service identities and administrators that require it; never place key material into documentation, logs, script source or exception messages.

The string operation is cheap after the parent check, but the parent call may perform filesystem I/O.

### Additional AI Info

Resolve `AppDataPrivateCertPath` in the execution context that will use the path. For a file operation, combine it with the intended filename and check that location under the service account. A path observed in Designer may belong to a different computer or user.

<small>Created 2026-07-19</small>
<small>Created 2026-07-15</small>
