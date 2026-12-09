---
title: NotNull
description: "Check whether an existing JSON node holds a non-null value."
sidebar_position: 20
classification: public
status: review-required
owner: Cam Hart
keywords: [velox, scripting, json, 'null', boolean]
---

```Delphi
property NotNull: Boolean read;
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
var
  Item: TJSONString;
begin
  Item := TJSONString.Create;
  try
    Item.AsString := 'ready';
    // A string with a value is non-null.
    Value := Item.NotNull;
  finally
    Item.Free;
  end;
end;
```

### Usage

Read `NotNull` after locating a JSON node. A populated scalar returns true. A JSON null returns false.

### Additional Technical Info

Objects and arrays return true even when they contain no children. Use the container count when the rule requires at least one entry.

### Additional AI Info

Check that the node exists before reading its property. A missing property, an explicit JSON null and a present empty container can require three different mappings.

<small>Created 2026-07-15</small>
