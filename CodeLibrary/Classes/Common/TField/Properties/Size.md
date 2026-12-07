---
title: Size
description: Gets or sets descendant-specific field schema size while the owning dataset is inactive; meaning varies by string, byte, BCD and fixed-size types.
sidebar_position: 23
classification: public
status: review-required
owner: Cam Hart
keywords: [velox, scripting, hidden-ancestor, tfield, size, schema, inactive-dataset]
---

```Delphi
property Size: Integer read write;
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
var
  Data: TvxClientDataSet;
  Name: string;
begin
  // Gets or sets descendant-specific field schema size while the owning dataset is inactive.
  Data := DATA1;
  // Use a working dataset with the fields referenced below.
  if not Data.Active then Exit;
  Name := 'Order';
  Value := Data.FieldByName(Name).Size;
end;
```

### Usage

Gets or sets type-specific field schema size while the owning dataset is inactive; meaning varies by string, byte, BCD and fixed-size types.

- Configure size before opening fields/datasets, preferably through governed module/query configuration.
- Interpret units using `DataType` and the field class; do not assume bytes equal characters.
- Do not change it merely to bypass an overlength value—fix the integration/schema contract.

### Additional Technical Info

`Size` is field-definition metadata whose units and valid range are defined by the concrete field class.

The base getter returns `FSize`. The setter calls `CheckInactive`, calls virtual `CheckTypeSize`, then stores the value. Base `TField.CheckTypeSize` permits only zero for non-blob fields; descendants override it. String descendants accept non-negative character lengths, byte/varbyte and BCD descendants apply their own size/precision semantics, and fixed-size numeric/date fields conventionally use zero.

The value is not [`DataSize`](DataSize.md), which reports native buffer bytes, and not [`DisplayWidth`](DisplayWidth.md). A value acceptable to the class can still disagree with provider/database metadata and fail when the dataset opens or persists data.

### Additional AI Info

Bind `Size` to the `TField` instance used by the surrounding operation. The Code Library also has `Size` on `TBits`, `TStream`. Use the receiver’s declaration to choose the call.

<small>Created 2026-07-15</small>
