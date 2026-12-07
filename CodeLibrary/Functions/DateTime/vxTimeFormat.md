---
title: "vxTimeFormat"
description: "vxTimeFormat converts selected external minute tokens from m/mm to Velox n/nn while protecting common AM/PM markers."
sidebar_position: 160
classification: public
status: review-required
owner: Cam Hart
keywords:
  - velox
  - scripting
  - time
  - format
  - tokens
  - string
---

```Delphi
Function vxTimeFormat(const aTimeFormat: String): String
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
begin
  Value := vxTimeFormat('hh:mm:ss am/pm'); // hh:nn:ss am/pm
end;
```

### Usage

`vxTimeFormat` converts selected external minute tokens from m/mm to Velox n/nn while protecting common AM/PM markers.

**Parameters**

| Name | Type | Description |
|---|---|---|
| `aTimeFormat` | `String`, `const` | External mask to rewrite. The function does not validate its grammar. |

**Returns**

A copy after the ordered first-match substitutions described below.

**Errors**

No expected validation error because no grammar is checked.

**Usage notes**

Use this helper for the narrow single-token masks it was designed for. For arbitrary or repeated external format grammars, normalise tokens with a real parser or explicitly verified replacement strategy.

### Additional Technical Info

`vxTimeFormat` performs a small ordered text rewrite for external time masks that use `m`/`mm` for minutes. time formatting uses `n`/`nn` because `m` normally represents a month. This helper is a textual converter, not a format-string parser or formatter.

It temporarily changes the first `am`, `pm`, `AM` and `PM` to placeholders, replaces the first `mm`, `m`, `MM` and `M` with `nn`, `n`, `NN` and `N`, then restores the first corresponding placeholders.

With an empty flag set it is case-sensitive and replaces only the first matching occurrence.

**Edge cases and quirks**

- Only the first match of each exact pattern is changed. For example, repeated minute fields are not reliably all converted.
- Replacement order matters. `mm:mm` becomes `nn:nm`: the first `mm` pass changes one pair, then the later single-`m` pass changes only the first character of the remaining pair.
- Only the first marker of each exact case (`am`, `pm`, `AM`, `PM`) is protected. Mixed-case `Am`/`Pm` and repeated markers are not protected.
- The function does not understand quoted literals or token boundaries. It can change an `m` inside ordinary text.
- It does not call `FormatDateTime`, inspect locale settings or verify that the resulting mask is accepted by another consumer.
- Empty input or a string with no matching tokens is returned unchanged.

**Side effects**

None; a new string result is returned.

**Related entries**

- [`FormatDateTime`](../Format/FormatDateTime.md) formats a value using mask semantics.
- `TimeToStr` uses host formatting rather than a caller-supplied mask; no current generated page exists for a cross-consumer link.

### Additional AI Info

Check a normal input and this documented boundary before mapping the result of `vxTimeFormat`. Empty input or a string with no matching tokens is returned unchanged.

<small>Created 2026-07-15</small>
