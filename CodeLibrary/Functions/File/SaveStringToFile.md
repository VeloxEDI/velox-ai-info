---
title: "SaveStringToFile"
description: Write text using the Windows default encoding, replacing the destination file.
sidebar_position: 44
classification: public
status: review-required
owner: Cam Hart
keywords:
  - velox
  - scripting
  - files
  - text
  - encoding
  - Windows default encoding
---

```Delphi
Procedure SaveStringToFile( const aContents, aFileName : string)
```

### Example

```Delphi
procedure ScriptEvent(var Value: Variant);
begin
  SaveStringToFile('Example acknowledgement', 'C:\Example\Outbound\ack.txt');
end;
```

### Usage

`SaveStringToFile(aContents, aFileName)` creates or replaces a file using the Windows default text encoding. Supply the text first and the destination path second. The folder must exist and the executing Windows account must have write access. The procedure returns no value. An empty string leaves an empty file.

Choose [SaveStringToFileUTF8](SaveStringToFileUTF8.md) when the receiver requires UTF-8. Use a representative non-ASCII character to check encoding with the receiver. For an important output, check the completed file before signalling delivery.

### Additional Technical Info

The script registration and its runtime target `SaveStringToFile_P` both declare a two-argument procedure. The target calls the default overload of `vxFiles.SaveStringToFile`. The file is opened exclusively and truncated before encoding. `StringToFileStream` uses `TEncoding.Default.GetBytes` without adding a byte-order mark, writes once and ignores the returned byte count. A failure can leave an empty or partial replacement. Earlier builds with the old script registration require an encoding-specific writer such as [SaveStringToFileANSI](SaveStringToFileANSI.md).

<small>Created 2026-07-15</small>
