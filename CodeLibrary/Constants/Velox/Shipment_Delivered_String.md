---
title: Shipment_Delivered_String
description: Provides the canonical Delivered text paired with Shipment_Delivered for the Velox shipment lifecycle state.
sidebar_position: 438
classification: public
status: review-required
owner: Cam Hart
keywords:
  - velox
  - scripting
  - shipment
  - lifecycle-status
  - string-constant
---

```Delphi
Shipment_Delivered_String = 'Delivered'
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
begin
  Value := GetShipmentStatusNum(Shipment_Delivered_String); // 6
end;
```

### Usage

`Shipment_Delivered_String` provides the canonical Delivered text paired with Shipment_Delivered for the Velox shipment lifecycle state.

**Value**

| Property | Value |
|---|---|
| Script type | `String` |
| Text value | `Delivered` |
| Paired number | [`Shipment_Delivered`](./Shipment_Delivered.md) = `6` |
| Database domain | `Shipment_Status.Num` |
| Data fields | `Shipment_Manifest.StatusNum`, `Shipment_Hdr.StatusNum` and `Shipment_Event.StatusNum` |

### Additional Technical Info

`Shipment_Delivered_String` is the canonical `String` for the **Delivered** shipment lifecycle state. Its exact value is `Delivered`, paired with [`Shipment_Delivered`](./Shipment_Delivered.md) value `6`.

It identifies shipment manifests, shipment headers and their event history. It does not load a row, validate a transition, persist a value or trigger delivery processing.

[`GetShipmentStatusNum`](../../Functions/Velox/GetShipmentStatusNum.md) compares text with `SameText` and returns `6` for this token; [`GetShipmentStatusCode`](../../Functions/Velox/GetShipmentStatusCode.md) performs the reverse mapping.

**Behaviour**

Use the token when a Velox API expects the Shipment status code rather than its number. Text-to-number conversion is case-insensitive, so variants such as `DELIVERED` are recognised, but the converter does not trim leading or trailing whitespace. Unsupported text returns `Null`.

Shipment lifecycle `StatusNum` is separate from the general issue/presentation `Status` column used on shipment records and events.

**Edge cases and quirks**

- Shipment values overlap other lifecycle families; for example `1` means Draft here but Delivered for POD and tracking.
- Velox Scripting integers and strings retain no lifecycle-domain type information after evaluation; using a value with the wrong converter or field can silently express another meaning.
- The text-to-number converter is case-insensitive but non-trimming. An empty string, surrounding whitespace or unsupported text returns `Null`.
- The number-to-text converter returns `Null` for a `Null` or unsupported number rather than selecting a default.
- `Shipment_Delivered_String` is not a tag-map entry. Use the numeric identifier's tag only when an integer expansion is required.
- `Shipment_Event_Type` separately configures event behaviour by manifest type and lifecycle status. Reading or assigning this constant does not select an event row or guarantee that any send or notification event is configured.

**Side effects**

Reading `Shipment_Delivered_String`, comparing it or using the fixed converter has no I/O or state-changing side effect. Database writes, event creation and workflow transitions come from the caller.

**Errors**

Converter misses return `Null`. A database write can still fail validation or a foreign-key constraint, particularly where the deployed Shipment_Status rows do not include the value.

**Remarks**

It performs only fixed in-process conversion; it does not test or change a live shipment.

**Related entries**

- [`Shipment_Delivered`](./Shipment_Delivered.md) is the paired numeric identifier.
- [`GetShipmentStatusCode`](../../Functions/Velox/GetShipmentStatusCode.md) converts a supported number to text.
- [`GetShipmentStatusNum`](../../Functions/Velox/GetShipmentStatusNum.md) converts recognised text to a number.

### Additional AI Info

When binding the business field, check whether the destination expects a number or text. Use [Shipment_Delivered](Shipment_Delivered.md) for the numeric key and `Shipment_Delivered_String` for the text value. Match the field to `Shipment_Status.Num`.

<small>Created 2026-07-15</small>
