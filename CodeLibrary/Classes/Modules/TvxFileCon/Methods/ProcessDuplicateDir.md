---
title: ProcessDuplicateDir
description: Returns the configured duplicate-file directory after default-directory and action/system tag expansion.
sidebar_position: 6
classification: public
status: review-required
owner: Cam Hart
keywords: [velox, scripting, file-connection, duplicate-directory, tags]
---

```Delphi
function ProcessDuplicateDir: String;
```

### Example

```Delphi
procedure ScriptEvent(var Value: Variant);
begin
  // ProcessDuplicateDir returns the configured duplicate-file directory after default-directory and action/system tag expansion.
  if FileCon <> nil then
    Value := FileCon.ProcessDuplicateDir
  else
    Value := '';
end;
```

### Usage

`ProcessDuplicateDir` returns the configured duplicate-file directory after default-directory and action/system tag expansion.

**Errors, security and quirks**

- Results can change with time, locals, globals, variables, configuration or fresh-value tags.
- Invalid/missing dynamic tags can raise.
- The returned path may be empty, relative, inaccessible or outside the intended root; scripts must not treat expansion as validation/authorisation.
- Do not place secret or untrusted transaction text in filesystem paths. Movement/logging can expose it.
- A trailing delimiter is normally stored by the property setter but is not reasserted after expansion.

### Additional Technical Info

`ProcessDuplicateDir` resolves the FileCon's stored [`DuplicateDir`](../Properties/DuplicateDir.md) template for the current execution context.

The method copies the stored duplicate-directory string, replaces `<DEFAULTDIR>` case-insensitively with the setup default file path captured at module initialisation, then expands action-local and general system/global/setup/date/secret/constant tags.

Native audit routing selects this value when the log status type is duplicate. The method itself does not create/check the directory, classify a file as duplicate, move a file or alter log status.

**Related entries**

- [`ProcessAuditDir`](ProcessAuditDir.md), [`ProcessIssueDir`](ProcessIssueDir.md) and [`ProcessErrorDir`](ProcessErrorDir.md) — other routing destinations.
- [`TvxFileCon`](../../TvxFileCon.md) — full file lifecycle.

### Additional AI Info

Resolve ProcessDuplicateDir on the File Connection used by this step. Use the returned directory to trace the file for this run. Returning a path alone does not establish that a file was copied, moved or delivered there.

<small>Created 2026-07-15</small>
