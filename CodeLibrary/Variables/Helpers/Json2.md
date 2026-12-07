---
title: "Json2"
description: "Use a second JSON object when a script works with two messages at the same time."
sidebar_position: 7
classification: public
status: review-required
owner: Cam Hart
keywords:
  - velox
  - scripting
  - variables
  - helpers
  - json2
---

```Delphi
function Json2: TJSONObject;
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
begin
  // Read the order reference from a JSON message.
  Json2.LoadFromString('{"reference":"ORD-1042"}');
  Value := Json2.OptString('reference', '');  // ORD-1042
end;
```

### Usage

Use a second JSON object when a script works with two messages at the same time. Use `LoadFromString` to replace the contents with a JSON object. Use `OptString` to read a property and supply a fallback if it is missing.

### Additional Technical Info

The action owns `Json2`. Later scripts in the same action can read its current properties. Load a fresh object when you start a different task. See [TJSONObject](../../Classes/JSON/TJSONObject.md) for the available methods and properties.

### Additional AI Info

When comparing two messages, keep the first in [Json](Json.md) and load the second into Json2. Name the two source messages in the script comments so a later edit cannot silently reverse the comparison.

<small>Created 2026-07-15</small>
