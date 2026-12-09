---
title: Error
description: "Report a numbered parser error at the current source line."
sidebar_position: 4
classification: public
status: review-required
owner: Cam Hart
keywords: [velox, scripting, parser, error, resource-string]
---

```Delphi
procedure Error(Ident: Integer);
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
var
  Source: TStringStream;
  Parser: TParser;
begin
  Source := TStringStream.Create('Unrecognised');
  try
    Parser := TParser.Create(Source);
    try
      // This example deliberately reports a numbered parser error.
      if Parser.TokenSymbolIs('Unrecognised') then Parser.Error(1234);
    finally
      Parser.Free;
    end;
  finally
    Source.Free;
  end;
end;
```

### Usage

Use `Error(Ident)` when a parser error is identified by an integer resource ID. The call raises a parser error at the current line.

### Additional Technical Info

When the host has a message for that ID, the error includes its text. Otherwise the message includes the numeric ID. Use [ErrorStr](ErrorStr.md) when the script already has the error text.

### Additional AI Info

Choose this method for a numbered parser diagnostic. For ordinary Flow validation, use the owning event’s logging and failure convention.

<small>Created 2026-07-15</small>
