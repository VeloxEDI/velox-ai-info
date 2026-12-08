---
title: "GetCustomDataSet"
description: "Creates a custom client dataset using the same field-definition grammar as CreateData."
sidebar_position: 12
classification: public
status: review-required
owner: Cam Hart
keywords: [velox, scripting, dataset, fields, alias]
---

```Delphi
procedure GetCustomDataSet(const aDataSet: TvxClientDataSet;
  const aFields: array of string);
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
begin
  // GetCustomDataSet creates a custom client dataset using the same field-definition grammar as CreateData.
  GetCustomDataSet(DATA1,
    ['Key,string,50', 'Amount,double', 'Processed,boolean']);
  Value := DATA1.Active;
end;
```

### Usage

`GetCustomDataSet` creates a custom client dataset using the same field-definition grammar as CreateData.

**Parameters**

| Name | Type | Description |
|---|---|---|
| `aDataSet` | `TvxClientDataSet` | Existing dataset object to close, clear and recreate in place. |
| `aFields` | `array of string` | `name[,type[,size]]` definitions accepted by `CreateData`. |

**Returns**

No status. On success the same object is active and empty with the requested schema.

**Usage notes**

Prefer the name that makes intent clearest in existing configuration, but do not treat `GetCustomDataSet` as a different or safer API. See `CreateData` for the complete grammar table and failure analysis.

### Additional Technical Info

`GetCustomDataSet` is an exact wrapper around [`CreateData`](CreateData.md). It recreates a supplied client dataset as an empty in-memory dataset using Velox comma-delimited field definitions; it does not fetch data despite the `Get` prefix.

The field names are fictional.

The implementation contains only `CreateData(aDataSet, aFields)`, so every contract and defect of that method applies:

- A name alone creates `string(255)`, but explicit `name,string` requires a third integer size.
- `double` and `extended` both create `ftFMTBcd` fields.
- The prior dataset is already closed and cleared before field parsing completes.

**Related entries**

- [`GetData`](GetData.md) actually opens a database query.

### Additional AI Info

When choosing a companion entry for `GetCustomDataSet`, consider [CreateData](CreateData.md) — recreates a client dataset from Velox comma-delimited field definitions and opens it in memory.

**Result** No status. On success the same object is active and empty with the requested schema.

<small>Created 2026-07-15</small>
