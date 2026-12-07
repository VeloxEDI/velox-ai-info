---
title: "SystemDirectory"
description: "Returns the Windows system directory with a trailing backslash through Velox's fixed-buffer wrapper."
sidebar_position: 29
classification: public
status: review-required
owner: Cam Hart
keywords:
  - velox
  - scripting
  - config
  - system32
  - windows
---

```Delphi
Function SystemDirectory : string
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
begin
  // SystemDirectory returns the Windows system directory with a trailing backslash through Velox's fixed-buffer function.
  Value := SystemDirectory;
end;
```

### Usage

`SystemDirectory` returns the Windows system directory with a trailing backslash through Velox's fixed-buffer function.

### Additional Technical Info

`SystemDirectory` returns the directory from which Windows loads shared system files, normally a path such as `C:\Windows\System32\`, with a trailing backslash.

Velox allocates a `MAX_PATH` PChar buffer with `StrAlloc`, calls Win32 `GetSystemDirectory(buffer, MAX_PATH)`, converts the null-terminated buffer to a string, appends `\` when absent, and releases the buffer with `StrDispose`.

The wrapper ignores the Win32 return value. It then evaluates `Result[Length(Result)]` without first checking for an empty result. On failure this can produce a range/access error or other build-dependent unsafe behavior instead of a clean empty string.

The function only returns a path. Do not use it to construct a command from untrusted text, and prefer normal product APIs over launching system binaries.

**Further reading**

- [Microsoft: GetSystemDirectoryW](https://learn.microsoft.com/en-us/windows/win32/api/sysinfoapi/nf-sysinfoapi-getsystemdirectoryw)

### Additional AI Info

Resolve `SystemDirectory` in the execution context that will use the path. For a file operation, combine it with the intended filename and check that location under the service account. A path observed in Designer may belong to a different computer or user.

<small>Created 2026-07-19</small>
