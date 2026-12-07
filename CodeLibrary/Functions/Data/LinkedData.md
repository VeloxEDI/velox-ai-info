---
title: "LinkedData"
description: "Returns the current linked query data view for the active field or view map context."
sidebar_position: 24
classification: public
status: review-required
owner: Cam Hart
keywords: [velox, scripting, linked-data, map-context, data-view, lifetime]
---

```Delphi
function LinkedData: TdaQueryDataView;
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
var
  View: TdaQueryDataView;
begin
  // LinkedData returns the current linked query data view for the active field or view map context.
  View := LinkedData;
  Value := Assigned(View);
  // Checks availability before use.
end;
```

### Usage

`LinkedData` returns the current linked query data view for the active field or view map context.

**Parameters**

None.

**Returns**

- For a `TvxFieldMap` context: `MapItem.ViewMap.GetCurrentLinkedView`.
- For a `TvxViewMap` context: `MapItem.GetCurrentLinkedView`.
- For no map item or another map-item type: `nil`.

The returned view is a live context-owned object. Ownership never transfers to the script.

### Additional Technical Info

`LinkedData` returns the current linked query data view associated with the script's active field-map or view-map context. It can legitimately return `nil` outside those contexts.

It does not create, copy or rebind a view.

Within that event, use the supplied parameter instead.

**State, lifetime and side effects**

Calling the helper itself does not move a cursor, but the returned object represents mutable current linked state. Other mapping work can advance, re-evaluate or replace that state. Do not free it, retain it after the event, or assume it is a snapshot.

**Remarks**

This function is semantically different from [`GetLinkedData`](GetLinkedData.md), which accepts a dataset and aliases `LinkDataView`. Always test the returned object with `Assigned` unless the event contract guarantees linked data.

**Related entries**

- [LinkedData event](../../ScriptingGuide/Events/LinkedData.md) explains the event parameter and processing loop.
- [`GetLinkedData`](GetLinkedData.md) links a caller-supplied dataset instead.
- [`LinkDataView`](LinkDataView.md) owns the reusable-link implementation.

### Additional AI Info

When choosing a companion entry for `LinkedData`, consider [GetLinkedData](GetLinkedData.md) — getLinkedData aliases LinkDataView by rebinding the script execution-owned query view, rather than returning current map-linked data.

<small>Created 2026-07-15</small>
