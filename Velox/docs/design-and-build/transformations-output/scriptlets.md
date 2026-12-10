---
title: "Configure Scriptlets"
description: "Create a Scriptlet, include it in a script and test the modules that use it."
sidebar_position: 40
classification: public
status: approved
owner: Cam Hart
keywords: [Scriptlet, Velox Scripting include, cache, _Common]
---

Use a Scriptlet when several scripts need the same function or procedure. Edit the shared code once, then compile the scripts that include it.

<span id="procedure"></span>

## Create and use a Scriptlet

1. In Test, create a Scriptlet. Enter a **Script Name** that describes the work.
2. Write the function or procedure. Compile it, read the messages in **Output**, then save it.
3. Open the calling script. Drag the Scriptlet into the editor to add its include directive. Call the function or procedure from the event that needs it.
4. Compile the caller and run it with a sample input. Before you change a shared function’s parameters, use **Check Usage** to find its callers.

## Technical reference

| Property | Effect |
| --- | --- |
| Script Name | Identifies the Scriptlet in Designer and in include directives. Check callers after a rename. |
| Folder / Notes | Choose where to find the Scriptlet and describe the inputs its callers must supply. |
| Script editor | Holds the Object Pascal code available to callers. |
| Search Text / Show Code Folding | Find text or collapse procedures while editing. Designer remembers the top line when you save. |
| Output | Shows compilation messages. Compile the calling event to check the objects available there. |

Use [Code Library](../scripting-code-library/code-library.md) to look up a function’s parameters. Test and Production can have different code under the same Scriptlet name. Check the caller in the environment where it will run. See [Use variables and Scriptlets](../scripting-code-library/variables-and-scriptlets.md).
