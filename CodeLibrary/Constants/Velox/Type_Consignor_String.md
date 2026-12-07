---
title: Type_Consignor_String
description: Provides the canonical Consignor party-role text paired with Type_Consignor for Velox party conversion and configuration.
sidebar_position: 492
classification: public
status: review-required
owner: Cam Hart
keywords:
  - velox
  - scripting
  - party-role
  - string-constant
---

```Delphi
Type_Consignor_String = 'Consignor'
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
begin
  Value := GetPartyTypeNum(Type_Consignor_String); // 3
end;
```

### Usage

`Type_Consignor_String` provides the canonical Consignor party-role text paired with Type_Consignor for Velox party conversion and configuration.

**Value**

| Property | Value |
|---|---|
| Script type | `String` |
| Text value | `Consignor` |
| Paired number | [`Type_Consignor`](./Type_Consignor.md) = `3` |
| Deprecated numeric alias | [`Party_Consignor`](./Party_Consignor.md) = `3` |
| Database domain | `Party_Type.Num`; `Party.TypeNum` |
| Reference-table helper result | `Party_Consignor` |
| Issue helper result | `1016` |

### Additional Technical Info

`Type_Consignor_String` is the canonical `String` for the **Consignor** party role. Its exact value is `Consignor`, paired with [`Type_Consignor`](./Type_Consignor.md) value `3`.

It identifies a party-role domain value. It does not find or create a party, add a `Party_Consignor` reference row, validate a relationship or grant access to party data.

[`GetPartyTypeNum`](../../Functions/Velox/GetPartyTypeNum.md) compares it with `SameText` and returns `3`; [`GetPartyTypeCode`](../../Functions/Velox/GetPartyTypeCode.md) performs the reverse mapping.

[`GetReferenceTableForPartyType`](../../Functions/Velox/GetReferenceTableForPartyType.md) returns fixed text `Party_Consignor`. [`GetIssueForPartyType`](../../Functions/Velox/GetIssueForPartyType.md) returns integer `1016`. Their case statements use the numerically identical deprecated `Party_Consignor` label, so this preferred value selects the same branch.

**Behaviour**

Text-to-number conversion is case-insensitive but non-trimming; unsupported text returns `Null`. Number-to-text conversion returns `Null` for a `Null` or unsupported number.

The reference-table helper returns a name only and does not open a table or dataset. The issue helper returns a number only and does not create, log or persist an issue.

**Edge cases and quirks**

- `Type_Consignor` and deprecated `Party_Consignor` are numerically indistinguishable after evaluation. Use the preferred `Type_*` name in new or revised scripts.
- Current helpers retain deprecated `Party_*` labels internally. This does not make the preferred identifier unsupported; the equal integer selects the branch.
- Party-role values overlap many unrelated numeric families; Velox Scripting does not retain the role domain.
- Text conversion accepts case differences but not leading/trailing whitespace.
- The String identifier is not a tag-map entry.
- `GetIssueForPartyType` returns an integer, whereas exposed `Ixxxx` issue-code constants are strings. Check the receiving API before substituting representations.
- Unsupported role numbers make the table helper return `Unknown` and the issue helper return generic fallback `1029`.

**Side effects**

Reading `Type_Consignor_String`, comparing it or using the converters/helpers has no database or state-changing side effect.

**Errors**

Converter misses return `Null`; helpers use their documented fallbacks. Persisting a role not present in `Party_Type` can fail a foreign key.

**Remarks**

A returned table name is metadata, not SQL authorisation or proof that a matching row exists.

**Related entries**

- [`Type_Consignor`](./Type_Consignor.md) is the paired numeric identifier.
- [`Party_Consignor`](./Party_Consignor.md) is the deprecated numeric alias.
- [`GetPartyTypeCode`](../../Functions/Velox/GetPartyTypeCode.md) converts a supported role number to text.
- [`GetPartyTypeNum`](../../Functions/Velox/GetPartyTypeNum.md) converts recognised role text to a number.
- [`GetReferenceTableForPartyType`](../../Functions/Velox/GetReferenceTableForPartyType.md) and [`GetIssueForPartyType`](../../Functions/Velox/GetIssueForPartyType.md) expose fixed role metadata.

### Additional AI Info

When binding the transaction type, check whether the destination expects a number or text. Use [Type_Consignor](Type_Consignor.md) for the numeric key and `Type_Consignor_String` for the text value. Match the field to `Party_Type.Num`; `Party.TypeNum`.

<small>Created 2026-07-15</small>
