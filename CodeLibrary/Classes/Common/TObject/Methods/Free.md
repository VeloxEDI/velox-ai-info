---
title: Free
description: Calls an object's virtual destructor when non-nil and leaves all script reference variables unchanged.
sidebar_position: 2
classification: public
status: review-required
owner: Cam Hart
keywords: [velox, scripting, hidden-ancestor, tobject, free]
---

```Delphi
procedure Free;
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
var
  Names: TStringList;
begin
  // Release the list after the script has finished with it.
  Names := TStringList.Create;
  try
    Names.Add('Ready');
    Value := Names.Count;
  finally
    Names.Free;
  end;
end;
```

### Usage

`Free` calls an object's destructor when non-nil and leaves all script reference variables unchanged.

**Parameters and result**

No parameters or return value. Call exactly once only when the script owns the object or its contract explicitly authorises manual destruction.

**Behaviour**

- Calling on nil is harmless.
- After success, every remaining alias is dangling and must not be read, compared through a method or freed again.
- Owner-managed components are normally freed by their owner; host-exposed live objects/datasets/lists are commonly not script-owned.
- Set the controlling variable to nil after free when possible, while remembering that other aliases are still not cleared.

**Errors and edge cases**

Double free, use-after-free or freeing a Velox-provided object is unsafe and can corrupt the process.

### Additional Technical Info

`Free` is a method declared on hidden ancestor `TObject`. Visible descendant classes inherit it even though `Classes/Common` is intentionally omitted from the Velox and Docusaurus Code Library menus.

`Free` destroys an object and releases its instance memory when the receiver is non-nil. It is nil-safe, but it does not set the caller's variable or any aliases to nil.

**Side effects and ownership**

Runs arbitrary descendant destructors, can recursively destroy owned graphs, close resources and invoke notifications before releasing memory.

**Related entries**

- [`Create`](Create.md) establishes caller-owned bare objects.
- [`TComponent.Owner`](../../TComponent/Properties/Owner.md) identifies common automatic lifetime ownership.

### Additional AI Info

Generate `TObject.Free` as a procedure call. Check its effect on the object or destination before using it as evidence of success. Use the example’s receiver and setup when adapting this member to a different event.

Set the controlling variable to nil after free when possible, while remembering that other aliases are still not cleared.

<small>Created 2026-07-15</small>
