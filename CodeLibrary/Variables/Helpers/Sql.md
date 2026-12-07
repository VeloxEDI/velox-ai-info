---
title: "Sql"
description: "Build SQL text from several lines for use by a query."
sidebar_position: 13
classification: public
status: review-required
owner: Cam Hart
keywords:
  - velox
  - scripting
  - variables
  - helpers
  - sql
---

```Delphi
function Sql: TStringList;
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
begin
  // Prepare the statement for a query with a Num parameter.
  Sql.Clear;
  Sql.Add('select Code from Example');
  Sql.Add('where Num = :Num');
  Value := Sql.Text;
end;
```

### Usage

Use `Sql` to assemble a statement when it is easier to work with one line at a time. Call `Sql.Clear` first, add the lines, then read `Sql.Text`. Pass the resulting statement to the function that runs your query.

### Additional Technical Info

The action owns `Sql`. Later scripts in the same action can change its contents. Use a query parameter for each value supplied by a user or incoming document. See [TStringList](../../Classes/Lists/TStringList.md) for the available methods and properties.

### Additional AI Info

Before running a composed query, identify the code that fills this text buffer and the separate call that executes it. When the event starts a new statement, initialise the buffer before adding clauses.

<small>Created 2026-07-15</small>
