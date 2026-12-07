---
title: Clear
description: "Clear removes every tracked boundary and parent-part value."
sidebar_position: 1
classification: public
status: review-required
owner: Cam Hart
keywords: [velox, scripting, mail, mime, boundary, clear, stack]
---

```Delphi
procedure Clear;
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
var
  BoundaryStack: TIdMIMEBoundary;
begin
  // Clear removes every tracked boundary and parent-part value.
  // Run in an event with an email message.
  if Email = nil then Exit;
  BoundaryStack := Email.MIMEBoundary;
  if BoundaryStack = nil then Exit;
  BoundaryStack.Clear;
end;
```

### Usage

`Clear` removes every tracked boundary and parent-part value. After the call, `Count` is zero and `Boundary` is an empty string.

### Additional Technical Info

`Clear` removes every entry from the internal boundary list and then every entry from the parallel parent-part list. On normal completion, [`Count`](Count.md) returns `0` and [`Boundary`](../Properties/Boundary.md) returns `''`.

The method is safe on an already-empty stack. It does not free the `TIdMIMEBoundary` object, and the same message-owned instance can be used again.

Clearing a message's live MIME boundary stack changes parser/encoder working state and cannot be undone from this object. Use it only when deliberately resetting that state, not merely to discard a borrowed reference.

The operation is non-transactional: the boundary list is cleared before the parent list. An exceptional failure or concurrent access between those operations could expose mismatched internal state.

### Additional AI Info

Generate `TIdMIMEBoundary.Clear` as a procedure call. Check its effect on the object or destination before using it as evidence of success. The Code Library also has `Clear` on `TIdMessage`, `TJSONValue`. Use the receiver’s declaration to choose the call.

<small>Created 2026-07-15</small>
