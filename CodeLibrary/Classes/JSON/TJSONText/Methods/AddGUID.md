---
title: AddGUID
description: Adds a named braced GUID String or a null-marked String for the all-zero GUID, with container-dependent null output.
sidebar_position: 5
classification: public
status: review-required
owner: Cam Hart
keywords: [velox, scripting, json, addguid, guid, 'null', ownership]
---

```Delphi
function AddGUID(const aName: String;
  const aValue: TGUID): TJSONString;
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
var
  Document: TJSONObject;
begin
  // AddGUID adds a named braced GUID String or a null-marked String for the all-zero GUID, with container-dependent null output.
  Document := TJSONObject.Create;
  try
    Document.AddGUID('id',
      StringToGUID('{11111111-2222-3333-4444-555555555555}'));
    Value := Document.AsString;
  finally
    Document.Free;
  end;
end;
```

### Usage

`AddGUID` adds a named braced GUID String or a null-marked String for the all-zero GUID, with container-dependent null output.

### Additional Technical Info

The all-zero GUID is a sentinel. Instead of storing its textual form or constructing `TJSONNull`, the method creates an empty String node and sets `IsNull=True`. Objects emit `null`. Arrays reached through this ancestor emit `""` in compact form because their compact serializer branches on String type, while display form tests null first and emits `null`.

The returned String is a borrowed, parent-owned child. It becomes invalid when removed, erased/replaced or when its parent is freed. The method compares all 16 GUID bytes, so only the exact zero structure receives null treatment.

No GUID parsing occurs here; the caller must already provide `TGUID`. Conversion errors in a preceding `StringToGUID` call happen before this method. Allocation or insertion errors propagate, with a possible leak if final owning-list insertion fails.

**Further reading**

- [RFC 8259 section 7: Strings](https://www.rfc-editor.org/rfc/rfc8259#section-7)

### Additional AI Info

Identify the document or array receiving the new value before calling this member. Check the JSON representation with the receiving field in mind, especially the difference between a JSON value and its text representation.

<small>Created 2026-07-15</small>
