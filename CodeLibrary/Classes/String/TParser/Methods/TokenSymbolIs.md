---
title: TokenSymbolIs
description: "TokenSymbolIs tests whether the current token is an identifier equal to supplied text under Velox's case-insensitive comparison."
sidebar_position: 13
classification: public
status: review-required
owner: Cam Hart
keywords: [velox, scripting, parser, symbol, identifier, comparison, branching]
---

```Delphi
function TokenSymbolIs(S: string): Boolean;
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
var
  Parser: TParser;
  TokenSource: TStringStream;
begin
  // Inspect the current token in the sample text.
  TokenSource := TStringStream.Create('Order');
  try
    Parser := TParser.Create(TokenSource);
    try
      if Parser.TokenSymbolIs('inherited') then
        Parser.NextToken;
    finally
      Parser.Free;
    end;
  finally
    TokenSource.Free;
  end;
end;
```

### Usage

`TokenSymbolIs` tests whether the current token is an identifier equal to supplied text under Velox's case-insensitive comparison.

### Additional Technical Info

`TokenSymbolIs` returns true only when the current [`Token`](../Properties/Token.md) is `toSymbol` and its [`TokenString`](TokenString.md) compares equal to `S` using `SameText`. The comparison is case-insensitive; the original token spelling is not changed.

If the current token is a number, string, punctuation or EOF, the result is false. The method does not raise for that kind mismatch. Use it for optional keywords and grammar branches; use [`CheckTokenSymbol`](CheckTokenSymbol.md) when a particular symbol is mandatory and a mismatch should raise.

The test does not call [`NextToken`](NextToken.md), consume the symbol or change the source position. After a true result, the caller must advance explicitly. Repeating the call with the same argument returns the same result until another operation changes parser state.

`S` is compared as a Unicode String after parser decoding. Non-ASCII identifier availability depends on the source encoding and the installed character-category logic. Do not use this method as a locale-independent security normalization or as proof that a named Velox object/component exists; it is only a lexical comparison.

An empty `S` returns false for every normal symbol because a symbol token always has a nonempty identifier start.

### Additional AI Info

Resolve `TokenSymbolIs` on `TParser` before selecting the arguments and return type. Use [Boolean](../../../../Types/DataTypes/Boolean.md) for the value type when composing the next expression.

<small>Created 2026-07-15</small>
