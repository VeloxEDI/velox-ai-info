---
title: Body
description: "Body gives access to the text part's live list of lines."
sidebar_position: 1
classification: public
status: review-required
owner: Cam Hart
keywords: [velox, scripting, mail, text-part, body, strings, ownership]
---

```Delphi
property Body: TStrings read write;
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
var
  Part: TIdText;
begin
  // Body gives access to the text part's live list of lines.
  // Run in an event with an email message.
  if Email = nil then Exit;
  if Email.MessageParts.Count = 0 then Exit;
  if not (Email.MessageParts.Items[0] is TIdText) then Exit;
  Part := TIdText(Email.MessageParts.Items[0]);
  if Part = nil then Exit;
  Part.Body.BeginUpdate;
  try
    Part.Body.Clear;
    Part.Body.Add('First line');
    Part.Body.Add('Second line');
  finally
    Part.Body.EndUpdate;
  end;
end;
```

### Usage

`Body` gives access to the text part's live list of lines. Assignment copies lines into that list; do not assign `Body` to itself because that clears the content.

### Additional Technical Info

`Body` is an internally owned `TStringList` exposed through `TStrings`.

The getter returns the live borrowed list. Mutations such as `Add`, `Clear`, indexed Strings and Text immediately change the part. Do not free the list or retain it after the part/message is destroyed.

The setter does not replace the list reference. It calls `FBody.Assign(AStrs)`, clearing/copying strings, core TStrings settings and associated object references. The supplied list remains caller-owned. Nil/incompatible assignment raises.

**Do not assign Body to itself.** In `TStrings.Assign`, source and destination identity is not guarded: it clears the destination and then adds from the now-empty source. `Part.Body := Part.Body` therefore empties Body.

Assignment is clear-first and non-transactional; failure can leave a cleared or partial body. Associated objects, if present, are copied as borrowed references because the internal `TStringList` does not own objects. Typical mail bodies should use strings only.

The list stores logical lines, not original wire bytes or line-ending provenance. Serializing Text uses its current LineBreak/TrailingLineBreak behavior. Charset/transfer metadata does not convert the Strings.

The body resides fully in memory.

**Further reading**

- [Indy upstream: `TIdText.SetBody`](https://github.com/IndySockets/Indy/blob/master/Lib/Protocols/IdText.pas) - owned-list assignment.

### Additional AI Info

Bind `Body` to the `TIdText` instance used by the surrounding operation. The Code Library also has `Body` on `TIdMessage`. Use the receiver’s declaration to choose the call.

<small>Created 2026-07-15</small>
