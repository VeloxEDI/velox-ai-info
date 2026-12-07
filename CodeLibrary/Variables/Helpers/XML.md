---
title: "XML"
description: "Build or read an XML document in a script."
sidebar_position: 15
classification: public
status: review-required
owner: Cam Hart
keywords:
  - velox
  - scripting
  - variables
  - helpers
  - xml
---

```Delphi
function XML: TNativeXML;
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
begin
  // Build an order document with a reference element.
  XML.New;
  XML.Root.Name := 'Order';
  XML.Root.NodeAdd(XML.NodeNewText('Reference', 'ORD-1042'));
  Value := XML.WriteToString;
end;
```

### Usage

Use `XML` when you need to read or build a tree of named elements. Call `XML.New` to start a fresh document. Set the root name before adding child elements.

### Additional Technical Info

Each Map event has its own script and XML helper. The document remains available between executions of that script. Velox owns the helper and its attached nodes. See [TNativeXML](../../Classes/XML/TNativeXML.md) for the available methods and properties.

### Additional AI Info

Identify which document the helper contains before adding nodes. For an independent message, initialise or load its document before selecting the root and required child.

<small>Created 2026-07-15</small>
