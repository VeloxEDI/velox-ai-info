---
title: "JsonArray"
description: "Collect several values in a JSON array."
sidebar_position: 8
classification: public
status: review-required
owner: Cam Hart
keywords:
  - velox
  - scripting
  - variables
  - helpers
  - json-array
---

```Delphi
function JsonArray: TJSONArray;
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
begin
  // Build the list of item codes for this message.
  JsonArray.Erase;
  JsonArray.AddString('BOX');
  JsonArray.AddString('BAG');
  Value := JsonArray.Count;  // 2
end;
```

### Usage

Collect several values in a JSON array. Call `Erase` to start with an empty array. Use `AddString` to append a text value.

### Additional Technical Info

The action owns `JsonArray`. Scripts in the same action can read the entries added by an earlier script. Indexes start at zero. See [TJSONArray](../../Classes/JSON/TJSONArray.md) for the available methods and properties.

### Additional AI Info

For a fresh output array, erase it before the first append. When two steps contribute to the same array, place that reset in the step that starts the collection. Compare the output length with the number of entries contributed.

<small>Created 2026-07-15</small>
