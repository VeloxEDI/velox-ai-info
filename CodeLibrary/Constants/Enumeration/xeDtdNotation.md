---
title: xeDtdNotation
description: "xeDtdNotation identifies Velox XML's lightweight raw representation of a NOTATION declaration in a document-type internal subset."
sidebar_position: 200
classification: public
status: review-required
owner: Cam Hart
keywords: [velox, scripting, constant, xml, nativexml, dtd, notation]
---

```Delphi
xeDtdNotation = 12
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
var
  Node: TXMLNode;
begin
  // XeDtdNotation identifies Velox XML's lightweight raw representation of a NOTATION declaration in a document-type internal subset.
  // Start an XML document to work with its root element.
  XML.New;
  Node := XML.Root;
  if Node = nil then Exit;
  Value := (Node <> nil) and (Node.ElementType = xeDtdNotation);
end;
```

### Usage

`xeDtdNotation` identifies Velox XML's lightweight raw representation of a NOTATION declaration in a document-type internal subset.

### Additional Technical Info

`xeDtdNotation` identifies a parsed `<!NOTATION ...>` declaration within a [`xeDocType`](xeDocType.md) internal subset.

NativeXML separates the notation name and stores the rest of the declaration largely as raw character data through `>`. It does not expose a complete semantic model or perform comprehensive DTD validation. A node of this type is therefore useful for classification and diagnostics, not proof that its `SYSTEM` or `PUBLIC` identifier is valid or usable.

The node is excluded by element-only accessors but can be encountered through raw traversal and searches. Broad `Name` and `Value` setters do not validate notation grammar; arbitrary edits may serialize malformed XML. External identifiers should be treated as data, not automatic authority to access a resource.

This is a borrowed node owned by its document and becomes invalid after clear, reload or destruction.

**Further reading**

- [W3C XML notation declarations](https://www.w3.org/TR/xml/#Notations)
- [SimDesign NativeXML source archive](https://sourceforge.net/projects/simdesign/files/trunk/nativexml/)

### Additional AI Info

Choose `xeDtdNotation` by the meaning of its [TsdElementType](../../Types/Enumerations/TsdElementType.md) member. Keep the name in generated scripts so a reviewer can check the selected option. Look up the parameter or property type in [TXMLNode.ElementType](../../Classes/XML/TXMLNode/Methods/ElementType.md).

<small>Created 2026-07-15</small>
