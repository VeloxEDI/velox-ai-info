---
title: Equals
description: Reports whether another TStrings has the same count and exactly equal strings in the same order.
sidebar_position: 9
classification: public
status: review-required
owner: Cam Hart
keywords: [velox, scripting, hidden-ancestor, tstrings, equals, comparison, ordered]
---

```Delphi
function Equals(Strings: TStrings): Boolean;
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
var
  Left: TStringList;
  Right: TStringList;
  Same: Boolean;
begin
  // Equals reports whether another TStrings has the same count and exactly equal strings in the same order.
  Left := TStringList.Create;
  try
    Left.Add('Ready');
    Right := TStringList.Create;
    try
      Right.Add('Ready');
      Same := Left.Equals(Right);
      Value := Same;
    finally
      Right.Free;
    end;
  finally
    Left.Free;
  end;
end;
```

### Usage

`Equals` reports whether another TStrings has the same count and exactly equal strings in the same order.

- Test the other reference for nil before calling.
- Use this only for ordered textual equality. It does not compare sets, sort order equivalence or object associations.
- Concurrent mutation can invalidate indexes or produce a mixed observation.

### Additional Technical Info

`Equals` is declared by hidden ancestor `TStrings` and is normally used through a concrete visible descendant such as [`TStringList`](../../../Lists/TStringList.md). This reintroduced method compares list text only; it is not general TObject identity and it ignores list configuration.

It returns false at the first difference and true only after all items match.

The comparison remains case-sensitive even when a `TStringList` is configured for case-insensitive lookup.

#### Related members

[`IndexOf`](IndexOf.md) uses the descendant's comparison policy instead. [`Count`](../Properties/Count.md) and [`Strings`](../Properties/Strings.md) are the only content considered here.

### Additional AI Info

Resolve `Equals` on `TStrings` before selecting the arguments and return type. Use [Boolean](../../../../Types/DataTypes/Boolean.md) for the value type when composing the next expression.

Test the other reference for nil before calling.

<small>Created 2026-07-15</small>
