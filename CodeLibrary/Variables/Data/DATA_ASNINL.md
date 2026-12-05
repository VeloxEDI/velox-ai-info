---
title: "DATA_ASNINL"
description: "Provides an alternate inbound-ASN-line name for the exact same dataset object as DATA_ASNLine."
sidebar_position: 9
classification: public
status: review-required
owner: Cam Hart
keywords:
  - velox
  - scripting
  - data
  - dataset
  - asn-line
---

```Delphi
DATA_ASNINL: TvxClientDataSet
```

### Example
```Delphi
procedure ScriptEvent(var Value: variant);
begin
  CreateData(DATA_ASNLine, ['ProductCode,string,100', 'Qty,double']);
  if not DATA_ASNLine.Active then
  begin
    Value := Null;
    Exit;
  end;
  DATA_ASNLine.Append;
  DATA_ASNLine['ProductCode'].AsString := 'ITEM-001';
  DATA_ASNLine['Qty'].AsFloat := 3;
  DATA_ASNLine.Post;
  Value := DATA_ASNINL.RecordCount;
end;
```

### Usage

`DATA_ASNINL` provides an alternate inbound-ASN-line name for the exact same dataset object as DATA_ASNLine.

**Conventional VxData context**

`DATA_ASNINL` and `DATA_ASNLine` are two names for the same dataset. Changes, navigation, filters and edits made through either name are immediately visible through the other. Error messages can refer to `DATA_ASNLine`. The expected VxData context is the `ASN_Line` family, not `ASN_Hdr`.

The active query or field definitions determine which columns are available. Use `FindField` before reading an optional column.

**Behaviour, lifecycle and side effects**

- Velox loads all returned rows into memory and preserves fetched string whitespace. Large results can use substantial memory.
- Read fields at the current record. Moving the cursor or changing a filter affects every script using this dataset. After closing or recreating it, look up fields again.
- `Post` updates the client dataset; it is not proof of an external database write or transaction commit. SQL/file effects belong to the function used to populate or persist it.
- After `CreateData`, check `Active` before appending a row. A definition error is logged and the previous contents may already be gone.
- Action cleanup closes every friendly dataset. Velox owns the object; never free it or depend on records surviving another action execution.
- The mutable dataset and cursor are not thread-safe. Do not hand the reference to asynchronous work or let nested code reposition it without an explicit contract.

**Alias and naming cautions**

Because `DATA_ASNINL` and `DATA_ASNLine` share object identity, a query, `CreateData`, `Close`, cursor move, filter or edit through either name immediately changes the other. Choose one name consistently within a script to make ownership and intent clear.

### Additional Technical Info
`DATA_ASNINL` is an alternate inbound-ASN-line name for the current action's `DATA_ASNLine` object. It is a live `TvxClientDataSet` reference; the friendly name does not load data, choose a connection, execute SQL or impose a field layout.

**Runtime binding and identity**

Velox constructs the object with the action and binds `DATA_ASNINL` to `TvxActionMan.FData22`. It is the exact same object as [`DATA_ASNLine`](DATA_ASNLine.md), not a copy or linked view.

The dataset begins inactive and without fields. `CreateData`, the Data query helpers and load methods can each replace its current schema/records. All scripts using this action see the same live cursor, filters, indexes and edits until the dataset is closed or repopulated.

**Related entries**

- [`Datasets`](../../ScriptingGuide/Datasets.md) explains cursor, field, edit and ownership rules.
- [`CreateData`](../../Functions/Data/CreateData.md) creates an explicit in-memory schema.
- [`GetData`](../../Functions/Data/GetData.md) and [`GetDataFromDB`](../../Functions/Data/GetDataFromDB.md) explicitly populate a dataset.
- [`TvxClientDataSet`](../../Classes/Data/TvxClientDataSet.md) is the exposed class.
- [`DATA_ASNLine`](DATA_ASNLine.md) is the primary friendly name for this object.
- [`DATA_ASN`](DATA_ASN.md) is a different header object.

**External references**

- [Embarcadero DocWiki: `TClientDataSet`](https://docwiki.embarcadero.com/Libraries/Athens/en/Datasnap.DBClient.TClientDataSet) documents the inherited Delphi in-memory dataset.
- [Embarcadero DocWiki: `TDataSet`](https://docwiki.embarcadero.com/Libraries/Athens/en/Data.DB.TDataSet) documents the inherited cursor/edit model.
- [Free Pascal: `TDataSet`](https://www.freepascal.org/docs-html/fcl/db/tdataset.html) provides compatibility context; Velox uses Delphi and its own descendant.

<small>Created 2026-07-15</small>
