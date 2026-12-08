---
title: "DirectoryExists"
description: "DirectoryExists reports whether a path resolves to an existing directory using Velox's default link-following behaviour."
sidebar_position: 5
classification: public
status: review-required
owner: Cam Hart
keywords:
  - velox
  - scripting
  - files
  - directories
  - existence
---

```Delphi
Function DirectoryExists( const Directory : string) : Boolean
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
begin
  // DirectoryExists reports whether a path resolves to an existing directory using Velox's default link-following behaviour.
  Value := DirectoryExists('C:\Fictional\Inbound');
end;
```

### Usage

`DirectoryExists` reports whether a path resolves to an existing directory using Velox's default link-following behaviour.

**Parameters**

| Name | Type | Description |
|---|---|---|
| `Directory` | `string`, `const` | Absolute or relative directory path to query. No environment-variable expansion or path normalisation is performed. |

**Returns**

`True` when the path exists and object is a directory; otherwise `False`.

**Behaviour**

- A normal accessible directory returns `True`.
- A regular file, nonexistent path or broken followed link returns `False`.
- A relative value is resolved against the Velox process current directory, not the location of the current configuration or source file.
- The function observes only the state at the time of the call; it does not reserve, open or lock the directory.

**Errors**

Normal missing, inaccessible and wrong-kind cases return `False`. Values that cannot convert to `string` and unexpected runtime failures can still raise before or during the call.

**Usage notes**

Prefer approved absolute paths in service configurations. When the next operation must create the directory, call [`ForceDirectories`](ForceDirectories.md) and check its result rather than relying on a separate existence check.

### Additional Technical Info

`DirectoryExists` returns whether `Directory` currently resolves to an existing directory.

**Edge cases and quirks**

- Scripts cannot request `FollowLink=False`. A link to an existing directory is therefore tested through its target, and a broken link returns `False`.
- `False` can mean missing, not a directory, inaccessible, invalid or unable to open the reparse target. The signature exposes no reason.
- Access and sharing rules can make a path appear unavailable even when another security context can use it.
- The process current directory is shared state. Relative checks can be unreliable if another component changes it; [`ProcessPath`](ProcessPath.md) temporarily does exactly that.
- Existence can change immediately after the return. Use the result for branching and diagnostics, not as an authorisation or concurrency guarantee.

**Side effects**

No persistent file-system change is made. The Windows implementation can briefly open a handle while following a reparse point.

**Related entries**

- [`FolderExists`](FolderExists.md) is an exact Velox alias for this one-argument behaviour.
- [`FileExists`](FileExists.md) accepts non-directory files instead.
- [`ForceDirectories`](ForceDirectories.md) creates missing path components.
- [`CheckFolder`](CheckFolder.md) is a Velox-owned folder check with a separate implementation.

### Additional AI Info

When choosing a companion entry for `DirectoryExists`, consider [ForceDirectories](ForceDirectories.md) — creates every missing directory in a path and reports whether the complete path exists afterward.

Prefer approved absolute paths in service configurations. When the next operation must create the directory, call [`ForceDirectories`](ForceDirectories.md) and check its result rather than relying on a separate existence check.

<small>Created 2026-07-15</small>
