---
title: "AppendIdFilename"
description: "Do not call AppendIdFilename in a current Velox script: it can compile but fails when the script executable is loaded."
sidebar_position: 1
classification: public
status: review-required
owner: Cam Hart
keywords:
  - velox
  - scripting
  - files
  - filename
  - guid
---

```Delphi
Function AppendIdFilename( const aFilename : string) : string
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
begin
  // AppendIdFilename is declared but is not bound in the current script runtime.
  Value := ExtractFilePath('C:\Fictional\order.csv') +
    ChangeFileExt(ExtractFileName('C:\Fictional\order.csv'), '') + '_' +
    NewGuidFileName + ExtractFileExt('C:\Fictional\order.csv');
  // C:\Fictional\order_6F9619FF-8B86-D011-B42D-00C04FC964FF.csv
  // The GUID shown above illustrates the output shape; each call requests a new value.
  // Uses registered functions to reproduce that transformation as a current script workaround.
end;
```

### Usage

Do not call `AppendIdFilename` in a current Velox script: it can compile but fails when the script executable is loaded.

To create the intended `<base>_<GUID><extension>` text, combine `ExtractFilePath`, `ExtractFileName`, `ExtractFileExt`, `ChangeFileExt` and [`NewGuidFileName`](NewGuidFileName.md). The resulting name is not reserved, so the file operation must still handle collisions.

**Parameters**

| Name | Type | Description |
|---|---|---|
| `aFilename` | `string`, `const` | File-name/path text to transform. The path does not need to exist. |

**Returns**

`<path><base>_<36-character GUID><extension>`, using the input's final extension and original path spelling.

**Errors**

Current script use reports `Cannot Import AppendIdFilename` during executable loading because the runtime binding is absent.

**Usage notes**

Do not call this identifier from a current Velox script until its Velox availability is added. Use the available split and change functions plus [`NewGuidFileName`](NewGuidFileName.md), as shown in the example, to reproduce the intended text transformation. Create the actual output with an operation that handles collisions atomically where correctness depends on exclusive ownership.

### Additional Technical Info

`AppendIdFilename` is published to the compiler and Code Library, but the current product omits its runtime pointer registration. A script that references it can compile, then fails while the executable is loaded with `Cannot Import AppendIdFilename`; the function cannot currently be called from a Velox script.

The native implementation, which is used elsewhere inside the product, always inserts `'_'` plus a newly generated brace-free GUID immediately before the final extension parsed from `aFilename`. It returns text only: it does not check whether the original or result exists and does not create or reserve a file.

- `'order.csv'` becomes `order_<GUID>.csv`.
- `'order'` becomes `order_<GUID>`.
- The operation always appends a GUID, even when the input name is currently unused.
- The result preserves the original path prefix and extension case.

**Edge cases and quirks**

- `'.env'` is treated as an extension with an empty base and becomes `_<GUID>.env`.
- An empty input becomes `_<GUID>`.
- A path ending in a delimiter has an empty file-name part and produces a GUID component such as `C:\Folder\_<GUID>`.
- No path canonicalisation, filename sanitisation, length check or existence check is performed.
- GUID generation is designed for practical uniqueness, but this helper does not atomically reserve the name. Another actor can still create the same path before it is used.
- The GUID is an identifier, not a secret, access token or proof of authenticity. The wrapper also ignores the terminal GUID-generation status code.

**Side effects**

A script fails during executable loading before the function body or its GUID request runs. The native product function has no file-system side effect but requests a new GUID from the operating system when called internally.

**Related entries**

- [`MakeUniqueFilename`](MakeUniqueFilename.md) appends a GUID only after the original is found.
- [`NewGuidFileName`](NewGuidFileName.md) returns only a brace-free GUID component.
- [`MakeSafeFilename`](MakeSafeFilename.md) performs a separate lossy filename transformation.

### Additional AI Info

Exclude this call from generated scripts. When the original name should be kept if available, use [MakeUniqueFilename](MakeUniqueFilename.md). When every output requires a new identity, generate that identity before composing the filename.

<small>Created 2026-07-15</small>
