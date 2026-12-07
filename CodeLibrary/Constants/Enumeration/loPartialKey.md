---
title: loPartialKey
description: Requests a prefix match for the final supported text key in a dataset Locate operation.
sidebar_position: 163
classification: public
status: review-required
owner: Cam Hart
keywords:
  - velox
  - scripting
  - constant
  - dataset
  - locate
  - partial-key
  - prefix
---

```Delphi
loPartialKey = 1
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
var
  SampleDataSet: TDataSet;
  Found: Boolean;
begin
  // LoPartialKey requests a prefix match for the final supported text key in a dataset Locate operation.
  SampleDataSet := DATA1;
  // Use a working dataset with the fields referenced below.
  if not SampleDataSet.Active then Exit;
  Found := SampleDataSet.Locate(
    'CustomerCode',
    'ABC',
    [loCaseInsensitive, loPartialKey]);
  Value := Found;
end;
```

### Usage

`loPartialKey` requests a prefix match for the final supported text key in a dataset Locate operation.

### Additional Technical Info

`loPartialKey` is a [`TLocateOption`](../../Types/Enumerations/TLocateOption.md) member that requests a partial match rather than a complete final text key. In the current Velox client-dataset path this is a starts-with/prefix search. Pass it inside a [`TLocateOptions`](../../Types/Sets/TLocateOptions.md) set, not as ordinal `1`.

The actual match depends on the active data and expression-engine collation.

The Velox Scripting dataset import declares the enum, its set and virtual `TDataSet.Locate`. Velox's modified base method returns `False` when it is not overridden; `TvxClientDataSet` inherits the compiled `TCustomClientDataSet` implementation described below.

When `loPartialKey` is present, the implementation appends `*` to the converted value for the final key field only, then lets the client expression engine locate the first filter match from BOF. The wildcard is added only when that final field has one of these Velox field types:

Earlier fields in a multi-field locate remain complete matches.

**Multiple keys and dynamic values**

`KeyFields` is a semicolon-separated list. One field can use a scalar `KeyValues`; multiple fields require a Variant array in the same order. Partial matching affects only the last listed field. For example, locating `Country;CustomerCode` with `['NZ', 'ABC']` keeps `Country` exact and prefixes only `CustomerCode`.

Null generates `IS NULL` and is not a text prefix. Too few Variant-array elements can fail during indexing. Unsupported field kinds raise a bad-field-type database error.

**Edge cases and quirks**

- The implementation constructs an empty prefix as `*`, which can match a very broad set of non-null text values. Reject empty search text unless that is intentional.
- The supplied text becomes part of a quoted filter value and the implementation appends its own `*`. Do not treat user-supplied wildcard characters as literal without confirming the expression engine's escaping rules.
- Prefix matching does not mean substring/contains matching: `ABC` targets values beginning with that prefix, not values containing it later.
- Fixed-width data can include padding, and case/collation behavior remains provider/expression-engine specific.
- Combining the option with [`loCaseInsensitive`](loCaseInsensitive.md) requests a case-insensitive prefix, but does not define accent or Unicode-normalization behavior.

It can finish pending edit state and must not be treated as a pure or thread-safe search over a shared dataset.

**Errors**

The constant itself does not raise. Locate can fail or raise for dataset state, missing fields, Variant-array shape, unsupported field types, conversions, expression parsing/provider behavior or scroll-event code.

A short or empty prefix can match many records, and repeated locates can be costly on large in-memory datasets.

**Related entries**

- [`loCaseInsensitive`](loCaseInsensitive.md) changes supported text comparisons to ignore case.
- [`TLocateOption`](../../Types/Enumerations/TLocateOption.md) defines both members.
- [`TLocateOptions`](../../Types/Sets/TLocateOptions.md) shows the supported set combinations.

### Additional AI Info

Choose `loPartialKey` by the meaning of its [TLocateOption](../../Types/Enumerations/TLocateOption.md) member. Keep the name in generated scripts so a reviewer can check the selected option.

<small>Created 2026-07-15</small>
