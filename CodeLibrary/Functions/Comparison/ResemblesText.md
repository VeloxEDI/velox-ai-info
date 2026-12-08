---
title: "ResemblesText"
description: "ResemblesText reports whether two strings resemble each other through Velox's configurable phonetic comparison."
sidebar_position: 25
classification: public
status: review-required
owner: Cam Hart
keywords:
  - velox
  - scripting
  - comparison
  - text
  - soundex
  - phonetic
---

```Delphi
Function ResemblesText( const AText, AOther : string) : Boolean
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
begin
  // ResemblesText reports whether two strings resemble each other through Velox's configurable phonetic comparison.
  Value := ResemblesText('Robert', 'Rupert');
end;
```

### Usage

`ResemblesText` reports whether two strings resemble each other through Velox's configurable phonetic comparison.

**Parameters**

| Name | Type | Description |
|---|---|---|
| `AText` | `string`, `const` | First text value. |
| `AOther` | `string`, `const` | Second text value. |

**Returns**

It returns `False` when that procedure variable is nil.

**Behaviour**

Under the default procedure, each input is converted independently to a Soundex code and the codes are compared exactly. Soundex is a coarse phonetic grouping aid, not a spelling, identity or language-aware similarity score.

**Errors**

The standard procedure has no expected content-dependent exception for ordinary strings.

**Usage notes**

Use explicit [`SoundexSimilar`](SoundexSimilar.md) when the algorithm and length must be visible in the script. Use exact keys and additional evidence for deduplication or identity decisions.

### Additional Technical Info

In the normal Velox runtime that procedure is `SoundexProc`, which compares four-character Soundex codes.

The routine itself sets `False`, checks `Assigned(ResemblesProc)`, and invokes that procedure variable when present. Velox initialises the variable to `SoundexProc`; the default procedure calls `SoundexSimilar` with the default length of four.

Native code in the Velox process can replace or clear the global procedure, although the variable is not exposed as a normal Velox script assignment.

**Edge cases and quirks**

- Two empty strings normally return `True` because both default Soundex results are empty. One empty and one non-empty string return `False`.
- The default Soundex algorithm primarily scores ASCII letters. Non-Latin text and punctuation can collapse to weak or misleading codes.
- Different names can share a code. A `True` result must not be treated as proof that people, organisations or addresses are the same.
- If native host code sets `ResemblesProc` to nil, every call returns `False`. A replacement procedure can change results, performance and errors process-wide.
- This function uses `ResemblesProc`, not the separate `AnsiResemblesProc` variable.

**Side effects**

The standard Soundex procedure has no external side effect. The dispatcher reads shared process-wide procedure state; a host-supplied replacement can have its own effects.

**Related entries**

- [`SoundexSimilar`](SoundexSimilar.md) explicitly compares Soundex codes at a requested length.
- [`Soundex`](Soundex.md) returns the code for inspection or storage.
- [`SameText`](SameText.md) performs case-insensitive text equality instead of phonetic grouping.

### Additional AI Info

Use distinguishable sample values for `AText`, `AOther` when checking `ResemblesText`. They share the `string` type, so a successful compile alone cannot detect reversed arguments.

Use explicit [`SoundexSimilar`](SoundexSimilar.md) when the algorithm and length must be visible in the script. Use exact keys and additional evidence for deduplication or identity decisions.

<small>Created 2026-07-15</small>
