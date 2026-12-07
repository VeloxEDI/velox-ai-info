---
title: Items
description: Returns the borrowed mutable child at a zero-based index through the array's default property.
sidebar_position: 2
classification: public
status: review-required
owner: Cam Hart
keywords: [velox, scripting, json, array, items, index, ownership]
---

```Delphi
property Items[const aIndex: Integer]: TJSONValue read; default;
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
var
  Values: TJSONArray;
begin
  // Items returns the borrowed mutable child at a zero-based index through the array's default property.
  Values := TJSONArray.Create;
  try
    Values.LoadFromString('[{"reference":"DEMO-1001"}]');
    if (Values.Count > 0) and (Values[0].ValueType = jsObject) then
      Value := Values[0].AsObject['reference'].AsString;
  finally
    Values.Free;
  end;
end;
```

### Usage

`Items` returns the borrowed mutable child at a zero-based index through the array's default property.

### Additional Technical Info

`Items[index]` returns the actual child object stored at the zero-based index. It is the default property, so `Array[index]` and `Array.Items[index]` are equivalent. The property reference cannot be replaced directly, but the returned node and its descendants are mutable.

The reference is borrowed. The array owns it and frees it on indexed/identity deletion, erase, successful load replacement or parent destruction. Never free it separately and never use it after one of those operations. To keep an independent tree, call inherited `Clone` and take ownership of that result.

Valid indexes are zero through [`Count`](Count.md) minus one. Negative or too-large indexes raise a list error. Deletion shifts later indexes down.

Use `ValueType` or `IsNull` before accessing a type-specific view. Names stored on array items are not used when the parent serializes them.

### Additional AI Info

Read `TJSONArray.Items` from the current object. If a script needs to change it, trace the operation that produces the value. The Code Library also has `Items` on `TIdEMailAddressList`, `TIdMessageParts`. Use the receiver’s declaration to choose the call.

<small>Created 2026-07-20</small>
