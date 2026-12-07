---
title: Text
description: Gets edit-mode text or submits text through OnSetText/the concrete parser, so formatting, locale, callbacks and assignment side effects are field-specific.
sidebar_position: 24
classification: public
status: review-required
owner: Cam Hart
keywords: [velox, scripting, hidden-ancestor, tfield, text, edit-format, callback]
---

```Delphi
property Text: string read write;
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
var
  Data: TvxClientDataSet;
  SampleInput: string;
begin
  // Gets edit-mode text or submits text through OnSetText/the concrete parser, so formatting, locale, callbacks and assignment side effects are field-specific.
  Data := DATA1;
  // Prepare a working dataset with Quantity as a field.
  if not Data.Active then Exit;
  SampleInput := 'Ready';
  Data.Edit;
  Data.FieldByName('Quantity').Text := SampleInput;
end;
```

### Usage

Gets edit-mode text or submits text through OnSetText/the parser, so formatting, locale, callbacks and assignment side effects are field-specific.

- Prefer typed members for deterministic integration data.
- Use only governed, explicit formats if external text must be parsed through this property.
- Do not assume assigning text stores the supplied characters when `OnSetText` or a typed field is involved.

### Additional Technical Info

`Text` is the edit-oriented textual interface to a field. It is not necessarily identical to [`AsString`](AsString.md) or display-formatted [`DisplayText`](DisplayText.md).

The getter calls `OnGetText(Field, Text, False)` when assigned; otherwise it calls the concrete `GetText` with display mode false. The setter calls `OnSetText` with a mutable copy when a handler exists and does not perform a second automatic assignment afterward—the handler is responsible for setting a value.

Concrete parsing can clear on empty text, strip configured thousand separators, use current locale date/number rules, round/range-check, or reject invalid input. A successful assignment follows normal edit-state, validation, provider and change-event handling.

### Additional AI Info

Bind `Text` to the `TField` instance used by the surrounding operation. The Code Library also has `Text` on `TIdEMailAddressItem`. Use the receiver’s declaration to choose the call.

<small>Created 2026-07-15</small>
