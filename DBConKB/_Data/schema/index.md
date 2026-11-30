---
title: VxData fresh-schema catalogue
description: Table and column catalogue derived from active fresh-build SQLCMD includes.
classification: public
status: review-required
owner: Cam Hart
knowledge_format: 1
---

# VxData fresh-schema catalogue

Generated from `_Master.sql` and its active recursive includes: **153 tables**, **2051 columns**, **370 declared table-level foreign keys** across **34 table scripts**.

Only descriptive metadata is emitted. Test/demo/backup/To do scripts and the separate default customer setup are not discovery inputs unless explicitly included by the master. No SQL was executed. Column declarations and table-level constraints do not include every later ALTER, index, view, trigger, grant or runtime rule; inspect those source files and live metadata separately.

The current master explicitly includes `Table_Test.sql`: `Test_Order`, `Test_Order_Line` and `TestNull` are included in these counts but are fixture/demo-oriented tables, not evidence of production integration behaviour.

| Source | Tables |
|---|---|
| [Table_Tally.sql](tally.md) | `Tally` |
| [Table_VeloxFlow.sql](veloxflow.md) | `VeloxFlow` |
| [Table_System_Version.sql](system-version.md) | `System_Version` |
| [Table_Cache.sql](cache.md) | `Cache` |
| [Table_Interface.sql](interface.md) | `Interface`, `AutoNumber` |
| [Table_Application.sql](application.md) | `Application`, `Application_Interface` |
| [Table_Partner.sql](partner.md) | `Partner`, `Partner_Code`, `Partner_Interface` |
| [Table_Events.sql](events.md) | `Event_Type`, `Event` |
| [Table_Source.sql](source.md) | `Source` |
| [Table_User.sql](user.md) | `User` |
| [Table_ASPNetIdentity.sql](aspnetidentity.md) | `AspNetRoles`, `AspNetUsers`, `DeviceCodes`, `PersistedGrants`, `AspNetRoleClaims`, `AspNetUserClaims`, `AspNetUserLogins`, `AspNetUserRoles`, `AspNetUserTokens` |
| [Table_Setting.sql](setting.md) | `Setting` |
| [Table_Country.sql](country.md) | `Country` |
| [Table_Address.sql](address.md) | `Region`, `Zone`, `Zone_Delivery_Offset`, `City`, `Suburb`, `Suburb_Map`, `Address`, `Address_Map` |
| [Table_Holiday.sql](holiday.md) | `Holiday` |
| [Table_Party.sql](party.md) | `Party_Type`, `Party`, `Party_Code`, `Party_Address`, `Party_Contact`, `Party_Interface`, `Party_Customer`, `Party_Supplier`, `Party_Consignor`, `Party_Consignee`, `Party_Location`, `Party_Carrier`, `Party_Shipper`, `Party_Agent`, `Party_Company`, `Partner_Party`, `User_Party` |
| [Table_Issue.sql](issue.md) | `Status`, `Issue`, `Issue_Contact` |
| [Table_Interchange.sql](interchange.md) | `Interchange`, `Interchange_Issue`, `Interchange_Event` |
| [Table_Mapping.sql](mapping.md) | `Mapping`, `Mapping_Data` |
| [Table_Tax.sql](tax.md) | `Tax` |
| [Table_Test.sql](test.md) | `Test_Order`, `Test_Order_Line`, `TestNull` |
| [Table_Shipping.sql](shipping.md) | `Port`, `Vessel`, `Voyage` |
| [Table_Upload.sql](upload.md) | `Upload` |
| [Table_WebHook.sql](webhook.md) | `WebHook`, `WebHook_File` |
| [Table_Product.sql](product.md) | `Temperature`, `DGClass`, `Uom_Type`, `Uom`, `Uom_Party`, `Product`, `Product_Uom`, `Product_Qty`, `Product_Partner`, `Product_Party`, `Price_Level`, `Product_Price` |
| [Table_Order.sql](order.md) | `Order_Type`, `Order_Status`, `Order_Event_Type`, `Order_Response_Status`, `Order_Hdr`, `Order_Event`, `Order_Consignee`, `Order_Line_Status`, `Order_Line`, `Order_Line_Batch`, `Order_Line_Serial`, `Order_Line_Consignee`, `Order_Issue` |
| [Table_ASN.sql](asn.md) | `ASN_Type`, `ASN_Status`, `ASN_Event_Type`, `ASN_Hdr`, `ASN_Event`, `ASN_Consignee`, `ASN_Package`, `ASN_Line`, `ASN_Line_Batch`, `ASN_Issue` |
| [Table_Shipment.sql](shipment.md) | `Shipment_Type`, `Shipment_Service`, `Shipment_Manifest_Type`, `Shipment_Status`, `Shipment_Event_Type`, `Shipment_Manifest`, `Shipment_Hdr`, `Shipment_Event`, `Shipment_Line`, `Shipment_Issue`, `Shipment_POD_Type`, `Shipment_POD_Status`, `Shipment_POD_Event_Type`, `Shipment_POD`, `Shipment_POD_Event`, `Shipment_POD_Issue`, `Shipment_Tracking_Type`, `Shipment_Tracking_Status`, `Shipment_Tracking_Event_Type`, `Shipment_Tracking`, `Shipment_Tracking_Event`, `Shipment_Tracking_Issue` |
| [Table_Invoice.sql](invoice.md) | `Invoice_Type`, `Invoice_Status`, `Invoice_Event_Type`, `Invoice_Hdr`, `Invoice_Event`, `Invoice_Line`, `Invoice_Issue` |
| [Table_Remittance.sql](remittance.md) | `Remittance_Type`, `Remittance_Hdr`, `Remittance_Event`, `Remittance_Line`, `Remittance_Issue` |
| [Table_Adjustment.sql](adjustment.md) | `Adjustment_Hdr`, `Adjustment_Event`, `Adjustment_Line`, `Adjustment_Issue` |
| [Table_Container.sql](container.md) | `ContainerMove_Type`, `ContainerMove`, `ContainerMove_Event`, `ContainerMove_Issue` |
| [Table_Booking.sql](booking.md) | `Booking`, `Booking_Event`, `Booking_Issue` |
| [Table_PreAdvice.sql](preadvice.md) | `PreAdvice`, `PreAdvice_Event`, `PreAdvice_Issue` |

Return to [the managed VxData profile](../profile.md) for business meanings, status distinctions and join guidance.
