---
title: Create
description: "Create invokes the root object constructor after runtime instance allocation and zero-initialisation."
sidebar_position: 1
classification: public
status: review-required
owner: Cam Hart
keywords: [velox, scripting, hidden-ancestor, tobject, create]
---

```Delphi
constructor Create;
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
var
  Obj: TObject;
begin
  // Create invokes the root object constructor after runtime instance allocation and zero-initialisation.
  Obj := TObject.Create;
  try
    Value := Obj.ClassName;
  finally
    Obj.Free;
  end;
end;
```

### Usage

`Create` invokes the root object constructor after runtime instance allocation and zero-initialisation.

**Parameters and result**

No parameters. It returns a caller-owned object when no other ownership contract applies.

**Behaviour**

- Use a visible item constructor when the script needs real functionality.
- Successful construction must be paired with exactly one documented lifetime owner or `Free`.
- If a constructor exception escapes, Velox destroys the partially constructed instance.
- A bare `TObject` contains no Velox configuration or business state.

**Errors and edge cases**

Allocation can fail. Do not call methods on an unassigned result after construction failure.

### Additional Technical Info

`Create` is a constructor declared on hidden ancestor `TObject`. Visible descendant classes inherit it even though `Classes/Common` is intentionally omitted from the Velox and Docusaurus Code Library menus.

`Create` is the root Object Pascal constructor. For bare `TObject` the method body does nothing; hidden constructor machinery allocates and initializes the instance before it runs.

**Side effects and ownership**

Allocates heap memory and creates an object identity.

**Related entries**

- [`Free`](Free.md) is the nil-safe cleanup operation.
- [`ClassName`](../Properties/ClassName.md) exposes the actual runtime class name.

### Additional AI Info

Use the constructor declared for `TObject` when the script needs its own instance. Check the constructor parameters and ownership rules on this page before assigning cleanup to a caller.

Use a visible item constructor when the script needs real functionality.

<small>Created 2026-07-15</small>
