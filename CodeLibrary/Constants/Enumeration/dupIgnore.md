---
title: dupIgnore
description: "Keeps the existing comparator-equal entry in a sorted TStringList and skips inserting the new string/object pair."
sidebar_position: 17
classification: public
status: review-required
owner: Cam Hart
keywords: [velox, scripting, constant, duplicates, stringlist, sorted, ignore]
---

```Delphi
dupIgnore = 0
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
var
  Names: TStringList;
begin
  // DupIgnore keeps the existing comparator-equal entry in a sorted TStringList and skips inserting the new string/object pair.
  Names := TStringList.Create;
  try
    Names.Add('Ready');
    Names.Sorted := True;
    Names.Duplicates := dupIgnore;
  finally
    Names.Free;
  end;
end;
```

### Usage

`dupIgnore` keeps the existing comparator-equal entry in a sorted TStringList and skips inserting the new string/object pair.

### Additional Technical Info

`dupIgnore` is ordinal 0 and the default policy of [`TDuplicates`](../../Types/Enumerations/TDuplicates.md) for a newly created [`TStringList`](../../Classes/Lists/TStringList.md). During sorted insertion, if `Find` reports an equal string, `AddObject` exits with the existing index and does not call `InsertItem`.

This is keep-first behavior, not replacement. The existing string/object pair remains. The new string and new object reference are not stored; if the caller created the object, it still owns it and must release it. Code that treats the returned existing index as proof the new object was attached can leak or later access the wrong object.

Equality uses current case/locale comparison. When `Sorted=False`, the policy is not consulted and duplicates can be appended. It does not remove duplicates already present or repair a list whose physical order was broken.

### Additional AI Info

Choose `dupIgnore` by the meaning of its [TDuplicates](../../Types/Enumerations/TDuplicates.md) member. Keep the name in generated scripts so a reviewer can check the selected option. Look up the parameter or property type in [TStringList.Duplicates](../../Classes/Lists/TStringList/Properties/Duplicates.md).

<small>Created 2026-07-15</small>
