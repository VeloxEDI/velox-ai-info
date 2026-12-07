---
title: "JsonArray2"
description: "Build a second JSON array while keeping the first array available."
sidebar_position: 9
classification: public
status: review-required
owner: Cam Hart
keywords:
  - velox
  - scripting
  - variables
  - helpers
  - json-array2
---

```Delphi
function JsonArray2: TJSONArray;
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
begin
  // Build the list of item codes for this message.
  JsonArray2.Erase;
  JsonArray2.AddString('BOX');
  JsonArray2.AddString('BAG');
  Value := JsonArray2.Count;  // 2
end;
```

### Usage

Build a second JSON array while keeping the first array available. Call `Erase` to start with an empty array. Use `AddString` to append a text value.

### Additional Technical Info

The action owns `JsonArray2`. Scripts in the same action can read the entries added by an earlier script. Indexes start at zero. See [TJSONArray](../../Classes/JSON/TJSONArray.md) for the available methods and properties.

### Additional AI Info

Use the second array when the script needs both an input array and a separate result. Decide which helper holds each one before erasing or populating either array.

<small>Created 2026-07-15</small>
