---
title: Order_Type_PurchaseOrder
description: Provides deprecated order-type alias value 2 for compatibility with scripts that predate Type_PurchaseOrder.
sidebar_position: 413
classification: public
status: review-required
owner: Cam Hart
keywords:
  - velox
  - scripting
  - order
  - order-type
  - deprecated
  - compatibility
---

```Delphi
Order_Type_PurchaseOrder = 2
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
begin
  // Existing scripts may still use the compatibility alias.
  if Order_Type_PurchaseOrder = Type_PurchaseOrder then
    Value := Type_PurchaseOrder_String; // 'PurchaseOrder'
end;
```

### Usage

`Order_Type_PurchaseOrder` provides deprecated order-type alias value 2 for compatibility with scripts that predate Type_PurchaseOrder.

**Value**

| Property | Value |
|---|---|
| Script type | `LongInt` |
| Numeric value | `2` |
| Preferred identifier | [`Type_PurchaseOrder`](./Type_PurchaseOrder.md) |
| Canonical code | [`Type_PurchaseOrder_String`](./Type_PurchaseOrder_String.md) = `PurchaseOrder` |
| Database domain | `Order_Type.Num` and `Order_Hdr.TypeNum` |

### Additional Technical Info

`Order_Type_PurchaseOrder` is a deprecated compatibility alias for the purchase order type. Its fixed `LongInt` value is `2`, identical to [`Type_PurchaseOrder`](./Type_PurchaseOrder.md). Existing scripts can read it, but new or revised scripts should use the `Type_*` family.

The alias identifies a type; it does not create, validate, route or persist an order.

Native source places `Order_Type_PurchaseOrder` in an explicitly deprecated block and gives it value `2`. The preferred `Type_PurchaseOrder` constant is independently registered with the same value.

Current `GetOrderTypeNum` and `GetOrderTypeCode` implementations use preferred `Type_*` constants and String partners, not the deprecated `Order_Type_*` names.

**Behaviour**

Reading the alias produces the same integer as `Type_PurchaseOrder`. The runtime integer does not retain which identifier spelling was used. Current deprecation is advisory: registration remains available and does not itself emit a warning.

The Velox constant tag map exposes `Type_PurchaseOrder`, not `Order_Type_PurchaseOrder`. Use `<!Type_PurchaseOrder!>` for a numeric configuration tag.

**Edge cases and quirks**

- There is no `Order_Type_PurchaseOrder_String` compatibility constant. Use `Type_PurchaseOrder_String` for the canonical code.
- Numeric values overlap other order/status families and are not type-safe in Velox Scripting. Use this domain only for order type fields such as `Order_Hdr.TypeNum`.
- Current source declares no removal version. Do not infer either permanent support or a scheduled removal.

**Side effects**

Reading or comparing `Order_Type_PurchaseOrder` has no I/O or state-changing side effect. Persistence, routing and event selection belong to the caller and configuration.

**Errors**

A value from the wrong domain can select incorrect processing; persistence outside valid `Order_Type` keys can fail the relevant database constraint.

**Remarks**

When editing an existing script, replace the deprecated name with `Type_PurchaseOrder`; the numeric result remains `2`.

**Related entries**

- [`Type_PurchaseOrder`](./Type_PurchaseOrder.md) is the preferred numeric identifier.
- [`Type_PurchaseOrder_String`](./Type_PurchaseOrder_String.md) is the canonical order-type code.
- [`GetOrderTypeNum`](../../Functions/Velox/GetOrderTypeNum.md) converts recognised code text to a number.
- [`GetOrderTypeCode`](../../Functions/Velox/GetOrderTypeCode.md) returns canonical code text.

### Additional AI Info

When updating an existing mapping that uses `Order_Type_PurchaseOrder`, use [`Type_PurchaseOrder`](./Type_PurchaseOrder.md) for a new numeric reference. Check the destination field before using the corresponding text code.

<small>Created 2026-07-15</small>
