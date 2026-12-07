---
title: SourcePos
description: Returns the current token's zero-based byte offset from the stream position where parsing began, narrowed to a script LongInt.
sidebar_position: 8
classification: public
status: review-required
owner: Cam Hart
keywords: [velox, scripting, parser, position, byte-offset, longint, narrowing]
---

```Delphi
function SourcePos: LongInt;
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
var
  Offset: LongInt;
  Parser: TParser;
  TokenSource: TStringStream;
begin
  // Inspect the current token in the sample text.
  TokenSource := TStringStream.Create('Order');
  try
    Parser := TParser.Create(TokenSource);
    try
      Offset := Parser.SourcePos;
    finally
      Parser.Free;
    end;
  finally
    TokenSource.Free;
  end;
end;
```

### Usage

`SourcePos` returns the current token's zero-based byte offset from the stream position where parsing began, narrowed to a script LongInt.

### Additional Technical Info

`SourcePos` returns the byte offset at which the current token starts. Offset zero is the source stream Position captured when parsing began, not necessarily byte zero of the underlying stream. Whitespace skipped before the token is included in the offset.

The result is a source-byte position, not a Unicode character index and not the source stream's current Position. UTF-8 characters can occupy multiple bytes, while parser read-ahead can leave the stream cursor thousands of bytes ahead. Use [`SourceLine`](../Properties/SourceLine.md) for a line number and SourcePos for diagnostics or slicing against the exact original encoded bytes.

[`TokenComponentIdent`](TokenComponentIdent.md) can consume a dotted suffix while retaining the original current token start, so SourcePos continues to identify the first identifier segment. Calling [`NextToken`](NextToken.md) updates it to the next token start. At EOF it identifies the parser's end position relative to its starting origin.

The installed native return type is `NativeInt`, but Velox registers `LongInt`. The direct runtime method binding therefore narrows the value to signed 32-bit script storage. Inputs beyond the LongInt range can truncate, wrap or raise depending on the active runtime checks. Do not rely on SourcePos for multi-gigabyte streams; maintain an application-level bounded input size.

The method only reads parser state and does not seek or advance. The state is nevertheless mutable and unsynchronized, so another consumer must not call NextToken concurrently.

### Additional AI Info

Resolve `SourcePos` on `TParser` before selecting the arguments and return type. The Code Library also has `SourcePos` on `TXMLNode`. Use the receiver’s declaration to choose the call.

<small>Created 2026-07-15</small>
