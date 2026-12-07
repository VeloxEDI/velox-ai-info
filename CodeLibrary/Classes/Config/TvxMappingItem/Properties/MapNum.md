---
title: MapNum
description: Returns the cached Mapping.Num identity, with zero acting as the missing or failed-load sentinel.
sidebar_position: 3
classification: public
status: review-required
owner: Cam Hart
keywords: [velox, scripting, mapping, identity, sentinel]
---

```Delphi
property MapNum: Integer read;
```

### Example

```Delphi
procedure ScriptEvent(var Value: Variant);
var CountryMap: TvxMappingItem;
begin
  // MapNum returns the cached Mapping.Num identity, with zero acting as the missing or failed-load sentinel.
  CountryMap := Mappings['CountryCode'];
  Value := CountryMap.MapNum > 0;
end;
```

### Usage

`MapNum` returns the cached Mapping.Num identity, with zero acting as the missing or failed-load sentinel.

### Additional Technical Info

`MapNum` is the cached Integer identity of the corresponding `[Mapping]` row.

The list sets MapNum to zero before loading a definition. If its query finds a row, it assigns `[Mapping].[Num]`; [`CreateMap`](../Methods/CreateMap.md) assigns the SQL Server `OUTPUT INSERTED.Num` result after insertion. The schema uses an `IDENTITY(1,1)` primary key, so normal persisted identities are positive.

**Zero sentinel**

Zero does not distinguish why the item lacks an identity. It can mean:

- the requested Code has no database definition;
- the first metadata query failed and its exception was swallowed/logged; or
- CreateMap failed before returning a positive generated identity.

[`GetInValue`](../Methods/GetInValue.md) and [`GetOutValue`](../Methods/GetOutValue.md) return an `Invalid Map` diagnostic string when MapNum is zero. [`Add`](../Methods/Add.md) attempts automatic creation, while [`Delete`](../Methods/Delete.md) silently returns True without SQL.

### Additional AI Info

Read `TvxMappingItem.MapNum` from the current object. If a script needs to change it, trace the operation that produces the value. Use [Integer](../../../../Types/DataTypes/Integer.md) for the value type when composing the next expression.

<small>Created 2026-07-15</small>
