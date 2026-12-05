---
title: "DATA_ASNPackage"
description: "Provides the friendly dataset conventionally used for ASN package, carton or pallet working data."
sidebar_position: 12
classification: public
status: review-required
owner: Cam Hart
keywords:
  - velox
  - scripting
  - data
  - dataset
  - asn-package
---

```Delphi
DATA_ASNPackage: TvxClientDataSet
```

### Example
```Delphi
procedure ScriptEvent(var Value: variant);
begin
  CreateData(DATA_ASNPackage, ['Code,string,100', 'SSCC,string,50', 'Qty,double']);
  if not DATA_ASNPackage.Active then
  begin
    Value := Null;
    Exit;
  end;
  DATA_ASNPackage.Append;
  DATA_ASNPackage['Code'].AsString := 'PACKAGE-001';
  DATA_ASNPackage['SSCC'].AsString := '000000000000000001';
  DATA_ASNPackage.Post;
  Value := DATA_ASNPackage.RecordCount;
end;
```

### Usage

`DATA_ASNPackage` provides the friendly dataset conventionally used for ASN package, carton or pallet working data.

**Conventional VxData context**

The current VxData `ASN_Package` table links a package to `ASN_Hdr` and `ASN_Consignee` and carries SSCC, department/order-type, UOM/quantity, weight/dimensions, revision/status/hash and audit data. Header/consignee keys and child-line selection are not established by this variable.

The active query or field definitions determine which columns are available. Use `FindField` before reading an optional column.

**Behaviour, lifecycle and side effects**

- Velox loads all returned rows into memory and preserves fetched string whitespace. Large results can use substantial memory.
- Read fields at the current record. Moving the cursor or changing a filter affects every script using this dataset. After closing or recreating it, look up fields again.
- `Post` updates the client dataset; it is not proof of an external database write or transaction commit. SQL/file effects belong to the function used to populate or persist it.
- After `CreateData`, check `Active` before appending a row. A definition error is logged and the previous contents may already be gone.
- Action cleanup closes every friendly dataset. Velox owns the object; never free it or depend on records surviving another action execution.
- The mutable dataset and cursor are not thread-safe. Do not hand the reference to asynchronous work or let nested code reposition it without an explicit contract.

**Alias and naming cautions**

The friendly suffix communicates intended use only. It does not validate record type, authenticate a party/application, enforce foreign keys or protect the dataset from being reused for unrelated data.

### Additional Technical Info
`DATA_ASNPackage` is the friendly dataset conventionally used for ASN package, carton or pallet data. It is a live `TvxClientDataSet` reference; the friendly name does not load data, choose a connection, execute SQL or impose a field layout.

**Runtime binding and identity**

Velox constructs the object with the action and binds `DATA_ASNPackage` to `TvxActionMan.FData90`. Its diagnostic dataset name is `DATA_ASNPackage`.

The dataset begins inactive and without fields. `CreateData`, the Data query helpers and load methods can each replace its current schema/records. All scripts using this action see the same live cursor, filters, indexes and edits until the dataset is closed or repopulated.

**Related entries**

- [`Datasets`](../../ScriptingGuide/Datasets.md) explains cursor, field, edit and ownership rules.
- [`CreateData`](../../Functions/Data/CreateData.md) creates an explicit in-memory schema.
- [`GetData`](../../Functions/Data/GetData.md) and [`GetDataFromDB`](../../Functions/Data/GetDataFromDB.md) explicitly populate a dataset.
- [`TvxClientDataSet`](../../Classes/Data/TvxClientDataSet.md) is the exposed class.
- [`DATA_ASN`](DATA_ASN.md), [`DATA_ASNConsignee`](DATA_ASNConsignee.md) and [`DATA_ASNLine`](DATA_ASNLine.md) are distinct related working datasets.

**External references**

- [Embarcadero DocWiki: `TClientDataSet`](https://docwiki.embarcadero.com/Libraries/Athens/en/Datasnap.DBClient.TClientDataSet) documents the inherited Delphi in-memory dataset.
- [Embarcadero DocWiki: `TDataSet`](https://docwiki.embarcadero.com/Libraries/Athens/en/Data.DB.TDataSet) documents the inherited cursor/edit model.
- [Free Pascal: `TDataSet`](https://www.freepascal.org/docs-html/fcl/db/tdataset.html) provides compatibility context; Velox uses Delphi and its own descendant.

<small>Created 2026-07-15</small>
