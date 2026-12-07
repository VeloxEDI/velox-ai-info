---
title: Assign
description: Requests a descendant-specific content copy and falls back through the source AssignTo protocol.
sidebar_position: 1
classification: public
status: review-required
owner: Cam Hart
keywords: [velox, scripting, hidden-ancestor, tpersistent, assign]
---

```Delphi
procedure Assign(Source: TPersistent);
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
var
  SampleSource: TPersistent;
  Destination: TPersistent;
begin
  // Requests a descendant-specific content copy and falls back through the source AssignTo protocol.
  SampleSource := nil;
  Destination := nil;
  Destination.Assign(SampleSource);
end;
```

### Usage

Requests a type-specific content copy and falls back through the source AssignTo protocol.

**Parameters and result**

`Source` must be a compatible live `TPersistent`. The destination remains the same object while its assignable values are copied or replaced.

**Behaviour**

- Exact copied fields, object ownership and depth are defined by the destination/source item implementations.
- Reference assignment (`Destination := Source`) aliases one object; `Destination.Assign(Source)` requests content copying.
- Base fallback gives the source a chance to implement `AssignTo` for the destination type.
- Self-assignment safety is type-specific; some list-like implementations can clear before copying.

### Additional Technical Info

`Assign` is a method declared on hidden ancestor `TPersistent`. Visible descendant classes inherit it even though `Classes/Common` is intentionally omitted from the Velox and Docusaurus Code Library menus.

`Assign` asks the destination object to copy compatible content from `Source`. It copies object state according to descendant rules; it is not the same as assigning one object reference to another.

**Side effects and ownership**

Can replace destination content, allocate/free owned subobjects and invoke descendant notifications. It does not transfer ownership of the `Source` object itself.

**Related entries**

- [`TObject.Free`](../../TObject/Methods/Free.md) is lifetime destruction, not content assignment.
- [`TCollection.Clear`](../../TCollection/Methods/Clear.md) illustrates a destructive operation some descendant assignments can perform internally.

### Additional AI Info

Generate `TPersistent.Assign` as a procedure call. Check its effect on the object or destination before using it as evidence of success. Use the example’s receiver and setup when adapting this member to a different event.

<small>Created 2026-07-15</small>
