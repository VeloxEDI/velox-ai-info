---
title: Objects
description: Gets or replaces the TObject reference associated with a zero-based string entry under descendant-defined ownership.
sidebar_position: 8
classification: public
status: review-required
owner: Cam Hart
keywords: [velox, scripting, hidden-ancestor, tstrings, objects, references, ownership]
---

```Delphi
property Objects[Index: Integer]: TObject read write;
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
var
  Items: TStringList;
  Index: Integer;
  Context: TObject;
begin
  // Objects gets or replaces the TObject reference associated with a zero-based string entry under type-specific ownership.
  Items := TStringList.Create;
  try
    Items.Add('Ready');
    Index := 0;
    Context := TComponent.Create(nil);
    try
      if (Index >= 0) and (Index < Items.Count) then
        Items.Objects[Index] := Context;
    finally
      Context.Free;
    end;
  finally
    Items.Free;
  end;
end;
```

### Usage

`Objects` gets or replaces the TObject reference associated with a zero-based string entry under type-specific ownership.

- Keep borrowed objects alive independently and never dereference a stale association.
- Do not use this property as durable data or serialisation; it stores process-local references.
- Confirm ownership before delete/clear/free and before replacing a reference.

### Additional Technical Info

`Objects` is declared by hidden ancestor `TStrings` and is normally used through a concrete visible descendant such as [`TStringList`](../../../Lists/TStringList.md). The reference is untyped and is not cloned, validated or converted.

The base `TStrings` getter returns nil and base setter does nothing; concrete descendants opt into object storage. `TStringList` stores one reference alongside each string and checks the index.

The parameterless `TStringList.Create` exposed to scripts creates a non-owning list, so replacement/deletion/clear/free do not free associated objects.

#### Related members

[`AddObject`](../Methods/AddObject.md), [`InsertObject`](../Methods/InsertObject.md) and [`IndexOfObject`](../Methods/IndexOfObject.md) operate on associations. [`Strings`](Strings.md) is the paired text.

### Additional AI Info

Bind `Objects` to the `TStrings` instance used by the surrounding operation. Capture the starting value and read the same member after the change.

<small>Created 2026-07-15</small>
