---
title: "ExtraData"
description: "Pass extra named values between scripts in the current action."
sidebar_position: 2
classification: public
status: review-required
owner: Cam Hart
keywords:
  - velox
  - scripting
  - variables
  - helpers
  - extra-data
---

```Delphi
function ExtraData: TJSONObject;
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
begin
  // Read the order reference from a JSON message.
  ExtraData.LoadFromString('{"reference":"ORD-1042"}');
  Value := ExtraData.OptString('reference', '');  // ORD-1042
end;
```

### Usage

Pass extra named values between scripts in the current action. Use `LoadFromString` to replace the contents with a JSON object. Use `OptString` to read a property and supply a fallback if it is missing.

### Additional Technical Info

The action owns `ExtraData`. Later scripts in the same action can read its current properties. Load a fresh object when you start a different task. See [TJSONObject](../../Classes/JSON/TJSONObject.md) for the available methods and properties.

### Additional AI Info

Trace each property name from the action script that writes it to the later script that reads it. Use two input records to check whether the property should be replaced, accumulated or cleared.

<small>Created 2026-07-15</small>
