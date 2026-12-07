---
title: "DefaultDir"
description: "Contains a compile-time snapshot of the General Setup default file path."
sidebar_position: 19
classification: public
status: review-required
owner: Cam Hart
keywords:
  - velox
  - scripting
  - config
  - default-directory
  - path
---

```Delphi
DefaultDir = <configured string value>
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
begin
  // DefaultDir contains the General Setup default file path as it was when the script was compiled.
  Value := DefaultDir + 'Inbound\orders.xml';
end;
```

### Usage

`DefaultDir` contains the General Setup default file path as it was when the script was compiled.

**Lifecycle and safety**

- It is immutable and captured at compilation. A later General Setup change does not update an already compiled script.
- It can identify a local drive, UNC path or any string accepted into Setup; file availability and permissions depend on the executing Designer/service account.
- Concatenation performs no traversal protection. Do not append untrusted path fragments.
- File operations can race other processes and must handle missing paths, access, sharing and disk errors.

Use the named [`AppDataScriptPath`](AppDataScriptPath.md), [`AppDataFilePath`](AppDataFilePath.md) or other Config path when the intended location is specifically a Velox-managed shared directory.

### Additional Technical Info

`DefaultDir` is the value of General Setup's `DefaultFilePath` at the time the script is compiled.

**Effective declaration**

`RegisterConstants` reads `lSetup.DefaultFilePath` while holding the `gSetup` lock and registers it as a string constant. The index uses `<configured string value>` because the path is specific to each installation.

The Setup setter ensures a non-empty configured value has a trailing path delimiter; an empty value stays empty. The constant itself does not check the directory, create it, resolve a relative path or grant access. Appending a filename to an empty value produces a path relative to the process current directory, which is usually undesirable—validate that `DefaultDir <> ''` when configuration requires an absolute base.

### Additional AI Info

Resolve `DefaultDir` in the execution context that will use the path. For a file operation, combine it with the intended filename and check that location under the service account. A path observed in Designer may belong to a different computer or user.

<small>Created 2026-07-19</small>
