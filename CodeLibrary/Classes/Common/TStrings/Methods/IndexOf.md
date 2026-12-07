---
title: IndexOf
description: Returns the first matching string index under the concrete list's comparison policy, or minus one.
sidebar_position: 12
classification: public
status: review-required
owner: Cam Hart
keywords: [velox, scripting, hidden-ancestor, tstrings, indexof, search, comparison]
---

```Delphi
function IndexOf(const S: string): Integer;
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
var
  Items: TStringList;
  FoundAt: Integer;
begin
  // Look up an entry before using its index.
  Items := TStringList.Create;
  try
    Items.Add('Ready');
    FoundAt := Items.IndexOf('Complete');
    Value := FoundAt;
  finally
    Items.Free;
  end;
end;
```

### Usage

`IndexOf` returns the first matching string index under the list's comparison policy, or minus one.

- Test for `>= 0`; `-1` means no match.
- Do not compare the result with [`Count`](../Properties/Count.md) as a not-found sentinel.
- Locale and case settings can make results environment-sensitive.

### Additional Technical Info

`IndexOf` is declared by hidden ancestor `TStrings` and is normally used through a concrete visible descendant such as [`TStringList`](../../../Lists/TStringList.md). Matching can therefore differ from the exact comparison used by [`Equals`](Equals.md).

The base implementation scans from index zero and calls virtual `CompareStrings` until it returns zero. A `TStringList` override uses a linear scan when unsorted and binary `Find` when sorted.

A sorted list returns a matching position according to the binary-search path; when accepted duplicates exist, callers must not assume which equal entry is returned.

#### Related members

[`IndexOfName`](IndexOfName.md) searches name/value keys and [`IndexOfObject`](IndexOfObject.md) uses object identity. [`Equals`](Equals.md) always performs ordered case-sensitive text equality.

### Additional AI Info

Resolve `IndexOf` on `TStrings` before selecting the arguments and return type. Use [Integer](../../../../Types/DataTypes/Integer.md) for the value type when composing the next expression.

<small>Created 2026-07-15</small>
