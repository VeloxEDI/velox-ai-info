---
title: CaseSensitive
description: Controls whether list comparisons distinguish letter case and re-sorts an already sorted list when the mode changes.
sidebar_position: 1
classification: public
status: review-required
owner: Cam Hart
keywords: [velox, scripting, string-list, case-sensitive, comparison, locale]
---

```Delphi
property CaseSensitive: Boolean read write;
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
var
  Names: TStringList;
begin
  Names := TStringList.Create;
  try
    Names.CaseSensitive := True;
    Names.Sorted := True;
    Names.Add('alpha');
    Names.Add('Alpha');
    Value := Names.Count;  // the spellings compare separately
  finally
    Names.Free;
  end;
end;
```

### Usage

`CaseSensitive` controls whether list comparisons distinguish letter case and re-sorts an already sorted list when the mode changes.

### Additional Technical Info

`CaseSensitive` selects the comparator used by [`Find`](../Methods/Find.md), [`Sort`](../Methods/Sort.md), sorted insertion and inherited searches such as `IndexOf`. It defaults to false.

With the hidden inherited `UseLocale=True` default, false selects `AnsiCompareText` and true selects `AnsiCompareStr`. Both are locale-aware.

Assigning the existing value is a no-op. On an unsorted list, changing it stores the field only: physical order is unchanged and neither [`OnChanging`](OnChanging.md) nor [`OnChange`](OnChange.md) runs. Any previous one-time sort may now be invalid under the new comparator.

On a list with [`Sorted=True`](Sorted.md), the setter stores the new case mode, temporarily clears the sorted flag and restores it. Restoration invokes a re-sort when `Count > 1`, with the normal before/after events. Zero- and one-entry lists update the mode/flag without callbacks.

This transition is not transactional. If a sorting/event exception occurs, the case mode has already changed and the list can remain `Sorted=False`, partially reordered or fully reordered without successful completion. Re-read both properties after handling an exception.

Changing comparison can make previously distinct values equal or the reverse. [`Duplicates`](Duplicates.md) is not applied retroactively, so the re-sort retains every existing entry even under `dupIgnore` or `dupError`.

### Additional AI Info

Bind `CaseSensitive` to the `TStringList` instance used by the surrounding operation. [Sql](../../../../Variables/Helpers/Sql.md) supplies a `TStringList` in its documented event context.

<small>Created 2026-07-15</small>
