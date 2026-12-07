---
title: dupAccept
description: "Allows a sorted TStringList insertion even when the active comparator finds an equal existing string."
sidebar_position: 15
classification: public
status: review-required
owner: Cam Hart
keywords: [velox, scripting, constant, duplicates, stringlist, sorted, accept]
---

```Delphi
dupAccept = 1
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
var
  Names: TStringList;
begin
  // DupAccept allows a sorted TStringList insertion even when the active comparator finds an equal existing string.
  Names := TStringList.Create;
  try
    Names.Add('Ready');
    Names.Sorted := True;
    Names.Duplicates := dupAccept;
  finally
    Names.Free;
  end;
end;
```

### Usage

`dupAccept` allows a sorted TStringList insertion even when the active comparator finds an equal existing string.

### Additional Technical Info

`dupAccept` is ordinal 1 of [`TDuplicates`](../../Types/Enumerations/TDuplicates.md). In a sorted [`TStringList`](../../Classes/Lists/TStringList.md), it allows insertion after `Find` reports an equal existing value.

Equality follows the list's current `CaseSensitive`, locale/use-locale and comparator behavior; it is not guaranteed to mean ordinal byte/code-unit identity. The new string and its associated object reference are both inserted, increasing Count. Relative order among comparator-equal entries should not be treated as stable.

When `Sorted=False`, duplicate policy is not consulted and ordinary append/insert behavior can accept duplicates regardless of this value. Changing the policy does not scan, reorder or remove existing entries.

Use this only where multiplicity is part of the data contract.

### Additional AI Info

Choose `dupAccept` by the meaning of its [TDuplicates](../../Types/Enumerations/TDuplicates.md) member. Keep the name in generated scripts so a reviewer can check the selected option. Look up the parameter or property type in [TStringList.Duplicates](../../Classes/Lists/TStringList/Properties/Duplicates.md).

<small>Created 2026-07-15</small>
