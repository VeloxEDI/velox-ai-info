---
title: "Variables, values and scope in a Flow"
description: "Use Flow parameters, local values and Velox tags without leaking secrets or assuming values persist across executions."
sidebar_position: 40
classification: public
status: approved
owner: Cam Hart
keywords: [Flow variables, locals, parameters, tags, scope]
---

Choose where a value must be available and how long it must last. Use a Flow-local value for one run and a Variable Group for configuration shared between runs.

| Value source | Scope and lifetime | Typical use |
| --- | --- | --- |
| Definition criteria/parameters | Saved on a Flow data item; processed when the data opens | Database filters and reviewed runtime criteria |
| Flow locals | Current Flow execution; passed into a Sub Action | Intermediate values shared by scripts/steps in one call chain |
| Tags in a property | Evaluated by the consuming step at runtime | File names, command parameters, SQL/report output details |
| General Setup/system values | Environment-wide configuration | Default directories, notification settings and runtime identities |
| Request data | Current REST execution | Request fields mapped through the configured request Definition |
| File/record fields | Current opened data/record | Mapping, reporting and script logic |

## Design rules

- Use stable, descriptive names and state the expected type, nullability and format.
- Treat empty, missing, zero and null as different states unless the consumer explicitly equates them.
- Do not store credentials, tokens or private keys in ordinary Flow parameters, locals, script text or command arguments.
- Validate/tag-escape values before they enter SQL, command lines, file paths or remote requests. Runtime substitution is not automatic input sanitisation.
- A Sub Action inherits the parent's test flag and locals. A separately linked successor is a new successful-follow-on execution and must not be assumed to share every transient object.
- Values can be reset when the Flow object is returned to the pool. Do not rely on an in-memory value surviving into a later trigger.

## Verification

Try a normal value, an empty value and one containing punctuation or non-ASCII text. For example, if a tag supplies a filename, look at the name Velox created. Turn off detailed logging after the test because it can record the value itself.

Use the installed **Help > Code Library** for the exact scripting functions available in the local Velox version. See [database data items](database-data-items.md), [file data items](file-data-items.md) and [REST invocation](../triggers/rest-invocation.md) for their context-specific rules.
