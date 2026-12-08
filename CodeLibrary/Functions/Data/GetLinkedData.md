---
title: "GetLinkedData"
description: "GetLinkedData aliases LinkDataView by rebinding the script execution-owned query view, rather than returning current map-linked data."
sidebar_position: 20
classification: public
status: review-required
owner: Cam Hart
keywords: [velox, scripting, linked-data, data-view, alias, ownership]
---

```Delphi
function GetLinkedData(aDataSet: TvxClientDataSet): TdaQueryDataView;
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
var
  View: TdaQueryDataView;
begin
  // GetLinkedData aliases LinkDataView by rebinding the script execution-owned query view, rather than returning current map-linked data.
  View := GetLinkedData(DATA1);
  Value := Assigned(View);
end;
```

### Usage

`GetLinkedData` aliases LinkDataView by rebinding the script execution-owned query view, rather than returning current map-linked data.

**Parameters**

| Name | Type | Description |
|---|---|---|
| `aDataSet` | `TvxClientDataSet` | Dataset to expose through the reusable view. Velox hard-casts it to `TdaChildSQLClientDataSet`. |

**Returns**

The script execution's one cached `TdaSQLQueryDataView`. No ownership transfers and no independent dataset is created.

### Additional Technical Info

Despite its name, `GetLinkedData(aDataSet)` does **not** return the active map's current linked view. It is an exact alias of [`LinkDataView`](LinkDataView.md): it rebinds a cached script-owned query view to the dataset supplied by the caller.

- Every later call through any of the three aliases changes the `Query` behind all earlier references.
- The unchecked specialized cast requires a compatible runtime dataset.
- The scripter destroys its view; scripts must neither free nor retain it beyond the context.

Use [`LinkedData`](LinkedData.md), with no argument, when the requirement is the mapping context's current linked data.

**Related entries**

- [`LinkDataView`](LinkDataView.md) is the implementation reference.
- [`GetDataViewforDataSet`](GetDataViewforDataSet.md) is the same alias under a clearer name.
- [`LinkedData`](LinkedData.md) has map-context semantics.

### Additional AI Info

When choosing a companion entry for `GetLinkedData`, consider [LinkDataView](LinkDataView.md) — rebinds and returns the scripter's reusable query data view for a supplied client dataset.

Use [`LinkedData`](LinkedData.md), with no argument, when the requirement is the mapping context's current linked data.

<small>Created 2026-07-15</small>
