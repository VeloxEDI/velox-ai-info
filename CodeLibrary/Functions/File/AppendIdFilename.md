---
title: "AppendIdFilename"
description: "Adds a new GUID before the final extension and returns the resulting filename or path."
sidebar_position: 1
classification: public
status: review-required
owner: Cam Hart
keywords:
  - velox
  - scripting
  - files
  - filename
  - guid
---

```Delphi
Function AppendIdFilename( const aFilename : string) : string
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
var
  OutputName: string;
begin
  // Give this export its own name. Keep the folder and the .csv extension.
  OutputName := AppendIdFilename('C:\Exports\order.csv');
  // Example result: C:\Exports\order_6F9619FF-8B86-D011-B42D-00C04FC964FF.csv
  Value := OutputName;
end;
```

### Usage

Use `AppendIdFilename(aFilename)` when each export or attachment needs its own name. Pass a filename or a full path. The function inserts an underscore and a new 36-character GUID before the final extension and returns the resulting path as text. The input file and folder do not need to exist.

### Additional Technical Info

For `archive.tar.gz`, the result has the form `archive.tar_<GUID>.gz`. For a filename without an extension, such as `order`, the result has the form `order_<GUID>`. The original folder and extension case are preserved.

Use [MakeUniqueFilename](MakeUniqueFilename.md) when the original name should be kept if it is available. To create a text file at the returned path, pass that path to [SaveStringToFile](SaveStringToFile.md).

### Additional AI Info

Call `AppendIdFilename` once per output file. Reuse the returned string for the write, attachment and log entry so that all three refer to the same file. A second call with the same input generates another identifier. Confirm file creation from the write operation.

<small>Created 2026-07-15</small>
