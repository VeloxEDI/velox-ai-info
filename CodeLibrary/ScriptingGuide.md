---
title: Scripting Guide
description: Technical guidance for writing, compiling and understanding scripts executed by Velox.
sidebar_position: 2
classification: public
status: approved
owner: Cam Hart
keywords:
  - velox
  - scripting
  - scripting-guide
  - pascal
---

Velox embeds a Pascal scripting engine and adds product-specific objects, functions, variables and event procedures. Use this guide to understand the language subset and the runtime context in which a script executes; use the other Code Library sections for the exact declarations and behaviour of individual entries.

## Start here

- **Scripting** explains the compilation model, supported source structure and execution context.
- **Events** identifies the procedure signatures that Velox calls and explains how their mutable parameters affect map processing.
- **Map processing flow** follows the current runtime from linked-data selection through record, field and detail processing.
- **Testing values** distinguishes `Null`, unassigned, empty strings, zero and Boolean values.
- **Datasets** explains record navigation, field access and the ownership of data objects supplied by Velox.

The Functions, Comments, Includes, Statements, Operators and Compilation errors topics cover the remaining language mechanics. Individual statement, operator and compiler-message pages provide the detailed reference beneath those landing pages.

## Important behaviour

The language is the subset implemented by Velox's current Velox Scripting compiler plus the types and routines explicitly registered by Velox. Likewise, two product contexts can register different module variables even though they use the same scripting language.

Scripts are compiled before their event delegate is used. Compilation verifies recognised event procedure signatures, resolves includes, imports the permitted runtime surface and binds context objects. Runtime errors and compiler diagnostics are reported through Velox logging; the precise handling depends on the host event and is documented on the relevant page.

## Use a configured AI Prompt in a script

Copy **Scripting Code** from the AI Prompt in the selected environment. For a prompt named **Classify Sample**, the code is `AI_ClassifySample`. A reference to that identifier binds the configured prompt to the script. The following example assumes the prompt exists and the event returns text through `Value`.

```Delphi
procedure ScriptEvent(var Value: Variant);
var
  Reply: TMemoryStream;
begin
  // Set Value to the result that the calling event should receive.
  Reply := AI_ClassifySample.Request('Return the number of items in this list: A, B.');
  if Reply = nil then
  begin
    LogError('The classification request returned no response stream.');
    Exit;
  end;
  Value := AI_ClassifySample.ResponseString;
end;
```

`Request` returns a stream owned by the prompt’s provider client. Read `ResponseString` for the successful assistant text. Copy any response you need to keep before the next request. `RequestFile` reads a text file as input. An empty or whitespace-only input selects the prompt’s saved default. `AddImage` and `AddImageStream` return a Boolean. Check the result before sending and attach images again for a later request.

`AI` gives the action a blank prompt object. A named `AI_…` binding lazily loads the saved prompt for that action instance. Other scripts running on the same action can see changes to its input, schema or settings. Velox owns both objects.

| Task | Script call or property | Observable result |
| --- | --- | --- |
| Request text | `Request(input)` or `RequestFile(path)` | Use `ResponseString` for the assistant text. A failed primary can fall back once to the configured backup. |
| Supply an image | `AddImage(pathOrHttpsUrl)` or `AddImageStream(stream)` | Check the Boolean result. A local stream is read from the start and its original position is restored. A valid HTTPS URL is passed to the provider. The next completed or failed request clears the queued images. |
| Load a saved response schema | `ResponseSchemaFile(path)` | Loads the file text and derives `ResponseSchemaName` from its filename. For example, `order.lines.schema.json` yields `order_lines`. |
| Set response controls | `Temperature`, `MaxTokens`, `ResponseSchemaName`, `ResponseSchema` | These settings apply to the prompt used for the request. Validate the returned text before a downstream write. |

Use synthetic input in Test and check the result independently. A configured backup with a credential can receive the same input and images if the primary fails or returns empty assistant text. [Configure an AI Prompt](https://github.com/VeloxEDI/velox-ai-info/blob/main/Velox/docs/design-and-build/transformations-output/ai-prompts.md)

## Safe working practice

- Start from the event template created by the Velox Designer and keep its required procedure name and parameter modes.
- Read the declaration on an entry page before calling it; overloads and defaults are limited to what Velox registers.
- Treat module, dataset and helper objects as context-owned unless an entry explicitly transfers ownership.
- Use explicit tests for `Null` and unassigned Variants before converting or comparing uncertain data.
- Treat functions that access files, databases, networks, mail or processes as side-effecting operations and follow their entry-specific failure rules.

## Related reference

- **Functions** — callable operations available to scripts.
- **Variables** — objects and values bound for the current execution context.
- **Classes** — methods and properties on objects.
- **Types** and **Constants** — declarations used by calls, fields and expressions.

## Additional AI Info

Find the event that consumes the result before copying an example. [Field AfterMap](ScriptingGuide/Events/AfterMap_Field.md) returns a field value. [Record AfterMap](ScriptingGuide/Events/AfterMap_Record.md) can decide whether to keep the record.
