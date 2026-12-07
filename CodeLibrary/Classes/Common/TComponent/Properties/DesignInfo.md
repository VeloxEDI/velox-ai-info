---
title: DesignInfo
description: "DesignInfo reads or writes Velox LongInt component-designer metadata field."
sidebar_position: 5
classification: public
status: review-required
owner: Cam Hart
keywords: [velox, scripting, hidden-ancestor, tcomponent, designinfo]
---

```Delphi
property DesignInfo: LongInt read write;
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
var
  Item: TComponent;
  Saved: LongInt;
begin
  // DesignInfo reads or writes Velox LongInt component-designer metadata field.
  Item := TComponent.Create(nil);
  try
    Saved := Item.DesignInfo;
    Value := Saved;
  finally
    Item.Free;
  end;
end;
```

### Usage

`DesignInfo` reads or writes Velox LongInt component-designer metadata field.

**Parameters and result**

Read/write signed `LongInt`. The runtime does not validate a script-assigned value as coordinates or any other schema.

**Behaviour**

- Meaning belongs to Velox component/designer code and can vary by context.
- Changing it does not move a normal runtime object unless code interprets it.
- Using it as durable application data can collide with Velox streaming/designer use.
- The field is distinct from `Tag` and from Velox module FIDs/statuses.

**Errors and edge cases**

A nil receiver fails. Ordinary integer assignment has no semantic validation; normal Velox scripting range/conversion rules apply.

### Additional Technical Info

`DesignInfo` is a property declared on hidden ancestor `TComponent`. Visible descendant classes inherit it even though `Classes/Common` is intentionally omitted from the Velox and Docusaurus Code Library menus.

`DesignInfo` is a low-level 32-bit field reserved for component designer information. It is not a general Velox configuration slot and has no universal business meaning.

**Side effects and ownership**

A write mutates the live component and can affect later native streaming/designer interpretation.

**Related entries**

- [`Tag`](Tag.md) is a separate native-width general-purpose field.
- [`ComponentState`](ComponentState.md) exposes read-only lifecycle flags.

### Additional AI Info

Bind `DesignInfo` to the `TComponent` instance used by the surrounding operation. Capture the starting value and read the same member after the change.

<small>Created 2026-07-15</small>
