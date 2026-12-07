---
title: VeloxWebInstallPath
description: "Do not read or assign VeloxWebInstallPath from a current Velox script."
sidebar_position: 13
classification: public
status: review-required
owner: Cam Hart
keywords: [velox, scripting, setup, web-install-path, registration-mismatch]
---

```Delphi
property VeloxWebInstallPath: Integer read write;
```

### Example

```Delphi
procedure ScriptEvent(var Value: Variant);
begin
  // Do not access Setup.VeloxWebInstallPath in scripts:
  // its compile-time declaration and runtime registration are broken.
  Value := Null;
end;
```

### Usage

Do not read or assign `VeloxWebInstallPath` from a current Velox script. The exposed property is unusable: its declared type and executable access do not agree.

Manage the Velox Web installation directory through governed host setup instead. Do not substitute [`VeloxWebUrl`](VeloxWebUrl.md), which is a web address rather than the server filesystem path.

### Additional Technical Info

`VeloxWebInstallPath` is present in generated Code Library structure but is **not a usable script property in the current product**.

Do not use, test or feature-detect it from a production script.

A future product fix must make the compiler type and runtime helper agree before script access is supported.

**Native setting behaviour (host code only)**

The host's native String setting stores the Velox web installation base. New setup defaults to a test/production IIS path according to mode.

Host code appends `wwwroot\openapi\` to locate generated OpenAPI files and stores a derived copy during setup save. The setter does not validate containment, create the directory, check service identity access or deploy the website.

Do not confuse this server filesystem path with [`VeloxWebUrl`](VeloxWebUrl.md). Exposing or changing it can disclose/redirect web-root file access and requires governed host configuration.

### Additional AI Info

When a user needs the Velox Web installation path, inspect the host setup. A successful compile of a script that reads this property cannot establish a usable runtime binding.

<small>Created 2026-07-15</small>
