---
title: ErrorStr
description: Raises an EParserError using supplied message text and the parser's current one-based source line.
sidebar_position: 5
classification: public
status: review-required
owner: Cam Hart
keywords: [velox, scripting, parser, error, exception, message, source-line]
---

```Delphi
procedure ErrorStr(Message: string);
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
      if Parser.Token <> '=' then
        Parser.ErrorStr('An assignment operator was expected');
    finally
      Parser.Free;
    end;
  finally
    TokenSource.Free;
  end;
end;
```

### Usage

`ErrorStr` raises an EParserError using supplied message text and the parser's current one-based source line.

### Additional Technical Info

`ErrorStr` reports a parser failure with caller-supplied text. For a parser created through Velox's exposed constructor, it raises `EParserError` whose message combines `Message` with the current one-based [`SourceLine`](../Properties/SourceLine.md).

The native implementation can first invoke an OnError callback and allow that callback to mark the error handled. Velox does not expose the constructor overload or property needed to install that callback, so a script-created parser follows the raising path.

Calling ErrorStr does not advance, reset or free the parser. If the caller catches the exception, the same current [`Token`](../Properties/Token.md) remains selected. Continuing after a semantic error is only safe if the script has an explicit recovery strategy, such as consuming to a known delimiter. Otherwise let the exception abort the parse.

`Message` is not a format string and receives no substitutions. Do not include secrets or complete confidential payloads: exception text can reach mapping errors, logs or support diagnostics. An empty message is accepted but still produces the native parse-error wrapper and line number.

### Additional AI Info

Generate `TParser.ErrorStr` as a procedure call. Check its effect on the object or destination before using it as evidence of success. Use the example’s receiver and setup when adapting this member to a different event.

<small>Created 2026-07-15</small>
