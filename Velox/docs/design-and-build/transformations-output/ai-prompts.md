---
title: Configure an AI Prompt for use in a script
description: Set up reusable instructions, default input and an optional response schema, then check the result in a Test Flow.
sidebar_position: 65
classification: public
status: approved
owner: Cam Hart
keywords: [AI Prompt, scripting, response schema, backup provider]
---

Use an **AI Prompt** when a Velox script needs to send instructions and input to a configured AI provider. The module holds reusable text and response settings. The calling script decides when to send the request and what to do with the response.

## Configure the prompt

1. Select the Test environment. In General Setup, check the primary AI provider, model and credential. If a backup is configured, confirm that the same input and any attachments may also be sent to that provider.
2. In the configuration tree, open **AI Prompts** and create a prompt. Give it a name such as **Classify Sample**. Double-click the displayed **Scripting Code** to copy it. For this example the code is `AI_ClassifySample`. A rename can affect scripts that use that code.
3. On **Instructions**, describe the result you need. For example, “Return the number of order lines in the supplied sample.” On **Default Input / Prompt**, enter a synthetic example. A request with blank or whitespace-only input uses this default.
4. Set **Temperature** and **Max Tokens** for the task. A new prompt starts at temperature 1 and takes its token limit from General Setup. These prompt values apply to the primary and backup requests.
5. If the caller needs structured output, enter a **Schema Name** and a response schema on **Response Schema**. Save and reopen the module. Check the instructions, default input, schema and scripting code.

## Verify from a Test Flow

Use the prompt’s displayed scripting code in the calling event. For example, `AI_ClassifySample.Request('Count the items: A, B')` sends the input and `AI_ClassifySample.ResponseString` reads the returned text. Check for the expected answer of two in the format your instructions specify. If using a schema, check the fields and types before writing the result downstream.

If the primary request fails or returns no assistant text, Velox can try the configured backup once. Review the Flow log to see whether that happened. Images added for a request are cleared when it finishes, including after a failure. Attach them again if a later request needs them.

To choose between a saved prompt and the action’s blank `AI` helper, or to add an image or load a schema file, see [AI Prompt scripting](https://docs.veloxedi.com/code-library/ScriptingGuide#use-a-configured-ai-prompt-in-a-script). Use the [execution log](../../operate-and-troubleshoot/execution-logs.md) to trace a particular run.
