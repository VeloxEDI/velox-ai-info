---
title: loCaseInsensitive
description: Requests case-insensitive text matching when a dataset Locate implementation supports that option.
sidebar_position: 162
classification: public
status: review-required
owner: Cam Hart
keywords:
  - velox
  - scripting
  - constant
  - dataset
  - locate
  - case-insensitive
  - collation
---

```Delphi
loCaseInsensitive = 0
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
var
  SampleDataSet: TDataSet;
  Found: Boolean;
begin
  // LoCaseInsensitive requests case-insensitive text matching when a dataset Locate supports that option.
  SampleDataSet := DATA1;
  // Use a working dataset with the fields referenced below.
  if not SampleDataSet.Active then Exit;
  Found := SampleDataSet.Locate(
    'CustomerCode',
    'abc-100',
    [loCaseInsensitive]);
  Value := Found;
end;
```

### Usage

`loCaseInsensitive` requests case-insensitive text matching when a dataset `Locate` supports that option.

### Additional Technical Info

`loCaseInsensitive` is a [`TLocateOption`](../../Types/Enumerations/TLocateOption.md) member that requests a case-insensitive comparison for supported text keys in a dataset `Locate` operation. It belongs inside a [`TLocateOptions`](../../Types/Sets/TLocateOptions.md) set; its ordinal zero is an implementation detail, not the options value to pass directly.

The actual result depends on the active dataset, stored values and its text comparison rules.

The dataset import defines `TLocateOption = (loCaseInsensitive, loPartialKey)`, defines `TLocateOptions` as its set, and exposes the virtual `TDataSet.Locate` method.

Velox's modified base `TDataSet.Locate` simply returns `False`.

**Current client-dataset behavior**

For the client-dataset path used by `TvxClientDataSet`, the option adds `foCaseInsensitive` to the filter expression used for the search. It affects supported textual comparisons; it does not convert nontext values or define a universal Unicode/culture collation.

The locate process:

1. enters/checks browse mode and updates cursor state;
2. resolves the semicolon-separated key fields and aligned key values;
3. moves its search cursor to BOF;
4. finds the first matching record through the expression engine; and
5. on success, resynchronizes the visible dataset cursor and fires `AfterScroll`.

`BeforeScroll` runs before the attempt, including an ordinary no-match. A locate is therefore stateful even though its return type is Boolean.

**Case, collation and data boundaries**

- Case folding is defined by the concrete dataset/expression engine. Do not assume invariant, locale-neutral, database-server or Unicode normalization semantics.
- Case-insensitive is not accent-insensitive. Do not infer that punctuation, whitespace, composed/decomposed Unicode or locale-specific letters compare equivalently.
- The option does not trim values. Normalize data explicitly when the business key contract requires trimming or Unicode normalization.
- With multiple key fields the option applies to supported text comparisons in the constructed expression; numeric/date/Boolean keys keep their type-specific comparison.
- Combine it with [`loPartialKey`](loPartialKey.md) only when a case-insensitive prefix search is intended.

**Errors**

The option itself does not raise. Locate can fail or raise for inactive datasets, invalid/missing fields, misaligned Variant arrays, unsupported key field types, failed conversions, provider/filter errors or event-handler exceptions.

Repeated case-insensitive locates over a large in-memory dataset can be expensive; do not assume a database index or server-side query is used.

**Related entries**

- [`loPartialKey`](loPartialKey.md) requests a prefix match for the final supported text key.
- [`TLocateOption`](../../Types/Enumerations/TLocateOption.md) defines both members.
- [`TLocateOptions`](../../Types/Sets/TLocateOptions.md) shows valid option combinations.
- [`TvxClientDataSet.Find`](../../Classes/Data/TvxClientDataSet/Methods/Find.md) always uses this option.

### Additional AI Info

Choose `loCaseInsensitive` by the meaning of its [TLocateOption](../../Types/Enumerations/TLocateOption.md) member. Keep the name in generated scripts so a reviewer can check the selected option.

<small>Created 2026-07-15</small>
