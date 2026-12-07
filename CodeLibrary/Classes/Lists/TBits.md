---
title: TBits
description: "Store a set of true or false flags by position."
sidebar_position: 1
classification: public
status: review-required
owner: Cam Hart
keywords: [velox, scripting, classes, lists, bits, boolean, flags]
---

```Delphi
TBits = class(TObject)
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
var
  Flags: TBits;
begin
  Flags := TBits.Create;
  try
    // Reserve eight slots and mark slots 2 and 5 as occupied.
    Flags.Size := 8;
    Flags.Bits[2] := True;
    Flags.Bits[5] := True;
    Value := Flags.OpenBit;  // Slot 0 is still free.
  finally
    Flags.Free;
  end;
end;
```

### Usage

Use `TBits` to track which slots are occupied. Create the object, set [Size](TBits/Properties/Size.md) to the number of slots, and use [Bits](TBits/Properties/Bits.md) to mark each slot. The first index is zero. Free the object when you finish.

### Additional Technical Info

[OpenBit](TBits/Methods/OpenBit.md) returns the index of the first free slot. If all slots are occupied, it returns `Size`. Check the index before reading a slot. Writing beyond the last slot grows the set. If you shrink the set and later grow it, initialise the positions you plan to reuse.

### Additional AI Info

When choosing a companion entry for `TBits`, consider [Size](TBits/Properties/Size.md) — gets or sets the logical bit count, resizing word-rounded storage while preserving overlapping allocated bytes.

<small>Created 2026-07-15</small>
