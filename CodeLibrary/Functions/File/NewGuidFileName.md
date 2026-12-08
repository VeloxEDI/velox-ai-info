---
title: "NewGuidFileName"
description: "Returns a new 36-character brace-free GUID string suitable as a file-name component."
sidebar_position: 38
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
Function NewGuidFileName : string
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
begin
  Value := NewGuidFileName;
  // Shape: 6F9619FF-8B86-D011-B42D-00C04FC964FF
  // Uses an illustrative GUID shape.
end;
```

### Usage

`NewGuidFileName` returns a new 36-character brace-free GUID string suitable as a file-name component.

**Returns**

Normally a 36-character string containing 32 uppercase hexadecimal digits and four hyphens in `8-4-4-4-12` grouping.

**Behaviour**

- Each normal call requests a new operating-system GUID.
- The result contains no braces, underscore, extension or path.
- No existence test or file creation occurs.
- Text casing and hyphen positions are fixed by current Velox formatting.

**Errors**

No routine success/failure value is exposed.

**Usage notes**

Append an extension/path explicitly and create the actual file atomically when exclusive ownership matters. Do not use the value as a security token.

### Additional Technical Info

`NewGuidFileName` requests a new GUID and returns its conventional uppercase hyphenated text without the surrounding braces. Despite the name, it creates no file and returns no directory or extension.

It removes the first and last characters with `Copy`, converting the normal `{xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx}` result to brace-free form.

**Edge cases and quirks**

- “FileName” means the text is normally legal as one Windows name component; it is not a reserved path or allocated file.
- Practical GUID collision probability is extremely low, but the helper does not reserve a path and cannot prevent a time-of-use collision.
- The ignored `CreateGUID` status means a rare terminal failure is not translated into an explicit error by the Velox wrapper.
- GUIDs are observable identifiers, not confidential random tokens, passwords, signatures or authorisation proof.

**Side effects**

No file-system change. A GUID request is made to the operating system.

**Related entries**

- [`AppendIdFilename`](AppendIdFilename.md) inserts the same brace-free GUID style before an extension.
- [`MakeUniqueFilename`](MakeUniqueFilename.md) returns a GUID-suffixed candidate only when the preferred file exists.
- [`TempFileName`](TempFileName.md) actually creates an empty temporary file and returns its path.

### Additional AI Info

For a worked use of `NewGuidFileName` inside another operation, see the example for [AppendIdFilename](AppendIdFilename.md).

**Result** Normally a 36-character string containing 32 uppercase hexadecimal digits and four hyphens in `8-4-4-4-12` grouping.

<small>Created 2026-07-15</small>
