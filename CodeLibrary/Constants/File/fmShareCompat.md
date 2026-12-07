---
title: fmShareCompat
description: Selects the zero-valued legacy DOS-compatible share slot, which currently grants no competing access on Windows.
sidebar_position: 5
classification: public
status: review-required
owner: Cam Hart
keywords: [velox, scripting, constant, file, stream, sharing, compatibility]
---

```Delphi
fmShareCompat = 0
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
var
  FileName: string;
  FileData: TFileStream;
begin
  // Use an existing file for modes that open a file for reading or writing.
  FileName := 'C:\Example\Work\sample.txt';
  FileData := TFileStream.Create(FileName, fmOpenRead or fmShareCompat);
  try
    Value := FileData.Size;
  finally
    FileData.Free;
  end;
end;
```

### Usage

`fmShareCompat` selects the zero-valued legacy DOS-compatible share slot, which currently grants no competing access on Windows.

### Additional Technical Info

`fmShareCompat` selects legacy DOS/FCB compatibility share value. It is a share-mode alternative, not an access mode, and should be OR-ed with one `fmOpen*` value.

On Windows its share-table entry is zero, exactly like [`fmShareExclusive`](fmShareExclusive.md). No read or write sharing permission is passed to `CreateFile`, so compatible competing opens are denied while the handle remains open. Because this constant itself is zero, `fmOpenRead or fmShareCompat` is numerically indistinguishable from bare `fmOpenRead`.

Do not use the name “Compat” to infer portable or collaborative behavior. Prefer an explicit intent-revealing choice: DenyWrite for shared stable reads, DenyNone for intentionally concurrent access, or Exclusive when no competing compatible open is acceptable.

### Additional AI Info

When opening a file with `fmShareCompat`, specify whether the task needs to create, read or update existing contents and whether another process needs access. Match both choices to the [stream constructor](../../Classes/Stream/TFileStream/Methods/Create.md).

<small>Created 2026-07-15</small>
