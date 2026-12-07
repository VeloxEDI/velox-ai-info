---
title: AsFloat
description: Reads or writes a concrete numeric-compatible field as an IEEE Double, subject to descendant rounding, scale, range and text-conversion rules.
sidebar_position: 4
classification: public
status: review-required
owner: Cam Hart
keywords: [velox, scripting, hidden-ancestor, tfield, double, numeric, conversion]
---

```Delphi
property AsFloat: Double read write;
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
var
  Data: TvxClientDataSet;
begin
  // AsFloat reads or writes a numeric-compatible field as an IEEE Double, subject to field rounding, scale, range and text-conversion rules.
  Data := DATA1;
  // Prepare a working dataset with NetWeight, PackagingWeight as fields.
  if not Data.Active then Exit;
  Value := Data.FieldByName('NetWeight').AsFloat +
    Data.FieldByName('PackagingWeight').AsFloat;
end;
```

### Usage

`AsFloat` reads or writes a numeric-compatible field as an IEEE Double, subject to field rounding, scale, range and text-conversion rules.

- Use [`AsCurrency`](AsCurrency.md) or a BCD-aware path when exact decimal scale is a business requirement.
- Check finite/range expectations before assigning calculated values.
- Do not rely on machine/locale-dependent string parsing; parse governed external text explicitly before assignment.

### Additional Technical Info

`AsFloat` asks the runtime field descendant to represent its value as a `Double` or to accept a `Double` assignment.

Numeric descendants implement the conversion; integer fields return their integer value as `Double` and round a `Double` assignment before range checking, while string fields parse using numeric conversion and current format settings. These paths mean the same script assignment can round, overflow or fail differently according to the runtime field class.

A null compatible numeric field normally reads `0.0`; use [`IsNull`](IsNull.md) to retain null semantics. IEEE `Double` cannot exactly represent every decimal database value or every 64-bit integer. Assignment goes through dataset write-state, read-only, `OnValidate`, provider verification and change-event handling.

### Additional AI Info

Bind `AsFloat` to the `TField` instance used by the surrounding operation. The Code Library also has `AsFloat` on `TJSONValue`, `TvxVariable`. Use the receiver’s declaration to choose the call.

<small>Created 2026-07-15</small>
