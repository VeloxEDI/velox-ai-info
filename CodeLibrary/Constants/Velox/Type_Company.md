---
title: Type_Company
description: Identifies the preferred Company party role as Party_Type.Num value 100 for Velox scripts and mappings.
sidebar_position: 487
classification: public
status: review-required
owner: Cam Hart
keywords:
  - velox
  - scripting
  - party-role
  - constant
---

```Delphi
Type_Company = 100
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
begin
  Value := GetPartyTypeCode(Type_Company); // 'Company'
end;
```

### Usage

`Type_Company` identifies the preferred Company party role as Party_Type.Num value 100 for Velox scripts and mappings.

**Value**

| Property | Value |
|---|---|
| Script type | `LongInt` |
| Numeric value | `100` |
| Paired text | [`Type_Company_String`](./Type_Company_String.md) = `Company` |
| Deprecated numeric alias | [`Party_Company`](./Party_Company.md) = `100` |
| Database domain | `Party_Type.Num`; `Party.TypeNum` |
| Reference-table helper result | `Party_Company` |
| Issue helper result | `1020` |

### Additional Technical Info

`Type_Company` is the preferred `LongInt` identifier for the **Company** party role. Its fixed value is `100`, paired with [`Type_Company_String`](./Type_Company_String.md).

It identifies a party-role domain value. It does not find or create a party, add a `Party_Company` reference row, validate a relationship or grant access to party data.

Velox declares and registers fixed value `100`.

[`GetReferenceTableForPartyType`](../../Functions/Velox/GetReferenceTableForPartyType.md) returns fixed text `Party_Company`. [`GetIssueForPartyType`](../../Functions/Velox/GetIssueForPartyType.md) returns integer `1020`. Their case statements use the numerically identical deprecated `Party_Company` label, so this preferred value selects the same branch.

**Behaviour**

Text-to-number conversion is case-insensitive but non-trimming; unsupported text returns `Null`. Number-to-text conversion returns `Null` for a `Null` or unsupported number.

The reference-table helper returns a name only and does not open a table or dataset. The issue helper returns a number only and does not create, log or persist an issue.

**Edge cases and quirks**

- `Type_Company` and deprecated `Party_Company` are numerically indistinguishable after evaluation. Use the preferred `Type_*` name in new or revised scripts.
- Current helpers retain deprecated `Party_*` labels internally. This does not make the preferred identifier unsupported; the equal integer selects the branch.
- Company uses sparse value `100`; do not derive it by incrementing the values 1-8.
- Text conversion accepts case differences but not leading/trailing whitespace.
- Both preferred and deprecated numeric names are tag entries; this tag expands to `100`, not `Company`.
- `GetIssueForPartyType` returns an integer, whereas exposed `Ixxxx` issue-code constants are strings. Check the receiving API before substituting representations.
- Unsupported role numbers make the table helper return `Unknown` and the issue helper return generic fallback `1029`.

**Side effects**

Reading `Type_Company`, comparing it, expanding its tag or using the converters/helpers has no database or state-changing side effect.

**Errors**

Converter misses return `Null`; helpers use their documented fallbacks. Persisting a role not present in `Party_Type` can fail a foreign key.

**Remarks**

A returned table name is metadata, not SQL authorisation or proof that a matching row exists.

**Related entries**

- [`Type_Company_String`](./Type_Company_String.md) is the paired canonical role text.
- [`Party_Company`](./Party_Company.md) is the deprecated numeric alias.
- [`GetPartyTypeCode`](../../Functions/Velox/GetPartyTypeCode.md) converts a supported role number to text.
- [`GetPartyTypeNum`](../../Functions/Velox/GetPartyTypeNum.md) converts recognised role text to a number.
- [`GetReferenceTableForPartyType`](../../Functions/Velox/GetReferenceTableForPartyType.md) and [`GetIssueForPartyType`](../../Functions/Velox/GetIssueForPartyType.md) expose fixed role metadata.

### Additional AI Info

When binding the transaction type, check whether the destination expects a number or text. Use `Type_Company` for the numeric key and [Type_Company_String](Type_Company_String.md) for the text value. Match the field to `Party_Type.Num`; `Party.TypeNum`.

<small>Created 2026-07-15</small>
