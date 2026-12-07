---
title: Velox Code Library
description: Reference for the scripting features exposed by Velox and the preferred Help experience.
sidebar_position: 1
classification: public
status: review-required
owner: Cam Hart
keywords:
  - velox
  - scripting
  - code-library
  - reference
---

Use the Code Library to find what a Velox script can call in a particular event. Start in Designer under **Help > Code Library** when you need the reference packaged with the installed release.

| What are you trying to do? | Where to look | What to check |
| --- | --- | --- |
| Write a Map or Flow event | [Scripting guide](ScriptingGuide.md) | Keep the event declaration Designer supplied. Check which objects and values are available at that point. |
| Call another Flow | [ExecuteFlow](Functions/ProgramControl/ExecuteFlow.md) and [Action.ExecuteFlow](Classes/Modules/TvxActionMan/Methods/ExecuteFlow.md) | Choose whether the child needs the caller’s locals and log context. Handle its Boolean result. |
| Read or write records | [Dataset variables](Variables/Data.md) | Identify the selected dataset, its current row and who owns the connection. |
| Stop after an invalid input | [LogError](Functions/Logging/LogError.md) | Write a useful error message and exit the current procedure. A calling event must also act on a helper’s failure. |
| Write a text file | [SaveStringToFile](Functions/File/SaveStringToFile.md) | Choose the destination and encoding. Account for an existing file being replaced. |

Each symbol page starts with its scripting declaration. Use the example in the matching event context. **Usage** describes caller-visible behavior. **Additional Technical Info** covers details such as lifetime, cleanup and release differences.

The online and installed references share a source, but your installed copy follows your release. For a packaged instance, Help is updated with the instance through Velox Manager. If a reference entry is missing, follow [Update your local Velox documentation](https://docs.veloxedi.com/docs/technical-reference/update-local-documentation) for the procedure that matches your installation.

## Additional AI Info

Start with the event in Designer, then look up the symbol on its declaring object. For example, [List](Variables/Helpers/List.md) supplies storage and [Find](Classes/Lists/TStringList/Methods/Find.md) consumes a sorted list. A matching member name on another class can have a different contract.
