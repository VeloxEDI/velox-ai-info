---
title: xeError
description: Identifies NativeXML's unknown or error sentinel, not a persistent node kind that a successful parse exposes to Velox scripts.
sidebar_position: 203
classification: public
status: review-required
owner: Cam Hart
keywords: [velox, scripting, constant, xml, nativexml, error, sentinel]
---

```Delphi
xeError = 17
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
var
  Kind: TsdElementType;
begin
  // XeError identifies Velox XML's unknown or error sentinel, not a persistent node kind that a successful parse exposes to Velox scripts.
  Kind := xeError;
  Value := Kind = xeError;
end;
```

### Usage

`xeError` identifies Velox XML's unknown or error sentinel, not a persistent node kind that a successful parse exposes to Velox scripts.

### Additional Technical Info

`xeError` is NativeXML's fallback classification for an unknown or illegal opening construct. It has no mapped node class and is not a recoverable error node inserted into an otherwise successful document tree.

When text parsing cannot classify a construct, parsing reports an error rather than returning a node whose `ElementType` is `xeError`. The binary reader rejects ordinals greater than [`xeEndTag`](xeEndTag.md), so ordinal 17 is also rejected rather than instantiated. A valid borrowed `TXMLNode` should therefore never report this value.

Use document load/read error handling to detect malformed input; do not scan a parsed tree for `xeError`.

**Further reading**

- [W3C XML 1.0](https://www.w3.org/TR/xml/)
- [SimDesign NativeXML source archive](https://sourceforge.net/projects/simdesign/files/trunk/nativexml/)

### Additional AI Info

Choose `xeError` by the meaning of its [TsdElementType](../../Types/Enumerations/TsdElementType.md) member. Keep the name in generated scripts so a reviewer can check the selected option. Look up the parameter or property type in [TXMLNode.ElementType](../../Classes/XML/TXMLNode/Methods/ElementType.md).

<small>Created 2026-07-15</small>
