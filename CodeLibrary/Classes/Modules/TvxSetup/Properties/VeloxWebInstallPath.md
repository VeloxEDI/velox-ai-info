---
title: VeloxWebInstallPath
description: "Read or set the Velox Web installation folder."
sidebar_position: 13
classification: public
status: review-required
owner: Cam Hart
keywords: [velox, scripting, setup, web-install-path]
---

```Delphi
property VeloxWebInstallPath: string read write;
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
begin
  // Read the configured web installation folder on this host.
  Value := Setup.VeloxWebInstallPath;
end;
```

### Usage

Use `Setup.VeloxWebInstallPath` when a script needs the folder where Velox Web is installed. Assign a folder path as a string to change the setup value.

### Additional Technical Info

Velox adds a trailing path delimiter when the property is assigned. The web installation folder and the web URL serve different purposes.

### Additional AI Info

Use this value for a filesystem operation. Use [VeloxWebUrl](VeloxWebUrl.md) when the destination needs an address for an HTTP request.

<small>Created 2026-07-15</small>
