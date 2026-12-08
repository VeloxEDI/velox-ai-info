---
title: "FileExists"
description: "Use FileExists to make a simple decision based on whether a path currently identifies a file, such as choosing whether to process an optional inbound file."
sidebar_position: 15
classification: public
status: review-required
owner: Cam Hart
keywords:
  - velox
  - scripting
  - files
  - existence
  - filesystem
---

```Delphi
Function FileExists( const FileName : string) : Boolean
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
begin
  // Check for the input file before opening it.
  Value := FileExists('C:\Fictional\Inbound\order.csv');
end;
```

### Usage

Use `FileExists` to make a simple decision based on whether a path currently identifies a file, such as choosing whether to process an optional inbound file. Prefer an absolute path; relative paths depend on the Velox process working directory. Use `DirectoryExists` when the expected path is a folder.

The result is only a point-in-time check and does not reserve, lock or open the file. For important processing, attempt the real read, move or open operation and handle its failure because the file can change immediately after `FileExists` returns.

**Parameters**

| Name | Type | Description |
|---|---|---|
| `FileName` | `string`, `const` | Absolute or relative file path to query. Wildcards are not interpreted. |

**Returns**

`True` when the path resolves to an existing non-directory file; otherwise `False`.

### Additional Technical Info

`FileExists` reports whether `FileName` currently resolves to an existing file that is not a directory. The one-argument script signature does not expose `FollowLink` option, so link following always uses the default `True`.

**Behaviour**

- An accessible ordinary file returns `True`.
- A directory, missing path, invalid path or broken followed link returns `False`.
- The complete string is a single file path; `*` and `?` are not search patterns.
- Relative input is resolved from the Velox process current directory.

**Edge cases and quirks**

- Scripts cannot request `FollowLink=False`. A link itself is not treated as the result object; its target is followed, and a directory target returns `False`.
- The lock/share fallback means a file can return `True` even when the next requested access mode cannot open it.
- Conversely, access, security, remote-share and reparse-point conditions can produce `False` without proving absence.
- The result is vulnerable to a time-of-check/time-of-use race. Another actor can replace, remove or lock the path immediately afterward.
- A relative path depends on process-global state and can be affected by legacy routines such as [`ProcessPath`](ProcessPath.md).

**Side effects**

No persistent file-system change. The implementation can briefly open or enumerate the path while resolving links and lock/share cases.

**Errors**

Normal missing, inaccessible, invalid and directory cases return `False`.

**Remarks**

Where possible, attempt the real open/read/move operation and handle its result instead of using existence as a precondition. Never use `FileExists` alone as a security boundary.

**Related entries**

- [`DirectoryExists`](DirectoryExists.md) accepts directories rather than files.
- [`FileAge`](FileAge.md) retrieves a successful file's last-write timestamp.
- [`FileLocked`](FileLocked.md) tests a specific access/lock condition through Velox code.
- [`MatchesMask`](MatchesMask.md) performs lexical wildcard matching; it does not query storage.

### Additional AI Info

Use this for a file path. Use [DirectoryExists](DirectoryExists.md) for its containing folder. When the next step must open or move the file, handle the result of that operation because the file can change after the check.

<small>Created 2026-07-15</small>
