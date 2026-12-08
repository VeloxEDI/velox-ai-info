---
title: "StartGS1128C"
description: "Returns ReportBuilder's Code 128 start-set C character followed by its FNC1 character."
sidebar_position: 7
classification: public
status: review-required
owner: Cam Hart
keywords:
  - velox
  - scripting
  - barcode
  - code-128
  - reportbuilder
---

```Delphi
Function StartGS1128C : string;
```

### Example

```Delphi
procedure ScriptEvent(var Value: Variant);
begin
  // StartGS1128C returns ReportBuilder's Code 128 start-set C character followed by its FNC1 character.
  Value := StartGS1128C + AddGS1128('01', '09412345543219');
end;
```

### Usage

`StartGS1128C` returns ReportBuilder's Code 128 start-set C character followed by its FNC1 character.

**Returns**

A two-character string: `Char(210)` followed by `Char(207)`. In the current Velox Unicode string representation these are U+00D2 (`Ò`) and U+00CF (`Ï`). ReportBuilder interprets them as start C and FNC1 controls.

**Behaviour**

The helper itself does not count digits, validate their content or insert later controls. ReportBuilder calculates the Code 128 symbol-level check character when it renders compatible data.

**Errors**

No data error is raised by this function because it receives no payload.

### Additional Technical Info

`StartGS1128C` returns the two-character prefix that ReportBuilder uses to begin manually encoded Code 128 set C data and mark the symbol as GS1 data with FNC1. Set C encodes decimal digits in pairs and is the dense numeric set commonly used for GS1-128 data.

**Edge cases and quirks**

- Manually encoded set C consumes decimal digits as pairs. An odd number of digits or a non-digit in a set-C segment is invalid unless an appropriate supported control changes the active set; this helper does not detect that condition.
- The returned values are ReportBuilder's private character convention, not the Code 128 numeric start-C and FNC1 codewords.
Preserve U+00D2 and U+00CF without lossy code-page conversion when moving the result to ReportBuilder.
- ReportBuilder automatic encoding removes explicit starts before choosing sets from the data. Use the receiving component's manual-encoding configuration when the explicit start-C choice must be preserved.
- The initial FNC1 identifies GS1 data, but this function does not add FNC1 separators required after applicable variable-length element strings.
- The historical identifier contains `GS1128`; the current standards name is GS1-128.

**Side effects**

The function creates string data only. It does not alter the receiving report's `AutoEncode` setting or perform rendering or I/O.

**Related entries**

- [`StartGS1128A`](StartGS1128A.md) starts set A.
- [`StartGS1128B`](StartGS1128B.md) starts set B.
- [`EAN13toEAN128`](EAN13toEAN128.md) hard-codes the same start-C and FNC1 prefix.

**Further reading**

- [ReportBuilder: Manual Encode 128](https://rbwiki.digital-metaphors.com/rcl/barcode/manual-encode-128/)
- [GS1 General Specifications, release 26.0](https://ref.gs1.org/standards/genspecs/26.0.0/)

### Additional AI Info

When choosing a companion entry for `StartGS1128C`, consider [StartGS1128A](StartGS1128A.md) — returns ReportBuilder's Code 128 start-set A character followed by its FNC1 character.

Preserve U+00D2 and U+00CF without lossy code-page conversion when moving the result to ReportBuilder.

<small>Created 2026-07-15</small>
