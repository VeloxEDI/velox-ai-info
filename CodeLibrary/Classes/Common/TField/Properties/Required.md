---
title: Required
description: Gets or sets a field metadata flag that Velox repurposes to force explicit SQL NULL output rather than reliably enforcing a non-null value.
sidebar_position: 22
classification: public
status: review-required
owner: Cam Hart
keywords: [velox, scripting, hidden-ancestor, tfield, required, 'null', sql-persistence]
---

```Delphi
property Required: Boolean read write;
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
var
  Data: TvxClientDataSet;
  Name: string;
begin
  // Gets or sets a field metadata flag that Velox repurposes to force explicit SQL NULL output rather than reliably enforcing a non-null value.
  Data := DATA1;
  // Use a working dataset with the fields referenced below.
  if not Data.Active then Exit;
  Name := 'Order';
  Data.Edit;
  Data.FieldByName(Name).Required := True;
  Data.FieldByName(Name).Clear;
end;
```

### Usage

`Required` gets or sets a field metadata flag that Velox repurposes to force explicit SQL NULL output rather than reliably enforcing a non-null value.

- Validate business-required values explicitly before persistence.
- Set this flag to force null only within the documented DataView update workflow; it mutates field metadata and can affect later writes.
- Confirm database constraints separately and restore/configure the flag intentionally between reused flows.

### Additional Technical Info

In stock Velox, `Required` describes whether a non-null ordinary data field should be required.

`TvxClientDataSet` also normally disables constraints when opened.

Velox ReportBuilder/DataView SQL generation tests `Required` when deciding whether an empty/null field is included. If true and the value is null/empty, it emits SQL `NULL`; otherwise optional null values can be omitted or, for some numeric paths, represented by a fallback. DataView field setup commonly resets the flag to false first.

### Additional AI Info

Bind `Required` to the `TField` instance used by the surrounding operation. Use [Boolean](../../../../Types/DataTypes/Boolean.md) for the value type when composing the next expression.

<small>Created 2026-07-15</small>
