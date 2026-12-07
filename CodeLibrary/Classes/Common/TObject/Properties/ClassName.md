---
title: ClassName
description: "ClassName returns the unqualified actual runtime class name through a Velox scripting pseudo-property."
sidebar_position: 1
classification: public
status: review-required
owner: Cam Hart
keywords: [velox, scripting, hidden-ancestor, tobject, classname]
---

```Delphi
property ClassName: String read; // PascalScript pseudo-property
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
var
  Obj: TObject;
begin
  // ClassName returns the unqualified actual runtime class name through a Velox scripting pseudo-property.
  Obj := TComponent.Create(nil);
  try
    Value := Obj.ClassName;
  finally
    Obj.Free;
  end;
end;
```

### Usage

`ClassName` returns the unqualified actual runtime class name through a Velox scripting pseudo-property.

**Parameters and result**

Read-only `String`. The result is the unqualified class identifier such as `TStringList`, preserving its declared case.

**Behaviour**

- This is not a Velox instance property; the pseudo-property is a scripting convenience.
- The text omits unit/scope qualification and is not globally unique across all possible modules.
- Use it for diagnostics and cautious branching, not authentication, authorisation or a substitute for a typed API.
- item class names can change with product/library versions.

**Errors and edge cases**

Reading through nil/stale object references is unsafe. The method does not return an empty string for nil.

### Additional Technical Info

`ClassName` is a property declared on hidden ancestor `TObject`. Visible descendant classes inherit it even though `Classes/Common` is intentionally omitted from the Velox and Docusaurus Code Library menus.

It reports the actual runtime class, not merely the declared variable type.

**Side effects and ownership**

Read-only with no ownership or state change.

**Related entries**

- [`Create`](../Methods/Create.md) creates a bare object.
- [`Free`](../Methods/Free.md) invalidates the reference and therefore this pseudo-property.

### Additional AI Info

Read `TObject.ClassName` from the current object. If a script needs to change it, trace the operation that produces the value. Use [String](../../../../Types/DataTypes/String.md) for the value type when composing the next expression.

<small>Created 2026-07-15</small>
