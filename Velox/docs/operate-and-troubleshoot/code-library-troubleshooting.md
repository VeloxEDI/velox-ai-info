---
title: "Troubleshoot the Code Library"
description: "Diagnose missing, stale or inaccessible in-product scripting help"
sidebar_position: 120
slug: /operations/code-library-troubleshooting
classification: public
status: review-required
owner: Cam Hart
keywords:
  - "code-library"
  - "help"
  - "troubleshooting"
---

If **Help > Code Library** is empty or a documented script fails, check the Help files for the instance where you compiled it. Then check the declaration in the event that calls it.

## Establish the version authority

The local library installed with the relevant Velox executables is authoritative for version-specific availability and declarations. This website is generated from the same source but may reflect a newer repository copy.

1. Record the exact executable/release, host and scripting context (Flow script, Map, Scriptlet or Transport event).
2. In the affected instance’s data folder, confirm that `Help\CodeLibrary\_Index.json` and its reference pages are readable.
3. Compare Help asset update time/version with the installed executables; do not copy a random library from another environment.
4. Follow the [local Help update procedure](../technical-reference/update-local-documentation.md) for this installation, then reopen the library.
5. Search for the class or function. If the member belongs to a parent class, open that class in the Code Library.

## Declaration compiles but fails

Confirm the owning object/event supplies the documented variables and types, required module/Connection/Definition is assigned, parameters use Velox Scripting types and the function exists in that exact release. Compile in the real owning script context, then run with controlled data. A declaration/example is not proof that every external dependency is available.

If the same entry still fails after refreshing Help, report the entry name, event and exact error to the person who maintains the instance.

## Escalation evidence

If a script compiles and then fails to load a property, record the owning class, property, exact load error and Velox build. Check the declared type and whether the script reads or writes the property.

For support, include the release, Help asset timestamps, symbol, owning event, compiler or runtime message, and a minimal synthetic example.

## Recovery boundary

See [use the Code Library](../design-and-build/scripting-code-library/code-library.md), [editor and testing](../design-and-build/scripting-code-library/editor-and-testing.md) and [update local documentation](../technical-reference/update-local-documentation.md).

## Additional AI Info

For a member that appears in search but fails in a script, collect the installed release, event, receiver type, exact call and first error. Say whether the failure occurred at compile time or during execution. A match for the same member name on another class cannot establish that this receiver supports it.
