---
title: AddDatetime
description: Appends a UTC-labelled ISO-8601 string, while zero triggers the array's empty-string null defect.
sidebar_position: 3
classification: public
status: review-required
owner: Cam Hart
keywords: [velox, scripting, json, array, datetime, iso-8601]
---

```Delphi
function AddDatetime(const aValue: TDateTime): TJSONString;
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
var
  Values: TJSONArray;
begin
  Values := TJSONArray.Create;
  try
    { Supply an actual UTC TDateTime because the formatter labels it Z. }
    Values.AddDatetime(NowUTC);
    Value := Values.AsString;
  finally
    Values.Free;
  end;
end;
```

### Usage

`AddDatetime` appends a UTC-labelled ISO-8601 string, while zero triggers the array's empty-string null defect.

### Additional Technical Info

`AddDatetime` creates a string node. Pass a value already expressed in UTC; passing local `Now` mislabels local wall time as UTC.

When `aValue = 0`, the implementation marks the `TJSONString` null instead of assigning text. `TJSONArray` then serializes that null-marked string as `""`, not JSON `null`. Test for zero and choose an application-defined representation rather than relying on this method for null.

The returned string node is owned by the array and becomes invalid when its entry or parent is cleared/freed. Date strings are a convention layered on JSON; consumers must agree on timezone, precision and zero/null policy.

**Further reading**

- [RFC 3339: Date and time on the Internet](https://www.rfc-editor.org/rfc/rfc3339)

### Additional AI Info

Choose the array position before appending. Adding a second value creates another array element. Check the JSON representation with the receiving field in mind, especially the difference between a JSON value and its text representation.

<small>Created 2026-07-20</small>
