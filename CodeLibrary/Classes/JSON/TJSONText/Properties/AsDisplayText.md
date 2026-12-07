---
title: AsDisplayText
description: Returns a fully materialized CRLF-formatted object or array while retaining uneven indentation and serializer defects.
sidebar_position: 1
classification: public
status: review-required
owner: Cam Hart
keywords: [velox, scripting, json, asdisplaytext, formatting, pretty-print, crlf]
---

```Delphi
property AsDisplayText: String read;
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
var
  Document: TJSONObject;
  Lines: TJSONArray;
begin
  // AsDisplayText returns a fully materialized CRLF-formatted object or array while retaining uneven indentation and serializer defects.
  Document := TJSONObject.Create;
  try
    Document.AddString('reference', 'DEMO-1001');
    Lines := Document.AddArray('lines');
    Lines.AddInteger(1);
    Lines.AddInteger(2);
    Value := Document.AsDisplayText;
  finally
    Document.Free;
  end;
end;
```

### Usage

`AsDisplayText` returns a fully materialized CRLF-formatted object or array while retaining uneven indentation and serializer defects.

### Additional Technical Info

`AsDisplayText` recursively formats the actual `TJSONObject` or `TJSONArray` into one String. It always uses CRLF line endings. It is a presentation serializer, not a standards validator or canonicalizer, and it does not modify the tree.

Empty containers have special forms: an array is `[ ]`; an object is `{\r\n\r\n}`. The latter avoids compact object's `}` defect. Nonempty objects indent fields by two spaces per level. Array formatting is uneven: root scalar items start at column zero, null items receive two literal leading spaces, and nested arrays/objects receive an extra two-space prefix plus their recursive indentation.

For every array child, display formatting checks `IsNull` before `ValueType`. A null-marked String created by [`AddNull`](../Methods/AddNull.md), zero DateTime or zero GUID therefore renders as `null`; compact array output instead sees `jsString` and emits `""`. Choosing display output can change the represented value.

String values use the same partial encoder as compact output: quote, backslash and five named controls are escaped, while other U+0000-U+001F characters remain raw. Object field names are inserted without any escaping. Duplicate names/order are preserved. Numbers retain locale-sensitive Double formatting, 15-digit precision and non-finite-token risks.

Use `not Document.IsNull` when testing an object or array. Both `IsNull` and `NotNull` read as false on these values. Assigning `IsNull := True` leaves their serialised content unchanged.

Formatting uses repeated String concatenation and materializes the complete result. Deep or large trees can consume substantial temporary memory and stack depth; cyclic graphs are not normally constructible through the cloning/ownership API. Concurrent mutation is unsafe.

**Further reading**

- [RFC 8259 section 2: Insignificant whitespace](https://www.rfc-editor.org/rfc/rfc8259#section-2)
- [RFC 8259 section 7: String escaping](https://www.rfc-editor.org/rfc/rfc8259#section-7)

### Additional AI Info

Read `TJSONText.AsDisplayText` from the current object. If a script needs to change it, trace the operation that produces the value. Use [String](../../../../Types/DataTypes/String.md) for the value type when composing the next expression.

<small>Created 2026-07-15</small>
