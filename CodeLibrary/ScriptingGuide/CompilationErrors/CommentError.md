---
title: "Comment error"
description: "Cause and correction of an unterminated or invalid Velox script comment."
sidebar_position: 11
classification: public
status: approved
owner: Cam Hart
keywords:
  - velox
  - scripting
  - compilation
  - comments
  - lexer
---

Velox reports `Comment error` when the lexer reaches the end of the script before a block comment has closed. Line comments do not require a closing delimiter.

## Supported comments

```Delphi
// Continues to the end of the line

{ A brace-delimited block comment }

(* A parenthesis-star block comment *)
```

## Example

This brace comment never closes:

```Delphi
procedure ScriptEvent(var Value: Variant);
begin
  { Explain the value
  Value := 'Ready';
end;
```

Close the comment before executable code resumes:

```Delphi
procedure ScriptEvent(var Value: Variant);
begin
  { Explain the value }
  Value := 'Ready';
end;
```

The same rule applies to `(* ... *)` comments.

## Location behaviour

Because the failure is known only at end of input, the displayed row and column may be the final script position rather than the opening delimiter. Search backwards from the end, especially through recently disabled blocks of code. Text that appears to be executable may actually have been consumed as part of the comment.

## How to fix it

1. Search for every `{` and `(*` before the reported end position.
2. Pair each with the correct `}` or `*)` delimiter.
3. Remove attempted nested block comments; use `//` inside a temporarily commented region if necessary.
4. Check whether a closing delimiter was itself removed or placed after text that the script editor does not include.
5. Recompile after correcting the earliest unclosed block.

## Common causes

- Commenting out a region that already contains block comments.
- Starting with one block-comment style and ending with the other.
- Deleting a closing delimiter while editing nearby code.
- Assuming braces inside quoted strings or other comment text create balanced nested comments.

## Related reference

- `Comments` — supported forms and recommended use.
- `Unexpected end of file` — incomplete source structures not classified as comments.
- `String error` — unterminated quoted text.

## Additional AI Info

When diagnosing `Comment error`, start at the first reported location. Search for every `{` and `(*` before the reported end position. Compile again in the original event to see which later messages remain.
