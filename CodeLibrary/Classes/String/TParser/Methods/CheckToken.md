---
title: CheckToken
description: Requires the current parser token to have one exact character code and raises a token-specific parser error when it does not.
sidebar_position: 1
classification: public
status: review-required
owner: Cam Hart
keywords: [velox, scripting, parser, token, validation, exception]
---

```Delphi
procedure CheckToken(T: Char);
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
var
  Parser: TParser;
  TokenSource: TStringStream;
begin
  // Check that the next value is an identifier.
  TokenSource := TStringStream.Create('Order');
  try
    Parser := TParser.Create(TokenSource);
    try
      Parser.CheckToken(toSymbol);
      // The current token is unchanged; read it before advancing.
    finally
      Parser.Free;
    end;
  finally
    TokenSource.Free;
  end;
end;
```

### Usage

`CheckToken` requires the current parser token to have one exact character code and raises a token-specific parser error when it does not.

### Additional Technical Info

`CheckToken` compares `T` with the current [`Token`](../Properties/Token.md). A match returns without changing parser state. A mismatch raises `EParserError`; it does not search ahead, consume input or recover.

The generated message depends on the requested code. `toSymbol` reports that an identifier was expected; `toString` and the native `toWString` code report a string; `toInteger` and `toFloat` report a number. Other values report the literal expected character.

Use this method before a type-specific getter when the grammar requires an exact kind:

- Check `toSymbol` before [`TokenComponentIdent`](TokenComponentIdent.md).
- Check `toInteger` before [`TokenInt`](TokenInt.md).
- Check `toFloat` before [`TokenFloat`](TokenFloat.md), or accept both integer and float deliberately if the grammar permits either.
- Check literal punctuation such as `'='`, `'('` or `'}'` directly.

`CheckToken` does not advance. Call [`NextToken`](NextToken.md) explicitly after consuming the value. Repeated successful checks are harmless; repeated failures continue to raise at the same token.

The constructor exposed to scripts installs no OnError callback, so the current Velox-created parser cannot suppress the exception. Handle it at the flow boundary when input can be invalid.

### Additional AI Info

Generate `TParser.CheckToken` as a procedure call. Check its effect on the object or destination before using it as evidence of success. Use the example’s receiver and setup when adapting this member to a different event.

Check `toFloat` before [`TokenFloat`](TokenFloat.md), or accept both integer and float deliberately if the grammar permits either.

<small>Created 2026-07-15</small>
