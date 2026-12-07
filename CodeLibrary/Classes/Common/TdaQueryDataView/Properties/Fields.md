---
title: Fields
description: Resolves a ReportBuilder DataPipeline field alias to its physical dataset field and returns that live field as the default indexed property.
sidebar_position: 4
classification: public
status: review-required
owner: Cam Hart
keywords: [velox, scripting, hidden-ancestor, query-dataview, fields, alias, default-property]
---

```Delphi
property Fields[aFieldName: string]: TvxField read;
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
var
  View: TdaSQLQueryDataView;
begin
  // Resolves a ReportBuilder DataPipeline field alias to its physical dataset field and returns that live field as the default indexed property.
  // Run in a Map event where Dataview is a database-backed view.
  View := Dataview;
  if View = nil then Exit;
  Value := View['Customer Reference'].AsString;
end;
```

### Usage

`Fields` resolves a ReportBuilder DataPipeline field alias to its physical dataset field and returns that live field as the default indexed property.

- Use this default property when scripts are intentionally authored against configured report aliases.
- Use `FieldByName`/`FieldExists` for physical schema names.
- Do not free or retain the field after the dataset fields are recreated.

### Additional Technical Info

`Fields[...]` is the default DataView property. Unlike [`FieldByName`](../Methods/FieldByName.md), its input is a DataPipeline/report field alias.

When a physical name is returned, it calls `FieldByName` and casts the live native `TField` to the `TvxField` API overlay. If resolution returns an empty string, it raises `EDatabaseError` with “Field '...' not found”.

Alias mapping can differ from `SQLFieldName`/physical field name and can change with DataView configuration.

### Additional AI Info

Read `TdaQueryDataView.Fields` from the current object. If a script needs to change it, trace the operation that produces the value. The Code Library also has `Fields` on `TFields`. Use the receiver’s declaration to choose the call.

<small>Created 2026-07-15</small>
