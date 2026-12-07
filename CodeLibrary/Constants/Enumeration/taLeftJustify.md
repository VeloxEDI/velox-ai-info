---
title: taLeftJustify
description: Selects left-aligned TAlignment rendering and Velox right-padding or trailing truncation for fixed-width fields.
sidebar_position: 187
classification: public
status: review-required
owner: Cam Hart
keywords: [velox, scripting, constant, alignment, left, fixed-width]
---

```Delphi
taLeftJustify = 0
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
begin
  // TaLeftJustify selects left-aligned TAlignment rendering and Velox right-padding or trailing truncation for fixed-width fields.
  Value := taLeftJustify;
end;
```

### Usage

`taLeftJustify` selects left-aligned TAlignment rendering and Velox right-padding or trailing truncation for fixed-width fields.

### Additional Technical Info

`taLeftJustify` is the first member of `TAlignment` enumeration. Standard consumers place the start of each text line at the left edge of the available area.

It is also the zero/default `TField.Alignment` value. object fields are zero-initialised, and the base `TField` constructor does not replace this value. Numeric field descendants deliberately change their default to [`taRightJustify`](taRightJustify.md).

**Velox script exposure**

Velox registers `TAlignment` as a hidden scripting type and exposes its members as constants. The current reduced TField import exposes `DisplayText`, `DisplayWidth` and other field members but omits `Alignment`; a script therefore cannot currently assign this constant to a dataset field through that documented surface. The constant can still be returned, compared or passed wherever a compatible `TAlignment` signature is available.

**Velox fixed-width behavior**

When flat-file output is non-delimited, Velox obtains the field text first and then applies this branch:

- if the text is shorter than `DisplayWidth`, it appends spaces until the configured width is reached; or
- if the text is longer, it keeps the leftmost `DisplayWidth` units and silently removes trailing content.

For example, `ABC` at width 5 becomes `ABC  `, while `ABCDEFG` at width 5 becomes `ABCDE`. No warning or overflow indicator is generated.

Trimming happens before width enforcement. If string quoting is enabled, the quotes are added before measurement and count toward the width; truncation can therefore remove data or a closing quote. Non-string fields use `DisplayText`, so display formatting also affects the measured content.

`Length(string)` and `SetLength` operate in UTF-16 code units on Windows, not encoded bytes or user-perceived characters. A configured width is therefore not automatically a byte width, and truncation can split a surrogate pair. Confirm the final file encoding and test non-ASCII boundary values when a partner specification defines byte positions.

Delimited output bypasses this entire branch. [`taCenter`](taCenter.md) also bypasses it because Velox has no centred fixed-width case.

### Additional AI Info

Check a normal input and this documented boundary before mapping the result of `taLeftJustify`. if the text is shorter than `DisplayWidth`, it appends spaces until the configured width is reached; or

<small>Created 2026-07-15</small>
