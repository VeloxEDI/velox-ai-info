---
title: xeInstruction
description: Identifies a general NativeXML processing-instruction node and its raw payload between the opening and closing delimiters.
sidebar_position: 204
classification: public
status: review-required
owner: Cam Hart
keywords: [velox, scripting, constant, xml, nativexml, processing-instruction, pi]
---

```Delphi
xeInstruction = 13
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
var
  Node: TXMLNode;
begin
  // XeInstruction identifies a general Velox XML processing-instruction node and its raw payload between the opening and closing delimiters.
  // Start an XML document to work with its root element.
  XML.New;
  Node := XML.Root;
  if Node = nil then Exit;
  Value := (Node <> nil) and (Node.ElementType = xeInstruction);
end;
```

### Usage

`xeInstruction` identifies a general Velox XML processing-instruction node and its raw payload between the opening and closing delimiters.

### Additional Technical Info

`xeInstruction` identifies a general XML processing instruction parsed from `<?...?>`, except `<?xml ...?>` and `<?xml-stylesheet ...?>`, which NativeXML classifies as [`xeDeclaration`](xeDeclaration.md) and [`xeStylesheet`](xeStylesheet.md).

The concrete instruction class uses the fixed diagnostic `Name` `PI`. Its `Value` is the raw payload after `<?` and before `?>`, including the processing-instruction target and any associated data. Do not assume that `Name` contains the target.

Raw traversal can expose this node, while element-only accessors exclude it. The broad script wrapper permits `Value` assignment without enforcing processing-instruction lexical rules. In particular, a payload containing `?>` can terminate the instruction early and produce malformed or unintended XML. Validate any dynamically supplied payload before serialization.

NativeXML stores the instruction; it does not execute it. The node is borrowed from the document and becomes invalid after clear, reload or destruction.

**Further reading**

- [W3C XML processing instructions](https://www.w3.org/TR/xml/#sec-pi)
- [SimDesign NativeXML source archive](https://sourceforge.net/projects/simdesign/files/trunk/nativexml/)

### Additional AI Info

Choose `xeInstruction` by the meaning of its [TsdElementType](../../Types/Enumerations/TsdElementType.md) member. Keep the name in generated scripts so a reviewer can check the selected option. Look up the parameter or property type in [TXMLNode.ElementType](../../Classes/XML/TXMLNode/Methods/ElementType.md).

<small>Created 2026-07-15</small>
