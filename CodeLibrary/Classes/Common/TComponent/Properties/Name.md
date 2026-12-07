---
title: Name
description: Reads or assigns a validated component identifier that must be unique within its immediate owner.
sidebar_position: 6
classification: public
status: review-required
owner: Cam Hart
keywords: [velox, scripting, hidden-ancestor, tcomponent, name]
---

```Delphi
property Name: string read write;
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
var
  Container: TComponent;
  ChildName: string;
  FoundItem: TComponent;
begin
  // Name reads or assigns a validated component identifier that must be unique within its immediate owner.
  Container := TComponent.Create(nil);
  try
    ChildName := 'Ready';
    FoundItem := Container.FindComponent(ChildName);
    Value := FoundItem <> nil;
  finally
    Container.Free;
  end;
end;
```

### Usage

`Name` reads or assigns a validated component identifier that must be unique within its immediate owner.

**Parameters and result**

Read/write `string`. Empty is allowed. Non-empty values must be valid Velox identifiers and unique, ignoring case, among immediate owned components.

**Behaviour**

- No whitespace trimming or automatic sanitisation occurs.
- A rename changes `FindComponent` lookup immediately.
- Uniqueness scope is the owner list, not the whole process or Velox repository.
- Renaming can affect Velox streaming/references; treat existing names as external contracts when configurations depend on them.

**Errors and edge cases**

Invalid identifiers and duplicate sibling names raise `EComponentError`. A nil receiver fails. Owner/designer validation can raise additional errors.

### Additional Technical Info

`Name` is a property declared on hidden ancestor `TComponent`. Visible descendant classes inherit it even though `Classes/Common` is intentionally omitted from the Velox and Docusaurus Code Library menus.

`Name` is the component's Object Pascal identifier-style name used by owner lookup and native streaming/reference mechanisms. It is not a display label, file name or globally unique Velox module name.

**Side effects and ownership**

Writing can mutate owner lookup caches and native references. It does not rename a Velox file/module unless the concrete descendant explicitly maps those concepts.

**Related entries**

- [`FindComponent`](../Methods/FindComponent.md) performs the immediate case-insensitive lookup.
- [`Owner`](Owner.md) defines uniqueness scope.

### Additional AI Info

Bind `Name` to the `TComponent` instance used by the surrounding operation. The Code Library also has `Name` on `TIdEMailAddressItem`, `TIdMessagePart`. Use the receiver’s declaration to choose the call.

<small>Created 2026-07-15</small>
