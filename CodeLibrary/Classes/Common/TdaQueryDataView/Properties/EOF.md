---
title: EOF
description: Reports whether the concrete client cursor is at or beyond its last visible record and is the normal forward-loop boundary.
sidebar_position: 3
classification: public
status: review-required
owner: Cam Hart
keywords: [velox, scripting, hidden-ancestor, query-dataview, eof, cursor]
---

```Delphi
property EOF: Boolean read;
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
var
  View: TdaSQLQueryDataView;
begin
  // EOF reports whether the client cursor is at or beyond its last visible record and is the normal forward-loop boundary.
  // Run in a Map event where Dataview is a database-backed view.
  View := Dataview;
  if View = nil then Exit;
  Value := 0;
  View.First;
  while not View.EOF do
  begin
    Value := Value + 1;  // Count this matching row.
    View.Next;
  end;
end;
```

### Usage

`EOF` reports whether the client cursor is at or beyond its last visible record and is the normal forward-loop boundary.

- Use `First; while not EOF do ... Next` for forward traversal.
- Do not confuse EOF with [`Empty`](Empty.md), which is implemented as pipeline EOF and is a cursor-state misnomer.
- Avoid retaining field references/values without copying them before the next movement.

### Additional Technical Info

`EOF` is the forward cursor-boundary flag for a concrete DataView.

EOF is true on an empty dataset and after movement beyond the last visible row. It is false while positioned on a valid last row.

SQL-view `Next` performs primary-key capture before movement, so a conventional loop has that additional side effect.

### Additional AI Info

Use `View.EOF` with the `TdaQueryDataView` receiver illustrated here. The example obtains `View` from [Dataview](../../../../Variables/Data/Dataview.md). Read the property when tracing the current value.

<small>Created 2026-07-15</small>
