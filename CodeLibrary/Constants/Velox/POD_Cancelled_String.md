---
title: POD_Cancelled_String
description: Provides the canonical Cancelled text paired with POD_Cancelled for the Velox proof-of-delivery state.
sidebar_position: 426
classification: public
status: review-required
owner: Cam Hart
keywords:
  - velox
  - scripting
  - pod
  - lifecycle-status
  - string-constant
---

```Delphi
POD_Cancelled_String = 'Cancelled'
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
begin
  Value := GetPODStatusNum(POD_Cancelled_String); // 3
end;
```

### Usage

`POD_Cancelled_String` provides the canonical Cancelled text paired with POD_Cancelled for the Velox proof-of-delivery state.

**Value**

| Property | Value |
|---|---|
| Script type | `String` |
| Text value | `Cancelled` |
| Paired number | [`POD_Cancelled`](./POD_Cancelled.md) = `3` |
| Database domain | `Shipment_POD_Status.Num` |
| Data fields | `Shipment_POD.StatusNum` and `Shipment_POD_Event.StatusNum` |

### Additional Technical Info

`POD_Cancelled_String` is the canonical `String` for the **Cancelled** proof-of-delivery state. Its exact value is `Cancelled`, paired with [`POD_Cancelled`](./POD_Cancelled.md) value `3`.

It identifies a shipment POD record and its event history. It does not load a row, validate a transition, persist a value or trigger delivery processing.

[`GetPODStatusNum`](../../Functions/Velox/GetPODStatusNum.md) compares text with `SameText` and returns `3` for this token; [`GetPODStatusCode`](../../Functions/Velox/GetPODStatusCode.md) performs the reverse mapping.

This page's value `3` is therefore recognised by product code but is not seeded by that fresh-build script.

**Behaviour**

Use the token when a Velox API expects the POD status code rather than its number. Text-to-number conversion is case-insensitive, so variants such as `CANCELLED` are recognised, but the converter does not trim leading or trailing whitespace. Unsupported text returns `Null`.

POD lifecycle `StatusNum` is separate from the general issue/presentation `Status` column on POD and event rows.

**Edge cases and quirks**

- POD and tracking use the same three numbers and text, but have separate constants, converters and database tables.
- Velox Scripting integers and strings retain no lifecycle-domain type information after evaluation; using a value with the wrong converter or field can silently express another meaning.
- The text-to-number converter is case-insensitive but non-trimming. An empty string, surrounding whitespace or unsupported text returns `Null`.
- The number-to-text converter returns `Null` for a `Null` or unsupported number rather than selecting a default.
- `POD_Cancelled_String` is not a tag-map entry. Use the numeric identifier's tag only when an integer expansion is required.
- Before persisting `POD_Updated` or `POD_Cancelled`, verify that the target deployment has corresponding status rows. On an unextended fresh schema, the foreign key can reject values `2` and `3` even though the script converters recognise them.

**Side effects**

Reading `POD_Cancelled_String`, comparing it or using the fixed converter has no I/O or state-changing side effect. Database writes, event creation and workflow transitions come from the caller.

**Errors**

Converter misses return `Null`. A database write can still fail validation or a foreign-key constraint, particularly where the deployed Shipment_POD_Status rows do not include the value.

**Remarks**

It performs only fixed in-process conversion; it does not test or change a live shipment.

**Related entries**

- [`POD_Cancelled`](./POD_Cancelled.md) is the paired numeric identifier.
- [`GetPODStatusCode`](../../Functions/Velox/GetPODStatusCode.md) converts a supported number to text.
- [`GetPODStatusNum`](../../Functions/Velox/GetPODStatusNum.md) converts recognised text to a number.

### Additional AI Info

When binding the business field, check whether the destination expects a number or text. Use [POD_Cancelled](POD_Cancelled.md) for the numeric key and `POD_Cancelled_String` for the text value. Match the field to `Shipment_POD_Status.Num`.

<small>Created 2026-07-15</small>
