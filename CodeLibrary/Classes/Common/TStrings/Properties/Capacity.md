---
title: Capacity
description: Gets or requests the concrete list's allocated entry capacity without changing its logical Count.
sidebar_position: 1
classification: public
status: review-required
owner: Cam Hart
keywords: [velox, scripting, hidden-ancestor, tstrings, capacity, allocation]
---

```Delphi
property Capacity: Integer read write;
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
var
  Items: TStringList;
  Minimum: Integer;
begin
  // Gets or requests the list's allocated entry capacity without changing its logical Count.
  Items := TStringList.Create;
  try
    Items.Add('Ready');
    Minimum := 2;
    if Items.Capacity < Minimum then
      Items.Capacity := Minimum;
  finally
    Items.Free;
  end;
end;
```

### Usage

Gets or requests the list's allocated entry capacity without changing its logical Count.

- Iterate only `0..Count-1`; indexes up to Capacity are not valid entries.
- Reserve only bounded, evidence-based sizes. Very large values can exhaust process memory.
- Do not rely on a capacity request working for every `TStrings` string list.

### Additional Technical Info

`Capacity` is declared by hidden ancestor `TStrings` and is normally used through a concrete visible descendant such as [`TStringList`](../../../Lists/TStringList.md). Capacity is storage headroom, not the number of valid entries.

The base getter returns [`Count`](Count.md) and the base setter does nothing, allowing descendants to opt out. A requested value below `Count` raises `EStringListError`; a larger value reserves storage but does not create entries.

Capacity can exceed Count and can change automatically as entries grow or when [`Clear`](../Methods/Clear.md) releases storage.

#### Related members

[`Count`](Count.md) is the logical size. [`Add`](../Methods/Add.md) grows storage when required and [`Clear`](../Methods/Clear.md) can reset it.

### Additional AI Info

Bind `Capacity` to the `TStrings` instance used by the surrounding operation. Use [Integer](../../../../Types/DataTypes/Integer.md) for the value type when composing the next expression.

<small>Created 2026-07-15</small>
