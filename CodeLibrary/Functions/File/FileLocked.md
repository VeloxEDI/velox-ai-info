---
title: "FileLocked"
description: "Reports whether Velox cannot open a path for read/write access while denying other writers."
sidebar_position: 17
classification: public
status: review-required
owner: Cam Hart
keywords:
  - velox
  - scripting
  - files
  - lock
  - sharing
---

```Delphi
Function FileLocked( const aFilePath : string) : boolean
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
begin
  // FileLocked reports whether Velox cannot open a path for read/write access while denying other writers.
  Value := FileLocked('C:\Fictional\Inbound\order.xml');
end;
```

### Usage

`FileLocked` reports whether Velox cannot open a path for read/write access while denying other writers.

**Parameters**

| Name | Type | Description |
|---|---|---|
| `aFilePath` | `string`, `const` | Literal file path to probe. Wildcards are not expanded by Velox open. |

**Returns**

`False` when `FileOpen(aFilePath, fmOpenReadWrite or fmShareDenyWrite)` returns a valid handle; otherwise `True`.

**Behaviour**

- A compatible existing writable file normally returns `False`.
- A file held with an incompatible sharing mode returns `True`.
- The probe itself briefly prevents other writers while its handle is open.
- No handle or lock remains after return.

**Important usage notes**

- `True` does **not** specifically prove another process holds a lock. Missing files, read-only media/attributes, denied permissions, directories, invalid paths and unavailable shares also fail the requested read/write open.
- A file can be readable but still report `True` because write access is requested.
- A current compatible open does not guarantee the next open; another actor can change sharing or delete/replace the path immediately.
- Relative paths depend on shared across the Velox process current-directory state.

**Errors**

All ordinary open errors are collapsed to `True`; no last-error code or exception is exposed.

### Additional Technical Info

`FileLocked` returns `False` only when Velox can briefly open the path for both reading and writing while allowing other readers but denying other writers. Every open failure is reported as `True`.

**Side effects**

Opens and closes the file on success. It does not modify file content, but the temporary share mode can briefly affect competing opens.

**Remarks**

Interpret the result as “not openable with this exact mode.” Handle the real open/write operation's result even after `False`.

**Related entries**

- [`WaitForFileLockRelease`](WaitForFileLockRelease.md) repeats this same ambiguous probe.
- [`FileIsReadOnly`](FileIsReadOnly.md) checks only the enumerated attribute.
- [`FileExists`](FileExists.md) does not prove this access mode is available.

### Additional AI Info

When choosing a companion entry for `FileLocked`, consider [WaitForFileLockRelease](WaitForFileLockRelease.md) — polls Velox's read/write lock probe once per second for the requested interval, then returns the final probe result.

<small>Created 2026-07-15</small>
