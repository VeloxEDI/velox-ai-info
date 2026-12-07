---
title: "Json"
description: "Build a JSON object or read the properties of a JSON message."
sidebar_position: 6
classification: public
status: review-required
owner: Cam Hart
keywords:
  - velox
  - scripting
  - variables
  - helpers
  - json
---

```Delphi
function Json: TJSONObject;
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
begin
  // Read the order reference from a JSON message.
  Json.LoadFromString('{"reference":"ORD-1042"}');
  Value := Json.OptString('reference', '');  // ORD-1042
end;
```

### Usage

Build a JSON object or read the properties of a JSON message. Use `LoadFromString` to replace the contents with a JSON object. Use `OptString` to read a property and supply a fallback if it is missing.

### Additional Technical Info

The action owns `Json`. Later scripts in the same action can read its current properties. Load a fresh object when you start a different task. See [TJSONObject](../../Classes/JSON/TJSONObject.md) for the available methods and properties.

<small>Created 2026-07-15</small>
