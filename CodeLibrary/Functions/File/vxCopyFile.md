---
title: "vxCopyFile"
description: "Copies a file through Windows CopyFileEx with overwrite enabled and returns the operating-system Boolean result."
sidebar_position: 51
classification: public
status: review-required
owner: Cam Hart
keywords:
  - velox
  - scripting
  - files
  - copy
  - windows
---

```Delphi
Function vxCopyFile( aSourceFile, aDestFile : string) : Boolean
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
begin
  // Can overwrite the destination; both paths are fictional.
  Value := vxCopyFile('C:\Fictional\Inbound\order.xml',
    'C:\Fictional\Archive\order.xml');
end;
```

### Usage

`vxCopyFile` copies a file through Windows CopyFileEx with overwrite enabled and returns the operating-system Boolean result.

**Parameters**

| Name | Type | Description |
|---|---|---|
| `aSourceFile` | `string` | Existing source file path. |
| `aDestFile` | `string` | Destination file path. Parent directories are not created. |

**Returns**

`True` when `CopyFileExW` succeeds; `False` when it fails. Velox does not expose `GetLastError` or raise for the normal false result.

**Behaviour**

- Copies file data and Windows-supported metadata to a new destination.
- Replaces an ordinary existing destination when permissions/attributes permit.
- Preserves extended attributes, alternate data streams, file attributes and current Windows security resource properties as defined by `CopyFileExW`.
- Runs synchronously and returns only after the API call completes or fails.

**Errors**

Ordinary operating-system failures return `False`; no Velox exception or error code is supplied.

**Usage notes**

Create the destination parent first, check the Boolean, and verify/clean up destination state on failure. Use unique/staged paths and an explicit replacement policy for important deliveries.

### Additional Technical Info

`vxCopyFile` calls Windows `CopyFileExW` to copy one existing file to a destination. It supplies no progress callback, no callback data, a cancellation flag that remains false, and copy flags `0`, so an ordinary existing destination may be overwritten.

A real call creates or replaces destination data.

**Edge cases and quirks**

- An existing hidden or read-only destination causes Windows access-denied failure rather than normal overwrite.
- No `COPY_FILE_COPY_SYMLINK` flag is supplied. Symbolic-link handling therefore follows the API's default target behavior, not a request to reproduce the link itself.
- Encrypted-source copying can fail when destination encryption cannot be established; Velox does not opt into decrypted destination fallback.
- The wrapper supplies no restartable, unbuffered, compressed-traffic or fail-if-exists option.
- A false result gives no reason and does not itself prove that the destination is absent or unchanged; inspect/clean up according to the operation's policy.
- Relative paths use the process current directory. Long-path and network behavior follow the current Windows process/storage configuration.

**Side effects**

Creates or overwrites the destination. The source remains.

Copies all file content synchronously and can block for large or remote files.

**Related entries**

- [`vxMoveFile`](vxMoveFile.md) exposes Windows move flags and may copy/delete across volumes.
- [`CheckFolder`](CheckFolder.md) can create a destination path's parent chain.
- [`FileExists`](FileExists.md) is only a non-atomic preflight snapshot.

**Further reading**

- [Microsoft `CopyFileExW`](https://learn.microsoft.com/en-us/windows/win32/api/winbase/nf-winbase-copyfileexw) - exact terminal, flags, metadata, link, encryption and failure behavior.

### Additional AI Info

Use distinguishable sample values for `aSourceFile`, `aDestFile` when checking `vxCopyFile`. They share the `string` type, so a successful compile alone cannot detect reversed arguments.

<small>Created 2026-07-15</small>
