---
title: WriteToString
description: "Return the XML document as UTF-8 text."
sidebar_position: 14
classification: public
status: review-required
owner: Cam Hart
keywords: [velox, scripting, xml, string, utf8, unicodestring]
---

```Delphi
function WriteToString: UTF8String;
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
var
  Payload: UTF8String;
begin
  // Serialise the document prepared by this script.
  Payload := XML.WriteToString;
  Value := Payload;
end;
```

### Usage

Use `WriteToString` to obtain the document as UTF-8 text.

### Additional Technical Info

The XML declaration can retain the encoding stated by the input document. Use [SaveToStream](SaveToStream.md) or [SaveToFile](SaveToFile.md) to preserve the document’s configured byte encoding, especially when it uses UTF-16.

### Additional AI Info

Choose the output from the receiver’s contract. For exact file bytes, a byte-order mark or an encoding other than UTF-8, use a stream and preserve its bytes.

<small>Created 2026-07-15</small>
