---
title: "List"
description: "Use the List helper to collect, sort and combine text values within a Map event."
sidebar_position: 10
classification: public
status: review-required
owner: Cam Hart
keywords:
  - velox
  - scripting
  - variables
  - helpers
  - list
---

```Delphi
function List: TStringList;
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
begin
  // Start a fresh list of item codes for this record.
  List.Clear;
  List.Add('BOX');
  List.Add('BAG');
  List.Sort;
  Value := List.CommaText;  // Value is now 'BAG,BOX'.
end;
```

### Usage

Use `List` when you need to work with several text values in one script. Add one entry per value with `List.Add`. You can then sort the entries, search them or combine them into a single string.

The script owns its `List`, so the entries stay in the list between executions of that script. Each Map event has its own script and list. If you need a fresh list for each record, call `List.Clear` before you add the first entry.

Velox creates and frees the helper for you. Do not call `List.Free`.

### Additional Technical Info

Use `List.CommaText` for comma-separated output or `List.Text` for one entry per line. For other ways to read and change entries, see [TStringList](../../Classes/Lists/TStringList.md).

<small>Created 2026-07-15</small>
