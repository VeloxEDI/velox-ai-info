---
title: ftFmtMemo
description: Identifies a legacy formatted-text memo whose bytes and formatting grammar remain defined by the originating provider.
sidebar_position: 105
classification: public
status: review-required
owner: Cam Hart
keywords: [velox, scripting, constant, dataset, memo, formatted-text, blob, legacy]
---

```Delphi
ftFmtMemo = 18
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
  Value := Field.DataType = ftFmtMemo;
end;
```

### Usage

`ftFmtMemo` identifies a legacy formatted-text memo whose bytes and formatting grammar remain defined by the originating provider.

### Additional Technical Info

`ftFmtMemo` is declaration ordinal 18 of [`TFieldType`](../../Types/Enumerations/TFieldType.md). It identifies provider-defined formatted memo content. The enum does not say whether the payload is RTF, HTML, a database-specific structure or another format.

The installed RTL maps this member directly to `TBlobField`, treats it as base `ftBlob` for compatibility, and includes it among blob types eligible for full-text display. Those choices do not parse, sanitise or validate its formatting. Generic string conversion follows the non-wide blob path and can apply ANSI decoding, so it is not a safe way to infer the original byte format.

Read the schema/provider documentation before interpreting the payload. Preserve opaque bytes when copying between systems unless an explicit decoder and output encoding are known. If content can be rendered, treat it as untrusted active content: formatting languages can contain links, object references or executable constructs even when the dataset only stores bytes.

For modern designs, use a documented text type plus an explicit content-format field where possible. Use [`ftMemo`](ftMemo.md) or [`ftWideMemo`](ftWideMemo.md) only when the value is plain text; use [`ftBlob`](ftBlob.md) when no text semantics are guaranteed.

### Additional AI Info

When generating a field definition, select `ftFmtMemo` only after matching the external field to the required Velox type. To inspect an existing field, compare its DataType with this named member of [TFieldType](../../Types/Enumerations/TFieldType.md).

<small>Created 2026-07-15</small>
