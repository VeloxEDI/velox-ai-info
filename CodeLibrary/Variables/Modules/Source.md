---
title: "Source"
description: "Provides the current source file or database definition for the script context."
sidebar_position: 7
classification: public
status: review-required
owner: Cam Hart
keywords:
  - velox
  - scripting
  - variable
  - source
  - data-definition
---

```Delphi
Source: TvxFileDef
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
begin
  // Use the current source file or database definition for the script context.
  if Source <> nil then
    Value := Source.ModuleName
  else
    Value := Null;
end;
```

### Usage

Provides the current source file or database definition for the script context.

**Ownership, side effects and errors**

Velox owns the data definition. Never free it, retain it beyond execution or replace the public reference. Reading `ModuleName` is simple state access, but other members can open datasets/files, alter state or raise configuration/I/O exceptions. Those contracts belong to the definition/member being used.

### Additional Technical Info

`Source` exposes the live source data-definition object supplied to the current scripter. The concrete compile-time/runtime class can be `TvxFileDef` or `TvxDBDef`, depending on the configured context.

**Indexed and effective declarations**

During actual compilation, Velox instead registers:

```Delphi
Source: TvxDBDef   // when FSource is a database definition
Source: TvxFileDef // when it is a file definition or no instance is set
```

This source-dependent declaration is material: members specific to one subclass are available only when the script compiles for that subclass. Common module/data-definition members such as `ModuleName` are the portable choice.

`SetVariableInstances` binds the public name only when that object is assigned. The declaration is still present with the default file-definition type when no instance exists, allowing reusable script source to compile.

**Behaviour and availability**

- The reference can be nil/unbound in contexts without a source definition; check it before member access.
- The object represents live host configuration/execution state, not a detached copy.
- `Dest` defaults to this same reference when no explicit destination is supplied; the two names can alias.
- File and database definitions expose different specialized members. Do not assume the indexed `TvxFileDef` type describes every execution.
- The reference is scoped to the compiled/executing scripter and can differ between actions or recompilations.
- Treat the reference as context, not authorization to access arbitrary files or databases.

**Related entries**

- [`Dest`](Dest.md) exposes the destination definition and may be the same instance.
- [`DBCon`](DBCon.md) derives the first current database connection from `Source`.
- [`FileCon`](FileCon.md) is a separately injected file-connection accessor.

### Additional AI Info

Read the bound Definition in the owning event before generating member access. A database Definition and a file Definition expose different members under the same script name.

<small>Created 2026-07-15</small>
