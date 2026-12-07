---
title: "FolderExists"
description: "Alias for DirectoryExists that reports whether a path resolves to an existing directory."
sidebar_position: 18
classification: public
status: review-required
owner: Cam Hart
keywords:
  - velox
  - scripting
  - files
  - folders
  - existence
---

```Delphi
Function FolderExists( const aFolder : string) : Boolean
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
begin
  // FolderExists alias for DirectoryExists that reports whether a path resolves to an existing directory.
  Value := FolderExists('C:\Fictional\Inbound');
end;
```

### Usage

`FolderExists` alias for DirectoryExists that reports whether a path resolves to an existing directory.

**Parameters**

| Name | Type | Description |
|---|---|---|
| `aFolder` | `string`, `const` | Absolute or relative directory path to query. |

**Behaviour**

Its observable behaviour is the same as the one-argument [`DirectoryExists`](DirectoryExists.md): normal directories and links to existing directories can return `True`; files, missing paths and broken followed links return `False`.

**Important usage notes**

- The alternative name does not imply a Velox configuration-folder lookup or a recursive search.
- Relative paths use the process current directory.
- `False` combines missing, wrong-kind, inaccessible, invalid and link-resolution cases.
- The result is a non-atomic snapshot and provides no guarantee for a later operation.
- Scripts cannot request the RTL `FollowLink=False` option.

**Usage notes**

Prefer `DirectoryExists` in new scripts so the name matches Velox API. Retain `FolderExists` where it makes an existing configuration clearer or preserves compatibility.

### Additional Technical Info

`FolderExists` is a Velox naming alias for [`DirectoryExists`](DirectoryExists.md). It returns whether `aFolder` resolves to an existing directory using default link-following behaviour.

**Returns**

That wrapper contains only `Result := SysUtils.DirectoryExists(aFolder)`. It does not call a distinct `FolderExists` routine and adds no logging, normalisation, retries or policy checks.

**Side effects**

No persistent change. The terminal Windows routine can briefly open a reparse target.

**Related entries**

- [`DirectoryExists`](DirectoryExists.md) is the canonical equivalent and contains the same file check.
- [`ForceFolders`](ForceFolders.md) is the naming alias for recursive directory creation.
- [`CheckFolder`](CheckFolder.md) is a separate Velox-owned function.

### Additional AI Info

When choosing a companion entry for `FolderExists`, consider [DirectoryExists](DirectoryExists.md) — directoryExists reports whether a path resolves to an existing directory using Velox's default link-following behaviour.

<small>Created 2026-07-15</small>
