---
title: dfXMLUTF8
description: "Selects the MIDAS XML packet representation with extended characters encoded as UTF-8 bytes."
sidebar_position: 14
classification: public
status: review-required
owner: Cam Hart
keywords: [velox, scripting, constant, dataset, packet, xml, utf-8]
---

```Delphi
dfXMLUTF8 = 2
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
var
  FileName: String;
begin
  // DfXMLUTF8 selects the MIDAS XML packet representation with extended characters encoded as UTF-8 bytes.
  FileName := 'C:\Example\Work\sample.txt';
  DATA1.SaveToFile(FileName, dfXMLUTF8);
end;
```

### Usage

`dfXMLUTF8` selects the MIDAS XML packet representation with extended characters encoded as UTF-8 bytes.

### Additional Technical Info

`dfXMLUTF8` is ordinal 2 of [`TDataPacketFormat`](../../Types/Enumerations/TDataPacketFormat.md). Current Velox client-dataset code maps it to MIDAS `xmlUTF8`, producing the XML packet form with extended characters represented as UTF-8.

It is normally the portable text choice when a receiver explicitly supports MIDAS XML/UTF-8. It does not turn the packet into arbitrary business XML, remove dataset metadata, normalize Unicode or guarantee that downstream code respects the declared encoding.

Select the format through this argument rather than inferring it from extension. Treat the result as bytes at a stream boundary; do not pass it through an ANSI String conversion. File and stream mutation, cursor, truncation, allocation and exception rules remain those of the chosen save method.

### Additional AI Info

Choose `dfXMLUTF8` by the meaning of its [TDataPacketFormat](../../Types/Enumerations/TDataPacketFormat.md) member. Keep the name in generated scripts so a reviewer can check the selected option. Look up the parameter or property type in [TvxClientDataSet.SaveToFile](../../Classes/Data/TvxClientDataSet/Methods/SaveToFile.md), [TvxClientDataSet.SaveToStream](../../Classes/Data/TvxClientDataSet/Methods/SaveToStream.md).

<small>Created 2026-07-15</small>
