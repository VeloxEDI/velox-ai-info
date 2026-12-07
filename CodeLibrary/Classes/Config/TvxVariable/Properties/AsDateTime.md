---
title: AsDateTime
description: Converts the raw Variant to TDateTime on read and stores a varDate Variant on write.
sidebar_position: 2
classification: public
status: review-required
owner: Cam Hart
keywords: [velox, scripting, variable, datetime, variant]
---

```Delphi
property AsDateTime: TDateTime read write;
```

### Example

```Delphi
procedure ScriptEvent(var Value: Variant);
begin
  // AsDateTime converts the raw Variant to TDateTime on read and stores a varDate Variant on write.
  Locals['RunAt'].AsDateTime := Now;
  Value := Locals['RunAt'].AsDateTime;
end;
```

### Usage

`AsDateTime` converts the raw Variant to TDateTime on read and stores a varDate Variant on write.

### Additional Technical Info

`AsDateTime` reads with `VarToDateTime(FValue)` and writes with `VarFromDateTime` under the variable monitor.

Failed reads, including Null or nonconvertible text, propagate the Velox Variant conversion exception; Velox does not catch it here. Interpretation of convertible text follows the runtime/locale conversion rules rather than a Velox format string.

The setter stores a `varDate` Variant directly. It bypasses Value validation and encryption. Both directions use raw `FValue`, so this alias is unsuitable for an encrypted variable whose normal stored representation is ciphertext.

### Additional AI Info

Bind `AsDateTime` to the `TvxVariable` instance used by the surrounding operation. The Code Library also has `AsDateTime` on `TJSONValue`, `TvxField`. Use the receiver’s declaration to choose the call.

<small>Created 2026-07-15</small>
