---
title: "Unknown Property"
description: "What the host-registration Unknown Property exception means when a nominated default member is absent."
sidebar_position: 46
classification: public
status: approved
owner: Cam Hart
keywords:
  - velox
  - scripting
  - compilation
  - properties
  - registration
  - default-property
---

`Unknown Property : '<name>'` is raised while a class is being registered with the compiler. It means an import nominated a default indexed property, but no registered item with that name exists on the compile-time class.

## Message shape

```text
Unknown Property : '<registered member name>'
```

The short catalogue title omits the member parameter. Preserve the complete message because the name identifies the failing import registration.

## What to do

1. Retain the complete message, Velox version, compile action, event/module context and script.
2. Confirm whether every script using the same module or class family fails before ordinary statement analysis.
3. Record any customised or newly deployed scripting import.
4. Report the issue through the normal Velox support process as an import/class-registration mismatch.
5. Do not create a script property or add punctuation to work around the registration fault.

## Edge cases and quirks

- This is not the `Unknown identifier` diagnostic used for an ordinary missing member in script source.
- The lookup is case-insensitive because registered names are normalised before comparison.
- The class-item list is searched from the most recently registered item backwards. A later same-name registration can affect which of the three failure branches is selected.
- The exception can occur before the compiler analyses the statement that caused a class/import to be loaded.
- No runnable failing script is provided because user source cannot repair or safely construct a missing host registration.

## Related reference

- `Not a property` - a same-named registered item exists but is not a property.
- `Not an array property` - the property exists but has no index parameters.
- `Unknown identifier` - an ordinary script name or member cannot be resolved.
- `Write-only property` - the property is registered but exposes no getter.

## Additional AI Info

Check the declared type of the expression to the left of the dot, then find the member on that class. The same spelling on another object does not make it available here.
