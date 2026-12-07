---
title: "Text"
description: "Build or read a block of text one line at a time in a Map event."
sidebar_position: 14
classification: public
status: review-required
owner: Cam Hart
keywords:
  - velox
  - scripting
  - variables
  - helpers
  - text
---

```Delphi
function Text: TStringList;
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
begin
  // Build two lines of delivery instructions for the current record.
  Text.Clear;
  Text.Add('Deliver to reception.');
  Text.Add('Ask for a signature.');
  Value := Text.Text;  // Each instruction appears on its own line.
end;
```

### Usage

Use `Text` to build a multiline field or process a string one line at a time. Use `Text.Add` to add a line. Use `Text.Text` to read or replace the complete block.

### Additional Technical Info

Each Map event has its own script and `Text` helper. The lines remain available between executions of that script. Call `Text.Clear` before building a fresh block. Velox manages the helper. Do not call `Text.Free`.

### Additional AI Info

For a multiline message, start the message and read the completed text in the same script. Run that script for two messages with different first lines to check where it resets its buffer.

<small>Created 2026-07-15</small>
