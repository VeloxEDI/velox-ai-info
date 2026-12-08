---
title: "AppTitle"
description: "Returns the current Velox host executable filename with its final extension removed."
sidebar_position: 16
classification: public
status: review-required
owner: Cam Hart
keywords:
  - velox
  - scripting
  - config
  - executable
  - title
---

```Delphi
Function AppTitle : string
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
begin
  // AppTitle returns the current Velox host executable filename with its final extension removed.
  Value := AppTitle;
end;
```

### Usage

`AppTitle` returns the current Velox host executable filename with its final extension removed.

### Additional Technical Info

`AppTitle` returns the current host executable filename without its final file extension—for example, `VeloxService` for `VeloxService.exe`.

During product unit initialization Velox first obtains [`AppName`](AppName.md) from `ExtractFileName(ParamStr(0))`, then calls `ChangeFileExt(gAppName, '')` and caches the result. `ChangeFileExt` changes the string only; it does not rename a file. Every script call returns the cached value under the path critical section.

A renamed executable changes the value after the next process start.

Use [`AppName`](AppName.md) when the extension is required and [`AppPath`](AppPath.md) for the containing directory.

### Additional AI Info

When choosing a companion entry for `AppTitle`, consider [AppName](AppName.md) — returns the filename, including extension, of the Velox host executable running the script.

Use [`AppName`](AppName.md) when the extension is required and [`AppPath`](AppPath.md) for the containing directory.

<small>Created 2026-07-19</small>
<small>Created 2026-07-15</small>
