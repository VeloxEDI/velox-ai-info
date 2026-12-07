---
title: ftWideMemo
description: "ftWideMemo identifies large Unicode text stored through blob infrastructure and normally accessed as a Velox Unicode string or stream."
sidebar_position: 138
classification: public
status: review-required
owner: Cam Hart
keywords: [velox, scripting, constant, dataset, memo, unicode, blob, stream]
---

```Delphi
ftWideMemo = 39
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
var
  Field: TField;
begin
  // Check the field type before reading this field from the current record.
  if not DATA1.Active then Exit;
  Field := DATA1.FindField('Payload');
  if Field = nil then Exit;
  Value := Field.DataType = ftWideMemo;
end;
```

### Usage

`ftWideMemo` identifies large Unicode text stored through blob infrastructure and normally accessed as a Velox Unicode string or stream.

### Additional Technical Info

`ftWideMemo` is declaration ordinal 39 of [`TFieldType`](../../Types/Enumerations/TFieldType.md). It identifies large Unicode text. Velox maps it to `TWideMemoField`, which uses blob storage while presenting a Unicode string value.

Its `TStrings` assignment path uses `TEncoding.Unicode` (UTF-16LE in Velox).

String or Variant access materialises the full memo. Use provider blob streams for very large content, while preserving whatever encoding contract that stream exposes. Verify character-set conversion, byte order, line endings, Unicode normalisation and maximum length at system boundaries. Converting to ANSI is explicitly possible in the RTL but can lose characters.

Null is distinct from empty text. Display text may be clipped or replaced according to blob-display settings and is not a lossless export. Prefer [`ftMemo`](ftMemo.md) only for a genuinely narrow/code-page field and [`ftWideString`](ftWideString.md) for bounded Unicode text.

### Additional AI Info

When generating a field definition, select `ftWideMemo` only after matching the external field to the required Velox type. To inspect an existing field, compare its DataType with this named member of [TFieldType](../../Types/Enumerations/TFieldType.md).

<small>Created 2026-07-15</small>
