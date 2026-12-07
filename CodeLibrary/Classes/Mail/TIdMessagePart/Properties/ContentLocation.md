---
title: ContentLocation
description: Reads or replaces the first raw Content-Location header without resolving, fetching or validating the supplied reference.
sidebar_position: 5
classification: public
status: review-required
owner: Cam Hart
keywords: [velox, scripting, mail, mime, content-location, uri]
---

```Delphi
property ContentLocation: string read write;
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
var
  Part: TIdMessagePart;
begin
  // ContentLocation reads or replaces the first raw Content-Location header without resolving, fetching or validating the supplied reference.
  // Run in an event with an email message.
  if Email = nil then Exit;
  if Email.MessageParts.Count = 0 then Exit;
  Part := Email.MessageParts.Items[0];
  if Part = nil then Exit;
  Part.ContentLocation := 'images/logo.png';
end;
```

### Usage

`ContentLocation` reads or replaces the first raw Content-Location header without resolving, fetching or validating the supplied reference.

### Additional Technical Info

`ContentLocation` is a first-value view over the `Content-Location` header. Nonempty assignment adds/replaces the first occurrence; empty removes it. A duplicate later header can become visible.

The String is stored raw. The setter does not parse a URI, resolve a relative reference, fetch content, verify a file, update ContentID or change the part bytes. Relative/absolute interpretation belongs to the MIME consumer and surrounding message context.

Avoid treating this metadata as an authorized filesystem or network destination. If external input controls it, apply the consumer application's URI/security policy before dereferencing it elsewhere.

**Further reading**

- [Indy upstream: `TIdMessagePart.GetContentLocation`](https://github.com/IndySockets/Indy/blob/master/Lib/Protocols/IdMessageParts.pas) - exact raw-header mapping.
- [RFC 2557 section 4](https://www.rfc-editor.org/rfc/rfc2557.html#section-4) - Content-Location in MIME-related content.

### Additional AI Info

Bind `ContentLocation` to the `TIdMessagePart` instance used by the surrounding operation. Use [String](../../../../Types/DataTypes/String.md) for the value type when composing the next expression.

<small>Created 2026-07-15</small>
