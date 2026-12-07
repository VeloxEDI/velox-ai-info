---
title: Source_Web_String
description: Provides the exact Web source-origin text paired with Source_Web for Velox transaction provenance fields.
sidebar_position: 452
classification: public
status: review-required
owner: Cam Hart
keywords:
  - velox
  - scripting
  - source-origin
  - string-constant
---

```Delphi
Source_Web_String = 'Web'
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
begin
  Value := GetSourceNum(Source_Web_String); // 3
end;
```

### Usage

`Source_Web_String` provides the exact Web source-origin text paired with Source_Web for Velox transaction provenance fields.

**Value**

| Property | Value |
|---|---|
| Script type | `String` |
| Text value | `Web` |
| Paired number | [`Source_Web`](./Source_Web.md) = `3` |
| Database domain | `Source.Num` / `Source.Description` |
| Security helper treatment | treated as a partner source by current helper logic |

### Additional Technical Info

`Source_Web_String` is the canonical `String` for the **Web** transaction-source category. Its exact value is `Web`, paired with [`Source_Web`](./Source_Web.md) value `3`.

`Source_Web_String` identifies provenance metadata. It does not prove how a request arrived, authenticate a caller, stamp a transaction record or authorise partner/internal processing.

[`GetSourceNum`](../../Functions/Velox/GetSourceNum.md) compares source text with `SameText` and returns `3`; [`GetSourceCode`](../../Functions/Velox/GetSourceCode.md) performs the reverse mapping.

**Behaviour**

Text-to-number conversion is fixed in product code and does not query VxData. Text matching is case-insensitive but non-trimming; unsupported text or numbers and a `Null` number return `Null`.

[`IsSourceInternal`](../../Functions/Velox/IsSourceInternal.md) returns true only for value `1` (App). [`IsSourcePartner`](../../Functions/Velox/IsSourcePartner.md) returns the direct negation, so this value is partner-treated. Those helpers choose a security-treatment branch; they do not verify provenance.

**Edge cases and quirks**

- `IsSourcePartner` returns true for every integer other than 1, including unsupported values such as 0 or 99. Validate or convert source input before using that helper as a policy branch.
- `Source_API`, `Source_Web` and `Source_EDI` are all partner-treated. The category name does not imply a particular authentication strength.
- The database column is named `Description`, not `Code`, even though its seeded text is used as the canonical converter token.
- Velox Scripting retains no source-domain type information after an integer or string is evaluated. Values overlap many other constant families.
- The text converter accepts case differences but not leading/trailing whitespace; an empty or padded token returns `Null`.
- The String identifier is not a tag-map entry. Use the paired numeric tag only when an integer expansion is required.
- A source constant records a category only. It does not inspect transport headers, API credentials, files, user sessions or database provenance.

**Side effects**

Reading `Source_Web_String`, comparing it or using the fixed converters/helpers has no I/O or state-changing effect. The caller owns any field assignment and validation.

**Errors**

Converter misses return `Null`. Persisting an unsupported source number can fail a `SourceNum` foreign key; this page's seeded value is valid in a fresh database.

**Remarks**

It converts a fixed identifier only and does not create or classify a live transaction.

**Related entries**

- [`Source_Web`](./Source_Web.md) is the paired numeric identifier.
- [`GetSourceCode`](../../Functions/Velox/GetSourceCode.md) converts a supported source number to text.
- [`GetSourceNum`](../../Functions/Velox/GetSourceNum.md) converts recognised text to a source number.
- [`IsSourceInternal`](../../Functions/Velox/IsSourceInternal.md) and [`IsSourcePartner`](../../Functions/Velox/IsSourcePartner.md) apply the current internal/partner branch rule.

### Additional AI Info

When binding the source classification, check whether the destination expects a number or text. Use [Source_Web](Source_Web.md) for the numeric key and `Source_Web_String` for the text value. Match the field to `Source.Num` / `Source.Description`.

<small>Created 2026-07-15</small>
