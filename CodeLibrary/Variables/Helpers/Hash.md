---
title: "Hash"
description: "Calculate a digest for text or a file."
sidebar_position: 4
classification: public
status: review-required
owner: Cam Hart
keywords:
  - velox
  - scripting
  - variables
  - helpers
  - hash
---

```Delphi
function Hash: TvxHash;
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
begin
  // Store a digest of the order reference for a later comparison.
  Value := Hash.HashString('ORD-1042');
end;
```

### Usage

Use `Hash` to detect changes between two versions of the same data. Use `HashString` for text and compare results produced with the same hash settings.

### Additional Technical Info

The current action owns the helper. Check the algorithm and input format when comparing a digest with one produced by another system. See [TvxHash](../../Classes/EncryptionHashEncode/TvxHash.md) for the available methods and properties.

### Additional AI Info

To reproduce a mismatch, collect the algorithm, input byte representation and required digest format. Check whether the sender hashed a file or the text decoded from it.

<small>Created 2026-07-15</small>
