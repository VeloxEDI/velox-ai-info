---
title: "ReadBlobValue"
description: "Attempts to read a blob field into a string but currently returns uninitialized character data for non-empty blobs."
sidebar_position: 25
classification: public
status: review-required
owner: Cam Hart
keywords:
  - velox
  - scripting
  - blob
  - stream
  - unicode
  - defect
  - security
---

```Delphi
Function ReadBlobValue(aField: TBlobField): String
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
begin
  // Do not use this helper in the current build; see the defect below.
  Value := Null;
end;
```

### Usage

`ReadBlobValue` attempts to read a blob field into a string but currently returns uninitialized character data for non-empty blobs.

**Parameters**

| Name | Type | Description |
|---|---|---|
| `aField` | `TBlobField` | Blob field on the current dataset record. Must be non-`nil` and valid for the active record. |

**Returns**

The declaration says `String`, but non-empty blobs are not copied into it in the current build. Do not interpret the returned length or characters as blob content.

**Usage notes**

Use a supported encoding-aware text field API or binary stream/byte-array path. A correct future Velox must define whether the blob is binary, UTF-8, UTF-16 or another encoding; rewind before reading; size the destination in the proper units; and verify the read count.

### Additional Technical Info

`ReadBlobValue` is intended to save a `TBlobField` into memory and return its bytes as a string. **The current implementation never rewinds the memory stream before reading, ignores the zero-byte read, and returns a string whose payload was not populated from the blob. Do not use it.**

**Edge cases**

- A null/empty blob yields stream size `0`, then the code still evaluates `Result[1]`. The current Velox project enables Velox range checking, so indexing the zero-length string raises `ERangeError` before the zero-count `Read` can complete.
- `aField = nil`, an inactive dataset or an invalid current record can raise.
- Arbitrary binary data is not text and may contain invalid UTF-16, embedded NULs or odd byte counts.
- The code uses `Read`, not `ReadBuffer`, and ignores the number actually read.

**Side effects and errors**

A temporary stream is allocated and always freed. The uninitialized return can expose process-memory remnants even when no exception occurs.

Dataset field state remains context-owned and must not be read concurrently.

**Related entries**

- [`CreateBlobValue`](CreateBlobValue.md) has a separate Variant byte-array buffer overflow.

### Additional AI Info

When choosing a companion entry for `ReadBlobValue`, consider [CreateBlobValue](CreateBlobValue.md) — createBlobValue creates a byte-array Variant from part of a Velox string, subject to a critical Unicode buffer defect.

<small>Created 2026-07-15</small>
