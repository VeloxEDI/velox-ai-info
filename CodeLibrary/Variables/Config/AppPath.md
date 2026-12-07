---
title: "AppPath"
description: "Returns the cached directory of the Velox host executable, including a trailing path delimiter."
sidebar_position: 15
classification: public
status: review-required
owner: Cam Hart
keywords:
  - velox
  - scripting
  - config
  - executable
  - path
---

```Delphi
Function AppPath : string
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
begin
  // AppPath returns the cached directory of the Velox host executable, including a trailing path delimiter.
  Value := AppPath + 'Help\Velox Help.chm';
end;
```

### Usage

`AppPath` returns the cached directory of the Velox host executable, including a trailing path delimiter.

### Additional Technical Info

`AppPath` returns the directory containing the executable that hosts the current script. Its result includes a trailing backslash.

Later calls only return that cached value under the path critical section.

The directory belongs to the current process, so Designer and service executions can return different values. It is not the current working directory and does not change if the working directory changes.

Do not assume scripts can or should write beside the executable; use an appropriate [`AppDataPath`](AppDataPath.md) subdirectory for mutable machine-wide data. The path is useful for locating installed, versioned read-only resources when that deployment convention is intentional.

### Additional AI Info

Resolve `AppPath` in the execution context that will use the path. For a file operation, combine it with the intended filename and check that location under the service account. A path observed in Designer may belong to a different computer or user.

<small>Created 2026-07-19</small>
<small>Created 2026-07-15</small>
