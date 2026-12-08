---
title: AddDateTime
description: Adds a named ISO-8601 String node, treating a nonzero value as UTC and representing zero through a null-marked String.
sidebar_position: 3
classification: public
status: review-required
owner: Cam Hart
keywords: [velox, scripting, json, adddatetime, datetime, iso8601, utc]
---

```Delphi
function AddDateTime(const aName: String;
  const aValue: TDateTime): TJSONString;
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
var
  Document: TJSONObject;
begin
  // AddDateTime adds a named ISO-8601 String node, treating a nonzero value as UTC and representing zero through a null-marked String.
  Document := TJSONObject.Create;
  try
    Document.AddDateTime('processedAt',
      EncodeDateTime(2026, 7, 20, 12, 30, 0, 0));
    Value := Document.AsString;
  finally
    Document.Free;
  end;
end;
```

### Usage

`AddDateTime` adds a named ISO-8601 String node, treating a nonzero value as UTC and representing zero through a null-marked String.

### Additional Technical Info

It does not convert local time to UTC: it treats the supplied numeric date/time as already UTC and appends `Z`, including milliseconds.

The exact zero `TDateTime` is a sentinel rather than 30 December 1899. The method leaves the String payload empty and sets inherited `IsNull=True`. An object serializes that node as JSON `null`. An array reached through this ancestor has divergent serializers: compact `AsString` sees a String and emits `""`, while [`AsDisplayText`](../Properties/AsDisplayText.md) checks null first and emits `null`.

The returned String node is borrowed and parent-owned. Its value/name can be changed while the parent lives, but deleting/reloading/freeing the parent invalidates the reference. Nonzero values are not range-normalized by this wrapper; date decoding/formatting exceptions propagate.

Use a documented timezone conversion before this method when the source value represents local time. A trailing `Z` produced here is a label, not proof that conversion occurred. String escaping is applied only when the parent serializes, and the shared encoder still omits some control-character escapes.

**Further reading**

- [RFC 3339 date and time format](https://www.rfc-editor.org/rfc/rfc3339)

### Additional AI Info

Identify the document or array receiving the new value before calling this member. Check the JSON representation with the receiving field in mind, especially the difference between a JSON value and its text representation.

<small>Created 2026-07-15</small>
