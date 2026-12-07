---
title: FileTimeStamp
description: "FileTimeStamp returns the current entry's last-write FILETIME converted to local Velox TDateTime, or zero when no entry is selected."
sidebar_position: 6
classification: public
status: review-required
owner: Cam Hart
keywords: [velox, scripting, files, timestamp, datetime, timezone]
---

```Delphi
property FileTimeStamp: TDateTime read
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
begin
  // FileTimeStamp returns the current entry's last-write FILETIME converted to local Velox TDateTime, or zero when no entry is selected.
  Files.Search('C:\VeloxExamples\Inbound', '*.csv', 0);
  try
    if Files.Exists then
      Value := Files.FileTimeStamp
    else
      Value := 0;
  finally
    Files.Close;
  end;
end;
```

### Usage

`FileTimeStamp` returns the current entry's last-write FILETIME converted to local Velox TDateTime, or zero when no entry is selected.

**Value**

When [`Exists`](Exists.md) is true, the property returns Velox `TSearchRec.TimeStamp`. On Windows this originates from `WIN32_FIND_DATAW.ftLastWriteTime`. When no current entry exists, it returns `0`.

`TDateTime` stores a civil date/time as a floating-point day count relative to 30 December 1899. The value carries no timezone identifier or UTC offset.

**Behaviour**

The timestamp describes the last write/truncate/overwrite time reported during enumeration, not creation time or last-access time. Format it explicitly if a string is needed and define the timezone expected by downstream systems before comparing it with values from another host.

### Additional Technical Info

`FileTimeStamp` is the read-only local `TDateTime` representation of the current entry's last-write time.

The conversion helper returns zero if conversion/encoding fails. Velox adds a separate `Exists` guard but no UTC preservation or formatting.

**Edge cases and quirks**

- Daylight-saving and timezone rules of the Velox host affect the converted local value. Moving the same script/data between hosts can change the displayed civil time.
- Filesystem timestamp resolution and update behavior differ; FAT write times, for example, are coarser than NTFS.
- Metadata can become stale or the file can be replaced after enumeration.
- Directory timestamps do not represent the newest file beneath the directory.

**Related entries**

- [`FileName`](FileName.md) identifies the current entry.
- [`Search`](../Methods/Search.md) records the point at which the timestamp metadata was obtained.

**Further reading**

- [Microsoft Learn: `WIN32_FIND_DATAW`](https://learn.microsoft.com/en-us/windows/win32/api/minwinbase/ns-minwinbase-win32_find_dataw)
- [Microsoft Learn: `FILETIME`](https://learn.microsoft.com/en-us/windows/win32/api/minwinbase/ns-minwinbase-filetime)

### Additional AI Info

Use `Files.FileTimeStamp` with the `TvxScriptFiles` receiver illustrated here. The example accesses it through [Files](../../../../Variables/Helpers/Files.md). Read the property when tracing the current value.

<small>Created 2026-07-15</small>
