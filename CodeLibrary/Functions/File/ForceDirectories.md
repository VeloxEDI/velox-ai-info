---
title: "ForceDirectories"
description: "Creates every missing directory in a path and reports whether the complete path exists afterward."
sidebar_position: 19
classification: public
status: review-required
owner: Cam Hart
keywords:
  - velox
  - scripting
  - files
  - directories
  - create
---

```Delphi
Function ForceDirectories( const Directory : string) : Boolean
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
begin
  // ForceDirectories creates every missing directory in a path and reports whether the complete path exists afterward.
  Value := ForceDirectories('C:\Fictional\Work\Archive');
end;
```

### Usage

`ForceDirectories` creates every missing directory in a path and reports whether the complete path exists afterward.

**Parameters**

| Name | Type | Description |
|---|---|---|
| `Directory` | `string`, `const` | Absolute or relative directory path to ensure. Every missing component can be created. |

**Returns**

`True` when the complete directory exists at return; `False` when one of the required creations fails. An empty path raises instead of returning `False`.

**Behaviour**

- An existing directory returns `True` without creating anything.
- Missing parent directories are created from the highest absent parent down to the requested leaf.
- A relative path is based on the Velox process current directory.
- A file occupying any required component prevents the complete directory chain and normally produces `False`.

**Errors**

An empty string explicitly raises. Do not assume every failure is Boolean-only.

**Usage notes**

Use only with a path already constrained to an approved root. Check the Boolean result and handle exceptions. If later steps fail, explicitly decide whether empty directories should be retained or cleaned by a separately governed process.

### Additional Technical Info

`ForceDirectories` ensures that every directory component in `Directory` exists. It returns `True` when the requested directory already exists or the complete missing chain was created.

The routine has real file-system side effects and creates no rollback point.

**Edge cases and quirks**

- `Directory=''` raises `EInOutError` with error code 3 (`path not found`/cannot create directory); it does not return `False`.
- The operation is not transactional. If a parent is created and a later child fails, the new parent remains.
- A concurrent process can create a component between the existence check and `CreateDir`. The final Boolean follows the exact recursive implementation and should not be treated as a lock.
- Permissions, invalid names, missing/unavailable shares, path length and a file in the chain can cause failure.
- Relative, drive-relative, UNC and extended paths retain their Windows semantics. No environment expansion, path-policy check or `.`/`..` canonicalisation is added by Velox.
- Existing reparse/link targets are evaluated through the underlying default `DirectoryExists` behaviour.

**Side effects**

Creates zero or more directories. Partial changes remain after a later failure or exception. The function does not delete, secure, assign permissions to or log the created directories by itself.

It offers no cross-thread/process serialisation; callers must tolerate another actor changing the path concurrently.

**Related entries**

- [`ForceFolders`](ForceFolders.md) is an exact Velox alias.
- [`DirectoryExists`](DirectoryExists.md) performs the underlying existence query without creation.
- [`CheckFolder`](CheckFolder.md) is a Velox-owned folder helper with a separate implementation and contract.

### Additional AI Info

For a worked use of `ForceDirectories` inside another operation, see the example for [SaveStringToFile](SaveStringToFile.md).

**Result** `True` when the complete directory exists at return; `False` when one of the required creations fails. An empty path raises instead of returning `False`.

<small>Created 2026-07-15</small>
