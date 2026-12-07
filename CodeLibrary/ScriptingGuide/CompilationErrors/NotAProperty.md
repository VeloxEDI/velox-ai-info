---
title: "Not a property"
description: "What the Velox Scripting default-property registration exception means and why script punctuation does not fix it."
sidebar_position: 27
classification: public
status: approved
owner: Cam Hart
keywords:
  - velox
  - scripting
  - compilation
  - properties
  - registration
---

`Not a property : '<name>'` is a host-registration exception, not an ordinary error emitted while parsing a script statement. It means an import tried to make a named class member the default indexed property, but the existing registered item with that name is a method or another non-property member.

## Message shape

```text
Not a property : '<registered member name>'
```

The short Code Library catalogue label omits the parameter. Preserve the complete message because the member name identifies the failing import registration.

## What to do

1. Retain the full message, Velox version, module context and script that caused compiler initialisation.
2. Confirm whether the issue occurs for every script using the same imported module or class family.
3. Report it through the normal Velox support path as a Code Library/import registration defect.
4. Do not rename members or add punctuation to production scripts as a speculative workaround.

## Edge cases and quirks

- Standard shipped imports call this operation for several default members such as `Fields`, `Items`, `Values`, `Map` and `Variable`. A new or mismatched import can therefore surface the exception before the user's statement is analysed.
- The lookup is case-insensitive because registered item names are normalised.
- No runnable script example is provided: a user script cannot intentionally repair or safely reproduce host class registration.

## Related reference

- `Not an array property` - the named item is a property but has no index parameters.
- `Unknown Property` - the named default member is absent from the registered class.
- `Read-only property` - a normal script tries to write a registered property with no setter.

## Additional AI Info

For `Not a property`, isolate the smallest statement that reproduces the message. Check the declaring scope and the exact callable or property signature against [Functions](../Functions.md). Compile the corrected statement in the same event before changing the surrounding mapping.
