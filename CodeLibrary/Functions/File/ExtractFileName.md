---
title: "ExtractFileName"
description: "Returns the name and extension after the final path or drive delimiter."
sidebar_position: 12
classification: public
status: review-required
owner: Cam Hart
keywords:
  - velox
  - scripting
  - files
  - paths
  - filename
---

```Delphi
Function ExtractFileName( const FileName : string) : string
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
begin
  Value := ExtractFileName('C:\Fictional\Inbound\order.csv');
  // order.csv
end;
```

### Usage

`ExtractFileName` returns the name and extension after the final path or drive delimiter.

**Parameters**

| Name | Type | Description |
|---|---|---|
| `FileName` | `string`, `const` | File-name or path text to parse. |

**Returns**

The name-and-extension suffix. If no recognised delimiter exists, the complete input is returned.

**Behaviour**

- `'C:\Folder\report.csv'` returns `'report.csv'`.
- `'C:report.csv'` also returns `'report.csv'`.
- `'report.csv'` is returned unchanged.
- A path ending in a recognised delimiter returns an empty string.
- Dots are not special to this routine; use [`ExtractFileExt`](ExtractFileExt.md) to separate the extension.

**Errors**

There is no normal content-dependent exception.

**Usage notes**

Treat the result as untrusted when the input came from outside the configuration. Removing a directory prefix does not make a name safe for local file creation; validate it against the target path policy.

### Additional Technical Info

`ExtractFileName` returns the part of `FileName` after its final recognised path or drive delimiter. The returned value includes any extension.

The path does not need to exist.

**Edge cases and quirks**

- On the current Windows build, forward slash is not part of the delimiter set. Mixed or URL-style input may be returned with slash-separated prefixes still attached.
- UNC and extended prefixes are handled only because their final backslash is recognised; no network syntax validation occurs.
- `.` and `..` path segments are not resolved.
- The return can contain characters that are invalid in a Windows file name because this is only lexical parsing.
- An empty input returns an empty string.

**Related entries**

- [`ExtractFilePath`](ExtractFilePath.md) returns the complementary prefix including its delimiter.
- [`ExtractFileDir`](ExtractFileDir.md) returns a directory-style prefix.
- [`ExtractFileExt`](ExtractFileExt.md) returns only the extension.
- [`MakeSafeFilename`](MakeSafeFilename.md) is a separate Velox-owned transformation.

### Additional AI Info

For a worked use of `ExtractFileName` inside another operation, see the example for [AppendIdFilename](AppendIdFilename.md).

Treat the result as untrusted when the input came from outside the configuration. Removing a directory prefix does not make a name safe for local file creation; validate it against the target path policy.

<small>Created 2026-07-15</small>
