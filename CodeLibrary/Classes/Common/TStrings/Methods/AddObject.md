---
title: AddObject
description: Adds a string with an associated TObject reference and returns the concrete entry index.
sidebar_position: 2
classification: public
status: review-required
owner: Cam Hart
keywords: [velox, scripting, hidden-ancestor, tstrings, addobject, object-reference, ownership]
---

```Delphi
function AddObject(S: string; AObject: TObject): Integer;
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
var
  Items: TStringList;
  Context: TObject;
begin
  // Adds a string with an associated TObject reference and returns the concrete entry index.
  Items := TStringList.Create;
  try
    Items.Add('Ready');
    Context := TComponent.Create(nil);
    try
      Items.AddObject('Inbound', Context);
    finally
      Context.Free;
    end;
  finally
    Items.Free;
  end;
end;
```

### Usage

Call `AddObject` to add a string and associate an existing `TObject` reference with that entry. The method returns the resulting zero-based index; it does not clone the object or establish a universal ownership rule.

- Keep `AObject` alive for every later read; storing it does not clone or validate it.
- Never infer ownership solely from this call. Check the class and construction path.
- With some list classes, a failure while assigning the object can leave the string present. Event and allocation errors can also occur after the list has begun changing.

### Additional Technical Info

`AddObject` is declared by hidden ancestor `TStrings` and is normally used through a concrete visible descendant such as [`TStringList`](../../../Lists/TStringList.md). The association is a raw object reference; ownership and destruction depend on the concrete descendant.

The base implementation calls virtual [`Add`](Add.md), then writes [`Objects[Result]`](../Properties/Objects.md).

The current parameterless `TStringList.Create` produces a non-owning list, so it borrows associated objects.

#### Operational guidance

- Keep `AObject` alive for every later read; storing it does not clone or validate it.
- Never infer ownership solely from this call. Check the concrete class and construction path.
- A base-class two-step implementation can leave the string present if the object setter fails. `TStringList`'s override is a single insert path, but event/allocation exceptions still propagate.
- The returned index can differ from the old count when sorting or duplicate policy is active.

#### Related members

[`Objects`](../Properties/Objects.md) reads or replaces associations. [`IndexOfObject`](IndexOfObject.md) searches by reference identity. [`AddStrings`](AddStrings.md) shallow-copies associations.

### Additional AI Info

Resolve `AddObject` on `TStrings` before selecting the arguments and return type. The Code Library also has `AddObject` on `TJSONArray`, `TJSONText`. Use the receiver’s declaration to choose the call.

Call `AddObject` to add a string and associate an existing `TObject` reference with that entry. The method returns the resulting zero-based index; it does not clone the object or establish a universal ownership rule.

<small>Created 2026-07-15</small>
