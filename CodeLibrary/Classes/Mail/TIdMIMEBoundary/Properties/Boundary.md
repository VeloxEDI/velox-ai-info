---
title: Boundary
description: Returns the exact boundary string at the top of the MIME stack, or an empty string when no boundary is stored.
sidebar_position: 1
classification: public
status: review-required
owner: Cam Hart
keywords: [velox, scripting, mail, mime, boundary, stack-top]
---

```Delphi
property Boundary: string read;
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
var
  BoundaryStack: TIdMIMEBoundary;
begin
  // Read the exact boundary string at the top of the MIME stack, or an empty string when no boundary is stored.
  // Run in an event with an email message.
  if Email = nil then Exit;
  BoundaryStack := Email.MIMEBoundary;
  if BoundaryStack = nil then Exit;
  if BoundaryStack.Count > 0 then
    Value := BoundaryStack.Boundary
  else
    Value := '';
end;
```

### Usage

Returns the exact boundary string at the top of the MIME stack, or an empty string when no boundary is stored.

### Additional Technical Info

`Boundary` returns the string at index zero of the internal boundary list. Because [`Push`](../Methods/Push.md) inserts at zero, this is the most recently pushed boundary and therefore the current MIME nesting level.

When the list is empty, the getter returns `''` rather than raising. `Push` also permits an actual empty string, so `Boundary = ''` does not prove the stack is empty. Check [`Count`](../Methods/Count.md) when that distinction matters.

The value is returned exactly as stored. It is the MIME boundary token, not a complete delimiter line: code constructing wire delimiters is responsible for the leading `--` and the closing suffix where applicable. This property performs no RFC validation, parsing or normalization.

The getter reads only the boundary list and does not verify the parallel native parent-part stack.

**Further reading**

- [RFC 2046 section 5.1.1](https://www.rfc-editor.org/rfc/rfc2046.html#section-5.1.1) - boundary delimiter construction and matching.

### Additional AI Info

Read `TIdMIMEBoundary.Boundary` from the current object. If a script needs to change it, trace the operation that produces the value. Use [String](../../../../Types/DataTypes/String.md) for the value type when composing the next expression.

<small>Created 2026-07-15</small>
