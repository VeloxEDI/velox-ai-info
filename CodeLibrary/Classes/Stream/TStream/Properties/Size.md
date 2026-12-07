---
title: Size
description: Gets or changes logical byte length through a 32-bit script helper, with support, allocation and truncation behavior delegated to descendants.
sidebar_position: 2
classification: public
status: review-required
owner: Cam Hart
keywords: [velox, scripting, stream, size, length, longint, truncate]
---

```Delphi
property Size: LongInt read write;
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
var
  SampleStream: TStream;
begin
  // Gets or changes logical byte length through a 32-bit script helper, with support, allocation and truncation behavior delegated to descendants.
  SampleStream := TStringStream.Create('Order-1042 payload');
  try
    SampleStream.Position := 0;
    if SampleStream = nil then Exit;

    SampleStream.Size := SampleStream.Position;
  finally
    SampleStream.Free;
  end;
end;
```

### Usage

`Size` gets or changes logical byte length through a 32-bit script helper, with support, allocation and truncation behaviour determined by the stream being used.

### Additional Technical Info

`Size` is the stream's logical byte length where the concrete descendant supports sizing. Assigning a smaller value normally truncates data; assigning a larger value can allocate/extend storage whose new bytes are not generally guaranteed to be initialized.

Velox narrows native Int64 Size to signed 32-bit LongInt through the Velox Scripting runtime helper. Streams larger than the LongInt range cannot be represented safely through this property and may truncate or raise. This also limits script-requested resizing even where the native descendant supports larger data.

The base TStream getter can obtain Size by saving Position, seeking to the end, and restoring Position. Descendants can override it. On a stream without seeking/sizing, reading Size can fail; if a seek/restore fails, cursor state may not be recoverable. Network/forward-only streams may report an unknown value instead.

Setter behavior is also descendant-specific:

- TMemoryStream reallocates and clamps Position only when past the new end.
- TFileStream changes file length and requires a suitable writable handle.
- read-only or unsized streams can reject or ignore resizing according to their implementation.

It keeps only bytes before the current cursor and cannot restore the discarded tail. File and memory mutation is immediate and nontransactional.

### Additional AI Info

Bind `Size` to the `TStream` instance used by the surrounding operation. The Code Library also has `Size` on `TBits`. Use the receiver’s declaration to choose the call.

<small>Created 2026-07-15</small>
