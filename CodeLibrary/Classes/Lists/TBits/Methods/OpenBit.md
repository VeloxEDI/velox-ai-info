---
title: OpenBit
description: Returns the first false bit index, or Size when no logical bit is open, without reserving or growing the set.
sidebar_position: 1
classification: public
status: review-required
owner: Cam Hart
keywords: [velox, scripting, bits, openbit, search, sentinel]
---

```Delphi
function OpenBit: Integer;
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
var
  Flags: TBits;
  Index: Integer;
begin
  Flags := TBits.Create;
  try
    Flags.Size := 3;
    Flags.Bits[0] := True;
    Flags.Bits[1] := True;

    Index := Flags.OpenBit;
    if Index < Flags.Size then
    begin
      Flags.Bits[Index] := True;  // reserve it explicitly
      Value := Index;
    end
    else
      Value := -1;
  finally
    Flags.Free;
  end;
end;
```

### Usage

`OpenBit` returns the first false bit index, or Size when no logical bit is open, without reserving or growing the set.

### Additional Technical Info

`OpenBit` scans from bit zero and returns the first logical position whose value is false. The search reads packed `Integer` words, skips words that are entirely true and then scans individual bits in the first non-full word.

The method is observational: it does not set the returned bit, change [`Size`](../Properties/Size.md) or reserve anything. Another mutation between the search and the write can invalidate the result. In a single-threaded script, explicitly set [`Bits[Index]`](../Properties/Bits.md) after checking the sentinel, as the example does.

It also clamps an unused false padding bit in the last allocated word to `Size`. For an empty set, `Size=0` and the method returns `0`; that value is the full/empty sentinel and is not a readable bit index.

The scan is O(`Size`) in the worst case with word-level skipping. It allocates nothing and normally raises no exception for a valid object, but calling through a nil or stale reference remains invalid.

### Additional AI Info

Resolve `OpenBit` on `TBits` before selecting the arguments and return type. Use [Integer](../../../../Types/DataTypes/Integer.md) for the value type when composing the next expression.

<small>Created 2026-07-15</small>
