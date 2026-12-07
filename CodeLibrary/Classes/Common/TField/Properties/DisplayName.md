---
title: DisplayName
description: Returns the field's effective human-facing name, choosing an explicit DisplayLabel when present and otherwise the technical FieldName.
sidebar_position: 13
classification: public
status: review-required
owner: Cam Hart
keywords: [velox, scripting, hidden-ancestor, tfield, displayname, label, errors]
---

```Delphi
property DisplayName: string read;
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
var
  Data: TvxClientDataSet;
  Name: string;
begin
  // Read the field's effective human-facing name, choosing an explicit DisplayLabel when present and otherwise the technical FieldName.
  Data := DATA1;
  // Use a working dataset with the fields referenced below.
  if not Data.Active then Exit;
  Name := 'Order';
  Value := Data.FieldByName(Name).DisplayName;
end;
```

### Usage

`DisplayName` returns the field's effective human-facing name, choosing an explicit DisplayLabel when present and otherwise the technical FieldName.

- Use `FieldName` for mappings, serialisation and stable technical identity.
- Use this property for diagnostics and user messages, preferably alongside `FieldName` when troubleshooting.
- Do not assume labels are unique across fields or stable across configuration changes.

### Additional Technical Info

`DisplayName` is the effective presentation name used in Velox field infrastructure, including many field-related exception messages.

The implementation returns the stored `DisplayLabel` when it is non-empty; otherwise it returns [`FieldName`](FieldName.md). There is no independent stored display-name value and no formatting or localization step in the getter.

Changing [`DisplayLabel`](DisplayLabel.md) or renaming an inactive field therefore changes this result. Native access, conversion and validation errors use it for user-facing field identification, so logs may contain a friendly label rather than the programmatic lookup name.

### Additional AI Info

Read `TField.DisplayName` from the current object. If a script needs to change it, trace the operation that produces the value. The Code Library also has `DisplayName` on `TCollectionItem`. Use the receiver’s declaration to choose the call.

<small>Created 2026-07-15</small>
