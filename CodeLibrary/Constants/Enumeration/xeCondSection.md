---
title: xeCondSection
description: Names NativeXML's intended DTD conditional-section kind, which the text parser does not recognise and its class does not report correctly.
sidebar_position: 194
classification: public
status: review-required
owner: Cam Hart
keywords: [velox, scripting, constant, xml, nativexml, dtd, conditional-section]
---

```Delphi
xeCondSection = 5
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
var
  Kind: TsdElementType;
begin
  // Names NativeXML's intended DTD conditional-section kind, which the text parser does not recognise and its class does not report correctly.
  Kind := xeCondSection;
  Value := Kind = xeCondSection;
end;
```

### Usage

`xeCondSection` names Velox XML's intended DTD conditional-section kind, which the text parser does not recognise and its class does not report correctly.

### Additional Technical Info

`xeCondSection` is intended to represent a DTD `INCLUDE` or `IGNORE` conditional section. In this NativeXML 4.07 implementation it is effectively a broken/reserved enum value rather than a reliably observable text-document node kind.

An instance of that class therefore returns [`xeComment`](xeComment.md).
- Binary reading can create `TsdConditionalSection` when ordinal 5 is present, but the object immediately reports Comment.

Treat the value as evidence of the vendor model's intended vocabulary, not evidence that the feature works. If DTD conditional sections matter, reject them before this parser or use a parser with tested DTD support.

It does not imply that a normal Velox parse will return the value.

**Further reading**

- [W3C XML conditional sections](https://www.w3.org/TR/xml/#sec-condition-sect)
- [SimDesign NativeXML source archive](https://sourceforge.net/projects/simdesign/files/trunk/nativexml/)

### Additional AI Info

Choose `xeCondSection` by the meaning of its [TsdElementType](../../Types/Enumerations/TsdElementType.md) member. Keep the name in generated scripts so a reviewer can check the selected option. Look up the parameter or property type in [TXMLNode.ElementType](../../Classes/XML/TXMLNode/Methods/ElementType.md).

<small>Created 2026-07-15</small>
