---
title: Tag
description: Provides mutable NativeInt component metadata whose meaning is entirely defined by the surrounding application.
sidebar_position: 8
classification: public
status: review-required
owner: Cam Hart
keywords: [velox, scripting, hidden-ancestor, tcomponent, tag]
---

```Delphi
property Tag: NativeInt read write;
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
var
  Item: TComponent;
  Marker: NativeInt;
begin
  // Use mutable NativeInt component metadata whose meaning is entirely defined by the surrounding application.
  Item := TComponent.Create(nil);
  try
    Marker := 2;
    Item.Tag := Marker;
  finally
    Item.Free;
  end;
end;
```

### Usage

`Tag` provides mutable NativeInt component metadata whose meaning is entirely defined by the surrounding application.

**Parameters and result**

Read/write `NativeInt`. Width follows the running process target, so it is 32-bit in a 32-bit process and 64-bit in a 64-bit process.

**Behaviour**

- Default value is zero for a normally constructed component.
- A value is meaningful only when the owning contract defines it.
- Do not assume portability of large values between 32-bit and 64-bit Velox processes.
- Do not use it as a pointer, credential, database key or durable Velox identifier without an explicit contract.

**Errors and edge cases**

A nil receiver fails. Assignments outside the running `NativeInt` range follow normal conversion/range behaviour.

### Additional Technical Info

`Tag` is a property declared on hidden ancestor `TComponent`. Visible descendant classes inherit it even though `Classes/Common` is intentionally omitted from the Velox and Docusaurus Code Library menus.

`Tag` is a general-purpose native-width signed integer stored on every `TComponent`.

**Side effects and ownership**

Writing changes live component metadata and may affect descendant/application code that also uses `Tag`.

**Related entries**

- [`DesignInfo`](DesignInfo.md) is separate reserved designer metadata.
- [`ClassName`](../../TObject/Properties/ClassName.md) is diagnostic runtime type text, not a Tag schema.

### Additional AI Info

Bind `Tag` to the `TComponent` instance used by the surrounding operation. Use [NativeInt](../../../../Types/DataTypes/NativeInt.md) for the value type when composing the next expression.

<small>Created 2026-07-15</small>
