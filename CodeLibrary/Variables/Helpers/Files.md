---
title: "Files"
description: "Find files that match a folder and filename pattern."
sidebar_position: 3
classification: public
status: review-required
owner: Cam Hart
keywords:
  - velox
  - scripting
  - variables
  - helpers
  - files
---

```Delphi
function Files: TvxScriptFiles;
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
begin
  // Find the first ordinary CSV file in the inbound folder.
  Files.Search('C:\VeloxExamples\Inbound', '*.csv', 0);
  try
    if Files.Exists then
      Value := Files.FileName
    else
      Value := '';
  finally
    Files.Close;
  end;
end;
```

### Usage

Find files that match a folder and filename pattern. Call `Search` with the folder, filename pattern and attribute mask. Check `Exists` before reading `FileName`. Call `Next` to move through the matches.

### Additional Technical Info

Call `Close` when you finish searching. Starting another search replaces the current search results. See [TvxScriptFiles](../../Classes/Files/TvxScriptFiles.md) for the available methods and properties.

### Additional AI Info

Complete or close the active search before reusing Files for another mask. Test a folder with zero matches as well as one with several matches.

<small>Created 2026-07-15</small>
