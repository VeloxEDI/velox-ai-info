---
title: SourceLine
description: Reports the current token's one-based line counter, incremented only when the parser skips an LF byte.
sidebar_position: 1
classification: public
status: review-required
owner: Cam Hart
keywords: [velox, scripting, parser, source-line, line-feed, diagnostics]
---

```Delphi
property SourceLine: Integer read;
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
var
  LineNumber: Integer;
  Parser: TParser;
  TokenSource: TStringStream;
begin
  // Inspect the current token in the sample text.
  TokenSource := TStringStream.Create('Order');
  try
    Parser := TParser.Create(TokenSource);
    try
      LineNumber := Parser.SourceLine;
    finally
      Parser.Free;
    end;
  finally
    TokenSource.Free;
  end;
end;
```

### Usage

`SourceLine` reports the current token's one-based line counter, incremented only when the parser skips an LF byte.

### Additional Technical Info

`SourceLine` is the parser's one-based line counter for the current token. It starts at 1. Whenever the parser's whitespace routine runs, including from [`NextToken`](../Methods/NextToken.md) and HexToBinary, each LF byte (`#10`) increments the counter before parsing continues.

CRLF input therefore increments once per physical line because CR is skipped and LF performs the increment. A CR-only file does not increment the counter and can report every token on line 1. Normalize line endings before parsing if reliable line diagnostics are required.

The property counts line-feed bytes encountered by the parser; it is not calculated from the stream on demand. An invalid newline inside a quoted string raises during token scanning instead of becoming normal whitespace. The reported line is thus best treated as parser diagnostic context rather than a complete text-editor line model.

Reading SourceLine does not advance or perform I/O. [`ErrorStr`](../Methods/ErrorStr.md) includes this value in the native `EParserError` message. Use [`SourcePos`](../Methods/SourcePos.md) when a byte offset is also required.

It remains unchanged until scanning crosses another LF.

### Additional AI Info

Read `TParser.SourceLine` from the current object. If a script needs to change it, trace the operation that produces the value. Use [Integer](../../../../Types/DataTypes/Integer.md) for the value type when composing the next expression.

<small>Created 2026-07-15</small>
